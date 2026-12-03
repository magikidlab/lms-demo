import { Doc, C, bg, stars, grid, place, vignette, halo } from './core.mjs';
import { write } from './out.mjs';
import * as S1 from './scenes1.mjs';
import * as S2 from './scenes2.mjs';
import * as S3 from './scenes3.mjs';
import { vg, dg, rg, eye, star5, brick } from './util.mjs';

function proj(id, i, [c1, c2], ca, cb, draw, w = 640, h = 400, dir = 'projects') {
  const d = new Doc(w, h, id, 900 + i);
  bg(d, c1, c2, [[w * 0.5, h * 0.45, 250, ca, 0.35], [w * 0.15, h * 0.95, 200, cb, 0.18]]);
  stars(d, 40);
  draw(d, ca, cb, w, h);
  vignette(d, 0.45);
  write(`${dir}/${id}.svg`, d);
}

// p01 space runner
proj('p01', 0, ['#0e1a50', '#04060f'], C.cyan, C.magenta, (d, a, b) => {
  d.add(place(320, 200, 1.05, S1.scratchGame(d, { a: C.lime, b: a })));
  d.add(S3.constellation(d, [[60, 330], [130, 300], [200, 340]], b));
});
// p02 obstacle car
proj('p02', 1, ['#0a2440', '#04080f'], C.cyan, C.coral, (d, a, b, w, h) => {
  grid(d, 250, a, 0.3);
  d.add(place(240, 215, 0.95, S2.smartCar(d, { a: b, b: a })));
  d.add(`<g transform="translate(490 260)"><rect x="-18" y="-46" width="36" height="46" rx="6" fill="${vg(d, '#ff9a5c', '#d8456a')}" stroke="#fff" stroke-opacity=".4"/><rect x="-18" y="-26" width="36" height="8" fill="#fff" opacity=".4"/></g>`);
  d.add(`<path d="M330 200Q410 190 470 240" stroke="${C.lime}" stroke-width="3" stroke-dasharray="3 8" fill="none" stroke-linecap="round" filter="${d.url('gs')}"/>`);
});
// p03 plant watering
proj('p03', 2, ['#0b2a28', '#040b10'], C.lime, C.cyan, (d, a, b) => {
  grid(d, 300, b, 0.25);
  d.add(`<g transform="translate(330 215)">${halo(d, 0, -20, 130, a, 0.35)}
    <path d="M-52 40H52L40 110H-40z" fill="${vg(d, '#ff9a5c', '#a8452a')}" stroke="#fff" stroke-opacity=".3"/><rect x="-58" y="28" width="116" height="18" rx="8" fill="${vg(d, '#ffb27a', '#c8603a')}"/>
    <path d="M0 30Q-4 -20 0 -50" stroke="#2fa070" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M0 -10Q-50 -20 -62 -62Q-20 -66 0 -10z" fill="${vg(d, a, '#2fa070')}"/><path d="M0 -26Q48 -34 60 -76Q16 -78 0 -26z" fill="${vg(d, a, '#2fa070')}"/><path d="M0 -50Q-18 -80 0 -104Q18 -80 0 -50z" fill="${vg(d, '#d8ffe8', a)}"/>
    <path d="M-52 80H52" stroke="${b}" stroke-opacity=".5"/></g>`);
  d.add(`<g transform="translate(500 120)"><path d="M0 -30Q22 0 0 22Q-22 0 0 -30z" fill="${vg(d, '#bff4ff', C.cyan)}" filter="${d.url('gs')}"/><path d="M-6 -8Q-12 4 -6 10" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/></g>`);
  d.add(`<g transform="translate(150 200)"><rect x="-44" y="-50" width="88" height="100" rx="14" fill="#fff" fill-opacity=".08" stroke="#fff" stroke-opacity=".3"/><rect x="-6" y="-30" width="12" height="60" rx="6" fill="#0a1226"/><rect x="-6" y="0" width="12" height="30" rx="6" fill="${b}" filter="${d.url('gs')}"/><circle cx="0" cy="-42" r="5" fill="${C.amber}" filter="${d.url('gs')}"/></g>`);
});
// p04 AI guess who
proj('p04', 3, ['#24104a', '#05061a'], C.violet, C.cyan, (d, a, b) => {
  d.add(place(320, 200, 1.1, S2.aiVision(d, { a, b })));
  d.add(`<g transform="translate(500 90)"><rect x="-50" y="-16" width="100" height="32" rx="16" fill="#fff" fill-opacity=".1" stroke="#fff" stroke-opacity=".3"/><text x="0" y="6" text-anchor="middle" font-size="18" font-weight="700" fill="${C.lime}" font-family="PingFang SC, Helvetica, Arial, sans-serif">98%</text></g>`);
});
// p05 dancing robot
proj('p05', 4, ['#3a1244', '#080616'], C.magenta, C.amber, (d, a, b) => {
  grid(d, 290, a, 0.3);
  d.add(place(320, 210, 2.2, S3.miniBot(d, b, '#ffe9f5', '#e0a0d0')));
  [[130, 130, 1], [190, 80, 1.3], [490, 110, 1.2], [540, 190, 1], [110, 250, 0.9]].forEach(([x, y, s], i) => {
    d.add(`<g transform="translate(${x} ${y}) scale(${s})" fill="${[a, b, C.cyan, C.lime, C.violet][i]}" filter="${d.url('gs')}"><ellipse cx="0" cy="12" rx="9" ry="7"/><rect x="6" y="-22" width="4" height="34"/><path d="M10 -22q16 4 14 18q-6 -8 -14 -8z"/></g>`);
  });
});
// p06 maze treasure
proj('p06', 5, ['#10244a', '#050a18'], C.amber, C.cyan, (d, a, b) => {
  let m = '';
  const maze = ['#########', '#S..#...#', '#.#.#.#.#', '#.#...#.#', '#.#####.#', '#...#...#', '###.#.###', '#...#..T#', '#########'];
  maze.forEach((row, j) => [...row].forEach((c, i) => {
    const x = 160 + i * 36, y = 20 + j * 40;
    if (c === '#') m += `<rect x="${x}" y="${y}" width="36" height="40" rx="5" fill="${vg(d, '#27407a', '#101a3e')}" stroke="${b}" stroke-opacity=".35"/>`;
    if (c === 'S') m += `<circle cx="${x + 18}" cy="${y + 20}" r="11" fill="${C.coral}" filter="${d.url('gs')}"/><circle cx="${x + 15}" cy="${y + 16}" r="3" fill="#fff"/>`;
    if (c === 'T') m += `<rect x="${x + 6}" y="${y + 12}" width="24" height="18" rx="4" fill="${vg(d, '#ffe9a8', '#c7922e')}" filter="${d.url('g')}"/><rect x="${x + 6}" y="${y + 18}" width="24" height="4" fill="#8a5a10"/>`;
  }));
  d.add(m);
  d.add(`<path d="M214 80H286V160H358" stroke="${a}" stroke-width="3" stroke-dasharray="3 7" fill="none" stroke-linecap="round" opacity=".9"/>`);
});
// p07 weather station
proj('p07', 6, ['#12305a', '#050a18'], C.cyan, C.amber, (d, a, b) => {
  d.add(place(240, 215, 0.62, S1.microbit(d, { a: C.magenta, b: a })));
  d.add(`<g transform="translate(470 120)">${halo(d, 0, 0, 90, b, 0.45)}<circle cx="-18" cy="-6" r="28" fill="${vg(d, '#fff0b8', b)}" filter="${d.url('g')}"/><g fill="#fff" fill-opacity=".9"><ellipse cx="20" cy="22" rx="42" ry="22"/><circle cx="0" cy="8" r="22"/><circle cx="32" cy="6" r="18"/></g><ellipse cx="20" cy="30" rx="40" ry="10" fill="#aab8e8" opacity=".5"/></g>`);
  d.add(`<g transform="translate(520 270)"><rect x="-10" y="-70" width="20" height="100" rx="10" fill="#fff" fill-opacity=".12" stroke="#fff" stroke-opacity=".4"/><rect x="-5" y="-20" width="10" height="46" rx="5" fill="${C.coral}" filter="${d.url('gs')}"/><circle cx="0" cy="34" r="16" fill="${C.coral}" filter="${d.url('gs')}"/></g>`);
});
// p08 python snake game
proj('p08', 7, ['#0a2a22', '#040b0e'], C.lime, C.amber, (d, a, b) => {
  let g = '';
  for (let j = 0; j < 10; j++) for (let i = 0; i < 16; i++) g += `<rect x="${i * 40}" y="${j * 40}" width="40" height="40" fill="${(i + j) % 2 ? '#0d3a2c' : '#0a2e24'}" opacity=".55"/>`;
  d.add(g);
  const path = [[11, 4], [10, 4], [9, 4], [8, 4], [8, 5], [7, 5], [6, 5], [6, 6], [5, 6], [4, 6], [4, 5]];
  path.forEach(([i, j], k) => { d.add(`<rect x="${i * 40 + 3}" y="${j * 40 + 3}" width="34" height="34" rx="${k ? 8 : 12}" fill="${k ? vg(d, a, '#2fa070') : vg(d, '#d8ffe8', a)}" ${k === 0 ? `filter="${d.url('gs')}"` : ''}/>`); });
  d.add(`<circle cx="${11 * 40 + 14}" cy="${4 * 40 + 14}" r="4.5" fill="#06231a"/><circle cx="${11 * 40 + 26}" cy="${4 * 40 + 14}" r="4.5" fill="#06231a"/>`);
  d.add(`<g transform="translate(${14 * 40 + 20} ${7 * 40 + 20})"><circle r="14" fill="${C.coral}" filter="${d.url('g')}"/><path d="M0 -14q6 -10 14 -8" stroke="#2fa070" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="-5" cy="-5" r="4" fill="#fff" opacity=".6"/></g>`);
  d.add(`<g transform="translate(24 20)"><rect width="130" height="34" rx="17" fill="#fff" fill-opacity=".1" stroke="#fff" stroke-opacity=".3"/><text x="65" y="23" text-anchor="middle" font-size="16" font-weight="700" fill="${b}" font-family="Menlo, monospace">SCORE 120</text></g>`);
});

export { proj };
