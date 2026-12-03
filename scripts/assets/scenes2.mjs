import { f, C, halo } from './core.mjs';
import { vg, dg, rg, wheel, eye, star5 } from './util.mjs';

export function smartCar(d, p = {}) {
  const a = p.a || C.coral, b = p.b || C.cyan;
  let s = halo(d, 0, 20, 150, a, 0.3);
  // track (perspective curve)
  s += `<path d="M-170 110C-90 110 -80 40 0 40S110 -20 170 -30" stroke="${b}" stroke-opacity=".25" stroke-width="34" fill="none" stroke-linecap="round"/>`;
  s += `<path d="M-170 110C-90 110 -80 40 0 40S110 -20 170 -30" stroke="${b}" stroke-width="5" fill="none" stroke-linecap="round" stroke-dasharray="2 14" filter="${d.url('gs')}"/>`;
  s += `<path d="M-170 110C-90 110 -80 40 0 40S110 -20 170 -30" stroke="#fff" stroke-opacity=".8" stroke-width="2" fill="none" stroke-linecap="round"/>`;
  // flags
  [[-120, 70], [110, -48]].forEach(([x, y], i) => { s += `<g transform="translate(${x} ${y})"><rect x="-1.5" y="-44" width="3" height="46" fill="#cfd8ff"/><path d="M1.5 -44h30l-8 10 8 10h-30z" fill="${i ? C.lime : C.amber}" filter="${d.url('gs')}"/></g>`; });
  // beams
  s += `<path d="M-26 28L-44 70M26 28L44 70" stroke="${C.lime}" stroke-width="3" stroke-opacity=".7" stroke-linecap="round" filter="${d.url('gs')}"/>`;
  s += `<ellipse cx="0" cy="60" rx="70" ry="12" fill="#000" opacity=".5" filter="${d.url('bm')}"/>`;
  // car
  s += wheel(d, -50, 44, 17, b) + wheel(d, 50, 44, 17, b);
  s += `<path d="M-84 36V8a16 16 0 0 1 16 -16H-40L-22 -40H38L58 -8H70a16 16 0 0 1 14 16V36a10 10 0 0 1 -10 10H-74a10 10 0 0 1 -10 -10z" fill="${vg(d, '#ff9a8c', '#d8456a')}" stroke="#fff" stroke-opacity=".4"/>`;
  s += `<path d="M-30 -8L-16 -32H32L46 -8z" fill="#0a1a33" stroke="${b}" stroke-opacity=".6"/><path d="M-14 -28H8L0 -10H-24z" fill="#fff" opacity=".18"/>`;
  s += `<rect x="-78" y="-2" width="150" height="10" rx="5" fill="#fff" opacity=".22"/>`;
  s += `<circle cx="72" cy="14" r="6" fill="${C.amber}" filter="${d.url('g')}"/><circle cx="-76" cy="14" r="5" fill="${C.coral}" filter="${d.url('gs')}"/>`;
  s += `<g transform="translate(0 -52)"><rect x="-1.5" y="0" width="3" height="14" fill="#cfd8ff"/><circle cx="0" cy="-3" r="6" fill="${b}" filter="${d.url('gs')}"/></g>`;
  return s;
}

