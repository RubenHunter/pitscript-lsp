# RubenScript Language Server Extension

This is the VS Code extension for RubenScript. It provides IDE features like error checking and code completion using a Language Server Protocol (LSP) implementation.

## What Does This Do?

When you write RubenScript code in VS Code, this extension:
- **Shows errors** when you make mistakes (like assigning wrong types)
- **Shows warnings** for unused variables
- **Suggests code completions** when you type (variables, keywords, snippets)

## Project Structure

```
lsp-sample/
├─ client/              # VS Code extension (runs in VS Code)
│  ├─ src/
│  │  └─ extension.ts   # Extension entry point
│  └─ package.json
│
├─ server/              # Language server (analyzes your code)
│  ├─ src/
│  │  └─ server.ts      # Server implementation
│  └─ package.json
│
├─ .vscode/             # VS Code debug configuration
│  ├─ launch.json       # Debug settings
│  └─ tasks.json        # Build tasks
│
└─ package.json         # Main extension manifest
```

## How to Run the Extension (Development)

### 1. Install Dependencies

```bash
cd lsp-sample
npm install
```

This will automatically install dependencies for both client and server.

### 2. Build the Project

```bash
npm run compile
```

This compiles both the client and server TypeScript code.

### 3. Open in VS Code

Open the `lsp-sample` folder in VS Code:

```bash
code .
```

### 4. Launch the Extension

1. Press **Ctrl+Shift+D** (open Run and Debug panel)
2. Select **"Launch Client"** from the dropdown
3. Press **F5** (or click the green play button)

This opens a new **Extension Development Host** window where your extension is active.

### 5. Test the Extension

In the Extension Development Host window:

1. **Create a new file** (Ctrl+N)
2. **Change language to Plain Text** (click language indicator in bottom-right, select "Plain Text")
3. **Write RubenScript code**:
   ```javascript
   int age;
   string name;
   
   age = "wrong type";
   name = "Ruben";
   ```
4. **Save the file** (Ctrl+S)
5. **Check for errors**:
   - Red squiggle under `age = "wrong type"`
   - Open Problems panel (Ctrl+Shift+M) to see error message

### 6. Test Code Completion

Type `if` and press Tab - should expand to:
```javascript
if (condition) {
    
}
```

Type variable names like `age` or `name` - they appear in autocomplete!

## How It Works

1. **Client** (`extension.ts`):
   - Starts when you open a plaintext file
   - Launches the language server in a separate process
   - Sends document changes to the server

2. **Server** (`server.ts`):
   - Receives document content from client
   - Calls the parser (`rubenscript-parser` package)
   - Converts parser errors to diagnostics
   - Sends back errors and warnings to client

3. **Parser** (`ts-template-package`):
   - Tokenizes and parses RubenScript code
   - Performs semantic analysis (type checking, unused variables)
   - Returns errors and metadata to server

## Debugging

### Debug the Client
- Set breakpoints in `client/src/extension.ts`
- Press F5 to launch
- Breakpoints will hit when extension activates

### Debug the Server
1. Launch the client (F5)
2. In original window: **Run and Debug** → Select **"Attach to Server"**
3. Press F5 again
4. Set breakpoints in `server/src/server.ts`
5. Save a file in Extension Development Host to trigger server code

## Features Provided

### Diagnostics (Errors & Warnings)

**Error: Type Mismatch**
```javascript
int number;
number = "text";  // ❌ Error: Type mismatch - cannot assign string to int
```

**Warning: Unused Variable**
```javascript
int unused;       // ⚠️ Warning: Variable "unused" is declared but never used
int used;
used = 5;         // ✅ No warning
```

### Code Completion

- **Variables**: Type `age` → see declared variables
- **Keywords**: Type `int`, `string`, `boolean`
- **Snippets**: Type `if`, `while`, `for`, `function` → expands to template
- **Functions**: See declared function names

## Troubleshooting

**Extension doesn't start:**
- Make sure you ran `npm install` and `npm run compile`
- Check the Output panel (Ctrl+Shift+U) → select "RubenScript Language Server"
- Look for error messages

**No errors showing:**
- Make sure file is in "Plain Text" language mode
- Save the file (Ctrl+S) - diagnostics run on save

**Autocomplete doesn't work:**
- Trigger manually with Ctrl+Space
- Make sure you're in the Extension Development Host window

## Building for Production

To package the extension as a `.vsix` file:

```bash
npm install -g vsce
vsce package
```

This creates a `.vsix` file you can install in any VS Code instance.

## Assignment Requirements Met

✅ **Diagnostics**: Type mismatch errors + unused variable warnings  
✅ **Code Completion**: Variables, keywords, snippets  
✅ **ANTLR Parser**: Full lexer/parser with semantic analysis  
✅ **LSP Implementation**: Client-server architecture  
✅ **Tests**: Parser unit tests + potential E2E tests  
