import { f, C, halo } from './core.mjs';
import { vg, dg, rg, eye, star5, brick } from './util.mjs';

export function rocket(d, a = C.cyan, b = C.violet) {
  let s = halo(d, 0, 20, 110, b, 0.4);
  s += `<path d="M-18 70Q0 150 18 70z" fill="${C.amber}" filter="${d.url('g')}"/><path d="M-9 70Q0 118 9 70z" fill="#fff"/>`;
  s += `<path d="M-34 20L-56 66L-22 52zM34 20L56 66L22 52z" fill="${C.coral}" stroke="#fff" stroke-opacity=".3"/>`;
  s += `<path d="M0 -90C34 -50 40 0 30 66H-30C-40 0 -34 -50 0 -90z" fill="${vg(d, '#ffffff', '#aab8e8')}" stroke="#fff" stroke-opacity=".6"/>`;
  s += `<path d="M0 -90C20 -64 28 -40 30 -20H-30C-28 -40 -20 -64 0 -90z" fill="${C.coral}" opacity=".9"/>`;
  s += `<circle cx="0" cy="8" r="17" fill="#0a1226" stroke="${a}" stroke-width="4"/><circle cx="0" cy="8" r="11" fill="${a}" filter="${d.url('gs')}" opacity=".9"/><circle cx="-4" cy="3" r="3.5" fill="#fff"/>`;
  s += `<path d="M-12 -30q-6 60 -4 96" stroke="#fff" stroke-width="5" opacity=".5" fill="none" stroke-linecap="round"/>`;
  return s;
}

export function miniBot(d, a = C.cyan, c1 = '#e8eeff', c2 = '#98a8e0') {
  let s = `<ellipse cx="0" cy="64" rx="44" ry="7" fill="#000" opacity=".45" filter="${d.url('bm')}"/>`;
  s += `<rect x="-32" y="14" width="64" height="46" rx="16" fill="${vg(d, c1, c2)}" stroke="#fff" stroke-opacity=".5"/><circle cx="0" cy="36" r="7" fill="${a}" filter="${d.url('gs')}"/>`;
  s += `<rect x="-40" y="-40" width="80" height="60" rx="22" fill="${vg(d, c1, c2)}" stroke="#fff" stroke-opacity=".6"/><rect x="-32" y="-30" width="64" height="38" rx="14" fill="#0a1226"/>`;
  s += eye(d, -14, -11, 8, a) + eye(d, 14, -11, 8, a);
  s += `<rect x="-2" y="-58" width="4" height="18" fill="#cfd8ff"/><circle cx="0" cy="-62" r="5" fill="${C.coral}" filter="${d.url('gs')}"/>`;
  s += `<rect x="-46" y="-14" width="7" height="22" rx="3.5" fill="${a}"/><rect x="39" y="-14" width="7" height="22" rx="3.5" fill="${a}"/>`;
  return s;
}

export function constellation(d, pts, col, mark = C.amber) {
  let s = `<polyline points="${pts.map(p => p.join(',')).join(' ')}" fill="none" stroke="${col}" stroke-opacity=".6" stroke-width="2" stroke-dasharray="4 6" stroke-linecap="round"/>`;
  pts.forEach(([x, y], i) => { s += `<circle cx="${x}" cy="${y}" r="${i === pts.length - 1 ? 9 : 6}" fill="${i === pts.length - 1 ? mark : col}" filter="${d.url('g')}"/><circle cx="${x}" cy="${y}" r="2.5" fill="#fff"/>`; });
  return s;
}

export function trophy(d, s0 = 1) {
  const g = vg(d, '#fff0b8', '#c7922e');
  return `<g transform="scale(${s0})">${halo(d, 0, -10, 80, C.amber, 0.5)}<path d="M-40 -66h80v44a40 40 0 0 1 -80 0z" fill="${g}" stroke="#fff" stroke-opacity=".6"/><path d="M-40 -56h-22v16a22 22 0 0 0 28 20M40 -56h22v16a22 22 0 0 1 -28 20" stroke="#e7b44e" stroke-width="7" fill="none"/><rect x="-8" y="-6" width="16" height="30" fill="#c7922e"/><rect x="-32" y="24" width="64" height="16" rx="6" fill="${g}" stroke="#fff" stroke-opacity=".5"/><path d="M-24 -58q6 30 14 44" stroke="#fff" stroke-width="6" opacity=".6" fill="none" stroke-linecap="round"/>${star5(0, -34, 14, '#fff', 0.9)}</g>`;
}

export function neural(d, a, b, cx = 0, cy = 0) {
  const layers = [[-110, [-50, 0, 50]], [-40, [-70, -25, 25, 70]], [40, [-70, -25, 25, 70]], [110, [-30, 30]]];
  let l = '', n = '';
  for (let i = 0; i < 3; i++) layers[i][1].forEach(y1 => layers[i + 1][1].forEach(y2 => { l += `<line x1="${layers[i][0]}" y1="${y1}" x2="${layers[i + 1][0]}" y2="${y2}"/>`; }));
  layers.forEach(([x, ys], i) => ys.forEach((y, j) => { n += `<circle cx="${x}" cy="${y}" r="8" fill="${(i + j) % 2 ? a : b}" filter="${d.url('gs')}"/><circle cx="${x - 2}" cy="${y - 2}" r="2.5" fill="#fff"/>`; }));
  return `<g transform="translate(${cx} ${cy})"><g stroke="${a}" stroke-opacity=".3">${l}</g>${n}</g>`;
}

export function algoTree(d, a = C.amber, b = C.cyan) {
  const N = [[0, -50], [-50, 0], [50, 0], [-75, 50], [-25, 50], [25, 50], [75, 50]];
  const E = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]];
  let s = `<g stroke="${b}" stroke-opacity=".6" stroke-width="2.5">${E.map(([u, v]) => `<line x1="${N[u][0]}" y1="${N[u][1]}" x2="${N[v][0]}" y2="${N[v][1]}"/>`).join('')}</g>`;
  N.forEach(([x, y], i) => { s += `<circle cx="${x}" cy="${y}" r="${i ? 12 : 16}" fill="${i ? vg(d, '#27407a', '#101a3e') : vg(d, '#ffe9a8', '#c7922e')}" stroke="${i ? b : '#fff'}" stroke-width="2" ${i ? '' : `filter="${d.url('gs')}"`}/>`; });
  return s;
}

export function pixelChar(x, y, s, a = C.coral, b = C.violet) {
  const rows = ['..rrrr..', '.rrrrrr.', '.ssssss.', '.s.ss.s.', '.ssssss.', '..bbbb..', '.bbbbbb.', '.b.bb.b.', '..b..b..', '.kk..kk.'];
  const map = { r: a, s: '#ffd1a1', b, k: '#222' };
  let o = '';
  rows.forEach((row, j) => [...row].forEach((ch, i) => { if (map[ch]) o += `<rect x="${x + i * s}" y="${y + j * s}" width="${s}" height="${s}" fill="${map[ch]}"/>`; }));
  return o;
}

export function arenaFloor(d, a, b) {
  let s = `<ellipse cx="0" cy="0" rx="190" ry="50" fill="${vg(d, '#2a1a40', '#0c0a20')}" stroke="${a}" stroke-opacity=".6" stroke-width="2"/>`;
  s += `<ellipse cx="0" cy="0" rx="130" ry="34" fill="none" stroke="${b}" stroke-opacity=".5" stroke-width="2" stroke-dasharray="6 8"/>`;
  s += `<ellipse cx="0" cy="0" rx="60" ry="16" fill="${a}" opacity=".18"/>`;
  return s;
}
