import { f, C } from './core.mjs';

export const vg = (d, c1, c2, horiz = false, o1 = 1, o2 = 1) =>
  d.lin('v' + d.n++, [[0, c1, o1], [1, c2, o2]], 0, 0, horiz ? 1 : 0, horiz ? 0 : 1);
export const dg = (d, c1, c2) => d.lin('v' + d.n++, [[0, c1], [1, c2]], 0, 0, 1, 1);
export const rg = (d, c1, c2, cx = 0.35, cy = 0.3, r = 0.8) =>
  d.rad('r' + d.n++, [[0, c1], [1, c2]], cx, cy, r);

export function brick(d, x, y, w, h, c1, c2, studs = 0, sr = 7) {
  const g = vg(d, c1, c2);
  let s = '';
  const sw = w / Math.max(studs, 1);
  for (let i = 0; i < studs; i++) {
    const cx = x + sw * (i + 0.5);
    s += `<ellipse cx="${f(cx)}" cy="${y - 1}" rx="${sr}" ry="${sr * 0.45}" fill="${c2}"/><rect x="${f(cx - sr)}" y="${y - sr * 0.7 - 2}" width="${sr * 2}" height="${sr * 0.7 + 1}" fill="${c1}"/><ellipse cx="${f(cx)}" cy="${f(y - sr * 0.7 - 2)}" rx="${sr}" ry="${sr * 0.45}" fill="${c1}"/><ellipse cx="${f(cx - sr * 0.25)}" cy="${f(y - sr * 0.7 - 3)}" rx="${sr * 0.4}" ry="${sr * 0.15}" fill="#fff" opacity=".5"/>`;
  }
  s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${g}"/>`;
  s += `<rect x="${x + 2}" y="${y + 1.5}" width="${w - 4}" height="${h * 0.35}" rx="4" fill="#fff" opacity=".22"/>`;
  s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="none" stroke="#fff" stroke-opacity=".25"/>`;
  return s;
}

export function eye(d, x, y, r, col) {
  return `<circle cx="${x}" cy="${y}" r="${r}" fill="#061024"/><circle cx="${x}" cy="${y}" r="${r * 0.72}" fill="${col}" filter="${d.url('gs')}"/><circle cx="${f(x - r * 0.28)}" cy="${f(y - r * 0.3)}" r="${f(r * 0.24)}" fill="#fff"/>`;
}

export function wheel(d, x, y, r, col = C.cyan) {
  return `<circle cx="${x}" cy="${y}" r="${r}" fill="#0a0f1f" stroke="${col}" stroke-opacity=".7" stroke-width="2"/><circle cx="${x}" cy="${y}" r="${f(r * 0.45)}" fill="${col}" opacity=".85"/><circle cx="${f(x - r * 0.15)}" cy="${f(y - r * 0.2)}" r="${f(r * 0.15)}" fill="#fff" opacity=".6"/>`;
}

export function pixelRect(x, y, s, col, o = 1) {
  return `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="${col}" opacity="${o}"/>`;
}

export function pixelSprite(x, y, s, rows, map) {
  let out = '';
  rows.forEach((row, j) => [...row].forEach((ch, i) => { if (map[ch]) out += `<rect x="${f(x + i * s)}" y="${f(y + j * s)}" width="${s}" height="${s}" fill="${map[ch]}"/>`; }));
  return out;
}

export function star5(cx, cy, r, col, o = 1) {
  let p = '';
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r;
    p += `${i ? 'L' : 'M'}${f(cx + Math.cos(a) * rr)} ${f(cy + Math.sin(a) * rr)}`;
  }
  return `<path d="${p}Z" fill="${col}" opacity="${o}" stroke-linejoin="round"/>`;
}
