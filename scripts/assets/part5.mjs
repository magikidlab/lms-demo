import { Doc, C, f, bg, stars, grid, place, vignette, halo, mulberry32 } from './core.mjs';
import { write } from './out.mjs';
import * as S1 from './scenes1.mjs';
import * as S2 from './scenes2.mjs';
import * as S3 from './scenes3.mjs';
import { vg, dg, rg, eye, star5, brick } from './util.mjs';

function work(id, i, [c1, c2], ca, cb, draw) {
  const d = new Doc(640, 480, id, 1100 + i);
  bg(d, c1, c2, [[320, 230, 270, ca, 0.35], [560, 440, 200, cb, 0.2]]);
  stars(d, 36);
  draw(d, ca, cb);
  vignette(d, 0.45);
  write(`works/${id}.svg`, d);
}
const S = (d, x, y, s, inner, rot = 0) => d.add(place(x, y, s, inner, rot));

work('w01', 0, ['#0e1a50', '#04060f'], C.cyan, C.magenta, (d, a, b) => S(d, 320, 240, 1.15, S1.scratchGame(d, { a: C.lime, b: a })));
work('w02', 1, ['#2a1630', '#0c0716'], C.coral, C.amber, (d, a, b) => S(d, 320, 240, 1.0, S1.brickPet(d, { a: b, b: a })));
work('w03', 2, ['#120a2e', '#04030c'], C.magenta, C.cyan, (d, a, b) => {
  // generative spirograph art
  let s = '';
  for (let k = 0; k < 14; k++) {
    let p = '';
    for (let t = 0; t <= 200; t++) { const u = t / 200 * Math.PI * 2, r = 150 + 40 * Math.sin(u * 6 + k * 0.5); p += `${t ? 'L' : 'M'}${f(320 + Math.cos(u + k * 0.22) * r)} ${f(240 + Math.sin(u + k * 0.22) * r * 0.85)}`; }
    s += `<path d="${p}Z" fill="none" stroke="${[a, b, C.violet, C.amber][k % 4]}" stroke-opacity="${f(0.15 + k * 0.03)}" stroke-width="1.6"/>`;
  }
  d.add(`<g filter="${d.url('gs')}">${s}</g>`);
  d.add(`<circle cx="320" cy="240" r="30" fill="#fff" opacity=".9" filter="${d.url('g')}"/>`);
});
work('w04', 3, ['#1a0a3a', '#05030f'], C.violet, C.lime, (d, a, b) => {
  // music visualizer bars
  let s = '';
  const r = mulberry32(5);
  for (let i = 0; i < 28; i++) { const h = 40 + r() * 180, x = 56 + i * 20; s += `<rect x="${x}" y="${300 - h}" width="12" height="${h}" rx="6" fill="${vg(d, i % 2 ? b : a, C.magenta)}"/><rect x="${x}" y="306" width="12" height="${h * 0.3}" rx="6" fill="${a}" opacity=".18"/>`; }
  d.add(`<g filter="${d.url('gs')}">${s}</g>`);
  d.add(`<g transform="translate(320 90)" fill="#fff" filter="${d.url('gs')}"><ellipse cx="0" cy="12" rx="12" ry="9"/><rect x="8" y="-26" width="4" height="38"/><path d="M12 -26q18 4 16 20q-8 -10 -16 -10z"/></g>`);
});
work('w05', 4, ['#0a1030', '#020309'], C.amber, C.cyan, (d, a, b) => {
  // solar system
  d.add(halo(d, 320, 240, 200, a, 0.4));
  [[70, C.cyan, 8], [110, C.coral, 11], [155, C.lime, 13], [205, C.violet, 10], [255, C.amber, 14]].forEach(([r, c, pr], i) => {
    d.add(`<ellipse cx="320" cy="240" rx="${r}" ry="${r * 0.38}" fill="none" stroke="#fff" stroke-opacity=".18"/>`);
    const ang = i * 1.4 + 0.6;
    const x = 320 + Math.cos(ang) * r, y = 240 + Math.sin(ang) * r * 0.38;
    d.add(`<circle cx="${f(x)}" cy="${f(y)}" r="${pr}" fill="${rg(d, '#fff', c)}"/>`);
  });
  d.add(`<circle cx="320" cy="240" r="34" fill="${rg(d, '#fff6c8', a)}" filter="${d.url('g')}"/>`);
});
work('w06', 5, ['#10244a', '#050a18'], C.lime, C.violet, (d, a, b) => {
  // pixel art heart + invader
  const heart = ['.rr..rr.', 'rrrrrrrr', 'rrrrrrrr', 'rrrrrrrr', '.rrrrrr.', '..rrrr..', '...rr...'];
  const inv = ['..g....g..', '...g..g...', '..gggggg..', '.gg.gg.gg.', 'gggggggggg', 'g.gggggg.g', 'g.g....g.g', '...gg.gg..'];
  let s = '';
  heart.forEach((row, j) => [...row].forEach((c, i) => { if (c === 'r') s += `<rect x="${70 + i * 24}" y="${110 + j * 24}" width="23" height="23" fill="${C.coral}"/><rect x="${70 + i * 24}" y="${110 + j * 24}" width="23" height="6" fill="#fff" opacity=".3"/>`; }));
  inv.forEach((row, j) => [...row].forEach((c, i) => { if (c === 'g') s += `<rect x="${330 + i * 22}" y="${150 + j * 22}" width="21" height="21" fill="${a}"/>`; }));
  d.add(`<g filter="${d.url('gs')}">${s}</g>`);
});
work('w07', 6, ['#2a1c40', '#080a1a'], C.amber, C.violet, (d, a, b) => S(d, 330, 250, 1.1, S2.mechArm(d, { a, b })));
work('w08', 7, ['#141a4a', '#050818'], C.cyan, C.violet, (d, a, b) => {
  // drone route
  S(d, 330, 250, 1.1, S2.drone(d, { a, b }));
});
work('w09', 8, ['#0c2250', '#050b1c'], C.cyan, C.blue, (d, a, b) => S(d, 330, 250, 1.1, S1.sensorBot(d, { a, b })));
work('w10', 9, ['#24104a', '#05061a'], C.violet, C.cyan, (d, a, b) => S(d, 320, 240, 1.2, S2.aiVision(d, { a, b })));
work('w11', 10, ['#3a1630', '#0a0714'], C.amber, C.coral, (d, a, b) => { S(d, 320, 330, 1.2, S3.arenaFloor(d, a, b)); S(d, 320, 190, 1.2, S3.trophy(d)); });
work('w12', 11, ['#2a0f3a', '#060616'], C.magenta, C.cyan, (d, a, b) => {
  // fractal tree
  let s = '';
  const branch = (x, y, len, ang, depth) => {
    if (depth === 0) { s += `<circle cx="${f(x)}" cy="${f(y)}" r="5" fill="${C.lime}" opacity=".9"/>`; return; }
    const x2 = x + Math.cos(ang) * len, y2 = y + Math.sin(ang) * len;
    s += `<line x1="${f(x)}" y1="${f(y)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${depth > 3 ? a : b}" stroke-width="${depth * 1.2}" stroke-linecap="round" stroke-opacity=".9"/>`;
    branch(x2, y2, len * 0.74, ang - 0.45, depth - 1); branch(x2, y2, len * 0.74, ang + 0.45, depth - 1);
  };
  branch(320, 440, 90, -Math.PI / 2, 8);
  d.add(`<g filter="${d.url('gs')}">${s}</g>`);
});

