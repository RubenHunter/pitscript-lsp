/* --------------------------------------------------------------------------------------------
 * Language Server for PitScript
 * 
 * This server provides:
 * - Diagnostics (errors and warnings from CustomVisitor)
 * - Code completion (variable names and keywords)
 * ------------------------------------------------------------------------------------------ */

import {
	CompletionItem,
	CompletionItemKind,
	Diagnostic,
	DiagnosticSeverity,
	DidChangeConfigurationNotification,
	InitializeParams,
	InitializeResult,
	ProposedFeatures,
	TextDocumentPositionParams,
	TextDocumentSyncKind,
	TextDocuments,
	createConnection
} from 'vscode-languageserver/node';

import {
	TextDocument
} from 'vscode-languageserver-textdocument';

import {
	parseSourceCode
} from 'PitScript-parser';

// Create a connection for the server using Node's IPC as transport
const connection = createConnection(ProposedFeatures.all);

// Create a text document manager
const documents: TextDocuments<TextDocument> = new TextDocuments(TextDocument);

let hasConfigurationCapability = false;
let hasWorkspaceFolderCapability = false;
let hasDiagnosticRelatedInformationCapability = false;

connection.onInitialize((params: InitializeParams) => {
	const capabilities = params.capabilities;

	// Check client capabilities
	hasConfigurationCapability = !!(
		capabilities.workspace && !!capabilities.workspace.configuration
	);
	hasWorkspaceFolderCapability = !!(
		capabilities.workspace && !!capabilities.workspace.workspaceFolders
	);
	hasDiagnosticRelatedInformationCapability = !!(
		capabilities.textDocument &&
		capabilities.textDocument.publishDiagnostics &&
		capabilities.textDocument.publishDiagnostics.relatedInformation
	);

	const result: InitializeResult = {
		capabilities: {
			textDocumentSync: TextDocumentSyncKind.Incremental,
			// Tell the client that this server supports code completion
			completionProvider: {
				resolveProvider: true
			}
		}
	};

	if (hasWorkspaceFolderCapability) {
		result.capabilities.workspace = {
			workspaceFolders: {
				supported: true
			}
		};
	}

	return result;
});

connection.onInitialized(() => {
	if (hasConfigurationCapability) {
		// Register for all configuration changes
		connection.client.register(DidChangeConfigurationNotification.type, undefined);
	}
	if (hasWorkspaceFolderCapability) {
		connection.workspace.onDidChangeWorkspaceFolders(_event => {
			connection.console.log('Workspace folder change event received.');
		});
	}
});

// Settings interface
interface PitScriptSettings {
	maxNumberOfProblems: number;
}

// Default settings
const defaultSettings: PitScriptSettings = { maxNumberOfProblems: 1000 };
let globalSettings: PitScriptSettings = defaultSettings;

// Cache settings for all open documents
const documentSettings: Map<string, Thenable<PitScriptSettings>> = new Map();

connection.onDidChangeConfiguration(change => {
	if (hasConfigurationCapability) {
		// Reset all cached document settings
		documentSettings.clear();
	} else {
		globalSettings = <PitScriptSettings>(
			(change.settings.PitScriptLanguageServer || defaultSettings)
		);
	}

	// Revalidate all open text documents
	documents.all().forEach(validateTextDocument);
});

function getDocumentSettings(resource: string): Thenable<PitScriptSettings> {
	if (!hasConfigurationCapability) {
		return Promise.resolve(globalSettings);
	}
	let result = documentSettings.get(resource);
	if (!result) {
		result = connection.workspace.getConfiguration({
			scopeUri: resource,
			section: 'PitScriptLanguageServer'
		});
		documentSettings.set(resource, result);
	}
	return result;
}

// Only keep settings for open documents
documents.onDidClose(e => {
	documentSettings.delete(e.document.uri);
});

// The content of a text document has changed
// This event is emitted when the text document is first opened or when its content changes
documents.onDidChangeContent(change => {
	validateTextDocument(change.document);
});

/**
 * Validate text document using PitScript parser
 * Converts parser errors to LSP diagnostics
 */
