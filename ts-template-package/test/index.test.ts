const { parseSourceCode } = require('../src/ts/index');

/**
 * Test suite lap PitScript parser
 * 
 * Tests:
 * - Correct AST generation lap language constructs
 * - Syntax error detection
 * - Semantic analysis (type mismatch, unused variables)
 */

// ==================== AST GENERATION TESTS ====================

test('should correctly parse variable declarations', (): void => {
    const sourceCode = `
    pace number;
    radio name;
    flag active;
    `;

    const result = parseSourceCode(sourceCode);
    const expectedAst = [
        [{ type: 'VariableDeclaration', variableType: 'pace', variableName: 'number' }],
        [{ type: 'VariableDeclaration', variableType: 'radio', variableName: 'name' }],
        [{ type: 'VariableDeclaration', variableType: 'flag', variableName: 'active' }]
    ];

    expect(result.ast).toEqual(expectedAst);
    expect(result.variables.size).toBe(3);
    expect(result.variables.get('number')).toBe('pace');
    expect(result.variables.get('name')).toBe('radio');
    expect(result.variables.get('active')).toBe('flag');
});

test('should correctly parse assignments', (): void => {
    const sourceCode = `
    pace x;
    radio message;
    
    x = 42;
    message = "Hello";
    `;

    const result = parseSourceCode(sourceCode);
    const expectedAst = [
        [{ type: 'VariableDeclaration', variableType: 'pace', variableName: 'x' }],
        [{ type: 'VariableDeclaration', variableType: 'radio', variableName: 'message' }],
        [{ type: 'Assignment', variableName: 'x', value: '42' }],
        [{ type: 'Assignment', variableName: 'message', value: '"Hello"' }]
    ];

    expect(result.ast).toEqual(expectedAst);
});

test('should correctly parse pit declarations', (): void => {
    const sourceCode = `
    pit greet(name: string): radio {
        radio greeting;
        greeting = "Hello";
    }
    `;

    const result = parseSourceCode(sourceCode);
    expect(result.ast).toEqual([
        [{
            type: 'FunctionDeclaration',
            functionName: 'greet',
            parameters: ['name'],
            returnType: 'radio',
            body: [
                [{ type: 'VariableDeclaration', variableName: 'greeting', variableType: 'radio' }],
                [{ type: 'Assignment', variableName: 'greeting', value: '"Hello"' }]
            ]
        }]
    ]);
    
    expect(result.functionDeclarations.size).toBe(1);
    expect(result.functionDeclarations.get('greet')).toEqual({
        parameters: ['name'],
        returnType: 'radio'
    });
});

test('should correctly parse pit calls', (): void => {
    const sourceCode = `
    pit print(text: string) {
        pace dummy;
    }
    
    print("test");
    `;

    const result = parseSourceCode(sourceCode);
    expect(result.functionCalls.has('print')).toBe(true);
    expect(result.functionCalls.get('print')).toEqual(['"test"']);
});

test('should correctly parse sector statements', (): void => {
    const sourceCode = `
    flag isActive;
    pace x;
    
    sector (isActive) {
        x = 1;
    } alternate {
        x = 2;
    }
    `;

    const result = parseSourceCode(sourceCode);
    const ifStatement = (result.ast as any)[2][0];
    
    expect(ifStatement.type).toBe('IfStatement');
    expect(ifStatement.condition).toBe('isActive');
    expect(ifStatement.thenBlock).toBeDefined();
    expect(ifStatement.elseBlock).toBeDefined();
});

test('should correctly parse stint loops', (): void => {
    const sourceCode = `
    flag running;
    pace counter;
    
    stint (running) {
        counter = 1;
    }
    `;

    const result = parseSourceCode(sourceCode);
    const whileStatement = (result.ast as any)[2][0];
    
    expect(whileStatement.type).toBe('WhileStatement');
    expect(whileStatement.condition).toBe('running');
    expect(whileStatement.body).toBeDefined();
});

test('should correctly parse lap loops', (): void => {
    const sourceCode = `
    pace sum;
    
    lap (int i; i; i = 1) {
        sum = 0;
    }
    `;

    const result = parseSourceCode(sourceCode);
    const forStatement = (result.ast as any)[1][0];
    
    expect(forStatement.type).toBe('ForStatement');
    expect(forStatement.init).toBeDefined();
    expect(forStatement.condition).toBeDefined();
    expect(forStatement.update).toBeDefined();
});

