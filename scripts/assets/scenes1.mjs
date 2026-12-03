import { f, C, glass, halo } from './core.mjs';
import { vg, dg, rg, brick, eye, wheel, pixelSprite, star5 } from './util.mjs';

// Every hero is drawn around origin (0,0), roughly 260x260 units.

export function brickPet(d, p = {}) {
  const a = p.a || C.amber, b = p.b || C.coral, e = p.e || C.cyan;
  let s = halo(d, 0, 10, 130, b, 0.35);
  s += `<ellipse cx="0" cy="118" rx="110" ry="14" fill="#000" opacity=".45" filter="${d.url('bm')}"/>`;
  // legs
  s += brick(d, -70, 88, 50, 30, a, b, 2, 6) + brick(d, 20, 88, 50, 30, a, b, 2, 6);
  // body
  s += brick(d, -85, 20, 170, 72, b, '#c0405a', 4, 8);
  s += `<rect x="-40" y="42" width="80" height="30" rx="8" fill="#061024" opacity=".35"/>`;
  s += `<circle cx="-18" cy="57" r="5" fill="${C.lime}" filter="${d.url('gs')}"/><circle cx="0" cy="57" r="5" fill="${C.cyan}" filter="${d.url('gs')}"/><circle cx="18" cy="57" r="5" fill="${C.magenta}" filter="${d.url('gs')}"/>`;
  // arms
  s += brick(d, -118, 30, 30, 52, a, b, 0) + brick(d, 88, 30, 30, 52, a, b, 0);
  // head
  s += brick(d, -62, -88, 124, 100, a, '#e08a30', 3, 8);
  s += `<rect x="-50" y="-70" width="100" height="56" rx="16" fill="#061024"/>`;
  s += `<rect x="-50" y="-70" width="100" height="56" rx="16" fill="none" stroke="${e}" stroke-opacity=".4"/>`;
  s += eye(d, -24, -42, 15, e) + eye(d, 24, -42, 15, e);
  s += `<path d="M-10 -22q10 8 20 0" stroke="${e}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  // antenna
  s += `<rect x="-3" y="-130" width="6" height="34" rx="3" fill="#cfd8ff"/><circle cx="0" cy="-136" r="9" fill="${C.coral}" filter="${d.url('g')}"/><circle cx="-3" cy="-139" r="3" fill="#fff" opacity=".8"/>`;
  // ears
  s += `<rect x="-74" y="-52" width="14" height="30" rx="6" fill="${b}"/><rect x="60" y="-52" width="14" height="30" rx="6" fill="${b}"/>`;
  return s;
}

export function scratchStory(d, p = {}) {
  const a = p.a || C.violet, b = p.b || C.magenta;
  let s = halo(d, 0, 0, 140, a, 0.4);
  // stage
  const sg = vg(d, '#1b1550', '#0d0a2c');
  s += `<rect x="-130" y="-30" width="260" height="140" rx="18" fill="${sg}" stroke="#fff" stroke-opacity=".25" filter="${d.url('sh')}"/>`;
  s += `<rect x="-130" y="-30" width="260" height="30" rx="18" fill="#fff" opacity=".08"/>`;
  s += star5(-90, -5, 8, C.amber) + star5(90, 0, 6, C.cyan) + star5(60, 20, 4, '#fff', 0.8);
  s += `<ellipse cx="0" cy="95" rx="100" ry="10" fill="${b}" opacity=".3"/>`;
  // cat mascot
  const cg = rg(d, '#ffd8a8', '#f09a52');
  s += `<path d="M-38 22 L-44 -22 L-18 -6Z M38 22 L44 -22 L18 -6Z" fill="#f09a52"/>`;
  s += `<ellipse cx="0" cy="40" rx="46" ry="42" fill="${cg}"/><ellipse cx="0" cy="68" rx="26" ry="20" fill="#fff" opacity=".5"/>`;
  s += `<circle cx="-16" cy="32" r="6" fill="#1b1230"/><circle cx="16" cy="32" r="6" fill="#1b1230"/><circle cx="-14" cy="30" r="2" fill="#fff"/><circle cx="18" cy="30" r="2" fill="#fff"/>`;
  s += `<path d="M-4 44h8l-4 5z" fill="#ff6b8a"/><path d="M-12 52q8 6 12 0q4 6 12 0" stroke="#1b1230" stroke-width="2" fill="none" stroke-linecap="round"/>`;
  s += `<g stroke="#1b1230" stroke-width="1.5" opacity=".6"><path d="M-30 44l-20 -4M-30 50l-20 4M30 44l20 -4M30 50l20 4"/></g>`;
  // blocks stack (left) and speech
  const blocks = [[-150, 60, C.cyan, 90], [-150, 28, C.amber, 74], [-150, -4, b, 98]];
  blocks.forEach(([x, y, c, w]) => {
    s += `<path d="M${x} ${y}h14l4 5h14l4 -5h${w - 36}v26h-${w - 36}l-4 5h-14l-4 -5h-14z" fill="${c}" stroke="#fff" stroke-opacity=".35"/><rect x="${x + 8}" y="${y + 10}" width="${w * 0.45}" height="5" rx="2.5" fill="#fff" opacity=".7"/>`;
  });
  s += `<path d="M44 -52h70a10 10 0 0 1 10 10v22a10 10 0 0 1 -10 10h-46l-14 14v-14h-10a10 10 0 0 1 -10 -10v-22a10 10 0 0 1 10 -10z" fill="#fff" fill-opacity=".14" stroke="#fff" stroke-opacity=".4"/><circle cx="62" cy="-31" r="3" fill="#fff"/><circle cx="78" cy="-31" r="3" fill="#fff"/><circle cx="94" cy="-31" r="3" fill="#fff"/>`;
  return s;
}

const HERO = ['..rrrr..', '.rrrrrr.', '.ssssss.', '.s.ss.s.', '.ssssss.', '..bbbb..', '.bbbbbb.', '.b.bb.b.', '..b..b..', '.kk..kk.'];
const ENEMY = ['..gggg..', '.gggggg.', 'gg.gg.gg', 'gggggggg', '.g.gg.g.', 'g......g'];

export function scratchGame(d, p = {}) {
  const a = p.a || C.lime, b = p.b || C.cyan;
  let s = halo(d, 0, 0, 140, b, 0.35);
  const sg = vg(d, '#0c2a3a', '#06101f');
  s += `<rect x="-135" y="-95" width="270" height="190" rx="14" fill="${sg}" stroke="${b}" stroke-opacity=".5" filter="${d.url('sh')}"/>`;
  s += `<rect x="-135" y="-95" width="270" height="190" rx="14" fill="none" stroke="#fff" stroke-opacity=".12"/>`;
  // clouds pixel
  s += `<g fill="#fff" opacity=".25"><rect x="-100" y="-70" width="40" height="8"/><rect x="-92" y="-78" width="24" height="8"/><rect x="60" y="-55" width="44" height="8"/><rect x="68" y="-63" width="24" height="8"/></g>`;
  // platforms
  const plat = (x, y, w) => `<rect x="${x}" y="${y}" width="${w}" height="12" fill="${a}"/><rect x="${x}" y="${y + 12}" width="${w}" height="8" fill="#2a6b49"/><rect x="${x}" y="${y}" width="${w}" height="3" fill="#fff" opacity=".5"/>`;
  s += plat(-135, 70, 270) + plat(-90, 20, 70) + plat(10, -15, 80);
  // coins
  [[-60, -5], [-40, -5], [30, -45], [50, -45], [70, -45]].forEach(([x, y]) => { s += `<rect x="${x - 6}" y="${y - 7}" width="12" height="14" fill="${C.amber}" filter="${d.url('gs')}"/><rect x="${x - 2}" y="${y - 4}" width="3" height="8" fill="#fff" opacity=".7"/>`; });
  s += pixelSprite(-70, -22 + 0, 4, HERO.slice(0, 0), {});
  s += pixelSprite(-72, 20 - 40, 4, HERO, { r: C.coral, s: '#ffd1a1', b: C.violet, k: '#222' });
  s += pixelSprite(60, 70 - 24, 4, ENEMY, { g: C.magenta });
  // rocket
  s += `<g transform="translate(90 -80) rotate(35)"><rect x="-6" y="-14" width="12" height="28" fill="#fff"/><path d="M-6 -14 0 -26 6 -14z" fill="${C.coral}"/><rect x="-10" y="6" width="5" height="10" fill="${C.coral}"/><rect x="5" y="6" width="5" height="10" fill="${C.coral}"/><rect x="-3" y="16" width="6" height="10" fill="${C.amber}" filter="${d.url('gs')}"/></g>`;
  // controller
  s += `<g transform="translate(0 112)"><rect x="-46" y="-16" width="92" height="38" rx="19" fill="${dg(d, '#2b3a66', '#141c38')}" stroke="#fff" stroke-opacity=".3"/><rect x="-32" y="-3" width="18" height="6" fill="#fff" opacity=".8"/><rect x="-26" y="-9" width="6" height="18" fill="#fff" opacity=".8"/><circle cx="22" cy="-2" r="5" fill="${C.coral}"/><circle cx="34" cy="6" r="5" fill="${C.lime}"/></g>`;
  return s;
}

export function sensorBot(d, p = {}) {
  const a = p.a || C.cyan, b = p.b || C.blue;
  let s = halo(d, 0, 0, 140, b, 0.4);
  // scan waves
  s += `<g fill="none" stroke="${a}" stroke-linecap="round">`;
  [60, 90, 120].forEach((r, i) => { s += `<path d="M${r * 0.9} ${-r * 0.45}A${r} ${r} 0 0 1 ${r * 0.9} ${r * 0.45}" stroke-opacity="${0.8 - i * 0.22}" stroke-width="${3 - i * 0.6}" transform="translate(60 -12)"/>`; });
  s += `</g>`;
  // obstacle
  s += `<g transform="translate(150 12)"><rect x="-14" y="-34" width="28" height="68" rx="6" fill="${dg(d, '#ff9a5c', '#d8456a')}" stroke="#fff" stroke-opacity=".3"/><rect x="-14" y="-10" width="28" height="8" fill="#fff" opacity=".35"/></g>`;
  s += `<ellipse cx="0" cy="92" rx="120" ry="12" fill="#000" opacity=".5" filter="${d.url('bm')}"/>`;
  s += wheel(d, -52, 80, 20, a) + wheel(d, 52, 80, 20, a);
  // body
  s += `<rect x="-86" y="-4" width="172" height="76" rx="26" fill="${vg(d, '#3a4d86', '#1a2347')}" stroke="#fff" stroke-opacity=".35"/>`;
  s += `<rect x="-78" y="2" width="156" height="22" rx="11" fill="#fff" opacity=".14"/>`;
  s += `<rect x="-30" y="34" width="60" height="22" rx="8" fill="#061024"/><g fill="${a}"><rect x="-22" y="42" width="8" height="6"/><rect x="-8" y="42" width="8" height="6"/><rect x="6" y="42" width="8" height="6"/></g>`;
  // head with ultrasonic eyes
  s += `<rect x="-60" y="-70" width="120" height="72" rx="22" fill="${vg(d, '#4a63a8', '#222d5c')}" stroke="#fff" stroke-opacity=".4"/>`;
  s += `<rect x="-52" y="-62" width="104" height="22" rx="11" fill="#fff" opacity=".16"/>`;
  [[-26, -30], [26, -30]].forEach(([x, y]) => {
    s += `<circle cx="${x}" cy="${y}" r="21" fill="#0a1226" stroke="#aab8e8" stroke-width="3"/><circle cx="${x}" cy="${y}" r="13" fill="${a}" filter="${d.url('gs')}"/><circle cx="${x}" cy="${y}" r="6" fill="#06223a"/><circle cx="${x - 4}" cy="${y - 5}" r="3" fill="#fff"/>`;
  });
  s += `<rect x="-2" y="-92" width="4" height="22" fill="#cfd8ff"/><circle cx="0" cy="-96" r="7" fill="${C.lime}" filter="${d.url('gs')}"/>`;
  return s;
}

export function microbit(d, p = {}) {
  const a = p.a || C.magenta, b = p.b || C.cyan;
  let s = halo(d, 0, 0, 150, a, 0.35);
  s += `<g transform="rotate(-8)">`;
  s += `<rect x="-130" y="-90" width="260" height="190" rx="22" fill="${vg(d, '#1d2a52', '#0d1430')}" stroke="${b}" stroke-opacity=".55" filter="${d.url('sh')}"/>`;
  s += `<rect x="-126" y="-86" width="252" height="40" rx="18" fill="#fff" opacity=".06"/>`;
  // traces
  s += `<g stroke="${b}" stroke-opacity=".4" stroke-width="2" fill="none"><path d="M-110 70H-70L-50 50H60L80 70H110"/><path d="M-110 40H-90L-70 20"/><path d="M110 40H90L70 20"/></g>`;
  // LED matrix
  const on = ['..#..', '.###.', '#####', '.#.#.', '#...#'];
  for (let j = 0; j < 5; j++) for (let i = 0; i < 5; i++) {
    const x = -50 + i * 25, y = -60 + j * 22, lit = on[j][i] === '#';
    s += lit ? `<circle cx="${x}" cy="${y}" r="8" fill="${a}" filter="${d.url('g')}"/><circle cx="${x}" cy="${y}" r="3.5" fill="#fff"/>` : `<circle cx="${x}" cy="${y}" r="6" fill="#2a1840" stroke="${a}" stroke-opacity=".3"/>`;
  }
  // buttons
  [-100, 100].forEach((x, i) => { s += `<circle cx="${x}" cy="-30" r="17" fill="#0a1226" stroke="#fff" stroke-opacity=".4" stroke-width="2"/><circle cx="${x}" cy="-30" r="11" fill="${vg(d, '#d0d9ff', '#7e8cc9')}"/><text x="${x}" y="-25.5" text-anchor="middle" font-size="13" font-weight="700" fill="#1a2347" font-family="Helvetica, Arial">${i ? 'B' : 'A'}</text>`; });
  // gold pads
  for (let i = 0; i < 6; i++) { const x = -105 + i * 42; s += `<rect x="${x}" y="82" width="22" height="18" rx="4" fill="${vg(d, '#ffe9a8', '#c7922e')}"/><circle cx="${x + 11}" cy="91" r="4" fill="#0d1430"/>`; }
  s += `<rect x="-30" y="48" width="60" height="26" rx="6" fill="#0a1226" stroke="#fff" stroke-opacity=".3"/><rect x="-24" y="55" width="12" height="4" fill="${b}"/><rect x="-8" y="55" width="12" height="4" fill="${a}"/>`;
  s += `</g>`;
  return s;
}

export function pythonStart(d, p = {}) {
  const a = p.a || C.lime, b = p.b || C.amber, c = p.c || C.blue;
  let s = halo(d, 0, 0, 150, c, 0.35);
  // snake coil behind, segments
  const seg = [];
  for (let i = 0; i < 22; i++) { const t = i / 21, ang = t * Math.PI * 3.2 + 0.4; seg.push([f(Math.cos(ang) * (110 - t * 40) * 0.95 + 60), f(Math.sin(ang) * (60 - t * 20) + 70)]); }
  seg.forEach(([x, y], i) => { const r = 22 - i * 0.55; s += `<circle cx="${x}" cy="${y}" r="${f(r)}" fill="${i % 2 ? '#2ea36b' : a}" stroke="#04281a" stroke-opacity=".5"/><circle cx="${f(x - r * .25)}" cy="${f(y - r * .3)}" r="${f(r * .35)}" fill="#fff" opacity=".22"/>`; });
  const [hx, hy] = seg[0];
  s += `<ellipse cx="${hx}" cy="${hy}" rx="26" ry="22" fill="${a}"/><circle cx="${hx - 8}" cy="${hy - 6}" r="6" fill="#06231a"/><circle cx="${hx + 8}" cy="${hy - 6}" r="6" fill="#06231a"/><circle cx="${hx - 7}" cy="${hy - 8}" r="2" fill="#fff"/><circle cx="${hx + 9}" cy="${hy - 8}" r="2" fill="#fff"/><path d="M${hx} ${hy + 14}l0 12m0 0l-5 6m5 -6l5 6" stroke="${C.coral}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`;
  // terminal window
  s += `<g transform="translate(-70 -70)"><rect x="-100" y="-50" width="220" height="140" rx="16" fill="#0a1226" fill-opacity=".82" stroke="#fff" stroke-opacity=".3" filter="${d.url('sh')}"/><rect x="-100" y="-50" width="220" height="26" rx="16" fill="#fff" opacity=".1"/>`;
  ['#ff6b7a', C.amber, C.lime].forEach((cc, i) => { s += `<circle cx="${-84 + i * 16}" cy="-37" r="4.5" fill="${cc}"/>`; });
  const lines = [[a, 60], [C.violet, 90], [b, 70], ['#fff', 40], [C.cyan, 100], [C.magenta, 56]];
  lines.forEach(([cc, w], i) => { const y = -10 + i * 17; s += `<rect x="-86" y="${y}" width="10" height="6" rx="3" fill="#fff" opacity=".4"/><rect x="-68" y="${y}" width="${w}" height="6" rx="3" fill="${cc}" opacity=".9"/><rect x="${-68 + w + 8}" y="${y}" width="${34 + (i * 11) % 30}" height="6" rx="3" fill="${cc}" opacity=".4"/>`; });
  s += `<rect x="-86" y="${-10 + 6 * 17}" width="9" height="12" fill="${a}" filter="${d.url('gs')}"/></g>`;
  return s;
}
