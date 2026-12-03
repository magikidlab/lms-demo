import { Doc, C, f, stars } from './core.mjs';
import { write } from './out.mjs';
import { vg, dg } from './util.mjs';

const SKIN = ['#ffd9b8', '#f2b98c', '#c98b5e', '#8d5a3b', '#ffe3cc', '#e0a27a', '#6f4430', '#f7c9a3'];
const HAIR = ['#2a1a14', '#6b3a1e', '#e8b04a', '#d8456a', '#3a2a8a', '#111', '#a8552a', '#1d6b5a'];
const BGS = [['#5ee7ff', '#8b7bff'], ['#ff6bd6', '#8b7bff'], ['#7dffb2', '#5ee7ff'], ['#ffc766', '#ff7a8a'], ['#8b7bff', '#2a1a6a'], ['#ff7a8a', '#8b7bff'], ['#5ee7ff', '#1a4a9a'], ['#7dffb2', '#8b7bff']];

function base(d, [c1, c2], i) {
  const g = d.lin('abg', [[0, c1], [1, c2]], 0, 0, 1, 1);
  d.add(`<rect width="200" height="200" fill="${g}"/>`);
  d.add(`<rect width="200" height="200" fill="#04060d" opacity=".35"/>`);
  const r = d.rad('ahl', [[0, '#fff', 0.5], [1, '#fff', 0]], 0.3, 0.2, 0.7);
  d.add(`<rect width="200" height="200" fill="${r}"/>`);
  stars(d, 14, 0, 0, 200, 90);
}

function body(d, skin, shirt, collar) {
  return `<path d="M30 200Q34 150 100 148Q166 150 170 200z" fill="${shirt}"/><path d="M84 150L100 176L116 150z" fill="${collar}"/><rect x="88" y="128" width="24" height="26" rx="10" fill="${skin}"/><path d="M88 142q12 10 24 0v8H88z" fill="#000" opacity=".12"/>`;
}

