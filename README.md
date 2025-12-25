# RubenScript Language - VS Code Extension

**Author:** Ruben

A custom scripting language with VS Code Language Server integration. This project demonstrates building a complete language with lexer, parser, semantic analysis, and IDE features (diagnostics, code completion).

## Project Structure

```
ruben.moons.1/
├─ ts-template-package/          # Parser and compiler
│  ├─ src/ts/                    # TypeScript source
│  │  ├─ gen/                    # ANTLR-generated files
│  │  │  ├─ RubenScriptLexer.ts     # Generated: tokenizer
│  │  │  ├─ RubenScriptParser.ts    # Generated: syntax parser
│  │  │  ├─ RubenScriptVisitor.ts   # Generated: base visitor
│  │  │  └─ RubenScriptListener.ts  # Generated: listener
│  │  ├─ CustomVisitor.ts        # Semantic analysis (type checking)
│  │  └─ index.ts                # Export parseSourceCode() function
│  ├─ test/                      # Parser unit tests
│  │  └─ index.test.ts           # Test file for grammar and semantics
│  ├─ RubenScript.g4             # ANTLR4 grammar definition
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

2. **Grammar File** (`RubenScript.g4`):
   - Defines the syntax of :
   - Converts grammar into TypeScript lexer and parser
   - Creates `RubenScriptLexer.ts` and `RubenScriptParser.ts`
   - Run: `npm run antlr` (requires ANTLR jar file)

4. **Build the parser**:
   ```bash
   npm run build
   ```
   This compiles TypeScript to JavaScripts)

3. **Generate ANTLR Files** (coming next):
   - Converts grammar into TypeScript lexer and parser
   - Creates `RubenScriptLexer.ts` and `RubenScriptParser.ts`

## RubenScript Language Features

- **Variable declarations**: `int`, `string`, `boolean` types
- **Functions**: with parameters and return types
- **Control flow**: if/else, while loops, for loops
- **Expressions**: arithmetic and comparison operators
- **Function calls**: with arguments

## Semantic Analysis

RubenScript performs two types of semantic checks to catch common programming mistakes:

### 1. Type Mismatch Detection (Error ❌)
Variables have types (`int`, `string`, `boolean`). The compiler checks that you only assign values of the correct type:

**Example:**
```javascript
int age;
age = "twenty";  // ❌ ERROR: Type mismatch - cannot assign string to int variable
```

The error message will say: *"Type mismatch - cannot assign string to int variable 'age'"*

### 2. Unused Variable Detection (Warning ⚠️)
If you declare a variable but never use it anywhere in your code, you get a warning:

**Example:**
```javascript
int unusedValue;     // ⚠️ WARNING: Variable "unusedValue" is declared but never used
int count;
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

1. **Grammar Tests** - Check if code parses correctly:
   - Variable declarations: `int x; string name;`
   - Function declarations with parameters
   - If/else statements, while loops, for loops
   - Function calls with arguments

2. **Semantic Error Tests** - Check if errors are detected:
   - Type mismatches (assigning wrong type to variable)
   - Using undeclared variables
   
3. **Semantic Warning Tests** - Check if warnings work:
   - Unused variables get flagged
   - Variables used in conditions are not flagged

**Example Test:**
```typescript
test('should detect type mismatch', () => {
  const code = `
    int number;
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