// ==================== SEMANTIC ERROR TESTS ====================

test('SEMANTIC ERROR: should detect type mismatch on assignment', (): void => {
    const sourceCode = `
    pace number;
    number = "text";
    `;

    const result = parseSourceCode(sourceCode);
    
    // Should have one error
    expect(result.errors.length).toBeGreaterThan(0);
    
    // Find the type mismatch error
    const typeError = result.errors.find((err: { message: string; severity: string }) => 
        err.message.includes('Type mismatch') && err.severity === 'error'
    );
    
    expect(typeError).toBeDefined();
    expect(typeError?.message).toContain('cannot assign radio to pace');
});

test('SEMANTIC ERROR: should detect multiple type mismatches', (): void => {
    const sourceCode = `
    pace x;
    radio name;
    flag isActive;
    
    x = "wrong";
    name = 123;
    isActive = "also wrong";
    `;

    const result = parseSourceCode(sourceCode);
    
    const typeErrors = result.errors.filter((err: { message: string; severity: string }) => 
        err.message.includes('Type mismatch') && err.severity === 'error'
    );
    
    expect(typeErrors.length).toBe(3);
});

test('SEMANTIC ERROR: should detect undeclared variable usage', (): void => {
    const sourceCode = `
    undeclaredVar = 42;
    `;

    const result = parseSourceCode(sourceCode);
    
    const undeclaredError = result.errors.find((err: { message: string; severity: string }) => 
        err.message.includes('not declared') && err.severity === 'error'
    );
    
    expect(undeclaredError).toBeDefined();
});

// ==================== SEMANTIC WARNING TESTS ====================

test('SEMANTIC WARNING: should detect unused variables', (): void => {
    const sourceCode = `
    pace usedVar;
    pace unusedVar;
    radio anotherUnused;
    
    usedVar = 42;
    `;

    const result = parseSourceCode(sourceCode);
    
    const unusedWarnings = result.errors.filter((err: { message: string; severity: string }) => 
        err.message.includes('never used') && err.severity === 'warning'
    );
    
    expect(unusedWarnings.length).toBe(2);
    expect(unusedWarnings.some((w: { message: string }) => w.message.includes('unusedVar'))).toBe(true);
    expect(unusedWarnings.some((w: { message: string }) => w.message.includes('anotherUnused'))).toBe(true);
});

test('SEMANTIC WARNING: variable used in condition should not trigger warning', (): void => {
    const sourceCode = `
    flag isActive;
    pace x;
    
    sector (flag) {
        x = 1;
    }
    `;

    const result = parseSourceCode(sourceCode);
    
    const flagWarning = result.errors.find((err: { message: string }) => 
        err.message.includes('flag') && err.message.includes('never used')
    );
    
    expect(flagWarning).toBeUndefined();
});

test('SEMANTIC WARNING: variable used in pit call should not trigger warning', (): void => {
    const sourceCode = `
    pace value;
    
    print(value);
    `;

    const result = parseSourceCode(sourceCode);
    
    const valueWarning = result.errors.find((err: { message: string }) => 
        err.message.includes('value') && err.message.includes('never used')
    );
    
    expect(valueWarning).toBeUndefined();
});

// ==================== CORRECT CODE (NO ERRORS) ====================

test('should have no errors lap correct type assignments', (): void => {
    const sourceCode = `
    pace x;
    radio name;
    flag isActive;
    
    x = 42;
    name = "Ruben";
    flag = true;
    `;

    const result = parseSourceCode(sourceCode);
    
    const errors = result.errors.filter((err: { severity: string }) => err.severity === 'error');
    expect(errors.length).toBe(0);
});

test('should have no warnings when all variables are used', (): void => {
    const sourceCode = `
    pace a;
    pace b;
    pace c;
    
    a = 1;
    b = 2;
    c = a;
    `;

    const result = parseSourceCode(sourceCode);
    
    const warnings = result.errors.filter((err: { severity: string }) => err.severity === 'warning');
    expect(warnings.length).toBe(0);
});