// ---------- awards 200x200 transparent ----------
function award(id, i, draw) {
  const d = new Doc(200, 200, id, 1300 + i);
  draw(d);
  write(`awards/${id}.svg`, d);
}
const gold = (d) => vg(d, '#fff0b8', '#c7922e');
const hex = (r, cx = 100, cy = 100) => Array.from({ length: 6 }, (_, k) => { const a = Math.PI / 6 + k * Math.PI / 3; return `${f(cx + Math.cos(a) * r)},${f(cy + Math.sin(a) * r)}`; }).join(' ');

award('a01', 0, (d) => {
  d.add(halo(d, 100, 100, 78, C.amber, 0.55));
  d.add(`<g transform="translate(100 108) scale(1.1)"><path d="M-40 -66h80v44a40 40 0 0 1 -80 0z" fill="${gold(d)}" stroke="#fff" stroke-opacity=".6"/><path d="M-40 -56h-22v16a22 22 0 0 0 28 20M40 -56h22v16a22 22 0 0 1 -28 20" stroke="#e7b44e" stroke-width="7" fill="none"/><rect x="-8" y="-6" width="16" height="30" fill="#c7922e"/><rect x="-32" y="24" width="64" height="16" rx="6" fill="${gold(d)}" stroke="#fff" stroke-opacity=".5"/><path d="M-24 -58q6 30 14 44" stroke="#fff" stroke-width="6" opacity=".6" fill="none" stroke-linecap="round"/>${star5(0, -34, 14, '#fff', 0.9)}</g>`);
});
award('a02', 1, (d) => {
  d.add(halo(d, 100, 110, 72, '#cfe0ff', 0.4));
  d.add(`<path d="M66 20L88 78H112L134 20H112L100 52L88 20z" fill="${C.cyan}"/><path d="M66 20L88 78M134 20L112 78" stroke="#fff" stroke-opacity=".3"/>`);
  d.add(`<circle cx="100" cy="124" r="52" fill="${vg(d, '#f4f8ff', '#8a9ac8')}" stroke="#fff" stroke-width="2"/><circle cx="100" cy="124" r="40" fill="none" stroke="#6a7aa8" stroke-width="3" stroke-dasharray="3 5"/>${star5(100, 124, 26, '#fff', 0.95)}<path d="M70 100Q86 82 112 84" stroke="#fff" stroke-width="5" opacity=".6" fill="none" stroke-linecap="round"/>`);
});
award('a03', 2, (d) => {
  d.add(halo(d, 100, 100, 78, C.violet, 0.5));
  d.add(`<path d="M100 22L158 44V100Q158 144 100 178Q42 144 42 100V44z" fill="${vg(d, '#8b7bff', '#2a1a8a')}" stroke="#fff" stroke-opacity=".6" stroke-width="2"/>`);
  d.add(`<path d="M52 70Q40 120 80 160M148 70Q160 120 120 160" stroke="${C.lime}" stroke-width="6" fill="none" stroke-linecap="round" opacity=".9"/>`);
  d.add(`<path d="M66 96L76 66L90 84L100 58L110 84L124 66L134 96z" fill="${gold(d)}" stroke="#fff" stroke-opacity=".6"/><rect x="66" y="96" width="68" height="12" rx="4" fill="${gold(d)}"/>${star5(100, 134, 14, '#fff', 0.9)}`);
});
award('a04', 3, (d) => {
  d.add(halo(d, 100, 100, 76, C.amber, 0.5));
  d.add(`<polygon points="${hex(72)}" fill="${vg(d, '#5a3a8a', '#1a1040')}" stroke="${C.amber}" stroke-width="3"/>`);
  d.add(`<path d="M100 48C74 48 62 70 70 90C74 100 82 106 82 116H118C118 106 126 100 130 90C138 70 126 48 100 48z" fill="${vg(d, '#fff6c8', C.amber)}" filter="${d.url('gs')}"/><rect x="84" y="120" width="32" height="8" rx="4" fill="#cfd8ff"/><rect x="88" y="132" width="24" height="7" rx="3.5" fill="#aab8e8"/>${star5(100, 84, 14, '#fff', 0.95)}`);
});
award('a05', 4, (d) => {
  d.add(halo(d, 100, 110, 78, C.coral, 0.55));
  d.add(`<circle cx="100" cy="100" r="74" fill="${vg(d, '#4a1a3a', '#1a0a20')}" stroke="${C.coral}" stroke-opacity=".7" stroke-width="3"/>`);
  d.add(`<path d="M100 30C108 58 140 70 138 108C136 142 112 160 100 160C76 160 60 142 62 112C63 94 74 86 80 70C86 82 92 84 94 84C94 66 94 46 100 30z" fill="${vg(d, '#ffc766', '#ff4a6a')}" filter="${d.url('gs')}"/><path d="M100 86C106 104 120 110 118 128C117 142 108 148 100 148C90 148 82 140 83 128C84 118 92 114 94 104C96 108 98 108 100 108z" fill="${vg(d, '#fff6c8', '#ffc766')}"/>`);
  d.add(`<g transform="translate(100 182)"><rect x="-28" y="-13" width="56" height="26" rx="13" fill="#1a0a20" stroke="${C.amber}"/><text x="0" y="6" text-anchor="middle" font-size="15" font-weight="700" fill="${C.amber}" font-family="PingFang SC, Helvetica, Arial, sans-serif">30</text></g>`);
});
award('a06', 5, (d) => {
  d.add(halo(d, 100, 100, 80, C.lime, 0.5));
  d.add(`<polygon points="${hex(78)}" fill="${vg(d, '#1d6b5a', '#0a2a30')}" stroke="${C.lime}" stroke-width="3.5"/><polygon points="${hex(62)}" fill="none" stroke="#fff" stroke-opacity=".3" stroke-dasharray="3 5"/>`);
  d.add(`<g filter="${d.url('gs')}">${star5(100, 102, 42, vg(d, '#f4fff0', C.lime))}</g>`);
  d.add(`<path d="M80 100l14 14l28 -30" stroke="#0a3a2a" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`);
});
award('a07', 6, (d) => {
  d.add(halo(d, 100, 100, 78, C.cyan, 0.5));
  d.add(`<polygon points="${hex(74)}" fill="${vg(d, '#1a4a8a', '#0a1a40')}" stroke="${C.cyan}" stroke-width="3"/>`);
  let g = '';
  for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; g += `<rect x="-8" y="-50" width="16" height="22" rx="4" fill="${C.cyan}" transform="rotate(${k * 45})"/>`; }
  d.add(`<g transform="translate(100 100)" filter="${d.url('gs')}">${g}<circle r="38" fill="${vg(d, '#bff4ff', C.cyan)}"/><circle r="18" fill="#0a1a40"/></g>`);
  d.add(`<path d="M104 80L92 102H102L96 122L112 98H102z" fill="${C.amber}" filter="${d.url('gs')}"/>`);
});
award('a08', 7, (d) => {
  d.add(halo(d, 100, 100, 80, C.magenta, 0.5));
  d.add(`<polygon points="${hex(76)}" fill="${vg(d, '#4a1a6a', '#150a30')}" stroke="${C.magenta}" stroke-width="3"/>`);
  d.add(`<g transform="translate(100 100)" fill="none" stroke-width="3" filter="${d.url('gs')}"><ellipse rx="46" ry="17" stroke="${C.cyan}"/><ellipse rx="46" ry="17" stroke="${C.violet}" transform="rotate(60)"/><ellipse rx="46" ry="17" stroke="${C.magenta}" transform="rotate(-60)"/><circle r="9" fill="${C.amber}" stroke="none"/><circle cx="46" r="5" fill="#fff" stroke="none"/><circle cx="-23" cy="40" r="5" fill="#fff" stroke="none"/><circle cx="-23" cy="-40" r="5" fill="#fff" stroke="none"/></g>`);
});
