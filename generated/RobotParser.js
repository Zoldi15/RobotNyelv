// Generated from Robot.g4 by ANTLR 4.13.2
// jshint ignore: start
import antlr4 from 'antlr4';
import RobotListener from './RobotListener.js';
import RobotVisitor from './RobotVisitor.js';

const serializedATN = [4,1,22,73,2,0,7,0,2,1,7,1,2,2,7,2,2,3,7,3,2,4,7,4,
2,5,7,5,2,6,7,6,2,7,7,7,2,8,7,8,2,9,7,9,2,10,7,10,1,0,5,0,24,8,0,10,0,12,
0,27,9,0,1,0,1,0,1,1,1,1,3,1,33,8,1,1,2,1,2,3,2,37,8,2,1,2,1,2,1,3,1,3,1,
3,1,3,1,4,1,4,4,4,47,8,4,11,4,12,4,48,1,4,1,4,1,5,1,5,3,5,55,8,5,1,6,1,6,
1,6,1,6,3,6,61,8,6,1,7,1,7,1,7,1,7,1,8,1,8,1,9,1,9,1,10,1,10,1,10,0,0,11,
0,2,4,6,8,10,12,14,16,18,20,0,3,1,0,3,5,1,0,9,14,1,0,15,18,68,0,25,1,0,0,
0,2,32,1,0,0,0,4,34,1,0,0,0,6,40,1,0,0,0,8,44,1,0,0,0,10,52,1,0,0,0,12,60,
1,0,0,0,14,62,1,0,0,0,16,66,1,0,0,0,18,68,1,0,0,0,20,70,1,0,0,0,22,24,3,
2,1,0,23,22,1,0,0,0,24,27,1,0,0,0,25,23,1,0,0,0,25,26,1,0,0,0,26,28,1,0,
0,0,27,25,1,0,0,0,28,29,5,0,0,1,29,1,1,0,0,0,30,33,3,4,2,0,31,33,3,6,3,0,
32,30,1,0,0,0,32,31,1,0,0,0,33,3,1,0,0,0,34,36,3,12,6,0,35,37,3,10,5,0,36,
35,1,0,0,0,36,37,1,0,0,0,37,38,1,0,0,0,38,39,5,19,0,0,39,5,1,0,0,0,40,41,
3,8,4,0,41,42,3,10,5,0,42,43,5,19,0,0,43,7,1,0,0,0,44,46,5,1,0,0,45,47,3,
2,1,0,46,45,1,0,0,0,47,48,1,0,0,0,48,46,1,0,0,0,48,49,1,0,0,0,49,50,1,0,
0,0,50,51,5,2,0,0,51,9,1,0,0,0,52,54,5,8,0,0,53,55,5,18,0,0,54,53,1,0,0,
0,54,55,1,0,0,0,55,11,1,0,0,0,56,61,3,14,7,0,57,61,5,6,0,0,58,59,5,7,0,0,
59,61,3,18,9,0,60,56,1,0,0,0,60,57,1,0,0,0,60,58,1,0,0,0,61,13,1,0,0,0,62,
63,3,16,8,0,63,64,3,18,9,0,64,65,3,20,10,0,65,15,1,0,0,0,66,67,7,0,0,0,67,
17,1,0,0,0,68,69,7,1,0,0,69,19,1,0,0,0,70,71,7,2,0,0,71,21,1,0,0,0,6,25,
32,36,48,54,60];


const atn = new antlr4.atn.ATNDeserializer().deserialize(serializedATN);

const decisionsToDFA = atn.decisionToState.map( (ds, index) => new antlr4.dfa.DFA(ds, index) );

const sharedContextCache = new antlr4.atn.PredictionContextCache();

export default class RobotParser extends antlr4.Parser {

    static grammarFileName = "Robot.g4";
    static literalNames = [ null, "'('", "')'" ];
    static symbolicNames = [ null, null, null, "TURN", "MOVE", "LOOK", "JUMP", 
                             "CROUCH", "REPEAT", "LEFT", "RIGHT", "UP", 
                             "DOWN", "FORW", "BACK", "DEG_FLOAT", "DEG_INT", 
                             "FLOAT", "INT", "END", "LINE_COMMENT", "BLOCK_COMMENT", 
                             "WS" ];
    static ruleNames = [ "program", "statement", "commandStmt", "blockStmt", 
                         "block", "repeatClause", "command", "motion", "action", 
                         "direction", "measure" ];

