// Zöld kezdőpont, piros végpont, narancssárga pont: ugrás (+ugrások száma)
export function toSvg(paths, jumps = [], size = 400, pad = 24) {
  const all = [...paths.flat(), ...jumps];
  const xs = all.map(p => p[0]), ys = all.map(p => p[1]);
  const lo = a => a.reduce((m, v) => Math.min(m, v), Infinity);
  const hi = a => a.reduce((m, v) => Math.max(m, v), -Infinity);
  const minX = lo(xs), minY = lo(ys);
  const span = Math.max(hi(xs) - minX, hi(ys) - minY, 1);
  const k = (size - 2 * pad) / span;
  const px = x => (pad + (x - minX) * k).toFixed(1);
  const py = y => (size - pad - (y - minY) * k).toFixed(1); // Képernyő y koordinátával fordítva

  const lines = paths.map(p =>
    `<polyline points="${p.map(([x, y]) => `${px(x)},${py(y)}`).join(' ')}" fill="none" stroke="#2563eb" stroke-width="2"/>`
  ).join('\n    ');
  const [sx, sy] = paths[0][0];
  const last = paths[paths.length - 1], [ex, ey] = last[last.length - 1];

  // Ugrások összevonása
  const groups = new Map();
  for (const [x, y] of jumps) {
    const key = `${px(x)},${py(y)}`;
    groups.set(key, (groups.get(key) ?? 0) + 1);
  }
  const jumpSvg = [...groups].map(([key, n]) => {
    const [cx, cy] = key.split(',');
    return `<circle cx="${cx}" cy="${cy}" r="10" fill="orange" fill-opacity="0.85"/>` +
      (n > 1
        ? `<text x="${cx}" y="${cy}" text-anchor="middle" dominant-baseline="central" ` +
          `font-size="11" font-family="sans-serif">${n}</text>`
        : '');
  }).join('\n  ');

  return `
  <svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
    <rect width="100%" height="100%" fill="white"/>
    ${lines}
    ${jumpSvg}
    <circle cx="${px(sx)}" cy="${py(sy)}" r="5" fill="green"/>
    <circle cx="${px(ex)}" cy="${py(ey)}" r="5" fill="red"/>
  </svg>`;
}