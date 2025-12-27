import PitScriptVisitor from './gen/PitScriptVisitor';
import {
    VariableDeclarationContext,
    AssignmentContext,
    FunctionDeclarationContext,
    FunctionCallContext,
    IfStatementContext,
    WhileStatementContext,
    ForStatementContext,
    ExpressionContext,
    PrimaryContext
} from './gen/PitScriptParser';

/**
 * CustomVisitor implements semantic analysis for PitScript
 * 
 * Semantic Diagnostics:
 * 1. ERROR: Type mismatch - assigning wrong type to variable
 * 2. WARNING: Unused variables - declared but never used
 */
export default class CustomVisitor extends PitScriptVisitor<object> {
    // Track declared variables with their types
    private readonly _knownVariables: Map<string, string> = new Map();
    
    // Track variable usage (for unused variable warnings)
    private readonly _variableUsage: Map<string, boolean> = new Map();
    
    // Track variable declaration positions (for unused variable warnings)
    private readonly _variablePositions: Map<string, { start: number; end: number }> = new Map();
    
    // Track declared functions
    private readonly _knownFunctions: Map<string, { parameters: string[]; returnType: string }> = new Map();
    
    // Collect errors and warnings
    private readonly _errors: { message: string; start: number; end: number; severity: 'error' | 'warning' }[] = [];
    
    // Track function calls for completion
    private readonly _knownFunctionCalls: Map<string, string[]> = new Map();

    /**
     * Visit variable declaration: int x; string name; boolean flag;
     */
    visitVariableDeclaration = (ctx: VariableDeclarationContext): object => {
        const type = ctx.type_()?.getText() || '';
        const name = ctx.ID()?.getText() || '';

        if (type && name) {
            this._knownVariables.set(name, type);
            this._variableUsage.set(name, false); // Initially unused
            // Store declaration position for unused variable warnings
            this._variablePositions.set(name, {
                start: ctx.start.start,
                end: ctx.stop?.stop || ctx.start.stop
            });
        }

        return {
            type: 'VariableDeclaration',
            variableType: type,
            variableName: name
        };
    };

    /**
     * Visit assignment: x = 5; name = "Ruben";
     * 
     * SEMANTIC ERROR: Type mismatch
     * - Check if assigned value type matches variable declaration type
     */
    visitAssignment = (ctx: AssignmentContext): object => {
        const variableName = ctx.ID()?.getText() || '';
        const expression = ctx.expression();
        const expressionText = expression?.getText() || '';

        // Check if variable exists
        if (!this._knownVariables.has(variableName)) {
            this._errors.push({
                message: `Error: Variable "${variableName}" is not declared.`,
                start: ctx.start.start,
                end: ctx.stop?.stop || ctx.start.start,
                severity: 'error'
            });
        } else {
            // TYPE MISMATCH CHECK (Ruben's unique semantic error)
            const declaredType = this._knownVariables.get(variableName);
            const assignedType = this.inferExpressionType(expression);

            if (declaredType && assignedType && declaredType !== assignedType) {
                this._errors.push({
                    message: `Error: Type mismatch - cannot assign ${assignedType} to ${declaredType} variable "${variableName}".`,
                    start: ctx.start.start,
                    end: ctx.stop?.stop || ctx.start.start,
                    severity: 'error'
                });
            }

            // Mark variable as used
            this._variableUsage.set(variableName, true);
        }

        return {
            type: 'Assignment',
            variableName: variableName,
            value: expressionText
        };
    };

    /**
     * Infer type from expression for type checking
     */
    private inferExpressionType(expr: ExpressionContext | null): string | null {
        if (!expr) return null;

        const text = expr.getText();

        // Check if it's a string literal
        if (text.startsWith('"') && text.endsWith('"')) {
            return 'radio';
        }

        // Check if it's a boolean literal
        if (text === 'green' || text === 'red') {
            return 'flag';
        }

        // Check if it's an integer literal
        if (/^\d+$/.test(text)) {
            return 'pace';
        }

        // Check if it's a variable reference
        if (this._knownVariables.has(text)) {
            return this._knownVariables.get(text) || null;
        }

        // For complex expressions (arithmetic, function calls), infer from context
        // This is simplified - a full implementation would recursively analyze the expression tree
        const primary = expr.primary();
        if (primary) {
            return this.inferPrimaryType(primary);
        }

        return null;
    }

