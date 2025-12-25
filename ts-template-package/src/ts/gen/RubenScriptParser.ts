// Generated from RubenScript.g4 by ANTLR 4.13.2
// noinspection ES6UnusedImports,JSUnusedGlobalSymbols,JSUnusedLocalSymbols

import {
	ATN,
	ATNDeserializer, DecisionState, DFA, FailedPredicateException,
	RecognitionException, NoViableAltException, BailErrorStrategy,
	Parser, ParserATNSimulator,
	RuleContext, ParserRuleContext, PredictionMode, PredictionContextCache,
	TerminalNode, RuleNode,
	Token, TokenStream,
	Interval, IntervalSet
} from 'antlr4';
import RubenScriptListener from "./RubenScriptListener.js";
import RubenScriptVisitor from "./RubenScriptVisitor.js";

// for running tests with parameters, TODO: discuss strategy for typed parameters in CI
// eslint-disable-next-line no-unused-vars
type int = number;

export default class RubenScriptParser extends Parser {
	public static readonly FUNCTION = 1;
	public static readonly IF = 2;
	public static readonly ELSE = 3;
	public static readonly WHILE = 4;
	public static readonly FOR = 5;
	public static readonly RETURN = 6;
	public static readonly INT_TYPE = 7;
	public static readonly STRING_TYPE = 8;
	public static readonly BOOLEAN_TYPE = 9;
	public static readonly INT = 10;
	public static readonly STRING = 11;
	public static readonly BOOLEAN = 12;
	public static readonly ID = 13;
	public static readonly ASSIGN = 14;
	public static readonly PLUS = 15;
	public static readonly MINUS = 16;
	public static readonly TIMES = 17;
	public static readonly DIV = 18;
	public static readonly EQ = 19;
	public static readonly NEQ = 20;
	public static readonly LT = 21;
	public static readonly GT = 22;
	public static readonly LEQ = 23;
	public static readonly GEQ = 24;
	public static readonly LPAREN = 25;
	public static readonly RPAREN = 26;
	public static readonly LBRACE = 27;
	public static readonly RBRACE = 28;
	public static readonly SEMI = 29;
	public static readonly COMMA = 30;
	public static readonly COLON = 31;
	public static readonly WS = 32;
	public static readonly COMMENT = 33;
	public static override readonly EOF = Token.EOF;
	public static readonly RULE_program = 0;
	public static readonly RULE_statement = 1;
	public static readonly RULE_variableDeclaration = 2;
	public static readonly RULE_type = 3;
	public static readonly RULE_assignment = 4;
	public static readonly RULE_expression = 5;
	public static readonly RULE_primary = 6;
	public static readonly RULE_functionDeclaration = 7;
	public static readonly RULE_parameterList = 8;
	public static readonly RULE_parameter = 9;
	public static readonly RULE_functionCall = 10;
	public static readonly RULE_argumentList = 11;
	public static readonly RULE_ifStatement = 12;
	public static readonly RULE_condition = 13;
	public static readonly RULE_whileStatement = 14;
	public static readonly RULE_forStatement = 15;
	public static readonly RULE_returnStatement = 16;
	public static readonly literalNames: (string | null)[] = [ null, "'function'", 
                                                            "'if'", "'else'", 
                                                            "'while'", "'for'", 
                                                            "'return'", 
                                                            "'int'", "'string'", 
                                                            "'boolean'", 
                                                            null, null, 
                                                            null, null, 
                                                            "'='", "'+'", 
                                                            "'-'", "'*'", 
                                                            "'/'", "'=='", 
                                                            "'!='", "'<'", 
                                                            "'>'", "'<='", 
                                                            "'>='", "'('", 
                                                            "')'", "'{'", 
                                                            "'}'", "';'", 
                                                            "','", "':'" ];
	public static readonly symbolicNames: (string | null)[] = [ null, "FUNCTION", 
                                                             "IF", "ELSE", 
                                                             "WHILE", "FOR", 
                                                             "RETURN", "INT_TYPE", 
                                                             "STRING_TYPE", 
                                                             "BOOLEAN_TYPE", 
                                                             "INT", "STRING", 
                                                             "BOOLEAN", 
                                                             "ID", "ASSIGN", 
                                                             "PLUS", "MINUS", 
                                                             "TIMES", "DIV", 
                                                             "EQ", "NEQ", 
                                                             "LT", "GT", 
                                                             "LEQ", "GEQ", 
                                                             "LPAREN", "RPAREN", 
                                                             "LBRACE", "RBRACE", 
                                                             "SEMI", "COMMA", 
                                                             "COLON", "WS", 
                                                             "COMMENT" ];
	// tslint:disable:no-trailing-whitespace
	public static readonly ruleNames: string[] = [
		"program", "statement", "variableDeclaration", "type", "assignment", "expression", 
		"primary", "functionDeclaration", "parameterList", "parameter", "functionCall", 
		"argumentList", "ifStatement", "condition", "whileStatement", "forStatement", 
		"returnStatement",
	];
	public get grammarFileName(): string { return "RubenScript.g4"; }
	public get literalNames(): (string | null)[] { return RubenScriptParser.literalNames; }
	public get symbolicNames(): (string | null)[] { return RubenScriptParser.symbolicNames; }
	public get ruleNames(): string[] { return RubenScriptParser.ruleNames; }
	public get serializedATN(): number[] { return RubenScriptParser._serializedATN; }

	protected createFailedPredicateException(predicate?: string, message?: string): FailedPredicateException {
		return new FailedPredicateException(this, predicate, message);
	}

