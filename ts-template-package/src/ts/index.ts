import * as antlr from 'antlr4';
import RubenScriptLexer from './gen/RubenScriptLexer';
import RubenScriptParser from './gen/RubenScriptParser';
import CustomVisitor from './CustomVisitor';

/**
 * Result structure returned by parseSourceCode
 */
type ParsedResult = {
    variables: Map<string, string>;
    functionDeclarations: Map<string, { parameters: string[]; returnType: string }>;
    errors: { message: string; start: number; end: number; severity: 'error' | 'warning' }[];
    functionCalls: Map<string, string[]>;
    ast: object;
};

/**
 * Parse RubenScript source code
 * 
 * @param input - Source code string
 * @returns ParsedResult with AST, variables, functions, and errors
 */
function parseSourceCode(input: string): ParsedResult {
    // Create ANTLR input stream from source code
    const chars = new antlr.CharStream(input);
    
    // Tokenize input
    const lexer = new RubenScriptLexer(chars);
    const tokens = new antlr.CommonTokenStream(lexer);
    
    // Parse tokens into AST
    const parser = new RubenScriptParser(tokens);
    const context = parser.program();
    
    // Semantic analysis with custom visitor
    const visitor = new CustomVisitor();
    const ast = visitor.visit(context);
    
    // Check for unused variables (semantic warning)
    visitor.checkUnusedVariables();

    return {
        variables: visitor.getKnownVariables(),
        functionDeclarations: visitor.getKnownFunctions(),
        errors: visitor.getErrors(),
        functionCalls: visitor.getKnownFunctionCalls(),
        ast: ast
    };
}

export { parseSourceCode, ParsedResult };