export function drone(d, p = {}) {
  const a = p.a || C.cyan, b = p.b || C.violet;
  let s = halo(d, 0, 0, 150, b, 0.4);
  // city skyline
  let city = '';
  for (let i = 0; i < 16; i++) { const w = 16 + (i * 7) % 14, h = 30 + (i * 37) % 60, x = -170 + i * 22; city += `<rect x="${x}" y="${120 - h}" width="${w}" height="${h}" fill="#0f1738" stroke="${a}" stroke-opacity=".25"/>`; for (let k = 0; k < 3; k++) city += `<rect x="${x + 3 + (k * 5) % 9}" y="${120 - h + 6 + k * 12}" width="3" height="3" fill="${k % 2 ? C.amber : a}" opacity=".8"/>`; }
  s += city;
  // path
  s += `<path d="M-150 90C-90 60 -60 100 0 40S100 -40 160 -70" stroke="${a}" stroke-width="2.5" stroke-dasharray="3 9" stroke-linecap="round" fill="none" filter="${d.url('gs')}"/>`;
  s += `<circle cx="-150" cy="90" r="6" fill="${C.lime}" filter="${d.url('gs')}"/><circle cx="160" cy="-70" r="6" fill="${C.amber}" filter="${d.url('gs')}"/>`;
  // drone
  s += `<g transform="translate(0 -20)">`;
  s += `<ellipse cx="0" cy="70" rx="60" ry="8" fill="${a}" opacity=".18" filter="${d.url('bm')}"/>`;
  s += `<path d="M-90 -30L-30 0M90 -30L30 0" stroke="#aab8e8" stroke-width="7" stroke-linecap="round"/>`;
  [-90, 90].forEach(x => { s += `<ellipse cx="${x}" cy="-34" rx="44" ry="9" fill="${a}" opacity=".35" filter="${d.url('gs')}"/><ellipse cx="${x}" cy="-34" rx="44" ry="9" fill="none" stroke="#fff" stroke-opacity=".55"/><rect x="${x - 6}" y="-34" width="12" height="14" rx="4" fill="#2b3a66"/>`; });
  s += `<rect x="-52" y="-18" width="104" height="46" rx="22" fill="${vg(d, '#5a6fb8', '#26306a')}" stroke="#fff" stroke-opacity=".4"/>`;
  s += `<rect x="-44" y="-12" width="88" height="14" rx="7" fill="#fff" opacity=".18"/>`;
  s += `<circle cx="0" cy="14" r="16" fill="#0a1226" stroke="#aab8e8" stroke-width="2"/><circle cx="0" cy="14" r="9" fill="${b}" filter="${d.url('gs')}"/><circle cx="-3" cy="10" r="3" fill="#fff"/>`;
  s += `<circle cx="-34" cy="6" r="4" fill="${C.lime}" filter="${d.url('gs')}"/><circle cx="34" cy="6" r="4" fill="${C.coral}" filter="${d.url('gs')}"/>`;
  s += `<path d="M-40 34l-14 22M40 34l14 22M-58 56h22M36 56h22" stroke="#aab8e8" stroke-width="4" stroke-linecap="round"/></g>`;
  return s;
}

export function mechArm(d, p = {}) {
  const a = p.a || C.amber, b = p.b || C.violet;
  let s = halo(d, 20, 0, 150, b, 0.35);
  // conveyor
  s += `<g transform="translate(0 96)"><rect x="-170" y="0" width="340" height="24" rx="12" fill="${vg(d, '#2b3566', '#121a3a')}" stroke="#fff" stroke-opacity=".25"/>`;
  for (let i = 0; i < 17; i++) s += `<rect x="${-160 + i * 20}" y="6" width="10" height="12" rx="3" fill="#fff" opacity=".12"/>`;
  s += `</g>`;
  // cube
  s += `<g transform="translate(70 62)"><path d="M0 -18L30 -6V28L0 40L-30 28V-6z" fill="${vg(d, '#d6c2ff', b)}" stroke="#fff" stroke-opacity=".5"/><path d="M0 -18L30 -6L0 6L-30 -6z" fill="#fff" opacity=".35"/><path d="M0 6V40" stroke="#fff" stroke-opacity=".3"/></g>`;
  s += `<ellipse cx="70" cy="100" rx="40" ry="6" fill="${b}" opacity=".5" filter="${d.url('bm')}"/>`;
  // base
  s += `<rect x="-110" y="76" width="90" height="22" rx="8" fill="${vg(d, '#4a5690', '#212a58')}" stroke="#fff" stroke-opacity=".3"/>`;
  s += `<circle cx="-65" cy="74" r="22" fill="${vg(d, '#5a6aa8', '#2a3366')}" stroke="#fff" stroke-opacity=".35"/>`;
  // arm segments
  const link = (x1, y1, x2, y2, w, c1, c2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c2}" stroke-width="${w + 4}" stroke-linecap="round"/><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c1}" stroke-width="${w}" stroke-linecap="round"/><line x1="${x1}" y1="${y1 - w * 0.2}" x2="${x2}" y2="${y2 - w * 0.2}" stroke="#fff" stroke-opacity=".3" stroke-width="${w * 0.25}" stroke-linecap="round"/>`;
  s += link(-65, 70, -40, -20, 22, a, '#a8681a');
  s += link(-40, -20, 40, -50, 18, a, '#a8681a');
  const joint = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#1a2347" stroke="${C.cyan}" stroke-width="2.5"/><circle cx="${x}" cy="${y}" r="${r * 0.4}" fill="${C.cyan}" filter="${d.url('gs')}"/>`;
  s += joint(-65, 70, 11) + joint(-40, -20, 13) + joint(40, -50, 11);
  // wrist & claw
  s += link(40, -50, 70, -6, 12, '#cfd8ff', '#6a76b0');
  s += `<path d="M58 8L52 38M82 8L88 38" stroke="#cfd8ff" stroke-width="8" stroke-linecap="round"/><path d="M52 38L62 46M88 38L78 46" stroke="${C.lime}" stroke-width="5" stroke-linecap="round" filter="${d.url('gs')}"/>`;
  s += `<rect x="54" y="-10" width="32" height="20" rx="8" fill="#2a3366" stroke="#fff" stroke-opacity=".4"/>`;
  return s;
}

