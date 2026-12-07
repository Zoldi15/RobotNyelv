import fs from 'node:fs';
import { pathToFileURL } from 'node:url';
import antlr4 from 'antlr4';
import RobotLexer from './generated/RobotLexer.js';
import RobotParser from './generated/RobotParser.js';
import { AstBuilder } from './ast.js';
import { check } from './semantic.js';
import { run } from './interpreter.js';
import { parseTreeText, astJson } from './tree.js';
import { toSvg } from './trace.js';
import path from 'node:path';

class Listener extends antlr4.error.ErrorListener {
  constructor(category) { super(); this.category = category; }
  syntaxError(_r, _sym, line, col, msg) {
    throw new Error(`[${this.category}] ${line}. sor, ${col + 1}. oszlop: ${msg}`);
  }
}

export function parseSource(source) {
  const lexer = new RobotLexer(new antlr4.CharStream(source));
  lexer.removeErrorListeners();
  lexer.addErrorListener(new Listener('Lexikális hiba'));

  const parser = new RobotParser(new antlr4.CommonTokenStream(lexer));
  parser.removeErrorListeners();
  parser.addErrorListener(new Listener('Szintaktikai hiba'));

  const tree = parser.program();                 // itt dobódnak a lexikális/szintaktikai hibák
  return { tree, parser, ast: new AstBuilder().visit(tree) };
}

export function execute(source, opts = {}) {
  const { ast } = parseSource(source);

  const errors = check(ast);
  if (errors.length) throw new Error(errors.join('\n'));

  return run(ast, opts);
}

const USAGE = `Használat:
  npm start
  npm start <fájl>
  npm start -- <fájl> --<kapcsoló1> --<kapcsoló2>

Kapcsolók:
  --tree             Elemzési fa és AST kiírása
  --max-steps N      Maximális végrehajtási lépésszám
  --svg FILE         Útvonal mentése SVG fájlba
  
  npm test  |  tesztek futtatása
`;

const DEFAULT_FILE = 'examples/main.robot';
const OUTPUT_DIR = 'output';

function saveSvg(name, content) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  const target = path.join(OUTPUT_DIR, path.basename(name));
  fs.writeFileSync(target, content);
  return target;
}

function cli(argv) {
  const o = { tree: false, maxSteps: 10000, svg: null, code: null, file: null };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--tree') o.tree = true;
    else if (a === '--svg') o.svg = argv[++i];
    else if (a === '--eval') o.code = argv[++i];
    else if (a === '--max-steps') {
      o.maxSteps = Number(argv[++i]);
      if (!Number.isInteger(o.maxSteps) || o.maxSteps < 1) throw new Error('A --max-steps értéke pozitív egész legyen.');
    }
    else o.file = a;
  }
  if (o.code === null && o.file === null) o.file = DEFAULT_FILE;

  try {
    const source = o.code ?? fs.readFileSync(o.file === '-' ? 0 : o.file, 'utf8');
    const { tree, parser, ast } = parseSource(source);

    if (o.tree) {
      console.log('--- Elemzési fa ---\n' + parseTreeText(tree, parser));
      console.log('--- JSON objektum ---\n' + astJson(ast) + '\n');
    }

    const errors = check(ast);
    if (errors.length) throw new Error(errors.join('\n'));
    else if (o.tree) console.log('--- Program ---\n');

    const res = run(ast, { maxSteps: o.maxSteps });
    res.log.forEach(l => console.log(l));
    if (res.passedLimit) console.log('A program végtelen ciklust tartalmaz, a szimuláció a lépéskorlátnál leállt.');
    console.log('Végállapot:', res.state);

    if (o.svg) {
      const target = saveSvg(o.svg, toSvg(res.paths, res.jumps));
      console.log(`Útvonal mentve: ${target}`);
    }
  } catch (e) { console.error(e.message); process.exit(1); }
}

// Csak közvetlen futtatáskor indul, importáláskor (tests.js) nem.
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  cli(process.argv.slice(2));
}