    /**
     * Infer type from primary expression
     */
    private inferPrimaryType(primary: PrimaryContext): string | null {
        const text = primary.getText();

        if (primary.INT()) return 'pace';
        if (primary.STRING()) return 'radio';
        if (primary.BOOLEAN()) return 'flag';
        if (primary.ID()) {
            const varName = primary.ID()!.getText();
            return this._knownVariables.get(varName) || null;
        }

        return null;
    }

    /**
     * Visit function declaration
     */
    visitFunctionDeclaration = (ctx: FunctionDeclarationContext): object => {
        const name = ctx.ID()?.getText() || '';
        const parameterListCtx = ctx.parameterList();
        
        const parameters = parameterListCtx
            ? parameterListCtx.parameter_list().map(paramCtx => paramCtx.ID().getText())
            : [];

        const returnType = ctx.type_()?.getText() || 'void';

        if (name) {
            this._knownFunctions.set(name, { parameters, returnType });
        }

        const statements = ctx.statement_list().map(stmt => this.visit(stmt));

        return {
            type: 'FunctionDeclaration',
            functionName: name,
            parameters: parameters,
            returnType: returnType,
            body: statements
        };
    };

    /**
     * Visit function call: print(x); calculate(5, 10);
     */
    visitFunctionCall = (ctx: FunctionCallContext): object => {
        const functionName = ctx.ID()?.getText() || '';
        const argumentListCtx = ctx.argumentList();
        
        const args = argumentListCtx && argumentListCtx.children
            ? argumentListCtx.children
                .filter((_, idx) => idx % 2 === 0) // Skip commas
                .map(argCtx => argCtx.getText())
            : [];

        if (functionName) {
            this._knownFunctionCalls.set(functionName, args);
        }

        // Mark variables used in function call arguments as used
        args.forEach(arg => {
            if (this._knownVariables.has(arg)) {
                this._variableUsage.set(arg, true);
            }
        });

        return {
            type: 'FunctionCall',
            functionName: functionName,
            arguments: args
        };
    };

    /**
     * Visit if statement
     */
    visitIfStatement = (ctx: IfStatementContext): object => {
        const condition = ctx.condition()?.getText() || '';
        
        // Mark variables in condition as used
        if (this._knownVariables.has(condition)) {
            this._variableUsage.set(condition, true);
        }

        const thenBlock = ctx.statement(0) ? [this.visit(ctx.statement(0))] : [];
        const elseBlock = ctx.statement(1) ? [this.visit(ctx.statement(1))] : [];

        return {
            type: 'IfStatement',
            condition: condition,
            thenBlock: thenBlock,
            elseBlock: elseBlock
        };
    };

    /**
     * Visit while statement
     */
    visitWhileStatement = (ctx: WhileStatementContext): object => {
        const condition = ctx.condition()?.getText() || '';
        
        // Mark variables in condition as used
        if (this._knownVariables.has(condition)) {
            this._variableUsage.set(condition, true);
        }

        const body = ctx.statement_list().map(stmt => this.visit(stmt));

        return {
            type: 'WhileStatement',
            condition: condition,
            body: body
        };
    };

    /**
     * Visit for statement
     */
    visitForStatement = (ctx: ForStatementContext): object => {
        const init = ctx.variableDeclaration() ? this.visit(ctx.variableDeclaration()!) : null;
        const condition = ctx.condition()?.getText() || '';
        const update = ctx.assignment() ? this.visit(ctx.assignment()!) : null;
        const body = ctx.statement_list().map(stmt => this.visit(stmt));

        return {
            type: 'ForStatement',
            init: init,
            condition: condition,
            update: update,
            body: body
        };
    };

    /**
     * After visiting entire program, check for unused variables
     * SEMANTIC WARNING: Unused variables
     */
    checkUnusedVariables(): void {
        this._variableUsage.forEach((used, varName) => {
            if (!used) {
                const position = this._variablePositions.get(varName);
                this._errors.push({
                    message: `Warning: Variable "${varName}" is declared but never used.`,
                    start: position?.start || 0,
                    end: position?.end || 0,
                    severity: 'warning'
                });
            }
        });
    }

    // Getters for LSP server to access
    getKnownVariables(): Map<string, string> {
        return this._knownVariables;
    }

    getKnownFunctions(): Map<string, { parameters: string[]; returnType: string }> {
        return this._knownFunctions;
    }

    getErrors(): { message: string; start: number; end: number; severity: 'error' | 'warning' }[] {
        return this._errors;
    }

    getKnownFunctionCalls(): Map<string, string[]> {
        return this._knownFunctionCalls;
    }
}
