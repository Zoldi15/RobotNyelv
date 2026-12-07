import { execute } from './main.js';

const BC = String.raw`\\`;                        // a többsoros komment jelölése: két visszaper
const L = (...lines) => lines.join('\n');

// [név, bemenet, elvárt, (opcionális) futtatási beállítások]
// Helyes bemenetnél az elvárt egy részállapot (x, y, heading, crouch, time, z, pitch, headYaw, logLen, passedLimit),
// hibás bemenetnél { error: kategória, contains?: üzenetrészlet }.
const TESTS = [
  // ---------- helyes bemenetek ----------
  ['Előre lépés',                   'move forw 5;',                                      { x: 0, y: 5, heading: 0, time: 0 }],
  ['Lépés jobbra',                  'move right 3;',                                     { x: 3, y: 0 }],
  ['Lépés balra',                   'move left 3;',                                      { x: -3, y: 0 }],
  ['Hátra lépés',                   'move back 2;',                                      { x: 0, y: -2 }],
  ['Balra fordulás fokkal',         'turn left 90deg; move forw 3;',                     { x: -3, y: 0, heading: 270 }],
  ['Jobbra fordulás, d jelölés',    'turn right 90d; move forw 4;',                      { x: 4, y: 0, heading: 90 }],
  ['Nézés felfelé',                 'look up 20d;',                                      { pitch: 20 }],
  ['Nézés lefelé',                  'look down 15deg;',                                  { pitch: -15 }],
  ['Nézés jobbra',                  'look right 30d;',                                   { headYaw: 30 }],
  ['Nézés balra',                   'look left 30deg;',                                  { headYaw: 330 }],
  ['Nézés rövid formában, összeadódik', 'lk up 10d; lk down 25d;',                       { pitch: -15 }],
  ['Nézés ismétlése',               'look up 10d repeat 3;',                             { pitch: 30 }],
  ['Nézés blokkban',                '(look right 90deg; look left 45d;) repeat 2;',      { headYaw: 90, pitch: 0 }],
  ['Fejforgatás átfordul 360°-nál', 'look right 350d; look right 20d;',                  { headYaw: 10 }],
  ['Nézés nem mozgat és nem forgat','turn right 90d; look up 20d; look left 90deg;',     { x: 0, y: 0, heading: 90, pitch: 20, headYaw: 270, logLen: 3 }],
  ['Törtszám mérték',               'move forw 2.5;',                                    { x: 0, y: 2.5 }],
  ['Időzítés',                      'move forw 5;100',                                   { y: 5, time: 100 }],
  ['Utasítás ismétlése',            'move forw 1 repeat 3;',                             { x: 0, y: 3 }],
  ['Blokk ismétlése időzítéssel',   '(turn left 90deg; move forw 1;) repeat 4;100',      { x: 0, y: 0, heading: 0, time: 400 }],
  ['Egymásba ágyazott blokkok',     '((move forw 1;) repeat 2;) repeat 3;',              { x: 0, y: 6 }],
  ['Ugrás (paraméter nélkül)',      'jmp; jmp repeat 2;',                                { x: 0, y: 0, logLen: 3 }],
  ['Egy- és többsoros komment',     L('// komment', 'move forw 1;', BC + ' move forw 100;', BC, 'move forw 1;'),
                                                                                         { x: 0, y: 2 }],
  ['Rövid és teljes forma keverve', 'trn l 90d; mv f 3; mv forw 1;',                     { x: -4, y: 0, heading: 270 }],
  ['Guggolás felülíródik',          'rch down; crouch up;',                              { crouch: 'up' }],
  ['Guggolás megmarad',             'crouch down; move forw 1 repeat 2;',                { crouch: 'down', y: 2 }],
  ['Guggolás blokkban is megmarad', '(rch down;) repeat 2; move forw 1;',                { crouch: 'down' }],
  ['Végtelen ciklus lépéskorláttal','move forw 1 repeat;',                               { y: 5, passedLimit: true }, { maxSteps: 5 }],

  // ---------- lexikális és szintaktikai hibák ----------
  ['Hiányzó ;',                    'move forw 5',                                   { error: 'Szintaktikai hiba' }],
  ['Hiányzó mérték',               'move forw;',                                    { error: 'Szintaktikai hiba' }],
  ['Hiányzó irány',                'move 5;',                                       { error: 'Szintaktikai hiba' }],
  ['look mérték nélkül',           'look up;',                                      { error: 'Szintaktikai hiba' }],
  ['look irány nélkül',            'look 20d;',                                     { error: 'Szintaktikai hiba' }],
  ['jmp paraméterrel',             'jmp left;',                                     { error: 'Szintaktikai hiba' }],
  ['crouch irány nélkül',          'crouch;',                                       { error: 'Szintaktikai hiba' }],
  ['Időzítés szóközzel',           'move forw 5; 100',                              { error: 'Szintaktikai hiba' }],
  ['Fok jelölés szóközzel',        'turn right 100 d;',                             { error: 'Szintaktikai hiba' }],
  ['Ismeretlen karakter',          'move @ 5;',                                     { error: 'Lexikális hiba' }],
  ['Lezáratlan komment',           BC + ' lezáratlan komment',                      { error: 'Lexikális hiba' }],
  ['Üres blokk',                   '() repeat 2;',                                  { error: 'Szintaktikai hiba' }],
  ['Blokk repeat nélkül',          '(move forw 1;);',                               { error: 'Szintaktikai hiba' }],
  ['Blokk után hiányzó ;',         '(move forw 1;) repeat 2',                       { error: 'Szintaktikai hiba' }],

  // ---------- szemantikai hibák ----------
  ['turn fok nélkül',              'turn right 100;',                               { error: 'Szemantikai hiba', contains: 'fokban' }],
  ['turn nem értelmes iránnyal',   'turn forw 10deg;',                              { error: 'Szemantikai hiba', contains: 'nem használható' }],
  ['look fok nélkül',              'look up 20;',                                   { error: 'Szemantikai hiba', contains: 'fokban' }],
  ['look nem értelmes iránnyal',   'look forw 20d;',                                { error: 'Szemantikai hiba', contains: 'nem használható' }],
  ['move fokkal',                  'move forw 5deg;',                               { error: 'Szemantikai hiba', contains: 'nem lehet fok' }],
  ['crouch rossz iránnyal',        'crouch forw;',                                  { error: 'Szemantikai hiba', contains: 'nem használható' }],
  ['Nulla mérték',                 'move forw 0;',                                  { error: 'Szemantikai hiba', contains: 'pozitív' }],
  ['Nulla ismétlés',               '(move forw 1;) repeat 0;',                      { error: 'Szemantikai hiba', contains: 'nem lehet 0' }],

  // ---------- határeset ----------
  ['Üres program',                 '',                                              { x: 0, y: 0, time: 0 }],
];