function face(d, skin, o = {}) {
  let s = `<ellipse cx="62" cy="98" rx="9" ry="12" fill="${skin}"/><ellipse cx="138" cy="98" rx="9" ry="12" fill="${skin}"/>`;
  s += `<ellipse cx="100" cy="94" rx="40" ry="46" fill="${skin}"/>`;
  s += `<ellipse cx="100" cy="112" rx="40" ry="28" fill="#000" opacity=".05"/>`;
  s += `<ellipse cx="78" cy="108" rx="8" ry="5" fill="#ff7a8a" opacity=".35"/><ellipse cx="122" cy="108" rx="8" ry="5" fill="#ff7a8a" opacity=".35"/>`;
  s += `<ellipse cx="85" cy="96" rx="5" ry="${o.blink ? 1.6 : 6.5}" fill="#1b1230"/><ellipse cx="115" cy="96" rx="5" ry="${o.blink ? 1.6 : 6.5}" fill="#1b1230"/>`;
  if (!o.blink) s += `<circle cx="86.8" cy="93.5" r="2" fill="#fff"/><circle cx="116.8" cy="93.5" r="2" fill="#fff"/>`;
  s += o.open ? `<path d="M90 114q10 12 20 0z" fill="#7a2a3a"/>` : `<path d="M90 114q10 9 20 0" stroke="#7a3a3a" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  s += `<path d="M96 104q4 3 8 0" stroke="#000" stroke-opacity=".18" stroke-width="2" fill="none" stroke-linecap="round"/>`;
  return s;
}

const hairStyles = {
  short: (c) => `<path d="M58 92Q54 44 100 42Q146 44 142 92Q134 66 118 62Q100 70 80 62Q64 68 58 92z" fill="${c}"/>`,
  bob: (c) => `<path d="M54 120Q44 50 100 40Q156 50 146 120Q140 90 134 74Q100 60 66 74Q60 90 54 120z" fill="${c}"/>`,
  spiky: (c) => `<path d="M58 90L54 56L74 66L80 38L98 58L116 36L124 62L146 52L142 90Q132 66 100 66Q68 66 58 90z" fill="${c}"/>`,
  buns: (c) => `<circle cx="60" cy="48" r="16" fill="${c}"/><circle cx="140" cy="48" r="16" fill="${c}"/><path d="M58 92Q56 48 100 46Q144 48 142 92Q128 64 100 64Q72 64 58 92z" fill="${c}"/>`,
  curly: (c) => `<g fill="${c}">${[[64, 62], [80, 48], [100, 44], [120, 48], [136, 62], [58, 82], [142, 82]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="15"/>`).join('')}</g>`,
  pony: (c) => `<path d="M58 92Q54 44 100 42Q146 44 142 92Q130 64 100 64Q70 64 58 92z" fill="${c}"/><path d="M142 60Q176 70 168 112Q160 90 140 84z" fill="${c}"/>`,
};

const gear = {
  helmet: (d, c) => `<ellipse cx="100" cy="92" rx="60" ry="62" fill="#cfe6ff" fill-opacity=".16" stroke="#fff" stroke-opacity=".7" stroke-width="3"/><path d="M62 62Q80 38 108 40" stroke="#fff" stroke-width="5" stroke-opacity=".55" fill="none" stroke-linecap="round"/><rect x="62" y="150" width="76" height="12" rx="6" fill="${c}"/><circle cx="76" cy="156" r="3" fill="#fff"/><circle cx="124" cy="156" r="3" fill="#fff"/>`,
  phones: (d, c) => `<path d="M56 100Q52 40 100 40Q148 40 144 100" stroke="${c}" stroke-width="8" fill="none" stroke-linecap="round"/><rect x="48" y="90" width="18" height="34" rx="9" fill="${c}"/><rect x="134" y="90" width="18" height="34" rx="9" fill="${c}"/><circle cx="57" cy="107" r="3" fill="#fff"/><circle cx="143" cy="107" r="3" fill="#fff"/>`,
  goggles: (d, c) => `<rect x="50" y="62" width="100" height="14" rx="7" fill="${c}"/><circle cx="82" cy="70" r="20" fill="#0a1226" stroke="${c}" stroke-width="5"/><circle cx="118" cy="70" r="20" fill="#0a1226" stroke="${c}" stroke-width="5"/><circle cx="82" cy="70" r="13" fill="${C.cyan}" opacity=".85"/><circle cx="118" cy="70" r="13" fill="${C.cyan}" opacity=".85"/><circle cx="77" cy="65" r="4" fill="#fff" opacity=".8"/><circle cx="113" cy="65" r="4" fill="#fff" opacity=".8"/>`,
  ears: (d, c) => `<rect x="38" y="70" width="14" height="34" rx="7" fill="${c}"/><rect x="148" y="70" width="14" height="34" rx="7" fill="${c}"/><rect x="96" y="30" width="8" height="16" fill="#cfd8ff"/><circle cx="100" cy="28" r="7" fill="${c}"/><circle cx="100" cy="28" r="7" fill="${c}" filter="${d.url('gs')}"/>`,
  none: () => '',
};

const KIDS = [
  { skin: 0, hair: 'short', hc: 0, gear: 'helmet', gc: '#5ee7ff', shirt: '#2a3a86', coll: '#5ee7ff', bg: 0 },
  { skin: 1, hair: 'buns', hc: 5, gear: 'phones', gc: '#ff6bd6', shirt: '#7a2a8a', coll: '#ff6bd6', bg: 1, open: 1 },
  { skin: 2, hair: 'spiky', hc: 0, gear: 'goggles', gc: '#7dffb2', shirt: '#1d5a4a', coll: '#7dffb2', bg: 2 },
  { skin: 4, hair: 'bob', hc: 2, gear: 'ears', gc: '#ffc766', shirt: '#9a4a1a', coll: '#ffc766', bg: 3, open: 1 },
  { skin: 5, hair: 'curly', hc: 1, gear: 'helmet', gc: '#8b7bff', shirt: '#3a2a8a', coll: '#8b7bff', bg: 4 },
  { skin: 3, hair: 'pony', hc: 3, gear: 'phones', gc: '#ff7a8a', shirt: '#8a2a4a', coll: '#ff7a8a', bg: 5, open: 1 },
  { skin: 7, hair: 'short', hc: 4, gear: 'ears', gc: '#5ee7ff', shirt: '#1a4a7a', coll: '#5ee7ff', bg: 6 },
  { skin: 6, hair: 'curly', hc: 7, gear: 'goggles', gc: '#ffc766', shirt: '#4a3a1a', coll: '#ffc766', bg: 7, open: 1 },
];

KIDS.forEach((k, i) => {
  const d = new Doc(200, 200, `kid${i + 1}`, 700 + i);
  base(d, BGS[k.bg], i);
  const skin = SKIN[k.skin], hc = HAIR[k.hc];
  d.add(body(d, skin, k.shirt, k.coll));
  const helmet = k.gear === 'helmet';
  d.add(face(d, skin, { open: k.open }));
  d.add(hairStyles[k.hair](hc));
  d.add(gear[k.gear](d, k.gc));
  write(`avatars/kid-${i + 1}.svg`, d);
});

// ---------- teachers ----------
const TEACH = [
  { skin: 0, hair: 'short', hc: 0, glasses: 1, coat: '#e8eeff', acc: '#5ee7ff', bg: 4 },
  { skin: 5, hair: 'bob', hc: 1, glasses: 1, coat: '#fff', acc: '#ff6bd6', bg: 1, mouth: 'smile' },
  { skin: 2, hair: 'spiky', hc: 5, glasses: 0, coat: '#dfe8ff', acc: '#7dffb2', bg: 2, headset: 1 },
  { skin: 4, hair: 'pony', hc: 3, glasses: 1, coat: '#fff', acc: '#ffc766', bg: 3, headset: 1 },
  { skin: 3, hair: 'curly', hc: 5, glasses: 1, coat: '#e8eeff', acc: '#8b7bff', bg: 6 },
];
TEACH.forEach((t, i) => {
  const d = new Doc(200, 200, `t${i + 1}`, 800 + i);
  base(d, BGS[t.bg], i);
  const skin = SKIN[t.skin];
  d.add(`<path d="M24 200Q30 148 100 146Q170 148 176 200z" fill="${t.coat}"/><path d="M82 148L100 186L118 148L108 146L100 160L92 146z" fill="#c8d2f0"/><path d="M84 150L100 176L116 150" stroke="${t.acc}" stroke-width="5" fill="none" stroke-linejoin="round"/><rect x="118" y="164" width="22" height="10" rx="3" fill="${t.acc}" opacity=".9"/>`);
  d.add(`<rect x="88" y="126" width="24" height="26" rx="10" fill="${skin}"/>`);
  let fc = face(d, skin).replace(/ry="46"/, 'ry="48"');
  d.add(fc);
  d.add(hairStyles[t.hair](HAIR[t.hc]));
  if (t.glasses) d.add(`<g fill="#fff" fill-opacity=".1" stroke="#1b1230" stroke-width="3.5"><rect x="64" y="84" width="30" height="24" rx="9"/><rect x="106" y="84" width="30" height="24" rx="9"/></g><path d="M94 94h12" stroke="#1b1230" stroke-width="3"/><path d="M68 88l8 -2" stroke="#fff" stroke-width="3" opacity=".6" stroke-linecap="round"/>`);
  if (t.headset) d.add(`<path d="M58 96Q56 42 100 42Q144 42 142 96" stroke="#2a3366" stroke-width="7" fill="none"/><rect x="50" y="88" width="14" height="28" rx="7" fill="#2a3366"/><path d="M58 112Q60 134 86 130" stroke="#2a3366" stroke-width="4" fill="none"/><circle cx="88" cy="130" r="5" fill="${t.acc}" filter="${d.url('gs')}"/>`);
  d.add(`<circle cx="30" cy="170" r="3" fill="${t.acc}" opacity=".0"/>`);
  write(`avatars/t${i + 1}.svg`, d);
});
