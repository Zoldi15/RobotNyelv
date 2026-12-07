grammar Robot;

// ---------- Parser ----------

program      : statement* EOF ;
statement    : commandStmt | blockStmt ;

commandStmt  : command repeatClause? END ;
blockStmt    : block repeatClause END ;

block        : '(' statement+ ')' ;
repeatClause : REPEAT INT? ;

command      : motion | JUMP | CROUCH direction | tpmotion ;
motion       : action direction measure ;

action       : TURN | MOVE | LOOK ;
direction    : LEFT | RIGHT | UP | DOWN | FORW | BACK ;
measure      : INT | FLOAT | DEG_INT | DEG_FLOAT ;

tpmotion : TELEPORT coord coord ;
coord    : MINUS? (INT | FLOAT) ;

// ---------- Lexer ----------

TURN   : 'turn'   | 'trn' ;
MOVE   : 'move'   | 'mv'  ;
LOOK   : 'look'   | 'lk'  ;
JUMP   : 'jump'   | 'jmp' ;
CROUCH : 'crouch' | 'rch' ;
REPEAT : 'repeat' | 'rep' ;

TELEPORT : 'tp' ;
MINUS    : '-' ;

LEFT   : 'left'  | 'l' ;
RIGHT  : 'right' | 'r' ;
UP     : 'up'    | 'u' ;
DOWN   : 'down'  | 'd' ;
FORW   : 'forw'  | 'f' ;
BACK   : 'back'  | 'b' ;

DEG_FLOAT : [0-9]+ '.' [0-9]+ ('deg' | 'd') ;
DEG_INT   : [0-9]+ ('deg' | 'd') ;
FLOAT     : [0-9]+ '.' [0-9]+ ;
INT       : [0-9]+ ;

END           : ';' [0-9]* ;                  // ';' vagy ';100' (összeírva)
LINE_COMMENT  : '//' ~[\r\n]* -> skip ;
BLOCK_COMMENT : '\\\\' .*? '\\\\' -> skip ;   // két visszaper között
WS            : [ \t\r\n]+ -> skip ;