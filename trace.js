// Zöld kezdőpont, piros végpont
export function toSvg(path, size = 400, pad = 24) {
    const xs = path.map(p => p[0]), ys = path.map(p => p[1]);
    const minX = Math.min(...xs), minY = Math.min(...ys);
    const span = Math.max(Math.max(...xs) - minX, Math.max(...ys) - minY, 1);
    const k = (size - 2 * pad) / span;
    const px = x => (pad + (x - minX) * k).toFixed(1);
    const py = y => (pad + (y - minY) * k).toFixed(1);
  
    const pts = path.map(([x, y]) => `${px(x)},${py(y)}`).join(' ');
    const [sx, sy] = path[0], [ex, ey] = path[path.length - 1];
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
    <rect width="100%" height="100%" fill="white"/>
    <polyline points="${pts}" fill="none" stroke="#2563eb" stroke-width="2"/>
    <circle cx="${px(sx)}" cy="${py(sy)}" r="5" fill="green"/>
    <circle cx="${px(ex)}" cy="${py(ey)}" r="5" fill="red"/>
  </svg>`;
  }