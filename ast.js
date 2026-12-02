import RobotVisitor from './generated/RobotVisitor.js';

const VERB = { turn:'turn', trn:'turn', move:'move', mv:'move', look:'look', lk:'look',
               crouch:'crouch', rch:'crouch' };
const DIR  = { left:'left', l:'left', right:'right', r:'right', up:'up', u:'up',
               down:'down', d:'down', forw:'forw', f:'forw', back:'back', b:'back' };

const pos = ctx => ({ line: ctx.start.line, col: ctx.start.column + 1 });

export class AstBuilder extends RobotVisitor {
  visitProgram(ctx) {
    return { type: 'Program', body: ctx.statement().map(s => this.visit(s)) };
  }

  // átadó szabályok (nincs saját címkéjük)
  visitStatement(ctx) { return this.visit(ctx.getChild(0)); }

  visitCommand(ctx) {
    if (ctx.JUMP()) return { type: 'Motion', verb: 'jump', dir: null, value: null, deg: false };
    if (ctx.CROUCH()) return { type: 'Motion', verb: 'crouch', dir: DIR[ctx.direction().getText()], value: null, deg: false };

    return this.visit(ctx.getChild(0)); 
  }

  visitCommandStmt(ctx) {
    return { ...this.visit(ctx.command()), ...this.tail(ctx), ...pos(ctx) };
  }
  visitBlockStmt(ctx) {
    return { type: 'Block', body: ctx.block().statement().map(s => this.visit(s)),
              ...this.tail(ctx), ...pos(ctx) };
  }

  visitMotion(ctx) {
    const m = /^(\d+(?:\.\d+)?)(deg|d)?$/.exec(ctx.measure().getText());
    return {
      type: 'Motion',
      verb: VERB[ctx.action().getText()],
      dir: DIR[ctx.direction().getText()],
      value: parseFloat(m[1]),
      deg: m[2] !== undefined
    };
  }

  // repeat (alapértelmezés 1, szám nélkül Infinity) és időzítés (ms)
  tail(ctx) {
    const rc = ctx.repeatClause();
    const repeat = !rc ? 1 : rc.INT() ? parseInt(rc.INT().getText(), 10) : Infinity;
    const delay = parseInt(ctx.END().getText().slice(1) || '0', 10);
    return { repeat, delay };
  }
}