class StepLimit extends Error {}

export function run(ast, { maxSteps = 10000 } = {}) {
  const s = { x: 0, y: 0, heading: 0, pitch: 0, headYaw: 0, crouch: 'up', time: 0 };
  const log = [];
  const paths = [[[0, 0]]];                     // szakaszok listája
  const jumps = [];                             // ugrások listája
  const cur = () => paths[paths.length - 1];
  let steps = 0, passedLimit = false;
  const OFFSET = { forw: 0, back: 180, left: -90, right: 90 };
  const r2 = v => Math.round(v * 100) / 100 + 0;           // +0: elkerüli a -0-t
  const norm = a => ((a % 360) + 360) % 360;

  function once(n) {
    if (n.type === 'Block') return n.body.forEach(exec);
    if (++steps > maxSteps) throw new StepLimit();
    if (n.verb === 'jump') { 
      jumps.push([s.x, s.y]);
      log.push(`[${s.time}ms] jump`);
      return;
    }
    if (n.verb === 'crouch') {
      s.crouch = n.dir;
      log.push(`[${s.time}ms] crouch ${n.dir}`);
      return;
    }
    if (n.verb === 'teleport') {
      s.x = n.x; s.y = n.y;
      paths.push([[s.x, s.y]]);
      log.push(`[${s.time}ms] teleport -> (${r2(s.x)}, ${r2(s.y)}), irány ${r2(s.heading)}°`);
      return;
    }

    const { verb, dir, value } = n;
    if (verb === 'turn') {
      s.heading = norm(s.heading + (dir === 'right' ? value : -value));
    } else if (verb === 'move') {
      const a = (s.heading + OFFSET[dir]) * Math.PI / 180;
      s.x += value * Math.sin(a);
      s.y += value * Math.cos(a);
      cur().push([s.x, s.y]);
    } else if (verb === 'look') {
      const d = (dir === 'right' || dir === 'up') ? value : -value;
      if (dir === 'up' || dir === 'down') s.pitch = Math.max(-90, Math.min(90, s.pitch + d));
      else s.headYaw = norm(s.headYaw + d);
    }
    
    log.push(`[${s.time}ms] ${verb} ${dir} ${value}${n.deg ? '°' : ''} -> ` +
             `(${r2(s.x)}, ${r2(s.y)}), irány ${r2(s.heading)}°`);
  }

  function exec(n) {
    for (let i = 0; i < n.repeat; i++) { once(n); s.time += n.delay; }
  }

  try { ast.body.forEach(exec); }
  catch (e) { if (e instanceof StepLimit) passedLimit = true; else throw e; }

  return { log, passedLimit, paths, jumps,
    state: { x: r2(s.x), y: r2(s.y),
            heading: r2(s.heading),
            pitch: r2(s.pitch), headYaw: r2(s.headYaw),
            crouch: s.crouch,
            time: s.time }
  };
}