const pick = (res, k) => k === 'logLen' ? res.log.length : k === 'passedLimit' ? res.passedLimit : res.state[k];
const show = o => Object.entries(o).map(([k, v]) => `${k}=${v}`).join(', ');
const inline = s => s.replace(/\n/g, '⏎') || '(üres)';

function runTest([name, input, expect, opts]) {
  let actual, ok;
  try {
    const res = execute(input, opts);
    if (expect.error) {
      actual = 'nem keletkezett hiba';
      ok = false;
    } else {
      const got = Object.fromEntries(Object.keys(expect).map(k => [k, pick(res, k)]));
      actual = show(got);
      ok = Object.keys(expect).every(k => got[k] === expect[k]);
    }
  } catch (e) {
    actual = e.message.split('\n')[0];
    ok = !!expect.error && actual.startsWith(`[${expect.error}]`) &&
         (!expect.contains || e.message.includes(expect.contains));
  }
  const expected = expect.error
    ? `[${expect.error}]${expect.contains ? ` …${expect.contains}…` : ''}`
    : show(expect);
  return { name, input, expected, actual, ok };
}

const results = TESTS.map(runTest);

if (process.argv.includes('--md')) {
  console.log('| # | Teszt | Bemenet | Elvárt eredmény | Tényleges eredmény | |');
  console.log('|---|---|---|---|---|---|');
  results.forEach((r, i) =>
    console.log(`| ${i + 1} | ${r.name} | \`${inline(r.input)}\` | ${r.expected} | ${r.actual} | ${r.ok ? '✔' : '✘'} |`));
} else {
  results.forEach((r, i) => {
    console.log(`${r.ok ? '✔' : '✘'} ${i + 1}. ${r.name}`);
    console.log(`    bemenet  : ${inline(r.input)}`);
    console.log(`    elvárt   : ${r.expected}`);
    console.log(`    tényleges: ${r.actual}`);
  });
}

const failed = results.filter(r => !r.ok).length;
console.log(`\n${results.length - failed}/${results.length} teszt sikeres`);
process.exitCode = failed ? 1 : 0;