# RubenScript Language - VS Code Extension

**Author:** Ruben

A custom scripting language with VS Code Language Server integration. This project demonstrates building a complete language with lexer, parser, semantic analysis, and IDE features (diagnostics, code completion).

## Project Structure

```
ruben.moons.1/
├─ ts-template-package/      # Parser and compiler
│  ├─ src/ts/                # TypeScript source
│  │  ├─ RubenScriptLexer.ts  # Generated: tokenizer
│  │  ├─ RubenScriptParser.ts # Generated: syntax parser
│  │  ├─ CustomVisitor.ts     # Semantic analysis
│  │  └─ index.ts             # Export parseSourceCode()
│  ├─ test/                   # Parser unit tests
│  ├─ RubenScript.g4          # ANTLR4 grammar definition
│  └─ package.json
│
└─ lsp-sample/               # VS Code extension (coming next)
   ├─ client/                # VS Code client
   ├─ server/                # Language server
   └─ .vscode/               # Debug configurations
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
   - Defines the syntax of RubenScript language
   - Contains lexer rules (tokens like INT, STRING, IDENTIFIER)
   - Contains parser rules (statements, expressions, functions)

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

*Documentation in progress...*

## Code Completion

*Documentation in progress...*

## Testing

*Documentation in progress...*
