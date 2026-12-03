import { Doc, C, f, bg, stars, grid, place, vignette, halo } from './core.mjs';
import { write } from './out.mjs';
import * as S3 from './scenes3.mjs';
import { vg, dg, rg, eye, star5, brick } from './util.mjs';

// ---------- mall 300x300 ----------
function mall(id, i, [c1, c2], ca, draw) {
  const d = new Doc(300, 300, id, 1500 + i);
  bg(d, c1, c2, [[150, 150, 150, ca, 0.4]]);
  stars(d, 14);
  d.add(`<rect x="1" y="1" width="298" height="298" rx="0" fill="none" stroke="#fff" stroke-opacity=".08"/>`);
  d.add(`<ellipse cx="150" cy="248" rx="86" ry="10" fill="#000" opacity=".5" filter="${d.url('bm')}"/>`);
  draw(d, ca);
  write(`mall/${id}.svg`, d);
}

mall('m1', 0, ['#2a1060', '#080620'], C.magenta, (d, a) => {
  [[-18, C.cyan, '#8b7bff'], [0, C.amber, C.coral], [18, C.lime, C.cyan]].forEach(([r, c1, c2], i) => {
    d.add(`<g transform="translate(${150 + (i - 1) * 34} ${140 + (i - 1) * 8}) rotate(${r})"><rect x="-44" y="-56" width="88" height="112" rx="14" fill="${vg(d, c1, c2)}" stroke="#fff" stroke-opacity=".5"/><rect x="-44" y="-56" width="88" height="40" rx="14" fill="#fff" opacity=".2"/>${i === 1 ? star5(0, 0, 22, '#fff', 0.95) : `<circle r="16" fill="#fff" opacity=".8"/>`}</g>`);
  });
});
mall('m2', 1, ['#10244a', '#050a18'], C.cyan, (d, a) => {
  d.add(`<g transform="translate(150 150)"><path d="M-80 -30L0 -60L80 -30V50L0 80L-80 50z" fill="${vg(d, '#2a4a9a', '#0e1a48')}" stroke="${a}" stroke-opacity=".7"/><path d="M-80 -30L0 0L80 -30L0 -60z" fill="#fff" opacity=".22"/><path d="M0 0V80" stroke="#fff" stroke-opacity=".3"/><g transform="translate(0 -22) scale(.35)">${S3.miniBot(d, a)}</g><rect x="-62" y="36" width="40" height="8" rx="4" fill="${C.amber}" opacity=".9" transform="skewY(20)"/></g>`);
});
mall('m3', 2, ['#2a1630', '#0a0716'], C.coral, (d, a) => {
  d.add(`<g transform="translate(150 148) rotate(-6)"><rect x="-62" y="-84" width="124" height="168" rx="12" fill="${vg(d, '#5a3a8a', '#1e1050')}" stroke="#fff" stroke-opacity=".4"/><rect x="-62" y="-84" width="16" height="168" rx="8" fill="#000" opacity=".3"/><g fill="#cfd8ff">${[-60, -36, -12, 12, 36, 60].map(y => `<rect x="-58" y="${y}" width="8" height="6" rx="3"/>`).join('')}</g><rect x="-30" y="-56" width="76" height="52" rx="10" fill="#fff" fill-opacity=".12" stroke="#fff" stroke-opacity=".4"/>${star5(8, -30, 16, C.amber)}<rect x="-30" y="20" width="60" height="6" rx="3" fill="#fff" opacity=".5"/><rect x="-30" y="34" width="40" height="6" rx="3" fill="#fff" opacity=".3"/></g>`);
});
mall('m4', 3, ['#0b2a28', '#040b10'], C.lime, (d, a) => {
  d.add(`<g transform="translate(140 150)"><path d="M-58 -50H58V40a28 28 0 0 1 -28 28H-30a28 28 0 0 1 -28 -28z" fill="${vg(d, '#e8fff4', '#7ac8a8')}" stroke="#fff" stroke-opacity=".6"/><path d="M58 -28H82a22 22 0 0 1 0 60H56" stroke="#c8f0e0" stroke-width="12" fill="none"/><ellipse cx="0" cy="-50" rx="58" ry="12" fill="#2a6a52"/><ellipse cx="0" cy="-50" rx="50" ry="8" fill="#5a3a1e"/><g transform="translate(0 4) scale(.34)">${S3.miniBot(d, '#1aa070', '#e8fff4', '#bde8d4')}</g><path d="M-34 -20q-6 40 4 72" stroke="#fff" stroke-width="7" opacity=".6" fill="none" stroke-linecap="round"/></g>`);
  d.add(`<path d="M-8 0Q-14 -16 0 -30Q14 -44 0 -60" stroke="#fff" stroke-opacity=".4" stroke-width="5" fill="none" stroke-linecap="round" transform="translate(130 80)"/>`);
});
mall('m5', 4, ['#24104a', '#05061a'], C.violet, (d, a) => {
  d.add(`<g transform="translate(150 150)"><path d="M-70 20Q-80 -80 0 -80Q80 -80 70 20" stroke="${vg(d, '#cfd8ff', '#6a76b0')}" stroke-width="14" fill="none" stroke-linecap="round"/><rect x="-92" y="-6" width="40" height="76" rx="20" fill="${vg(d, '#8b7bff', '#3a2a8a')}" stroke="#fff" stroke-opacity=".5"/><rect x="52" y="-6" width="40" height="76" rx="20" fill="${vg(d, '#8b7bff', '#3a2a8a')}" stroke="#fff" stroke-opacity=".5"/><circle cx="-72" cy="32" r="9" fill="${C.cyan}" filter="${d.url('gs')}"/><circle cx="72" cy="32" r="9" fill="${C.cyan}" filter="${d.url('gs')}"/><path d="M-84 6Q-72 -2 -62 10" stroke="#fff" stroke-width="5" opacity=".5" fill="none" stroke-linecap="round"/></g>`);
});
mall('m6', 5, ['#3a1630', '#0a0714'], C.amber, (d, a) => {
  d.add(`<g transform="translate(150 148)"><path d="M-40 -74L-84 -40L-66 -4L-46 -14V72H46V-14L66 -4L84 -40L40 -74Q0 -50 -40 -74z" fill="${vg(d, '#3a4a9a', '#141c48')}" stroke="#fff" stroke-opacity=".45"/><path d="M-40 -74Q0 -48 40 -74" stroke="#fff" stroke-opacity=".4" stroke-width="3" fill="none"/><g transform="translate(0 -4) scale(.36)">${S3.miniBot(d, a)}</g><path d="M-46 -14V30M46 -14V30" stroke="#fff" stroke-opacity=".12" stroke-width="6"/><rect x="-46" y="58" width="92" height="6" fill="${a}" opacity=".7"/></g>`);
});

