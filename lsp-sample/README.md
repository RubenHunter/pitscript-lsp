# PitScript Language Server Extension

Minimal run guide. All explanations and language details are documented in the repository root `README.md`.

## Install Pre-built Extension (VSIX)

If you have a `.vsix` file:

1. Open VS Code
2. Go to Extensions view (Ctrl+Shift+X)
3. Click the "..." menu → "Install from VSIX..."
4. Select `lsp-sample-1.0.0.vsix`
5. Reload VS Code
6. Open or create a `.pit` file to activate the extension

The VSIX is self-contained and works on any computer without needing to build from source.

## Build VSIX from Source

### To create the `.vsix` package yourself (start from **repository root** in powershell):

1. **Install dependencies**:
   ```bash
   npm.cmd install
   ```

2. **Build the parser**:
   ```bash
   cd ts-template-package
   npm.cmd run build
   cd ..
   ```

3. **Prepare parser for packaging**:
   ```powershell
   cd lsp-sample\server
   Remove-Item -Recurse -Force node_modules\rubenscript-parser
   Copy-Item -Recurse ..\..\ts-template-package node_modules\rubenscript-parser
   cd node_modules\rubenscript-parser
   npm.cmd install --omit=dev
   cd ..\..\..\..
   ```

4. **Package extension**:
   ```bash
   cd lsp-sample
   npx.cmd vsce package --allow-star-activation
   ```

Output: `lsp-sample-1.0.0.vsix` in the `lsp-sample` folder.

## Run (Development)

### 1. Install dependencies
```bash
cd lsp-sample
npm install
```

### 2. Compile client and server
```bash
npm run compile
```

### 3. Launch Extension Development Host
1. Open this folder in VS Code
2. Press F5 (Run and Debug → "Launch Client")
3. Open a `.pit` file or set language mode to `PitScript`

### Notes
- Live diagnostics and completion appear automatically while editing.
- For details on features, diagnostics, grammar, and screenshots, see the root `README.md`.
4. **Save the file** (Ctrl+S)
5. **Check for errors**:
   - Red squiggle under `age = "wrong type"`
   - Open Problems panel (Ctrl+Shift+M) to see error message

### 6. Test Code Completion

Type `sector` and press Tab - should expand to:
```javascript
sector (condition) {
    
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
   - Calls the parser (`PitScript-parser` package)
   - Converts parser errors to diagnostics
   - Sends back errors and warnings to client

3. **Parser** (`ts-template-package`):
   - Tokenizes and parses PitScript code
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

## To See All Features Provided Go To Root README.md

## Troubleshooting

**Extension doesn't start:**
- Make sure you ran `npm install` and `npm run compile`
- Check the Output panel (Ctrl+Shift+U) → select "PitScript Language Server"
- Look for error messages

**No errors showing:**
- Make sure file is in "PitScript" language mode
- Save the file (Ctrl+S) - diagnostics run on save

**Autocomplete doesn't work:**
- Trigger manually with Ctrl+Space
- Make sure you're in the Extension Development Host window
