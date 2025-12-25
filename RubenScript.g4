grammar RubenScript;

// ============= LEXER RULES (Terminals) =============

// Keywords
FUNCTION : 'function' ;
IF       : 'if' ;
ELSE     : 'else' ;
WHILE    : 'while' ;
FOR      : 'for' ;
RETURN   : 'return' ;

// Types
INT_TYPE     : 'int' ;
STRING_TYPE  : 'string' ;
BOOLEAN_TYPE : 'boolean' ;

// Literals
INT      : [0-9]+ ;
STRING   : '"' .*? '"' ;
BOOLEAN  : 'true' | 'false' ;

// Identifiers
ID       : [a-zA-Z_][a-zA-Z0-9_]* ;

// Operators
ASSIGN   : '=' ;
PLUS     : '+' ;
MINUS    : '-' ;
TIMES    : '*' ;
DIV      : '/' ;
EQ       : '==' ;
NEQ      : '!=' ;
LT       : '<' ;
GT       : '>' ;
LEQ      : '<=' ;
GEQ      : '>=' ;

// Delimiters
LPAREN   : '(' ;
RPAREN   : ')' ;
LBRACE   : '{' ;
RBRACE   : '}' ;
SEMI     : ';' ;
COMMA    : ',' ;
COLON    : ':' ;

// Whitespace and Comments
WS       : [ \t\r\n]+ -> skip ;
COMMENT  : '//' ~[\r\n]* -> skip ;

// ============= PARSER RULES (Non-terminals) =============

program
    : statement*
    ;

statement
    : variableDeclaration
    | functionDeclaration
    | assignment
    | ifStatement
    | whileStatement
    | forStatement
    | functionCall SEMI
    | returnStatement
    ;

variableDeclaration
    : type ID SEMI
    ;

type
    : INT_TYPE
    | STRING_TYPE
    | BOOLEAN_TYPE
    ;

assignment
    : ID ASSIGN expression SEMI
    ;

expression
    : primary
    | expression op=(PLUS | MINUS) expression
    | expression op=(TIMES | DIV) expression
    | expression op=(EQ | NEQ | LT | GT | LEQ | GEQ) expression
    | LPAREN expression RPAREN
    ;

primary
    : functionCall
    | INT
    | STRING
    | BOOLEAN
    | ID
    ;

functionDeclaration
    : FUNCTION ID LPAREN parameterList? RPAREN (COLON type)? LBRACE statement* RBRACE
    ;

parameterList
    : parameter (COMMA parameter)*
    ;

parameter
    : ID COLON type
    ;

functionCall
    : ID LPAREN argumentList? RPAREN
    ;

argumentList
    : expression (COMMA expression)*
    ;

ifStatement
    : IF LPAREN condition RPAREN LBRACE statement* RBRACE (ELSE LBRACE statement* RBRACE)?
    ;

condition
    : expression
    ;

whileStatement
    : WHILE LPAREN condition RPAREN LBRACE statement* RBRACE
    ;

forStatement
    : FOR LPAREN variableDeclaration? condition? SEMI assignment? RPAREN LBRACE statement* RBRACE
    ;

returnStatement
    : RETURN expression? SEMI
    ;
