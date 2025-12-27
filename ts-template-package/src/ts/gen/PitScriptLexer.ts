// Generated from PitScript.g4 by ANTLR 4.13.2
// noinspection ES6UnusedImports,JSUnusedGlobalSymbols,JSUnusedLocalSymbols
import {
	ATN,
	ATNDeserializer,
	CharStream,
	DecisionState, DFA,
	Lexer,
	LexerATNSimulator,
	RuleContext,
	PredictionContextCache,
	Token
} from "antlr4";
export default class PitScriptLexer extends Lexer {
	public static readonly PIT = 1;
	public static readonly SECTOR = 2;
	public static readonly ALTERNATE = 3;
	public static readonly STINT = 4;
	public static readonly LAP = 5;
	public static readonly BOXBOX = 6;
	public static readonly PACE_TYPE = 7;
	public static readonly RADIO_TYPE = 8;
	public static readonly FLAG_TYPE = 9;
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
	public static readonly EOF = Token.EOF;

	public static readonly channelNames: string[] = [ "DEFAULT_TOKEN_CHANNEL", "HIDDEN" ];
	public static readonly literalNames: (string | null)[] = [ null, "'pit'", 
                                                            "'sector'", 
                                                            "'alternate'", 
                                                            "'stint'", "'lap'", 
                                                            "'boxbox'", 
                                                            "'pace'", "'radio'", 
                                                            "'flag'", null, 
                                                            null, null, 
                                                            null, "'='", 
                                                            "'+'", "'-'", 
                                                            "'*'", "'/'", 
                                                            "'=='", "'!='", 
                                                            "'<'", "'>'", 
                                                            "'<='", "'>='", 
                                                            "'('", "')'", 
                                                            "'{'", "'}'", 
                                                            "';'", "','", 
                                                            "':'" ];
	public static readonly symbolicNames: (string | null)[] = [ null, "PIT", 
                                                             "SECTOR", "ALTERNATE", 
                                                             "STINT", "LAP", 
                                                             "BOXBOX", "PACE_TYPE", 
                                                             "RADIO_TYPE", 
                                                             "FLAG_TYPE", 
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
	public static readonly modeNames: string[] = [ "DEFAULT_MODE", ];

	public static readonly ruleNames: string[] = [
		"PIT", "SECTOR", "ALTERNATE", "STINT", "LAP", "BOXBOX", "PACE_TYPE", "RADIO_TYPE", 
		"FLAG_TYPE", "INT", "STRING", "BOOLEAN", "ID", "ASSIGN", "PLUS", "MINUS", 
		"TIMES", "DIV", "EQ", "NEQ", "LT", "GT", "LEQ", "GEQ", "LPAREN", "RPAREN", 
		"LBRACE", "RBRACE", "SEMI", "COMMA", "COLON", "WS", "COMMENT",
	];


	constructor(input: CharStream) {
		super(input);
		this._interp = new LexerATNSimulator(this, PitScriptLexer._ATN, PitScriptLexer.DecisionsToDFA, new PredictionContextCache());
	}

	public get grammarFileName(): string { return "PitScript.g4"; }

	public get literalNames(): (string | null)[] { return PitScriptLexer.literalNames; }
	public get symbolicNames(): (string | null)[] { return PitScriptLexer.symbolicNames; }
	public get ruleNames(): string[] { return PitScriptLexer.ruleNames; }

	public get serializedATN(): number[] { return PitScriptLexer._serializedATN; }

	public get channelNames(): string[] { return PitScriptLexer.channelNames; }

	public get modeNames(): string[] { return PitScriptLexer.modeNames; }

	public static readonly _serializedATN: number[] = [4,0,33,210,6,-1,2,0,
	7,0,2,1,7,1,2,2,7,2,2,3,7,3,2,4,7,4,2,5,7,5,2,6,7,6,2,7,7,7,2,8,7,8,2,9,
	7,9,2,10,7,10,2,11,7,11,2,12,7,12,2,13,7,13,2,14,7,14,2,15,7,15,2,16,7,
	16,2,17,7,17,2,18,7,18,2,19,7,19,2,20,7,20,2,21,7,21,2,22,7,22,2,23,7,23,
	2,24,7,24,2,25,7,25,2,26,7,26,2,27,7,27,2,28,7,28,2,29,7,29,2,30,7,30,2,
	31,7,31,2,32,7,32,1,0,1,0,1,0,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,1,2,1,
	2,1,2,1,2,1,2,1,2,1,2,1,2,1,2,1,3,1,3,1,3,1,3,1,3,1,3,1,4,1,4,1,4,1,4,1,
	5,1,5,1,5,1,5,1,5,1,5,1,5,1,6,1,6,1,6,1,6,1,6,1,7,1,7,1,7,1,7,1,7,1,7,1,
	8,1,8,1,8,1,8,1,8,1,9,4,9,123,8,9,11,9,12,9,124,1,10,1,10,5,10,129,8,10,
	10,10,12,10,132,9,10,1,10,1,10,1,11,1,11,1,11,1,11,1,11,1,11,1,11,1,11,
	3,11,144,8,11,1,12,1,12,5,12,148,8,12,10,12,12,12,151,9,12,1,13,1,13,1,
	14,1,14,1,15,1,15,1,16,1,16,1,17,1,17,1,18,1,18,1,18,1,19,1,19,1,19,1,20,
	1,20,1,21,1,21,1,22,1,22,1,22,1,23,1,23,1,23,1,24,1,24,1,25,1,25,1,26,1,
	26,1,27,1,27,1,28,1,28,1,29,1,29,1,30,1,30,1,31,4,31,194,8,31,11,31,12,
	31,195,1,31,1,31,1,32,1,32,1,32,1,32,5,32,204,8,32,10,32,12,32,207,9,32,
	1,32,1,32,1,130,0,33,1,1,3,2,5,3,7,4,9,5,11,6,13,7,15,8,17,9,19,10,21,11,
	23,12,25,13,27,14,29,15,31,16,33,17,35,18,37,19,39,20,41,21,43,22,45,23,
	47,24,49,25,51,26,53,27,55,28,57,29,59,30,61,31,63,32,65,33,1,0,5,1,0,48,
	57,3,0,65,90,95,95,97,122,4,0,48,57,65,90,95,95,97,122,3,0,9,10,13,13,32,
	32,2,0,10,10,13,13,215,0,1,1,0,0,0,0,3,1,0,0,0,0,5,1,0,0,0,0,7,1,0,0,0,
	0,9,1,0,0,0,0,11,1,0,0,0,0,13,1,0,0,0,0,15,1,0,0,0,0,17,1,0,0,0,0,19,1,
	0,0,0,0,21,1,0,0,0,0,23,1,0,0,0,0,25,1,0,0,0,0,27,1,0,0,0,0,29,1,0,0,0,
	0,31,1,0,0,0,0,33,1,0,0,0,0,35,1,0,0,0,0,37,1,0,0,0,0,39,1,0,0,0,0,41,1,
	0,0,0,0,43,1,0,0,0,0,45,1,0,0,0,0,47,1,0,0,0,0,49,1,0,0,0,0,51,1,0,0,0,
	0,53,1,0,0,0,0,55,1,0,0,0,0,57,1,0,0,0,0,59,1,0,0,0,0,61,1,0,0,0,0,63,1,
	0,0,0,0,65,1,0,0,0,1,67,1,0,0,0,3,71,1,0,0,0,5,78,1,0,0,0,7,88,1,0,0,0,
	9,94,1,0,0,0,11,98,1,0,0,0,13,105,1,0,0,0,15,110,1,0,0,0,17,116,1,0,0,0,
	19,122,1,0,0,0,21,126,1,0,0,0,23,143,1,0,0,0,25,145,1,0,0,0,27,152,1,0,
	0,0,29,154,1,0,0,0,31,156,1,0,0,0,33,158,1,0,0,0,35,160,1,0,0,0,37,162,
	1,0,0,0,39,165,1,0,0,0,41,168,1,0,0,0,43,170,1,0,0,0,45,172,1,0,0,0,47,
	175,1,0,0,0,49,178,1,0,0,0,51,180,1,0,0,0,53,182,1,0,0,0,55,184,1,0,0,0,
	57,186,1,0,0,0,59,188,1,0,0,0,61,190,1,0,0,0,63,193,1,0,0,0,65,199,1,0,
	0,0,67,68,5,112,0,0,68,69,5,105,0,0,69,70,5,116,0,0,70,2,1,0,0,0,71,72,
	5,115,0,0,72,73,5,101,0,0,73,74,5,99,0,0,74,75,5,116,0,0,75,76,5,111,0,
	0,76,77,5,114,0,0,77,4,1,0,0,0,78,79,5,97,0,0,79,80,5,108,0,0,80,81,5,116,
	0,0,81,82,5,101,0,0,82,83,5,114,0,0,83,84,5,110,0,0,84,85,5,97,0,0,85,86,
	5,116,0,0,86,87,5,101,0,0,87,6,1,0,0,0,88,89,5,115,0,0,89,90,5,116,0,0,
	90,91,5,105,0,0,91,92,5,110,0,0,92,93,5,116,0,0,93,8,1,0,0,0,94,95,5,108,
	0,0,95,96,5,97,0,0,96,97,5,112,0,0,97,10,1,0,0,0,98,99,5,98,0,0,99,100,
	5,111,0,0,100,101,5,120,0,0,101,102,5,98,0,0,102,103,5,111,0,0,103,104,
	5,120,0,0,104,12,1,0,0,0,105,106,5,112,0,0,106,107,5,97,0,0,107,108,5,99,
	0,0,108,109,5,101,0,0,109,14,1,0,0,0,110,111,5,114,0,0,111,112,5,97,0,0,
	112,113,5,100,0,0,113,114,5,105,0,0,114,115,5,111,0,0,115,16,1,0,0,0,116,
	117,5,102,0,0,117,118,5,108,0,0,118,119,5,97,0,0,119,120,5,103,0,0,120,
	18,1,0,0,0,121,123,7,0,0,0,122,121,1,0,0,0,123,124,1,0,0,0,124,122,1,0,
	0,0,124,125,1,0,0,0,125,20,1,0,0,0,126,130,5,34,0,0,127,129,9,0,0,0,128,
	127,1,0,0,0,129,132,1,0,0,0,130,131,1,0,0,0,130,128,1,0,0,0,131,133,1,0,
	0,0,132,130,1,0,0,0,133,134,5,34,0,0,134,22,1,0,0,0,135,136,5,103,0,0,136,
	137,5,114,0,0,137,138,5,101,0,0,138,139,5,101,0,0,139,144,5,110,0,0,140,
	141,5,114,0,0,141,142,5,101,0,0,142,144,5,100,0,0,143,135,1,0,0,0,143,140,
	1,0,0,0,144,24,1,0,0,0,145,149,7,1,0,0,146,148,7,2,0,0,147,146,1,0,0,0,
	148,151,1,0,0,0,149,147,1,0,0,0,149,150,1,0,0,0,150,26,1,0,0,0,151,149,
	1,0,0,0,152,153,5,61,0,0,153,28,1,0,0,0,154,155,5,43,0,0,155,30,1,0,0,0,
	156,157,5,45,0,0,157,32,1,0,0,0,158,159,5,42,0,0,159,34,1,0,0,0,160,161,
	5,47,0,0,161,36,1,0,0,0,162,163,5,61,0,0,163,164,5,61,0,0,164,38,1,0,0,
	0,165,166,5,33,0,0,166,167,5,61,0,0,167,40,1,0,0,0,168,169,5,60,0,0,169,
	42,1,0,0,0,170,171,5,62,0,0,171,44,1,0,0,0,172,173,5,60,0,0,173,174,5,61,
	0,0,174,46,1,0,0,0,175,176,5,62,0,0,176,177,5,61,0,0,177,48,1,0,0,0,178,
	179,5,40,0,0,179,50,1,0,0,0,180,181,5,41,0,0,181,52,1,0,0,0,182,183,5,123,
	0,0,183,54,1,0,0,0,184,185,5,125,0,0,185,56,1,0,0,0,186,187,5,59,0,0,187,
	58,1,0,0,0,188,189,5,44,0,0,189,60,1,0,0,0,190,191,5,58,0,0,191,62,1,0,
	0,0,192,194,7,3,0,0,193,192,1,0,0,0,194,195,1,0,0,0,195,193,1,0,0,0,195,
	196,1,0,0,0,196,197,1,0,0,0,197,198,6,31,0,0,198,64,1,0,0,0,199,200,5,47,
	0,0,200,201,5,47,0,0,201,205,1,0,0,0,202,204,8,4,0,0,203,202,1,0,0,0,204,
	207,1,0,0,0,205,203,1,0,0,0,205,206,1,0,0,0,206,208,1,0,0,0,207,205,1,0,
	0,0,208,209,6,32,0,0,209,66,1,0,0,0,7,0,124,130,143,149,195,205,1,6,0,0];

	private static __ATN: ATN;
	public static get _ATN(): ATN {
		if (!PitScriptLexer.__ATN) {
			PitScriptLexer.__ATN = new ATNDeserializer().deserialize(PitScriptLexer._serializedATN);
		}

		return PitScriptLexer.__ATN;
	}


	static DecisionsToDFA = PitScriptLexer._ATN.decisionToState.map( (ds: DecisionState, index: number) => new DFA(ds, index) );
}