async function validateTextDocument(textDocument: TextDocument): Promise<void> {
	// Only validate PitScript files (.pit, .pitscript) or files with pitscript language ID
	const uri = textDocument.uri;
	const isPitScriptFile = uri.endsWith('.pit') || uri.endsWith('.pitscript');
	const isPitScriptLanguage = textDocument.languageId === 'pitscript';
	
	if (!isPitScriptFile && !isPitScriptLanguage) {
		// Clear diagnostics for non-PitScript files
		connection.sendDiagnostics({ uri: textDocument.uri, diagnostics: [] });
		return;
	}

	const settings = await getDocumentSettings(textDocument.uri) || defaultSettings;
	const text = textDocument.getText();

	// Parse the source code using our parser
	const parsedResult = parseSourceCode(text);

	const diagnostics: Diagnostic[] = [];

	// Convert parser errors to LSP diagnostics
	parsedResult.errors.forEach((error: { message: string; start: number; end: number; severity: 'error' | 'warning' }) => {
		const severity =
			error.severity === 'error'
				? DiagnosticSeverity.Error
				: DiagnosticSeverity.Warning;

		const diagnostic: Diagnostic = {
			severity: severity,
			range: {
				start: textDocument.positionAt(error.start),
				end: textDocument.positionAt(error.end),
			},
			message: error.message,
			source: 'PitScript',
		};

		diagnostics.push(diagnostic);
	});

	// Limit number of problems
	const limitedDiagnostics = diagnostics.slice(0, settings.maxNumberOfProblems);

	// Send the computed diagnostics to VS Code
	connection.sendDiagnostics({ uri: textDocument.uri, diagnostics: limitedDiagnostics });
}

connection.onDidChangeWatchedFiles(_change => {
	// Monitored files have changed in VS Code
	connection.console.log('We received a file change event');
});

/**
 * Provide code completion items
 * Returns:
 * - Declared variables
 * - Keywords (if, while, for, function)
 * - Type keywords (int, string, boolean)
 */
connection.onCompletion(
	(textDocumentPosition: TextDocumentPositionParams): CompletionItem[] => {
		const document = documents.get(textDocumentPosition.textDocument.uri);
		if (!document) {
			return [];
		}

		// Only provide completions for PitScript files
		const uri = document.uri;
		const isPitScriptFile = uri.endsWith('.pit') || uri.endsWith('.pitscript');
		const isPitScriptLanguage = document.languageId === 'pitscript';
		
		if (!isPitScriptFile && !isPitScriptLanguage) {
			return [];
		}

		const text = document.getText();
		const parsedResult = parseSourceCode(text);

		const completionItems: CompletionItem[] = [];

		// Add variable completions
		parsedResult.variables.forEach((type: string, name: string) => {
			completionItems.push({
				label: name,
				kind: CompletionItemKind.Variable,
				detail: `${type} ${name}`,
				documentation: `Variable of type ${type}`
			});
		});

		// Add function completions
		parsedResult.functionDeclarations.forEach((func: { parameters: string[]; returnType: string }, name: string) => {
			completionItems.push({
				label: name,
				kind: CompletionItemKind.Function,
				detail: `function ${name}(${func.parameters.join(', ')}): ${func.returnType}`,
				documentation: `Function with ${func.parameters.length} parameter(s)`
			});
		});

		// Add keyword snippets
		completionItems.push({
			label: 'sector',
			kind: CompletionItemKind.Snippet,
			detail: 'Sector statement (if)',
			insertText: 'sector (${1:condition}) {\n\t$0\n}',
			insertTextFormat: 2, // Snippet format
			documentation: 'Create a conditional sector statement'
		});

		completionItems.push({
			label: 'sectoralternate',
			kind: CompletionItemKind.Snippet,
			detail: 'Sector-alternate statement (if-else)',
			insertText: 'sector (${1:condition}) {\n\t${2}\n} alternate {\n\t${3}\n}',
			insertTextFormat: 2,
			documentation: 'Create a conditional sector with alternate strategy'
		});

		completionItems.push({
			label: 'stint',
			kind: CompletionItemKind.Snippet,
			detail: 'Stint loop (while)',
			insertText: 'stint (${1:condition}) {\n\t$0\n}',
			insertTextFormat: 2,
			documentation: 'Create a racing stint loop'
		});

		completionItems.push({
			label: 'lap',
			kind: CompletionItemKind.Snippet,
			detail: 'Lap loop (for)',
		insertText: 'lap (${1:pace i}; ${2:i}; ${3:i = i + 1}) {\n\t$0\n}',
		insertTextFormat: 2,
		documentation: 'Create a lap loop'
	});

	completionItems.push({
		label: 'pit',
		kind: CompletionItemKind.Snippet,
		detail: 'Pit stop function (function)',
		insertText: 'pit ${1:name}(${2:param}: ${3:type}): ${4:returnType} {\n\t$0\n}',
		insertTextFormat: 2,
		documentation: 'Create a pit stop function'
	});

	// Add type keywords
		['pace', 'radio', 'flag'].forEach(type => {
			completionItems.push({
				label: type,
				kind: CompletionItemKind.Keyword,
				detail: `${type} type`,
				documentation: `Declare a variable of type ${type}`
			});
		});

		return completionItems;
	}
);

/**
 * Provide additional information for the item selected in the completion list
 */
connection.onCompletionResolve(
	(item: CompletionItem): CompletionItem => {
		// Could add more documentation here if needed
		return item;
	}
);

// Make the text document manager listen on the connection
documents.listen(connection);

// Listen on the connection
connection.listen();
  

