const RULES = {
  turn:   { dirs: ['left', 'right'],                 deg: true  },
  look:   { dirs: ['left', 'right', 'up', 'down'],   deg: true  },
  move:   { dirs: ['forw', 'back', 'left', 'right'], deg: false },
  crouch: { dirs: ['up', 'down']},           //Nem vár mértéket
  jump:   { dirs: null },                    //Nem vár paramétert
  teleport: { dirs: null },  
};

export function check(ast) {
  const errors = [];
  const err = (n, msg) =>
    errors.push(`[Szemantikai hiba] ${n.line}. sor, ${n.col}. oszlop: ${msg}`);

  function checkCommand(n) {
    const r = RULES[n.verb];
    if (r.dirs === null) return;

    if (!r.dirs.includes(n.dir)) err(n, `a(z) ${n.verb} nem használható '${n.dir}' iránnyal`);
    if (n.verb === 'crouch') return;

    if (n.value <= 0)    err(n, 'a mérték csak pozitív lehet');
    if (r.deg && !n.deg) err(n, `a(z) ${n.verb} mértékét fokban kell megadni (pl. 90deg)`);
    if (!r.deg && n.deg) err(n, `a(z) ${n.verb} mértéke nem lehet fok`);
  }

  (function walk(n) {
    if (n.type === 'Program') return n.body.forEach(walk);

    if (n.repeat === 0) err(n, 'az ismétlésszám nem lehet 0');
    if (n.type === 'Block') return n.body.forEach(walk);
    
    checkCommand(n);
  })(ast);

  return errors;
}