export function aiVision(d, p = {}) {
  const a = p.a || C.violet, b = p.b || C.cyan;
  let s = halo(d, 0, 0, 150, a, 0.4);
  // neural net behind
  const L = [[-150, [-70, -10, 50]], [-110, [-90, -30, 30, 90]], [110, [-80, -20, 40, 90]], [150, [-50, 20]]];
  const nodes = L.flatMap(([x, ys]) => ys.map(y => [x, y]));
  let links = '';
  for (let i = 0; i < L.length - 1; i++) { if (i === 1) continue; L[i][1].forEach(y1 => L[i + 1][1].forEach(y2 => { links += `<line x1="${L[i][0]}" y1="${y1}" x2="${L[i + 1][0]}" y2="${y2}"/>`; })); }
  s += `<g stroke="${b}" stroke-opacity=".28">${links}</g>`;
  s += `<g stroke="${b}" stroke-opacity=".28"><line x1="-110" y1="-30" x2="-60" y2="-20"/><line x1="-110" y1="30" x2="-60" y2="30"/><line x1="110" y1="-20" x2="60" y2="-20"/><line x1="110" y1="40" x2="60" y2="30"/></g>`;
  nodes.forEach(([x, y], i) => { s += `<circle cx="${x}" cy="${y}" r="6" fill="${i % 3 ? a : b}" filter="${d.url('gs')}"/>`; });
  // robot head
  s += `<rect x="-62" y="-70" width="124" height="116" rx="34" fill="${vg(d, '#e8eeff', '#98a8e0')}" stroke="#fff" stroke-opacity=".6" filter="${d.url('sh')}"/>`;
  s += `<rect x="-50" y="-52" width="100" height="62" rx="22" fill="#0a1226"/>`;
  s += eye(d, -22, -22, 13, b) + eye(d, 22, -22, 13, b);
  s += `<path d="M-12 -2q12 8 24 0" stroke="${b}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  s += `<rect x="-70" y="-30" width="10" height="34" rx="5" fill="${a}"/><rect x="60" y="-30" width="10" height="34" rx="5" fill="${a}"/>`;
  s += `<rect x="-2" y="-92" width="4" height="22" fill="#cfd8ff"/><circle cx="0" cy="-96" r="7" fill="${C.magenta}" filter="${d.url('gs')}"/>`;
  s += `<rect x="-40" y="56" width="80" height="34" rx="14" fill="${vg(d, '#c0cdf5', '#7a8acb')}"/>`;
  // detection boxes
  const corner = (x, y, w, h, c) => { const k = 14; return `<g stroke="${c}" stroke-width="3" fill="none" stroke-linecap="round" filter="${d.url('gs')}"><path d="M${x} ${y + k}V${y}H${x + k}M${x + w - k} ${y}H${x + w}V${y + k}M${x + w} ${y + h - k}V${y + h}H${x + w - k}M${x + k} ${y + h}H${x}V${y + h - k}"/></g>`; };
  s += corner(-76, -84, 152, 146, C.lime);
  s += `<g transform="translate(-76 -104)"><rect width="74" height="16" rx="8" fill="${C.lime}"/><rect x="8" y="6" width="40" height="4" rx="2" fill="#06231a"/></g>`;
  s += `<line x1="-90" y1="-30" x2="90" y2="-30" stroke="${b}" stroke-width="2" stroke-opacity=".9" filter="${d.url('g')}"/>`;
  return s;
}

export function pythonPro(d, p = {}) {
  const a = p.a || C.lime, b = p.b || C.violet;
  let s = halo(d, 0, 0, 150, b, 0.4);
  // holo panel
  s += `<g transform="rotate(-6)"><rect x="-140" y="-90" width="190" height="130" rx="16" fill="#fff" fill-opacity=".07" stroke="${C.cyan}" stroke-opacity=".5" filter="${d.url('sh')}"/>`;
  [30, 50, 80, 62, 100, 74].forEach((h, i) => { s += `<rect x="${-124 + i * 24}" y="${22 - h * 0.8}" width="14" height="${h * 0.8}" rx="3" fill="${vg(d, i % 2 ? C.cyan : a, b)}" opacity=".9"/>`; });
  s += `<polyline points="-124,-10 -100,-34 -76,-14 -52,-52 -28,-30 -4,-62 20,-44" fill="none" stroke="${C.amber}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" filter="${d.url('gs')}"/>`;
  [[-124, -10], [-76, -14], [-28, -30], [20, -44]].forEach(([x, y]) => { s += `<circle cx="${x}" cy="${y}" r="4" fill="#fff"/>`; });
  s += `</g>`;
  // code window
  s += `<g transform="translate(70 40) rotate(4)"><rect x="-80" y="-60" width="170" height="120" rx="14" fill="#0a1226" fill-opacity=".88" stroke="#fff" stroke-opacity=".3" filter="${d.url('sh')}"/>`;
  [[a, 50], [C.magenta, 70], [C.amber, 40], ['#fff', 60], [C.cyan, 84]].forEach(([cc, w], i) => { s += `<rect x="-66" y="${-42 + i * 18}" width="${w}" height="6" rx="3" fill="${cc}"/><rect x="${-66 + w + 8}" y="${-42 + i * 18}" width="${30 + (i * 13) % 26}" height="6" rx="3" fill="${cc}" opacity=".4"/>`; });
  s += `</g>`;
  // controller
  s += `<g transform="translate(-60 84)"><rect x="-54" y="-20" width="108" height="46" rx="23" fill="${dg(d, '#3a4a86', '#171f45')}" stroke="#fff" stroke-opacity=".35"/><rect x="-38" y="-4" width="22" height="7" fill="#fff"/><rect x="-30" y="-12" width="7" height="22" fill="#fff"/><circle cx="26" cy="-4" r="6" fill="${C.coral}"/><circle cx="40" cy="6" r="6" fill="${a}"/></g>`;
  return s;
}

export function cppOi(d, p = {}) {
  const a = p.a || C.amber, b = p.b || C.cyan;
  let s = halo(d, 0, 0, 150, a, 0.3);
  // number matrix
  let digits = '';
  for (let j = 0; j < 5; j++) for (let i = 0; i < 7; i++) digits += `<text x="${-160 + i * 20}" y="${-60 + j * 18}" font-size="11" fill="${b}" opacity="${0.18 + ((i * 3 + j * 5) % 7) / 14}" font-family="Menlo, monospace">${(i * 7 + j * 3) % 2}</text>`;
  s += digits;
  // tree
  const N = { r: [0, -70], l: [-70, -10], rr: [70, -10], ll: [-105, 50], lr: [-35, 50], rl: [35, 50], rrr: [105, 50] };
  const E = [['r', 'l'], ['r', 'rr'], ['l', 'll'], ['l', 'lr'], ['rr', 'rl'], ['rr', 'rrr']];
  s += `<g stroke="${b}" stroke-opacity=".6" stroke-width="2.5">${E.map(([u, v]) => `<line x1="${N[u][0]}" y1="${N[u][1]}" x2="${N[v][0]}" y2="${N[v][1]}"/>`).join('')}</g>`;
  Object.entries(N).forEach(([k, [x, y]], i) => { const root = k === 'r'; s += `<circle cx="${x}" cy="${y}" r="${root ? 22 : 16}" fill="${root ? vg(d, '#ffe9a8', '#c7922e') : vg(d, '#27407a', '#101a3e')}" stroke="${root ? '#fff' : b}" stroke-opacity="${root ? 0.8 : 0.8}" stroke-width="2" ${root ? `filter="${d.url('g')}"` : ''}/><circle cx="${x - 4}" cy="${y - 5}" r="${root ? 5 : 3.5}" fill="#fff" opacity=".6"/>`; });
  // braces
  s += `<text x="-170" y="95" font-size="96" font-weight="700" fill="${a}" opacity=".75" font-family="Menlo, monospace" filter="${d.url('gs')}">{</text><text x="118" y="95" font-size="96" font-weight="700" fill="${a}" opacity=".75" font-family="Menlo, monospace" filter="${d.url('gs')}">}</text>`;
  // trophy
  s += `<g transform="translate(0 90) scale(.7)"><path d="M-30 -50h60v34a30 30 0 0 1 -60 0z" fill="${vg(d, '#ffe9a8', '#c7922e')}" stroke="#fff" stroke-opacity=".5"/><path d="M-30 -42h-16v12a16 16 0 0 0 20 14M30 -42h16v12a16 16 0 0 1 -20 14" stroke="#e7b44e" stroke-width="5" fill="none"/><rect x="-6" y="-12" width="12" height="22" fill="#c7922e"/><rect x="-24" y="10" width="48" height="12" rx="4" fill="${vg(d, '#ffe9a8', '#c7922e')}"/><path d="M-18 -44q4 20 10 30" stroke="#fff" stroke-width="4" opacity=".6" stroke-linecap="round" fill="none"/></g>`;
  s += star5(70, 56, 8, '#fff', 0.9) + star5(-80, 70, 5, '#fff', 0.7);
  return s;
}
