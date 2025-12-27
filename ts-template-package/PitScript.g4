grammar PitScript;

// ============= LEXER RULES (Terminals) =============

// Keywords
PIT      : 'pit' ;
SECTOR   : 'sector' ;
ALTERNATE: 'alternate' ;
STINT    : 'stint' ;
LAP      : 'lap' ;
BOXBOX   : 'boxbox' ;

// Types
PACE_TYPE   : 'pace' ;
RADIO_TYPE  : 'radio' ;
FLAG_TYPE   : 'flag' ;

// Literals
INT      : [0-9]+ ;
STRING   : '"' .*? '"' ;
BOOLEAN  : 'green' | 'red' ;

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
    : PACE_TYPE
    | RADIO_TYPE
    | FLAG_TYPE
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
    : PIT ID LPAREN parameterList? RPAREN (COLON type)? LBRACE statement* RBRACE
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
    : SECTOR LPAREN condition RPAREN LBRACE statement* RBRACE (ALTERNATE LBRACE statement* RBRACE)?
    ;

condition
    : expression
    ;

whileStatement
    : STINT LPAREN condition RPAREN LBRACE statement* RBRACE
    ;

forStatement
    : LAP LPAREN variableDeclaration? condition? SEMI assignment? RPAREN LBRACE statement* RBRACE
    ;

returnStatement
    : BOXBOX expression? SEMI
    ;