	constructor(input: TokenStream) {
		super(input);
		this._interp = new ParserATNSimulator(this, RubenScriptParser._ATN, RubenScriptParser.DecisionsToDFA, new PredictionContextCache());
	}
	// @RuleVersion(0)
	public program(): ProgramContext {
		let localctx: ProgramContext = new ProgramContext(this, this._ctx, this.state);
		this.enterRule(localctx, 0, RubenScriptParser.RULE_program);
		let _la: number;
		try {
			this.enterOuterAlt(localctx, 1);
			{
			this.state = 37;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while ((((_la) & ~0x1F) === 0 && ((1 << _la) & 9206) !== 0)) {
				{
				{
				this.state = 34;
				this.statement();
				}
				}
				this.state = 39;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
			}
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return localctx;
	}
	// @RuleVersion(0)
	public statement(): StatementContext {
		let localctx: StatementContext = new StatementContext(this, this._ctx, this.state);
		this.enterRule(localctx, 2, RubenScriptParser.RULE_statement);
		try {
			this.state = 50;
			this._errHandler.sync(this);
			switch ( this._interp.adaptivePredict(this._input, 1, this._ctx) ) {
			case 1:
				this.enterOuterAlt(localctx, 1);
				{
				this.state = 40;
				this.variableDeclaration();
				}
				break;
			case 2:
				this.enterOuterAlt(localctx, 2);
				{
				this.state = 41;
				this.functionDeclaration();
				}
				break;
			case 3:
				this.enterOuterAlt(localctx, 3);
				{
				this.state = 42;
				this.assignment();
				}
				break;
			case 4:
				this.enterOuterAlt(localctx, 4);
				{
				this.state = 43;
				this.ifStatement();
				}
				break;
			case 5:
				this.enterOuterAlt(localctx, 5);
				{
				this.state = 44;
				this.whileStatement();
				}
				break;
			case 6:
				this.enterOuterAlt(localctx, 6);
				{
				this.state = 45;
				this.forStatement();
				}
				break;
			case 7:
				this.enterOuterAlt(localctx, 7);
				{
				this.state = 46;
				this.functionCall();
				this.state = 47;
				this.match(RubenScriptParser.SEMI);
				}
				break;
			case 8:
				this.enterOuterAlt(localctx, 8);
				{
				this.state = 49;
				this.returnStatement();
				}
				break;
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return localctx;
	}
	// @RuleVersion(0)
	public variableDeclaration(): VariableDeclarationContext {
		let localctx: VariableDeclarationContext = new VariableDeclarationContext(this, this._ctx, this.state);
		this.enterRule(localctx, 4, RubenScriptParser.RULE_variableDeclaration);
		try {
			this.enterOuterAlt(localctx, 1);
			{
			this.state = 52;
			this.type_();
			this.state = 53;
			this.match(RubenScriptParser.ID);
			this.state = 54;
			this.match(RubenScriptParser.SEMI);
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return localctx;
	}
	// @RuleVersion(0)
	public type_(): TypeContext {
		let localctx: TypeContext = new TypeContext(this, this._ctx, this.state);
		this.enterRule(localctx, 6, RubenScriptParser.RULE_type);
		let _la: number;
		try {
			this.enterOuterAlt(localctx, 1);
			{
			this.state = 56;
			_la = this._input.LA(1);
			if(!((((_la) & ~0x1F) === 0 && ((1 << _la) & 896) !== 0))) {
			this._errHandler.recoverInline(this);
			}
			else {
				this._errHandler.reportMatch(this);
			    this.consume();
			}
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return localctx;
	}
	// @RuleVersion(0)
	public assignment(): AssignmentContext {
		let localctx: AssignmentContext = new AssignmentContext(this, this._ctx, this.state);
		this.enterRule(localctx, 8, RubenScriptParser.RULE_assignment);
		try {
			this.enterOuterAlt(localctx, 1);
			{
			this.state = 58;
			this.match(RubenScriptParser.ID);
			this.state = 59;
			this.match(RubenScriptParser.ASSIGN);
			this.state = 60;
			this.expression(0);
			this.state = 61;
			this.match(RubenScriptParser.SEMI);
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return localctx;
	}

	public expression(): ExpressionContext;
	public expression(_p: number): ExpressionContext;
	// @RuleVersion(0)
	public expression(_p?: number): ExpressionContext {
		if (_p === undefined) {
			_p = 0;
		}

		let _parentctx: ParserRuleContext = this._ctx;
		let _parentState: number = this.state;
		let localctx: ExpressionContext = new ExpressionContext(this, this._ctx, _parentState);
		let _prevctx: ExpressionContext = localctx;
		let _startState: number = 10;
		this.enterRecursionRule(localctx, 10, RubenScriptParser.RULE_expression, _p);
		let _la: number;
		try {
			let _alt: number;
			this.enterOuterAlt(localctx, 1);
			{
			this.state = 69;
			this._errHandler.sync(this);
			switch (this._input.LA(1)) {
			case 10:
			case 11:
			case 12:
			case 13:
				{
				this.state = 64;
				this.primary();
				}
				break;
			case 25:
				{
				this.state = 65;
				this.match(RubenScriptParser.LPAREN);
				this.state = 66;
				this.expression(0);
				this.state = 67;
				this.match(RubenScriptParser.RPAREN);
				}
				break;
			default:
				throw new NoViableAltException(this);
			}
			this._ctx.stop = this._input.LT(-1);
			this.state = 82;
			this._errHandler.sync(this);
			_alt = this._interp.adaptivePredict(this._input, 4, this._ctx);
			while (_alt !== 2 && _alt !== ATN.INVALID_ALT_NUMBER) {
				if (_alt === 1) {
					if (this._parseListeners != null) {
						this.triggerExitRuleEvent();
					}
					_prevctx = localctx;
					{
					this.state = 80;
					this._errHandler.sync(this);
					switch ( this._interp.adaptivePredict(this._input, 3, this._ctx) ) {
					case 1:
						{
						localctx = new ExpressionContext(this, _parentctx, _parentState);
						this.pushNewRecursionContext(localctx, _startState, RubenScriptParser.RULE_expression);
						this.state = 71;
						if (!(this.precpred(this._ctx, 4))) {
							throw this.createFailedPredicateException("this.precpred(this._ctx, 4)");
						}
						this.state = 72;
						localctx._op = this._input.LT(1);
						_la = this._input.LA(1);
						if(!(_la===15 || _la===16)) {
						    localctx._op = this._errHandler.recoverInline(this);
						}
						else {
							this._errHandler.reportMatch(this);
						    this.consume();
						}
						this.state = 73;
						this.expression(5);
						}
						break;
					case 2:
						{
						localctx = new ExpressionContext(this, _parentctx, _parentState);
						this.pushNewRecursionContext(localctx, _startState, RubenScriptParser.RULE_expression);
						this.state = 74;
						if (!(this.precpred(this._ctx, 3))) {
							throw this.createFailedPredicateException("this.precpred(this._ctx, 3)");
						}
						this.state = 75;
						localctx._op = this._input.LT(1);
						_la = this._input.LA(1);
						if(!(_la===17 || _la===18)) {
						    localctx._op = this._errHandler.recoverInline(this);
						}
						else {
							this._errHandler.reportMatch(this);
						    this.consume();
						}
						this.state = 76;
						this.expression(4);
						}
						break;
					case 3:
						{
						localctx = new ExpressionContext(this, _parentctx, _parentState);
						this.pushNewRecursionContext(localctx, _startState, RubenScriptParser.RULE_expression);
						this.state = 77;
						if (!(this.precpred(this._ctx, 2))) {
							throw this.createFailedPredicateException("this.precpred(this._ctx, 2)");
						}
						this.state = 78;
						localctx._op = this._input.LT(1);
						_la = this._input.LA(1);
						if(!((((_la) & ~0x1F) === 0 && ((1 << _la) & 33030144) !== 0))) {
						    localctx._op = this._errHandler.recoverInline(this);
						}
						else {
							this._errHandler.reportMatch(this);
						    this.consume();
						}
						this.state = 79;
						this.expression(3);
						}
						break;
					}
					}
				}
				this.state = 84;
				this._errHandler.sync(this);
				_alt = this._interp.adaptivePredict(this._input, 4, this._ctx);
			}
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.unrollRecursionContexts(_parentctx);
		}
		return localctx;
	}
	// @RuleVersion(0)
	public primary(): PrimaryContext {
		let localctx: PrimaryContext = new PrimaryContext(this, this._ctx, this.state);
		this.enterRule(localctx, 12, RubenScriptParser.RULE_primary);
		try {
			this.state = 90;
			this._errHandler.sync(this);
			switch ( this._interp.adaptivePredict(this._input, 5, this._ctx) ) {
			case 1:
				this.enterOuterAlt(localctx, 1);
				{
				this.state = 85;
				this.functionCall();
				}
				break;
			case 2:
				this.enterOuterAlt(localctx, 2);
				{
				this.state = 86;
				this.match(RubenScriptParser.INT);
				}
				break;
			case 3:
				this.enterOuterAlt(localctx, 3);
				{
				this.state = 87;
				this.match(RubenScriptParser.STRING);
				}
				break;
			case 4:
				this.enterOuterAlt(localctx, 4);
				{
				this.state = 88;
				this.match(RubenScriptParser.BOOLEAN);
				}
				break;
			case 5:
				this.enterOuterAlt(localctx, 5);
				{
				this.state = 89;
				this.match(RubenScriptParser.ID);
				}
				break;
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return localctx;
	}
	// @RuleVersion(0)
	public functionDeclaration(): FunctionDeclarationContext {
		let localctx: FunctionDeclarationContext = new FunctionDeclarationContext(this, this._ctx, this.state);
		this.enterRule(localctx, 14, RubenScriptParser.RULE_functionDeclaration);
		let _la: number;
		try {
			this.enterOuterAlt(localctx, 1);
			{
			this.state = 92;
			this.match(RubenScriptParser.FUNCTION);
			this.state = 93;
			this.match(RubenScriptParser.ID);
			this.state = 94;
			this.match(RubenScriptParser.LPAREN);
			this.state = 96;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			if (_la===13) {
				{
				this.state = 95;
				this.parameterList();
				}
			}

			this.state = 98;
			this.match(RubenScriptParser.RPAREN);
			this.state = 101;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			if (_la===31) {
				{
				this.state = 99;
				this.match(RubenScriptParser.COLON);
				this.state = 100;
				this.type_();
				}
			}

			this.state = 103;
			this.match(RubenScriptParser.LBRACE);
			this.state = 107;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while ((((_la) & ~0x1F) === 0 && ((1 << _la) & 9206) !== 0)) {
				{
				{
				this.state = 104;
				this.statement();
				}
				}
				this.state = 109;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
			}
			this.state = 110;
			this.match(RubenScriptParser.RBRACE);
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return localctx;
	}
	// @RuleVersion(0)
	public parameterList(): ParameterListContext {
		let localctx: ParameterListContext = new ParameterListContext(this, this._ctx, this.state);
		this.enterRule(localctx, 16, RubenScriptParser.RULE_parameterList);
		let _la: number;
		try {
			this.enterOuterAlt(localctx, 1);
			{
			this.state = 112;
			this.parameter();
			this.state = 117;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while (_la===30) {
				{
				{
				this.state = 113;
				this.match(RubenScriptParser.COMMA);
				this.state = 114;
				this.parameter();
				}
				}
				this.state = 119;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
			}
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return localctx;
	}
	// @RuleVersion(0)
	public parameter(): ParameterContext {
		let localctx: ParameterContext = new ParameterContext(this, this._ctx, this.state);
		this.enterRule(localctx, 18, RubenScriptParser.RULE_parameter);
		try {
			this.enterOuterAlt(localctx, 1);
			{
			this.state = 120;
			this.match(RubenScriptParser.ID);
			this.state = 121;
			this.match(RubenScriptParser.COLON);
			this.state = 122;
			this.type_();
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return localctx;
	}
	// @RuleVersion(0)
	public functionCall(): FunctionCallContext {
		let localctx: FunctionCallContext = new FunctionCallContext(this, this._ctx, this.state);
		this.enterRule(localctx, 20, RubenScriptParser.RULE_functionCall);
		let _la: number;
		try {
			this.enterOuterAlt(localctx, 1);
			{
			this.state = 124;
			this.match(RubenScriptParser.ID);
			this.state = 125;
			this.match(RubenScriptParser.LPAREN);
			this.state = 127;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			if ((((_la) & ~0x1F) === 0 && ((1 << _la) & 33569792) !== 0)) {
				{
				this.state = 126;
				this.argumentList();
				}
			}

			this.state = 129;
			this.match(RubenScriptParser.RPAREN);
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return localctx;
	}
	// @RuleVersion(0)
	public argumentList(): ArgumentListContext {
		let localctx: ArgumentListContext = new ArgumentListContext(this, this._ctx, this.state);
		this.enterRule(localctx, 22, RubenScriptParser.RULE_argumentList);
		let _la: number;
		try {
			this.enterOuterAlt(localctx, 1);
			{
			this.state = 131;
			this.expression(0);
			this.state = 136;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while (_la===30) {
				{
				{
				this.state = 132;
				this.match(RubenScriptParser.COMMA);
				this.state = 133;
				this.expression(0);
				}
				}
				this.state = 138;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
			}
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return localctx;
	}
	// @RuleVersion(0)
	public ifStatement(): IfStatementContext {
		let localctx: IfStatementContext = new IfStatementContext(this, this._ctx, this.state);
		this.enterRule(localctx, 24, RubenScriptParser.RULE_ifStatement);
		let _la: number;
		try {
			this.enterOuterAlt(localctx, 1);
			{
			this.state = 139;
			this.match(RubenScriptParser.IF);
			this.state = 140;
			this.match(RubenScriptParser.LPAREN);
			this.state = 141;
			this.condition();
			this.state = 142;
			this.match(RubenScriptParser.RPAREN);
			this.state = 143;
			this.match(RubenScriptParser.LBRACE);
			this.state = 147;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while ((((_la) & ~0x1F) === 0 && ((1 << _la) & 9206) !== 0)) {
				{
				{
				this.state = 144;
				this.statement();
				}
				}
				this.state = 149;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
			}
			this.state = 150;
			this.match(RubenScriptParser.RBRACE);
			this.state = 160;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			if (_la===3) {
				{
				this.state = 151;
				this.match(RubenScriptParser.ELSE);
				this.state = 152;
				this.match(RubenScriptParser.LBRACE);
				this.state = 156;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
				while ((((_la) & ~0x1F) === 0 && ((1 << _la) & 9206) !== 0)) {
					{
					{
					this.state = 153;
					this.statement();
					}
					}
					this.state = 158;
					this._errHandler.sync(this);
					_la = this._input.LA(1);
				}
				this.state = 159;
				this.match(RubenScriptParser.RBRACE);
				}
			}

			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return localctx;
	}
	// @RuleVersion(0)
	public condition(): ConditionContext {
		let localctx: ConditionContext = new ConditionContext(this, this._ctx, this.state);
		this.enterRule(localctx, 26, RubenScriptParser.RULE_condition);
		try {
			this.enterOuterAlt(localctx, 1);
			{
			this.state = 162;
			this.expression(0);
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return localctx;
	}
	// @RuleVersion(0)
	public whileStatement(): WhileStatementContext {
		let localctx: WhileStatementContext = new WhileStatementContext(this, this._ctx, this.state);
		this.enterRule(localctx, 28, RubenScriptParser.RULE_whileStatement);
		let _la: number;
		try {
			this.enterOuterAlt(localctx, 1);
			{
			this.state = 164;
			this.match(RubenScriptParser.WHILE);
			this.state = 165;
			this.match(RubenScriptParser.LPAREN);
			this.state = 166;
			this.condition();
			this.state = 167;
			this.match(RubenScriptParser.RPAREN);
			this.state = 168;
			this.match(RubenScriptParser.LBRACE);
			this.state = 172;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while ((((_la) & ~0x1F) === 0 && ((1 << _la) & 9206) !== 0)) {
				{
				{
				this.state = 169;
				this.statement();
				}
				}
				this.state = 174;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
			}
			this.state = 175;
			this.match(RubenScriptParser.RBRACE);
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return localctx;
	}
	// @RuleVersion(0)
	public forStatement(): ForStatementContext {
		let localctx: ForStatementContext = new ForStatementContext(this, this._ctx, this.state);
		this.enterRule(localctx, 30, RubenScriptParser.RULE_forStatement);
		let _la: number;
		try {
			this.enterOuterAlt(localctx, 1);
			{
			this.state = 177;
			this.match(RubenScriptParser.FOR);
			this.state = 178;
			this.match(RubenScriptParser.LPAREN);
			this.state = 180;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			if ((((_la) & ~0x1F) === 0 && ((1 << _la) & 896) !== 0)) {
				{
				this.state = 179;
				this.variableDeclaration();
				}
			}

			this.state = 183;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			if ((((_la) & ~0x1F) === 0 && ((1 << _la) & 33569792) !== 0)) {
				{
				this.state = 182;
				this.condition();
				}
			}

			this.state = 185;
			this.match(RubenScriptParser.SEMI);
			this.state = 187;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			if (_la===13) {
				{
				this.state = 186;
				this.assignment();
				}
			}

			this.state = 189;
			this.match(RubenScriptParser.RPAREN);
			this.state = 190;
			this.match(RubenScriptParser.LBRACE);
			this.state = 194;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while ((((_la) & ~0x1F) === 0 && ((1 << _la) & 9206) !== 0)) {
				{
				{
				this.state = 191;
				this.statement();
				}
				}
				this.state = 196;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
			}
			this.state = 197;
			this.match(RubenScriptParser.RBRACE);
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return localctx;
	}
	// @RuleVersion(0)
	public returnStatement(): ReturnStatementContext {
		let localctx: ReturnStatementContext = new ReturnStatementContext(this, this._ctx, this.state);
		this.enterRule(localctx, 32, RubenScriptParser.RULE_returnStatement);
		let _la: number;
		try {
			this.enterOuterAlt(localctx, 1);
			{
			this.state = 199;
			this.match(RubenScriptParser.RETURN);
			this.state = 201;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			if ((((_la) & ~0x1F) === 0 && ((1 << _la) & 33569792) !== 0)) {
				{
				this.state = 200;
				this.expression(0);
				}
			}

			this.state = 203;
			this.match(RubenScriptParser.SEMI);
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return localctx;
	}

	public sempred(localctx: RuleContext, ruleIndex: number, predIndex: number): boolean {
		switch (ruleIndex) {
		case 5:
			return this.expression_sempred(localctx as ExpressionContext, predIndex);
		}
		return true;
	}
	private expression_sempred(localctx: ExpressionContext, predIndex: number): boolean {
		switch (predIndex) {
		case 0:
			return this.precpred(this._ctx, 4);
		case 1:
			return this.precpred(this._ctx, 3);
		case 2:
			return this.precpred(this._ctx, 2);
		}
		return true;
	}

	public static readonly _serializedATN: number[] = [4,1,33,206,2,0,7,0,2,
	1,7,1,2,2,7,2,2,3,7,3,2,4,7,4,2,5,7,5,2,6,7,6,2,7,7,7,2,8,7,8,2,9,7,9,2,
	10,7,10,2,11,7,11,2,12,7,12,2,13,7,13,2,14,7,14,2,15,7,15,2,16,7,16,1,0,
	5,0,36,8,0,10,0,12,0,39,9,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,3,1,
	51,8,1,1,2,1,2,1,2,1,2,1,3,1,3,1,4,1,4,1,4,1,4,1,4,1,5,1,5,1,5,1,5,1,5,
	1,5,3,5,70,8,5,1,5,1,5,1,5,1,5,1,5,1,5,1,5,1,5,1,5,5,5,81,8,5,10,5,12,5,
	84,9,5,1,6,1,6,1,6,1,6,1,6,3,6,91,8,6,1,7,1,7,1,7,1,7,3,7,97,8,7,1,7,1,
	7,1,7,3,7,102,8,7,1,7,1,7,5,7,106,8,7,10,7,12,7,109,9,7,1,7,1,7,1,8,1,8,
	1,8,5,8,116,8,8,10,8,12,8,119,9,8,1,9,1,9,1,9,1,9,1,10,1,10,1,10,3,10,128,
	8,10,1,10,1,10,1,11,1,11,1,11,5,11,135,8,11,10,11,12,11,138,9,11,1,12,1,
	12,1,12,1,12,1,12,1,12,5,12,146,8,12,10,12,12,12,149,9,12,1,12,1,12,1,12,
	1,12,5,12,155,8,12,10,12,12,12,158,9,12,1,12,3,12,161,8,12,1,13,1,13,1,
	14,1,14,1,14,1,14,1,14,1,14,5,14,171,8,14,10,14,12,14,174,9,14,1,14,1,14,
	1,15,1,15,1,15,3,15,181,8,15,1,15,3,15,184,8,15,1,15,1,15,3,15,188,8,15,
	1,15,1,15,1,15,5,15,193,8,15,10,15,12,15,196,9,15,1,15,1,15,1,16,1,16,3,
	16,202,8,16,1,16,1,16,1,16,0,1,10,17,0,2,4,6,8,10,12,14,16,18,20,22,24,
	26,28,30,32,0,4,1,0,7,9,1,0,15,16,1,0,17,18,1,0,19,24,219,0,37,1,0,0,0,
	2,50,1,0,0,0,4,52,1,0,0,0,6,56,1,0,0,0,8,58,1,0,0,0,10,69,1,0,0,0,12,90,
	1,0,0,0,14,92,1,0,0,0,16,112,1,0,0,0,18,120,1,0,0,0,20,124,1,0,0,0,22,131,
	1,0,0,0,24,139,1,0,0,0,26,162,1,0,0,0,28,164,1,0,0,0,30,177,1,0,0,0,32,
	199,1,0,0,0,34,36,3,2,1,0,35,34,1,0,0,0,36,39,1,0,0,0,37,35,1,0,0,0,37,
	38,1,0,0,0,38,1,1,0,0,0,39,37,1,0,0,0,40,51,3,4,2,0,41,51,3,14,7,0,42,51,
	3,8,4,0,43,51,3,24,12,0,44,51,3,28,14,0,45,51,3,30,15,0,46,47,3,20,10,0,
	47,48,5,29,0,0,48,51,1,0,0,0,49,51,3,32,16,0,50,40,1,0,0,0,50,41,1,0,0,
	0,50,42,1,0,0,0,50,43,1,0,0,0,50,44,1,0,0,0,50,45,1,0,0,0,50,46,1,0,0,0,
	50,49,1,0,0,0,51,3,1,0,0,0,52,53,3,6,3,0,53,54,5,13,0,0,54,55,5,29,0,0,
	55,5,1,0,0,0,56,57,7,0,0,0,57,7,1,0,0,0,58,59,5,13,0,0,59,60,5,14,0,0,60,
	61,3,10,5,0,61,62,5,29,0,0,62,9,1,0,0,0,63,64,6,5,-1,0,64,70,3,12,6,0,65,
	66,5,25,0,0,66,67,3,10,5,0,67,68,5,26,0,0,68,70,1,0,0,0,69,63,1,0,0,0,69,
	65,1,0,0,0,70,82,1,0,0,0,71,72,10,4,0,0,72,73,7,1,0,0,73,81,3,10,5,5,74,
	75,10,3,0,0,75,76,7,2,0,0,76,81,3,10,5,4,77,78,10,2,0,0,78,79,7,3,0,0,79,
	81,3,10,5,3,80,71,1,0,0,0,80,74,1,0,0,0,80,77,1,0,0,0,81,84,1,0,0,0,82,
	80,1,0,0,0,82,83,1,0,0,0,83,11,1,0,0,0,84,82,1,0,0,0,85,91,3,20,10,0,86,
	91,5,10,0,0,87,91,5,11,0,0,88,91,5,12,0,0,89,91,5,13,0,0,90,85,1,0,0,0,
	90,86,1,0,0,0,90,87,1,0,0,0,90,88,1,0,0,0,90,89,1,0,0,0,91,13,1,0,0,0,92,
	93,5,1,0,0,93,94,5,13,0,0,94,96,5,25,0,0,95,97,3,16,8,0,96,95,1,0,0,0,96,
	97,1,0,0,0,97,98,1,0,0,0,98,101,5,26,0,0,99,100,5,31,0,0,100,102,3,6,3,
	0,101,99,1,0,0,0,101,102,1,0,0,0,102,103,1,0,0,0,103,107,5,27,0,0,104,106,
	3,2,1,0,105,104,1,0,0,0,106,109,1,0,0,0,107,105,1,0,0,0,107,108,1,0,0,0,
	108,110,1,0,0,0,109,107,1,0,0,0,110,111,5,28,0,0,111,15,1,0,0,0,112,117,
	3,18,9,0,113,114,5,30,0,0,114,116,3,18,9,0,115,113,1,0,0,0,116,119,1,0,
	0,0,117,115,1,0,0,0,117,118,1,0,0,0,118,17,1,0,0,0,119,117,1,0,0,0,120,
	121,5,13,0,0,121,122,5,31,0,0,122,123,3,6,3,0,123,19,1,0,0,0,124,125,5,
	13,0,0,125,127,5,25,0,0,126,128,3,22,11,0,127,126,1,0,0,0,127,128,1,0,0,
	0,128,129,1,0,0,0,129,130,5,26,0,0,130,21,1,0,0,0,131,136,3,10,5,0,132,
	133,5,30,0,0,133,135,3,10,5,0,134,132,1,0,0,0,135,138,1,0,0,0,136,134,1,
	0,0,0,136,137,1,0,0,0,137,23,1,0,0,0,138,136,1,0,0,0,139,140,5,2,0,0,140,
	141,5,25,0,0,141,142,3,26,13,0,142,143,5,26,0,0,143,147,5,27,0,0,144,146,
	3,2,1,0,145,144,1,0,0,0,146,149,1,0,0,0,147,145,1,0,0,0,147,148,1,0,0,0,
	148,150,1,0,0,0,149,147,1,0,0,0,150,160,5,28,0,0,151,152,5,3,0,0,152,156,
	5,27,0,0,153,155,3,2,1,0,154,153,1,0,0,0,155,158,1,0,0,0,156,154,1,0,0,
	0,156,157,1,0,0,0,157,159,1,0,0,0,158,156,1,0,0,0,159,161,5,28,0,0,160,
	151,1,0,0,0,160,161,1,0,0,0,161,25,1,0,0,0,162,163,3,10,5,0,163,27,1,0,
	0,0,164,165,5,4,0,0,165,166,5,25,0,0,166,167,3,26,13,0,167,168,5,26,0,0,
	168,172,5,27,0,0,169,171,3,2,1,0,170,169,1,0,0,0,171,174,1,0,0,0,172,170,
	1,0,0,0,172,173,1,0,0,0,173,175,1,0,0,0,174,172,1,0,0,0,175,176,5,28,0,
	0,176,29,1,0,0,0,177,178,5,5,0,0,178,180,5,25,0,0,179,181,3,4,2,0,180,179,
	1,0,0,0,180,181,1,0,0,0,181,183,1,0,0,0,182,184,3,26,13,0,183,182,1,0,0,
	0,183,184,1,0,0,0,184,185,1,0,0,0,185,187,5,29,0,0,186,188,3,8,4,0,187,
	186,1,0,0,0,187,188,1,0,0,0,188,189,1,0,0,0,189,190,5,26,0,0,190,194,5,
	27,0,0,191,193,3,2,1,0,192,191,1,0,0,0,193,196,1,0,0,0,194,192,1,0,0,0,
	194,195,1,0,0,0,195,197,1,0,0,0,196,194,1,0,0,0,197,198,5,28,0,0,198,31,
	1,0,0,0,199,201,5,6,0,0,200,202,3,10,5,0,201,200,1,0,0,0,201,202,1,0,0,
	0,202,203,1,0,0,0,203,204,5,29,0,0,204,33,1,0,0,0,21,37,50,69,80,82,90,
	96,101,107,117,127,136,147,156,160,172,180,183,187,194,201];

	private static __ATN: ATN;
	public static get _ATN(): ATN {
		if (!RubenScriptParser.__ATN) {
			RubenScriptParser.__ATN = new ATNDeserializer().deserialize(RubenScriptParser._serializedATN);
		}

		return RubenScriptParser.__ATN;
	}


	static DecisionsToDFA = RubenScriptParser._ATN.decisionToState.map( (ds: DecisionState, index: number) => new DFA(ds, index) );

}

export class ProgramContext extends ParserRuleContext {
	constructor(parser?: RubenScriptParser, parent?: ParserRuleContext, invokingState?: number) {
		super(parent, invokingState);
    	this.parser = parser;
	}
	public statement_list(): StatementContext[] {
		return this.getTypedRuleContexts(StatementContext) as StatementContext[];
	}
	public statement(i: number): StatementContext {
		return this.getTypedRuleContext(StatementContext, i) as StatementContext;
	}
    public get ruleIndex(): number {
    	return RubenScriptParser.RULE_program;
	}
	public enterRule(listener: RubenScriptListener): void {
	    if(listener.enterProgram) {
	 		listener.enterProgram(this);
		}
	}
	public exitRule(listener: RubenScriptListener): void {
	    if(listener.exitProgram) {
	 		listener.exitProgram(this);
		}
	}
	// @Override
	public accept<Result>(visitor: RubenScriptVisitor<Result>): Result {
		if (visitor.visitProgram) {
			return visitor.visitProgram(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class StatementContext extends ParserRuleContext {
	constructor(parser?: RubenScriptParser, parent?: ParserRuleContext, invokingState?: number) {
		super(parent, invokingState);
    	this.parser = parser;
	}
	public variableDeclaration(): VariableDeclarationContext {
		return this.getTypedRuleContext(VariableDeclarationContext, 0) as VariableDeclarationContext;
	}
	public functionDeclaration(): FunctionDeclarationContext {
		return this.getTypedRuleContext(FunctionDeclarationContext, 0) as FunctionDeclarationContext;
	}
	public assignment(): AssignmentContext {
		return this.getTypedRuleContext(AssignmentContext, 0) as AssignmentContext;
	}
	public ifStatement(): IfStatementContext {
		return this.getTypedRuleContext(IfStatementContext, 0) as IfStatementContext;
	}
	public whileStatement(): WhileStatementContext {
		return this.getTypedRuleContext(WhileStatementContext, 0) as WhileStatementContext;
	}
	public forStatement(): ForStatementContext {
		return this.getTypedRuleContext(ForStatementContext, 0) as ForStatementContext;
	}
	public functionCall(): FunctionCallContext {
		return this.getTypedRuleContext(FunctionCallContext, 0) as FunctionCallContext;
	}
	public SEMI(): TerminalNode {
		return this.getToken(RubenScriptParser.SEMI, 0);
	}
	public returnStatement(): ReturnStatementContext {
		return this.getTypedRuleContext(ReturnStatementContext, 0) as ReturnStatementContext;
	}
    public get ruleIndex(): number {
    	return RubenScriptParser.RULE_statement;
	}
	public enterRule(listener: RubenScriptListener): void {
	    if(listener.enterStatement) {
	 		listener.enterStatement(this);
		}
	}
	public exitRule(listener: RubenScriptListener): void {
	    if(listener.exitStatement) {
	 		listener.exitStatement(this);
		}
	}
	// @Override
	public accept<Result>(visitor: RubenScriptVisitor<Result>): Result {
		if (visitor.visitStatement) {
			return visitor.visitStatement(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class VariableDeclarationContext extends ParserRuleContext {
	constructor(parser?: RubenScriptParser, parent?: ParserRuleContext, invokingState?: number) {
		super(parent, invokingState);
    	this.parser = parser;
	}
	public type_(): TypeContext {
		return this.getTypedRuleContext(TypeContext, 0) as TypeContext;
	}
	public ID(): TerminalNode {
		return this.getToken(RubenScriptParser.ID, 0);
	}
	public SEMI(): TerminalNode {
		return this.getToken(RubenScriptParser.SEMI, 0);
	}
    public get ruleIndex(): number {
    	return RubenScriptParser.RULE_variableDeclaration;
	}
	public enterRule(listener: RubenScriptListener): void {
	    if(listener.enterVariableDeclaration) {
	 		listener.enterVariableDeclaration(this);
		}
	}
	public exitRule(listener: RubenScriptListener): void {
	    if(listener.exitVariableDeclaration) {
	 		listener.exitVariableDeclaration(this);
		}
	}
	// @Override
	public accept<Result>(visitor: RubenScriptVisitor<Result>): Result {
		if (visitor.visitVariableDeclaration) {
			return visitor.visitVariableDeclaration(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class TypeContext extends ParserRuleContext {
	constructor(parser?: RubenScriptParser, parent?: ParserRuleContext, invokingState?: number) {
		super(parent, invokingState);
    	this.parser = parser;
	}
	public INT_TYPE(): TerminalNode {
		return this.getToken(RubenScriptParser.INT_TYPE, 0);
	}
	public STRING_TYPE(): TerminalNode {
		return this.getToken(RubenScriptParser.STRING_TYPE, 0);
	}
	public BOOLEAN_TYPE(): TerminalNode {
		return this.getToken(RubenScriptParser.BOOLEAN_TYPE, 0);
	}
    public get ruleIndex(): number {
    	return RubenScriptParser.RULE_type;
	}
	public enterRule(listener: RubenScriptListener): void {
	    if(listener.enterType) {
	 		listener.enterType(this);
		}
	}
	public exitRule(listener: RubenScriptListener): void {
	    if(listener.exitType) {
	 		listener.exitType(this);
		}
	}
	// @Override
	public accept<Result>(visitor: RubenScriptVisitor<Result>): Result {
		if (visitor.visitType) {
			return visitor.visitType(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class AssignmentContext extends ParserRuleContext {
	constructor(parser?: RubenScriptParser, parent?: ParserRuleContext, invokingState?: number) {
		super(parent, invokingState);
    	this.parser = parser;
	}
	public ID(): TerminalNode {
		return this.getToken(RubenScriptParser.ID, 0);
	}
	public ASSIGN(): TerminalNode {
		return this.getToken(RubenScriptParser.ASSIGN, 0);
	}
	public expression(): ExpressionContext {
		return this.getTypedRuleContext(ExpressionContext, 0) as ExpressionContext;
	}
	public SEMI(): TerminalNode {
		return this.getToken(RubenScriptParser.SEMI, 0);
	}
    public get ruleIndex(): number {
    	return RubenScriptParser.RULE_assignment;
	}
	public enterRule(listener: RubenScriptListener): void {
	    if(listener.enterAssignment) {
	 		listener.enterAssignment(this);
		}
	}
	public exitRule(listener: RubenScriptListener): void {
	    if(listener.exitAssignment) {
	 		listener.exitAssignment(this);
		}
	}
	// @Override
	public accept<Result>(visitor: RubenScriptVisitor<Result>): Result {
		if (visitor.visitAssignment) {
			return visitor.visitAssignment(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class ExpressionContext extends ParserRuleContext {
	public _op!: Token;
	constructor(parser?: RubenScriptParser, parent?: ParserRuleContext, invokingState?: number) {
		super(parent, invokingState);
    	this.parser = parser;
	}
	public primary(): PrimaryContext {
		return this.getTypedRuleContext(PrimaryContext, 0) as PrimaryContext;
	}
	public LPAREN(): TerminalNode {
		return this.getToken(RubenScriptParser.LPAREN, 0);
	}
	public expression_list(): ExpressionContext[] {
		return this.getTypedRuleContexts(ExpressionContext) as ExpressionContext[];
	}
	public expression(i: number): ExpressionContext {
		return this.getTypedRuleContext(ExpressionContext, i) as ExpressionContext;
	}
	public RPAREN(): TerminalNode {
		return this.getToken(RubenScriptParser.RPAREN, 0);
	}
	public PLUS(): TerminalNode {
		return this.getToken(RubenScriptParser.PLUS, 0);
	}
	public MINUS(): TerminalNode {
		return this.getToken(RubenScriptParser.MINUS, 0);
	}
	public TIMES(): TerminalNode {
		return this.getToken(RubenScriptParser.TIMES, 0);
	}
	public DIV(): TerminalNode {
		return this.getToken(RubenScriptParser.DIV, 0);
	}
	public EQ(): TerminalNode {
		return this.getToken(RubenScriptParser.EQ, 0);
	}
	public NEQ(): TerminalNode {
		return this.getToken(RubenScriptParser.NEQ, 0);
	}
	public LT(): TerminalNode {
		return this.getToken(RubenScriptParser.LT, 0);
	}
	public GT(): TerminalNode {
		return this.getToken(RubenScriptParser.GT, 0);
	}
	public LEQ(): TerminalNode {
		return this.getToken(RubenScriptParser.LEQ, 0);
	}
	public GEQ(): TerminalNode {
		return this.getToken(RubenScriptParser.GEQ, 0);
	}
    public get ruleIndex(): number {
    	return RubenScriptParser.RULE_expression;
	}
	public enterRule(listener: RubenScriptListener): void {
	    if(listener.enterExpression) {
	 		listener.enterExpression(this);
		}
	}
	public exitRule(listener: RubenScriptListener): void {
	    if(listener.exitExpression) {
	 		listener.exitExpression(this);
		}
	}
	// @Override
	public accept<Result>(visitor: RubenScriptVisitor<Result>): Result {
		if (visitor.visitExpression) {
			return visitor.visitExpression(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class PrimaryContext extends ParserRuleContext {
	constructor(parser?: RubenScriptParser, parent?: ParserRuleContext, invokingState?: number) {
		super(parent, invokingState);
    	this.parser = parser;
	}
	public functionCall(): FunctionCallContext {
		return this.getTypedRuleContext(FunctionCallContext, 0) as FunctionCallContext;
	}
	public INT(): TerminalNode {
		return this.getToken(RubenScriptParser.INT, 0);
	}
	public STRING(): TerminalNode {
		return this.getToken(RubenScriptParser.STRING, 0);
	}
	public BOOLEAN(): TerminalNode {
		return this.getToken(RubenScriptParser.BOOLEAN, 0);
	}
	public ID(): TerminalNode {
		return this.getToken(RubenScriptParser.ID, 0);
	}
    public get ruleIndex(): number {
    	return RubenScriptParser.RULE_primary;
	}
	public enterRule(listener: RubenScriptListener): void {
	    if(listener.enterPrimary) {
	 		listener.enterPrimary(this);
		}
	}
	public exitRule(listener: RubenScriptListener): void {
	    if(listener.exitPrimary) {
	 		listener.exitPrimary(this);
		}
	}
	// @Override
	public accept<Result>(visitor: RubenScriptVisitor<Result>): Result {
		if (visitor.visitPrimary) {
			return visitor.visitPrimary(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class FunctionDeclarationContext extends ParserRuleContext {
	constructor(parser?: RubenScriptParser, parent?: ParserRuleContext, invokingState?: number) {
		super(parent, invokingState);
    	this.parser = parser;
	}
	public FUNCTION(): TerminalNode {
		return this.getToken(RubenScriptParser.FUNCTION, 0);
	}
	public ID(): TerminalNode {
		return this.getToken(RubenScriptParser.ID, 0);
	}
	public LPAREN(): TerminalNode {
		return this.getToken(RubenScriptParser.LPAREN, 0);
	}
	public RPAREN(): TerminalNode {
		return this.getToken(RubenScriptParser.RPAREN, 0);
	}
	public LBRACE(): TerminalNode {
		return this.getToken(RubenScriptParser.LBRACE, 0);
	}
	public RBRACE(): TerminalNode {
		return this.getToken(RubenScriptParser.RBRACE, 0);
	}
	public parameterList(): ParameterListContext {
		return this.getTypedRuleContext(ParameterListContext, 0) as ParameterListContext;
	}
	public COLON(): TerminalNode {
		return this.getToken(RubenScriptParser.COLON, 0);
	}
	public type_(): TypeContext {
		return this.getTypedRuleContext(TypeContext, 0) as TypeContext;
	}
	public statement_list(): StatementContext[] {
		return this.getTypedRuleContexts(StatementContext) as StatementContext[];
	}
	public statement(i: number): StatementContext {
		return this.getTypedRuleContext(StatementContext, i) as StatementContext;
	}
    public get ruleIndex(): number {
    	return RubenScriptParser.RULE_functionDeclaration;
	}
	public enterRule(listener: RubenScriptListener): void {
	    if(listener.enterFunctionDeclaration) {
	 		listener.enterFunctionDeclaration(this);
		}
	}
	public exitRule(listener: RubenScriptListener): void {
	    if(listener.exitFunctionDeclaration) {
	 		listener.exitFunctionDeclaration(this);
		}
	}
	// @Override
	public accept<Result>(visitor: RubenScriptVisitor<Result>): Result {
		if (visitor.visitFunctionDeclaration) {
			return visitor.visitFunctionDeclaration(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class ParameterListContext extends ParserRuleContext {
	constructor(parser?: RubenScriptParser, parent?: ParserRuleContext, invokingState?: number) {
		super(parent, invokingState);
    	this.parser = parser;
	}
	public parameter_list(): ParameterContext[] {
		return this.getTypedRuleContexts(ParameterContext) as ParameterContext[];
	}
	public parameter(i: number): ParameterContext {
		return this.getTypedRuleContext(ParameterContext, i) as ParameterContext;
	}
	public COMMA_list(): TerminalNode[] {
	    	return this.getTokens(RubenScriptParser.COMMA);
	}
	public COMMA(i: number): TerminalNode {
		return this.getToken(RubenScriptParser.COMMA, i);
	}
    public get ruleIndex(): number {
    	return RubenScriptParser.RULE_parameterList;
	}
	public enterRule(listener: RubenScriptListener): void {
	    if(listener.enterParameterList) {
	 		listener.enterParameterList(this);
		}
	}
	public exitRule(listener: RubenScriptListener): void {
	    if(listener.exitParameterList) {
	 		listener.exitParameterList(this);
		}
	}
	// @Override
	public accept<Result>(visitor: RubenScriptVisitor<Result>): Result {
		if (visitor.visitParameterList) {
			return visitor.visitParameterList(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class ParameterContext extends ParserRuleContext {
	constructor(parser?: RubenScriptParser, parent?: ParserRuleContext, invokingState?: number) {
		super(parent, invokingState);
    	this.parser = parser;
	}
	public ID(): TerminalNode {
		return this.getToken(RubenScriptParser.ID, 0);
	}
	public COLON(): TerminalNode {
		return this.getToken(RubenScriptParser.COLON, 0);
	}
	public type_(): TypeContext {
		return this.getTypedRuleContext(TypeContext, 0) as TypeContext;
	}
    public get ruleIndex(): number {
    	return RubenScriptParser.RULE_parameter;
	}
	public enterRule(listener: RubenScriptListener): void {
	    if(listener.enterParameter) {
	 		listener.enterParameter(this);
		}
	}
	public exitRule(listener: RubenScriptListener): void {
	    if(listener.exitParameter) {
	 		listener.exitParameter(this);
		}
	}
	// @Override
	public accept<Result>(visitor: RubenScriptVisitor<Result>): Result {
		if (visitor.visitParameter) {
			return visitor.visitParameter(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class FunctionCallContext extends ParserRuleContext {
	constructor(parser?: RubenScriptParser, parent?: ParserRuleContext, invokingState?: number) {
		super(parent, invokingState);
    	this.parser = parser;
	}
	public ID(): TerminalNode {
		return this.getToken(RubenScriptParser.ID, 0);
	}
	public LPAREN(): TerminalNode {
		return this.getToken(RubenScriptParser.LPAREN, 0);
	}
	public RPAREN(): TerminalNode {
		return this.getToken(RubenScriptParser.RPAREN, 0);
	}
	public argumentList(): ArgumentListContext {
		return this.getTypedRuleContext(ArgumentListContext, 0) as ArgumentListContext;
	}
    public get ruleIndex(): number {
    	return RubenScriptParser.RULE_functionCall;
	}
	public enterRule(listener: RubenScriptListener): void {
	    if(listener.enterFunctionCall) {
	 		listener.enterFunctionCall(this);
		}
	}
	public exitRule(listener: RubenScriptListener): void {
	    if(listener.exitFunctionCall) {
	 		listener.exitFunctionCall(this);
		}
	}
	// @Override
	public accept<Result>(visitor: RubenScriptVisitor<Result>): Result {
		if (visitor.visitFunctionCall) {
			return visitor.visitFunctionCall(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class ArgumentListContext extends ParserRuleContext {
	constructor(parser?: RubenScriptParser, parent?: ParserRuleContext, invokingState?: number) {
		super(parent, invokingState);
    	this.parser = parser;
	}
	public expression_list(): ExpressionContext[] {
		return this.getTypedRuleContexts(ExpressionContext) as ExpressionContext[];
	}
	public expression(i: number): ExpressionContext {
		return this.getTypedRuleContext(ExpressionContext, i) as ExpressionContext;
	}
	public COMMA_list(): TerminalNode[] {
	    	return this.getTokens(RubenScriptParser.COMMA);
	}
	public COMMA(i: number): TerminalNode {
		return this.getToken(RubenScriptParser.COMMA, i);
	}
    public get ruleIndex(): number {
    	return RubenScriptParser.RULE_argumentList;
	}
	public enterRule(listener: RubenScriptListener): void {
	    if(listener.enterArgumentList) {
	 		listener.enterArgumentList(this);
		}
	}
	public exitRule(listener: RubenScriptListener): void {
	    if(listener.exitArgumentList) {
	 		listener.exitArgumentList(this);
		}
	}
	// @Override
	public accept<Result>(visitor: RubenScriptVisitor<Result>): Result {
		if (visitor.visitArgumentList) {
			return visitor.visitArgumentList(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class IfStatementContext extends ParserRuleContext {
	constructor(parser?: RubenScriptParser, parent?: ParserRuleContext, invokingState?: number) {
		super(parent, invokingState);
    	this.parser = parser;
	}
	public IF(): TerminalNode {
		return this.getToken(RubenScriptParser.IF, 0);
	}
	public LPAREN(): TerminalNode {
		return this.getToken(RubenScriptParser.LPAREN, 0);
	}
	public condition(): ConditionContext {
		return this.getTypedRuleContext(ConditionContext, 0) as ConditionContext;
	}
	public RPAREN(): TerminalNode {
		return this.getToken(RubenScriptParser.RPAREN, 0);
	}
	public LBRACE_list(): TerminalNode[] {
	    	return this.getTokens(RubenScriptParser.LBRACE);
	}
	public LBRACE(i: number): TerminalNode {
		return this.getToken(RubenScriptParser.LBRACE, i);
	}
	public RBRACE_list(): TerminalNode[] {
	    	return this.getTokens(RubenScriptParser.RBRACE);
	}
	public RBRACE(i: number): TerminalNode {
		return this.getToken(RubenScriptParser.RBRACE, i);
	}
	public statement_list(): StatementContext[] {
		return this.getTypedRuleContexts(StatementContext) as StatementContext[];
	}
	public statement(i: number): StatementContext {
		return this.getTypedRuleContext(StatementContext, i) as StatementContext;
	}
	public ELSE(): TerminalNode {
		return this.getToken(RubenScriptParser.ELSE, 0);
	}
    public get ruleIndex(): number {
    	return RubenScriptParser.RULE_ifStatement;
	}
	public enterRule(listener: RubenScriptListener): void {
	    if(listener.enterIfStatement) {
	 		listener.enterIfStatement(this);
		}
	}
	public exitRule(listener: RubenScriptListener): void {
	    if(listener.exitIfStatement) {
	 		listener.exitIfStatement(this);
		}
	}
	// @Override
	public accept<Result>(visitor: RubenScriptVisitor<Result>): Result {
		if (visitor.visitIfStatement) {
			return visitor.visitIfStatement(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class ConditionContext extends ParserRuleContext {
	constructor(parser?: RubenScriptParser, parent?: ParserRuleContext, invokingState?: number) {
		super(parent, invokingState);
    	this.parser = parser;
	}
	public expression(): ExpressionContext {
		return this.getTypedRuleContext(ExpressionContext, 0) as ExpressionContext;
	}
    public get ruleIndex(): number {
    	return RubenScriptParser.RULE_condition;
	}
	public enterRule(listener: RubenScriptListener): void {
	    if(listener.enterCondition) {
	 		listener.enterCondition(this);
		}
	}
	public exitRule(listener: RubenScriptListener): void {
	    if(listener.exitCondition) {
	 		listener.exitCondition(this);
		}
	}
	// @Override
	public accept<Result>(visitor: RubenScriptVisitor<Result>): Result {
		if (visitor.visitCondition) {
			return visitor.visitCondition(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class WhileStatementContext extends ParserRuleContext {
	constructor(parser?: RubenScriptParser, parent?: ParserRuleContext, invokingState?: number) {
		super(parent, invokingState);
    	this.parser = parser;
	}
	public WHILE(): TerminalNode {
		return this.getToken(RubenScriptParser.WHILE, 0);
	}
	public LPAREN(): TerminalNode {
		return this.getToken(RubenScriptParser.LPAREN, 0);
	}
	public condition(): ConditionContext {
		return this.getTypedRuleContext(ConditionContext, 0) as ConditionContext;
	}
	public RPAREN(): TerminalNode {
		return this.getToken(RubenScriptParser.RPAREN, 0);
	}
	public LBRACE(): TerminalNode {
		return this.getToken(RubenScriptParser.LBRACE, 0);
	}
	public RBRACE(): TerminalNode {
		return this.getToken(RubenScriptParser.RBRACE, 0);
	}
	public statement_list(): StatementContext[] {
		return this.getTypedRuleContexts(StatementContext) as StatementContext[];
	}
	public statement(i: number): StatementContext {
		return this.getTypedRuleContext(StatementContext, i) as StatementContext;
	}
    public get ruleIndex(): number {
    	return RubenScriptParser.RULE_whileStatement;
	}
	public enterRule(listener: RubenScriptListener): void {
	    if(listener.enterWhileStatement) {
	 		listener.enterWhileStatement(this);
		}
	}
	public exitRule(listener: RubenScriptListener): void {
	    if(listener.exitWhileStatement) {
	 		listener.exitWhileStatement(this);
		}
	}
	// @Override
	public accept<Result>(visitor: RubenScriptVisitor<Result>): Result {
		if (visitor.visitWhileStatement) {
			return visitor.visitWhileStatement(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class ForStatementContext extends ParserRuleContext {
	constructor(parser?: RubenScriptParser, parent?: ParserRuleContext, invokingState?: number) {
		super(parent, invokingState);
    	this.parser = parser;
	}
	public FOR(): TerminalNode {
		return this.getToken(RubenScriptParser.FOR, 0);
	}
	public LPAREN(): TerminalNode {
		return this.getToken(RubenScriptParser.LPAREN, 0);
	}
	public SEMI(): TerminalNode {
		return this.getToken(RubenScriptParser.SEMI, 0);
	}
	public RPAREN(): TerminalNode {
		return this.getToken(RubenScriptParser.RPAREN, 0);
	}
	public LBRACE(): TerminalNode {
		return this.getToken(RubenScriptParser.LBRACE, 0);
	}
	public RBRACE(): TerminalNode {
		return this.getToken(RubenScriptParser.RBRACE, 0);
	}
	public variableDeclaration(): VariableDeclarationContext {
		return this.getTypedRuleContext(VariableDeclarationContext, 0) as VariableDeclarationContext;
	}
	public condition(): ConditionContext {
		return this.getTypedRuleContext(ConditionContext, 0) as ConditionContext;
	}
	public assignment(): AssignmentContext {
		return this.getTypedRuleContext(AssignmentContext, 0) as AssignmentContext;
	}
	public statement_list(): StatementContext[] {
		return this.getTypedRuleContexts(StatementContext) as StatementContext[];
	}
	public statement(i: number): StatementContext {
		return this.getTypedRuleContext(StatementContext, i) as StatementContext;
	}
    public get ruleIndex(): number {
    	return RubenScriptParser.RULE_forStatement;
	}
	public enterRule(listener: RubenScriptListener): void {
	    if(listener.enterForStatement) {
	 		listener.enterForStatement(this);
		}
	}
	public exitRule(listener: RubenScriptListener): void {
	    if(listener.exitForStatement) {
	 		listener.exitForStatement(this);
		}
	}
	// @Override
	public accept<Result>(visitor: RubenScriptVisitor<Result>): Result {
		if (visitor.visitForStatement) {
			return visitor.visitForStatement(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class ReturnStatementContext extends ParserRuleContext {
	constructor(parser?: RubenScriptParser, parent?: ParserRuleContext, invokingState?: number) {
		super(parent, invokingState);
    	this.parser = parser;
	}
	public RETURN(): TerminalNode {
		return this.getToken(RubenScriptParser.RETURN, 0);
	}
	public SEMI(): TerminalNode {
		return this.getToken(RubenScriptParser.SEMI, 0);
	}
	public expression(): ExpressionContext {
		return this.getTypedRuleContext(ExpressionContext, 0) as ExpressionContext;
	}
    public get ruleIndex(): number {
    	return RubenScriptParser.RULE_returnStatement;
	}
	public enterRule(listener: RubenScriptListener): void {
	    if(listener.enterReturnStatement) {
	 		listener.enterReturnStatement(this);
		}
	}
	public exitRule(listener: RubenScriptListener): void {
	    if(listener.exitReturnStatement) {
	 		listener.exitReturnStatement(this);
		}
	}
	// @Override
	public accept<Result>(visitor: RubenScriptVisitor<Result>): Result {
		if (visitor.visitReturnStatement) {
			return visitor.visitReturnStatement(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}
