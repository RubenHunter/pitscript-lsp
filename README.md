# PitScript Language - VS Code Extension

**Author:** Ruben

A custom scripting language with VS Code Language Server integration. This project demonstrates building a complete language with lexer, parser, semantic analysis, and IDE features (diagnostics, code completion).

## Project Structure

```
ruben.moons.1/
├─ ts-template-package/          # Parser and compiler
│  ├─ src/ts/                    # TypeScript source
│  │  ├─ gen/                    # ANTLR-generated files
│  │  │  ├─ PitScriptLexer.ts     # Generated: tokenizer
│  │  │  ├─ PitScriptParser.ts    # Generated: syntax parser
│  │  │  ├─ PitScriptVisitor.ts   # Generated: base visitor
│  │  │  └─ PitScriptListener.ts  # Generated: listener
│  │  ├─ CustomVisitor.ts        # Semantic analysis (type checking)
│  │  └─ index.ts                # Export parseSourceCode() function
│  ├─ test/                      # Parser unit tests
│  │  └─ index.test.ts           # Test file lap grammar and semantics
│  ├─ PitScript.g4             # ANTLR4 grammar definition
│  └─ package.json
│
└─ lsp-sample/                   # VS Code extension (coming next)
   ├─ client/                    # VS Code client
   ├─ server/                    # Language server
   └─ .vscode/                   # Debug configurations
```

## Getting Started

### Building the Parser Package

The parser is built using **ANTLR4** - a parser generator that reads grammar files and generates lexer/parser code.

**Steps:**

1. **Install dependencies** (from `ts-template-package/` directory):
   ```bash
   cd ts-template-package
   npm install
   ```
   This installs:
   - `antlr4` - ANTLR runtime
   - `jest` - Test framework
   - `typescript` - Build compiler

2. **Grammar File** (`PitScript.g4`):
   - Defines the syntax of :
   - Converts grammar into TypeScript lexer and parser
   - Creates `PitScriptLexer.ts` and `PitScriptParser.ts`
   - Run: `npm run antlr` (requires ANTLR jar file)

4. **Build the parser**:
   ```bash
   npm run build
   ```
   This compiles TypeScript to JavaScripts)

3. **Generate ANTLR Files** (coming next):
   - Converts grammar into TypeScript lexer and parser
   - Creates `PitScriptLexer.ts` and `PitScriptParser.ts`

## PitScript Language Features

- **Variable declarations**: `int`, `string`, `boolean` types
- **Functions**: with parameters and return types
- **Control flow**: if/else, stint loops, lap loops
- **Expressions**: arithmetic and comparison operators
- **pit calls**: with arguments

## Semantic Analysis

PitScript performs two types of semantic checks to catch common programming mistakes:

### 1. Type Mismatch Detection (Error ❌)
Variables have types (`int`, `string`, `boolean`). The compiler checks that you only assign values of the correct type:

**Example:**
```javascript
pace age;
age = "twenty";  // ❌ ERROR: Type mismatch - cannot assign radio to pace variable
```

The error message will say: *"Type mismatch - cannot assign radio to pace variable 'age'"*

### 2. Unused Variable Detection (Warning ⚠️)
If you declare a variable but never use it anywhere in your code, you get a warning:

**Example:**
```javascript
pace unusedValue;     // ⚠️ WARNING: Variable "unusedValue" is declared but never used
pace count;
count = 10;          // ✅ OK - "count" is used in assignment
```

This helps you clean up your code and remove variables you don't need.

## Testing

The parser has automated tests to make sure everything works correctly. Tests are located in `ts-template-package/test/index.test.ts`.

### Running Tests

```bash
cd ts-template-package
npm test
```

### What Gets Tested

1. **Grammar Tests** - Check sector code parses correctly:
   - Variable declarations: `pace x; radio name;`
   - pit declarations with parameters
   - If/else statements, stint loops, lap loops
   - pit calls with arguments

2. **Semantic Error Tests** - Check sector errors are detected:
   - Type mismatches (assigning wrong type to variable)
   - Using undeclared variables
   
3. **Semantic Warning Tests** - Check sector warnings work:
   - Unused variables get flagged
   - Variables used in conditions are not flagged

**Example Test:**
```typescript
test('should detect type mismatch', () => {
  const code = `
    pace number;
    number = "text";  // Wrong type!
  `;
  const result = parseSourceCode(code);
  // Expect an error about type mismatch
  expect(result.errors).toContain(/* type error */);
});
```

When you run `npm test`, you should see all tests pass with green checkmarks ✅.

## Code Completion

*Coming next - will be implemented in the LSP extension*