// ---------- misc ----------
{
  const d = new Doc(400, 300, 'empty', 1600);
  d.add(`<g transform="translate(200 140)">${halo(d, 0, 10, 110, C.violet, 0.3)}<ellipse cx="0" cy="104" rx="86" ry="10" fill="#000" opacity=".5" filter="${d.url('bm')}"/><g transform="rotate(-8) scale(1.7)">${S3.miniBot(d, C.cyan)}</g><g transform="translate(76 -64)"><path d="M0 -22Q-18 -22 -18 -6Q-18 4 -8 8Q0 12 0 22" stroke="${C.amber}" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="0" cy="36" r="5" fill="${C.amber}"/></g></g>`);
  d.add(`<g stroke="#fff" stroke-opacity=".25" stroke-dasharray="3 7" fill="none" stroke-linecap="round"><path d="M70 250Q150 285 230 262"/></g>`);
  stars(d, 24);
  write('misc/empty.svg', d);
}
{
  const d = new Doc(800, 800, 'hero', 1700);
  d.add(halo(d, 400, 400, 300, C.violet, 0.55));
  d.add(halo(d, 270, 330, 220, C.cyan, 0.4));
  d.add(halo(d, 540, 470, 240, C.magenta, 0.35));
  stars(d, 60);
  write('misc/hero-glow.svg', d);
}
{
  const d = new Doc(640, 440, 'cert', 1800);
  bg(d, '#14183a', '#05060f', [[320, 220, 320, C.violet, 0.3], [560, 80, 160, C.amber, 0.2]]);
  stars(d, 30);
  d.add(`<rect x="22" y="22" width="596" height="396" rx="22" fill="${d.url('glass')}" stroke="#fff" stroke-opacity=".3" stroke-width="1.5"/><rect x="38" y="38" width="564" height="364" rx="14" fill="none" stroke="${C.amber}" stroke-opacity=".6" stroke-width="1.5" stroke-dasharray="2 6"/>`);
  [[38, 38, 1, 1], [602, 38, -1, 1], [38, 402, 1, -1], [602, 402, -1, -1]].forEach(([x, y, sx, sy]) => d.add(`<path d="M${x} ${y + 36 * sy}V${y}H${x + 36 * sx}" stroke="${C.amber}" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="${x + 10 * sx}" cy="${y + 10 * sy}" r="3" fill="${C.amber}"/>`));
  d.add(`<g transform="translate(320 92)">${halo(d, 0, 0, 40, C.amber, 0.5)}${star5(0, 0, 24, vg(d, '#fff0b8', '#c7922e'))}</g>`);
  d.add(`<rect x="170" y="150" width="300" height="10" rx="5" fill="#fff" opacity=".7"/><rect x="220" y="178" width="200" height="6" rx="3" fill="#fff" opacity=".3"/>`);
  d.add(`<rect x="150" y="240" width="340" height="8" rx="4" fill="#fff" opacity=".35"/><rect x="190" y="262" width="260" height="8" rx="4" fill="#fff" opacity=".25"/><rect x="210" y="284" width="220" height="8" rx="4" fill="#fff" opacity=".2"/>`);
  d.add(`<line x1="80" y1="370" x2="230" y2="370" stroke="#fff" stroke-opacity=".4"/><line x1="410" y1="370" x2="560" y2="370" stroke="#fff" stroke-opacity=".4"/>`);
  d.add(`<g transform="translate(320 360)">${halo(d, 0, 0, 56, C.coral, 0.4)}<circle r="34" fill="${vg(d, '#ffd0d8', C.coral)}" stroke="#fff" stroke-opacity=".7" stroke-width="2"/><circle r="26" fill="none" stroke="#fff" stroke-opacity=".6" stroke-dasharray="2 4"/>${star5(0, 0, 14, '#fff')}<path d="M-18 28L-26 62L-8 52zM18 28L26 62L8 52z" fill="${C.coral}"/></g>`);
  write('misc/certificate.svg', d);
}
{
  const d = new Doc(128, 128, 'logo', 1900);
  const bgg = d.rad('lbg', [[0, '#2a2a7a'], [1, '#080a24']], 0.35, 0.3, 0.9);
  d.add(`<rect width="128" height="128" rx="30" fill="${bgg}"/><rect x=".5" y=".5" width="127" height="127" rx="29.5" fill="none" stroke="#fff" stroke-opacity=".25"/>`);
  d.add(halo(d, 64, 64, 50, C.violet, 0.6));
  d.add(`<g transform="rotate(-24 64 64)"><ellipse cx="64" cy="64" rx="52" ry="17" fill="none" stroke="${C.cyan}" stroke-width="3" stroke-opacity=".9" filter="${d.url('gs')}"/></g>`);
  d.add(`<circle cx="64" cy="64" r="30" fill="${vg(d, '#8b7bff', '#3a2a8a')}" stroke="#fff" stroke-opacity=".5"/><ellipse cx="64" cy="64" rx="22" ry="14" fill="#0a1226"/>`);
  d.add(`<circle cx="64" cy="64" r="8" fill="${C.cyan}" filter="${d.url('gs')}"/><circle cx="61" cy="61" r="2.6" fill="#fff"/>`);
  d.add(`<g transform="rotate(-24 64 64)"><path d="M12 64a52 17 0 0 0 104 0" fill="none" stroke="${C.cyan}" stroke-width="3" filter="${d.url('gs')}"/><circle cx="114" cy="70" r="5" fill="${C.amber}" filter="${d.url('gs')}"/></g>`);
  write('logo.svg', d);
  write('misc/logo.svg', d);
}