    constructor(input) {
        super(input);
        this._interp = new antlr4.atn.ParserATNSimulator(this, atn, decisionsToDFA, sharedContextCache);
        this.ruleNames = RobotParser.ruleNames;
        this.literalNames = RobotParser.literalNames;
        this.symbolicNames = RobotParser.symbolicNames;
    }



	program() {
	    let localctx = new ProgramContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 0, RobotParser.RULE_program);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 25;
	        this._errHandler.sync(this);
	        _la = this._input.LA(1);
	        while((((_la) & ~0x1f) === 0 && ((1 << _la) & 250) !== 0)) {
	            this.state = 22;
	            this.statement();
	            this.state = 27;
	            this._errHandler.sync(this);
	            _la = this._input.LA(1);
	        }
	        this.state = 28;
	        this.match(RobotParser.EOF);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	statement() {
	    let localctx = new StatementContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 2, RobotParser.RULE_statement);
	    try {
	        this.state = 32;
	        this._errHandler.sync(this);
	        switch(this._input.LA(1)) {
	        case 3:
	        case 4:
	        case 5:
	        case 6:
	        case 7:
	            this.enterOuterAlt(localctx, 1);
	            this.state = 30;
	            this.commandStmt();
	            break;
	        case 1:
	            this.enterOuterAlt(localctx, 2);
	            this.state = 31;
	            this.blockStmt();
	            break;
	        default:
	            throw new antlr4.error.NoViableAltException(this);
	        }
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	commandStmt() {
	    let localctx = new CommandStmtContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 4, RobotParser.RULE_commandStmt);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 34;
	        this.command();
	        this.state = 36;
	        this._errHandler.sync(this);
	        _la = this._input.LA(1);
	        if(_la===8) {
	            this.state = 35;
	            this.repeatClause();
	        }

	        this.state = 38;
	        this.match(RobotParser.END);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	blockStmt() {
	    let localctx = new BlockStmtContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 6, RobotParser.RULE_blockStmt);
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 40;
	        this.block();
	        this.state = 41;
	        this.repeatClause();
	        this.state = 42;
	        this.match(RobotParser.END);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	block() {
	    let localctx = new BlockContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 8, RobotParser.RULE_block);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 44;
	        this.match(RobotParser.T__0);
	        this.state = 46; 
	        this._errHandler.sync(this);
	        _la = this._input.LA(1);
	        do {
	            this.state = 45;
	            this.statement();
	            this.state = 48; 
	            this._errHandler.sync(this);
	            _la = this._input.LA(1);
	        } while((((_la) & ~0x1f) === 0 && ((1 << _la) & 250) !== 0));
	        this.state = 50;
	        this.match(RobotParser.T__1);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	repeatClause() {
	    let localctx = new RepeatClauseContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 10, RobotParser.RULE_repeatClause);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 52;
	        this.match(RobotParser.REPEAT);
	        this.state = 54;
	        this._errHandler.sync(this);
	        _la = this._input.LA(1);
	        if(_la===18) {
	            this.state = 53;
	            this.match(RobotParser.INT);
	        }

	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	command() {
	    let localctx = new CommandContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 12, RobotParser.RULE_command);
	    try {
	        this.state = 60;
	        this._errHandler.sync(this);
	        switch(this._input.LA(1)) {
	        case 3:
	        case 4:
	        case 5:
	            this.enterOuterAlt(localctx, 1);
	            this.state = 56;
	            this.motion();
	            break;
	        case 6:
	            this.enterOuterAlt(localctx, 2);
	            this.state = 57;
	            this.match(RobotParser.JUMP);
	            break;
	        case 7:
	            this.enterOuterAlt(localctx, 3);
	            this.state = 58;
	            this.match(RobotParser.CROUCH);
	            this.state = 59;
	            this.direction();
	            break;
	        default:
	            throw new antlr4.error.NoViableAltException(this);
	        }
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	motion() {
	    let localctx = new MotionContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 14, RobotParser.RULE_motion);
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 62;
	        this.action();
	        this.state = 63;
	        this.direction();
	        this.state = 64;
	        this.measure();
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	action() {
	    let localctx = new ActionContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 16, RobotParser.RULE_action);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 66;
	        _la = this._input.LA(1);
	        if(!((((_la) & ~0x1f) === 0 && ((1 << _la) & 56) !== 0))) {
	        this._errHandler.recoverInline(this);
	        }
	        else {
	        	this._errHandler.reportMatch(this);
	            this.consume();
	        }
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	direction() {
	    let localctx = new DirectionContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 18, RobotParser.RULE_direction);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 68;
	        _la = this._input.LA(1);
	        if(!((((_la) & ~0x1f) === 0 && ((1 << _la) & 32256) !== 0))) {
	        this._errHandler.recoverInline(this);
	        }
	        else {
	        	this._errHandler.reportMatch(this);
	            this.consume();
	        }
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	measure() {
	    let localctx = new MeasureContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 20, RobotParser.RULE_measure);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 70;
	        _la = this._input.LA(1);
	        if(!((((_la) & ~0x1f) === 0 && ((1 << _la) & 491520) !== 0))) {
	        this._errHandler.recoverInline(this);
	        }
	        else {
	        	this._errHandler.reportMatch(this);
	            this.consume();
	        }
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}


}

RobotParser.EOF = antlr4.Token.EOF;
RobotParser.T__0 = 1;
RobotParser.T__1 = 2;
RobotParser.TURN = 3;
RobotParser.MOVE = 4;
RobotParser.LOOK = 5;
RobotParser.JUMP = 6;
RobotParser.CROUCH = 7;
RobotParser.REPEAT = 8;
RobotParser.LEFT = 9;
RobotParser.RIGHT = 10;
RobotParser.UP = 11;
RobotParser.DOWN = 12;
RobotParser.FORW = 13;
RobotParser.BACK = 14;
RobotParser.DEG_FLOAT = 15;
RobotParser.DEG_INT = 16;
RobotParser.FLOAT = 17;
RobotParser.INT = 18;
RobotParser.END = 19;
RobotParser.LINE_COMMENT = 20;
RobotParser.BLOCK_COMMENT = 21;
RobotParser.WS = 22;

RobotParser.RULE_program = 0;
RobotParser.RULE_statement = 1;
RobotParser.RULE_commandStmt = 2;
RobotParser.RULE_blockStmt = 3;
RobotParser.RULE_block = 4;
RobotParser.RULE_repeatClause = 5;
RobotParser.RULE_command = 6;
RobotParser.RULE_motion = 7;
RobotParser.RULE_action = 8;
RobotParser.RULE_direction = 9;
RobotParser.RULE_measure = 10;

class ProgramContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = RobotParser.RULE_program;
    }

	EOF() {
	    return this.getToken(RobotParser.EOF, 0);
	};

	statement = function(i) {
	    if(i===undefined) {
	        i = null;
	    }
	    if(i===null) {
	        return this.getTypedRuleContexts(StatementContext);
	    } else {
	        return this.getTypedRuleContext(StatementContext,i);
	    }
	};

	enterRule(listener) {
	    if(listener instanceof RobotListener ) {
	        listener.enterProgram(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof RobotListener ) {
	        listener.exitProgram(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof RobotVisitor ) {
	        return visitor.visitProgram(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class StatementContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = RobotParser.RULE_statement;
    }

	commandStmt() {
	    return this.getTypedRuleContext(CommandStmtContext,0);
	};

	blockStmt() {
	    return this.getTypedRuleContext(BlockStmtContext,0);
	};

	enterRule(listener) {
	    if(listener instanceof RobotListener ) {
	        listener.enterStatement(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof RobotListener ) {
	        listener.exitStatement(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof RobotVisitor ) {
	        return visitor.visitStatement(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class CommandStmtContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = RobotParser.RULE_commandStmt;
    }

	command() {
	    return this.getTypedRuleContext(CommandContext,0);
	};

	END() {
	    return this.getToken(RobotParser.END, 0);
	};

	repeatClause() {
	    return this.getTypedRuleContext(RepeatClauseContext,0);
	};

	enterRule(listener) {
	    if(listener instanceof RobotListener ) {
	        listener.enterCommandStmt(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof RobotListener ) {
	        listener.exitCommandStmt(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof RobotVisitor ) {
	        return visitor.visitCommandStmt(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class BlockStmtContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = RobotParser.RULE_blockStmt;
    }

	block() {
	    return this.getTypedRuleContext(BlockContext,0);
	};

	repeatClause() {
	    return this.getTypedRuleContext(RepeatClauseContext,0);
	};

	END() {
	    return this.getToken(RobotParser.END, 0);
	};

	enterRule(listener) {
	    if(listener instanceof RobotListener ) {
	        listener.enterBlockStmt(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof RobotListener ) {
	        listener.exitBlockStmt(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof RobotVisitor ) {
	        return visitor.visitBlockStmt(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class BlockContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = RobotParser.RULE_block;
    }

	statement = function(i) {
	    if(i===undefined) {
	        i = null;
	    }
	    if(i===null) {
	        return this.getTypedRuleContexts(StatementContext);
	    } else {
	        return this.getTypedRuleContext(StatementContext,i);
	    }
	};

	enterRule(listener) {
	    if(listener instanceof RobotListener ) {
	        listener.enterBlock(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof RobotListener ) {
	        listener.exitBlock(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof RobotVisitor ) {
	        return visitor.visitBlock(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class RepeatClauseContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = RobotParser.RULE_repeatClause;
    }

	REPEAT() {
	    return this.getToken(RobotParser.REPEAT, 0);
	};

	INT() {
	    return this.getToken(RobotParser.INT, 0);
	};

	enterRule(listener) {
	    if(listener instanceof RobotListener ) {
	        listener.enterRepeatClause(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof RobotListener ) {
	        listener.exitRepeatClause(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof RobotVisitor ) {
	        return visitor.visitRepeatClause(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class CommandContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = RobotParser.RULE_command;
    }

	motion() {
	    return this.getTypedRuleContext(MotionContext,0);
	};

	JUMP() {
	    return this.getToken(RobotParser.JUMP, 0);
	};

	CROUCH() {
	    return this.getToken(RobotParser.CROUCH, 0);
	};

	direction() {
	    return this.getTypedRuleContext(DirectionContext,0);
	};

	enterRule(listener) {
	    if(listener instanceof RobotListener ) {
	        listener.enterCommand(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof RobotListener ) {
	        listener.exitCommand(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof RobotVisitor ) {
	        return visitor.visitCommand(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class MotionContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = RobotParser.RULE_motion;
    }

	action() {
	    return this.getTypedRuleContext(ActionContext,0);
	};

	direction() {
	    return this.getTypedRuleContext(DirectionContext,0);
	};

	measure() {
	    return this.getTypedRuleContext(MeasureContext,0);
	};

	enterRule(listener) {
	    if(listener instanceof RobotListener ) {
	        listener.enterMotion(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof RobotListener ) {
	        listener.exitMotion(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof RobotVisitor ) {
	        return visitor.visitMotion(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class ActionContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = RobotParser.RULE_action;
    }

	TURN() {
	    return this.getToken(RobotParser.TURN, 0);
	};

	MOVE() {
	    return this.getToken(RobotParser.MOVE, 0);
	};

	LOOK() {
	    return this.getToken(RobotParser.LOOK, 0);
	};

	enterRule(listener) {
	    if(listener instanceof RobotListener ) {
	        listener.enterAction(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof RobotListener ) {
	        listener.exitAction(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof RobotVisitor ) {
	        return visitor.visitAction(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class DirectionContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = RobotParser.RULE_direction;
    }

	LEFT() {
	    return this.getToken(RobotParser.LEFT, 0);
	};

	RIGHT() {
	    return this.getToken(RobotParser.RIGHT, 0);
	};

	UP() {
	    return this.getToken(RobotParser.UP, 0);
	};

	DOWN() {
	    return this.getToken(RobotParser.DOWN, 0);
	};

	FORW() {
	    return this.getToken(RobotParser.FORW, 0);
	};

	BACK() {
	    return this.getToken(RobotParser.BACK, 0);
	};

	enterRule(listener) {
	    if(listener instanceof RobotListener ) {
	        listener.enterDirection(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof RobotListener ) {
	        listener.exitDirection(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof RobotVisitor ) {
	        return visitor.visitDirection(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class MeasureContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = RobotParser.RULE_measure;
    }

	INT() {
	    return this.getToken(RobotParser.INT, 0);
	};

	FLOAT() {
	    return this.getToken(RobotParser.FLOAT, 0);
	};

	DEG_INT() {
	    return this.getToken(RobotParser.DEG_INT, 0);
	};

	DEG_FLOAT() {
	    return this.getToken(RobotParser.DEG_FLOAT, 0);
	};

	enterRule(listener) {
	    if(listener instanceof RobotListener ) {
	        listener.enterMeasure(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof RobotListener ) {
	        listener.exitMeasure(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof RobotVisitor ) {
	        return visitor.visitMeasure(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}




RobotParser.ProgramContext = ProgramContext; 
RobotParser.StatementContext = StatementContext; 
RobotParser.CommandStmtContext = CommandStmtContext; 
RobotParser.BlockStmtContext = BlockStmtContext; 
RobotParser.BlockContext = BlockContext; 
RobotParser.RepeatClauseContext = RepeatClauseContext; 
RobotParser.CommandContext = CommandContext; 
RobotParser.MotionContext = MotionContext; 
RobotParser.ActionContext = ActionContext; 
RobotParser.DirectionContext = DirectionContext; 
RobotParser.MeasureContext = MeasureContext; 
