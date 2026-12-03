export function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export const f = (n) => Math.round(n * 100) / 100;
export const FONT = 'PingFang SC, Helvetica, Arial, sans-serif';

export const C = {
  cyan: '#5ee7ff', violet: '#8b7bff', magenta: '#ff6bd6', lime: '#7dffb2',
  amber: '#ffc766', coral: '#ff7a8a', blue: '#4d8dff', white: '#ffffff',
  ink: '#04060d', navy: '#0b1022',
};

export class Doc {
  constructor(w, h, uid, seed = 1, opts = {}) {
    this.w = w; this.h = h; this.uid = uid; this.rnd = mulberry32(seed);
    this.defs = []; this.body = []; this.n = 0; this.opts = opts;
    this.defs.push(
      `<filter id="${uid}-g" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`,
      `<filter id="${uid}-gs" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`,
      `<filter id="${uid}-bl" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="14"/></filter>`,
      `<filter id="${uid}-bm" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="6"/></filter>`,
      `<filter id="${uid}-sh" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="6" stdDeviation="6" flood-color="#000" flood-opacity=".5"/></filter>`,
      `<linearGradient id="${uid}-glass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".26"/><stop offset="1" stop-color="#fff" stop-opacity=".05"/></linearGradient>`,
      `<linearGradient id="${uid}-shine" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></linearGradient>`
    );
  }
  id(name) { return `${this.uid}-${name}`; }
  uniq(p = 'x') { return `${this.uid}-${p}${this.n++}`; }
  url(name) { return `url(#${this.uid}-${name})`; }
  def(s) { this.defs.push(s); }
  add(s) { this.body.push(s); }
  r(a = 0, b = 1) { return a + this.rnd() * (b - a); }
  lin(name, stops, x1 = 0, y1 = 0, x2 = 0, y2 = 1) {
    const id = this.id(name);
    this.def(`<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${stops.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</linearGradient>`);
    return `url(#${id})`;
  }
  rad(name, stops, cx = 0.5, cy = 0.5, r = 0.5) {
    const id = this.id(name);
    this.def(`<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}">${stops.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</radialGradient>`);
    return `url(#${id})`;
  }
  toString() {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${this.w}" height="${this.h}" viewBox="0 0 ${this.w} ${this.h}"><defs>${this.defs.join('')}</defs>${this.body.join('')}</svg>\n`;
  }
}

export const place = (x, y, s, inner, rot = 0) =>
  `<g transform="translate(${f(x)} ${f(y)}) rotate(${rot}) scale(${s})">${inner}</g>`;

export function bg(d, c1 = '#0b1022', c2 = '#04060d', glows = []) {
  const g = d.lin('bg', [[0, c1], [1, c2]], 0.2, 0, 0.8, 1);
  d.add(`<rect width="${d.w}" height="${d.h}" fill="${g}"/>`);
  glows.forEach(([x, y, r, col, o = 0.5], i) => {
    const rg = d.rad('bgl' + i, [[0, col, o], [1, col, 0]]);
    d.add(`<circle cx="${x}" cy="${y}" r="${r}" fill="${rg}"/>`);
  });
}

export function stars(d, n = 40, x0 = 0, y0 = 0, x1 = d.w, y1 = d.h, col = '#fff') {
  let s = '';
  for (let i = 0; i < n; i++) {
    const x = d.r(x0, x1), y = d.r(y0, y1), r = d.r(0.4, 1.5);
    s += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${col}" opacity="${f(d.r(0.25, 0.9))}"/>`;
  }
  const k = Math.max(3, Math.round(n / 10));
  for (let i = 0; i < k; i++) {
    const x = d.r(x0, x1), y = d.r(y0, y1), r = d.r(2.5, 5);
    s += `<path d="M${f(x)} ${f(y - r)}L${f(x + r * 0.22)} ${f(y - r * 0.22)}L${f(x + r)} ${f(y)}L${f(x + r * 0.22)} ${f(y + r * 0.22)}L${f(x)} ${f(y + r)}L${f(x - r * 0.22)} ${f(y + r * 0.22)}L${f(x - r)} ${f(y)}L${f(x - r * 0.22)} ${f(y - r * 0.22)}Z" fill="${col}" opacity=".85"/>`;
  }
  d.add(s);
}

// perspective grid floor from horizon y0 to bottom
export function grid(d, y0, col = C.cyan, o = 0.35, vx = d.w / 2) {
  const gid = d.uniq('gridm');
  d.def(`<linearGradient id="${gid}" gradientUnits="userSpaceOnUse" x1="0" y1="${y0}" x2="0" y2="${d.h}"><stop offset="0" stop-color="${col}" stop-opacity="0"/><stop offset="1" stop-color="${col}" stop-opacity="${o}"/></linearGradient>`);
  const m = `url(#${gid})`;
  let s = '';
  for (let i = -14; i <= 14; i++) {
    const bx = vx + i * (d.w / 9);
    s += `<line x1="${f(vx + i * 14)}" y1="${y0}" x2="${f(bx)}" y2="${d.h}"/>`;
  }
  let y = y0, step = 5;
  while (y < d.h) { s += `<line x1="0" y1="${f(y)}" x2="${d.w}" y2="${f(y)}"/>`; step *= 1.35; y += step; }
  d.add(`<g stroke="${m}" stroke-width="1" fill="none">${s}</g>`);
}

export function glass(d, x, y, w, h, r = 14, o = 1, extra = '') {
  return `<g opacity="${o}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${d.url('glass')}" stroke="#fff" stroke-opacity=".22" stroke-width="1" ${extra}/>` +
    `<path d="M${x + r} ${y + 0.8}H${x + w - r}" stroke="#fff" stroke-opacity=".6" stroke-width="1" stroke-linecap="round"/></g>`;
}

export function halo(d, x, y, r, col, o = 0.5) {
  const id = d.uniq('hl');
  d.def(`<radialGradient id="${id}"><stop offset="0" stop-color="${col}" stop-opacity="${o}"/><stop offset=".45" stop-color="${col}" stop-opacity="${f(o * 0.45)}"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></radialGradient>`);
  return `<circle cx="${x}" cy="${y}" r="${f(r * 1.25)}" fill="url(#${id})"/>`;
}

export function vignette(d, o = 0.55) {
  const g = d.rad('vig', [[0.55, '#000', 0], [1, '#000', o]], 0.5, 0.5, 0.75);
  d.add(`<rect width="${d.w}" height="${d.h}" fill="${g}"/>`);
}

export function glow(d, inner, big = false) {
  return `<g filter="${d.url(big ? 'g' : 'gs')}">${inner}</g>`;
}

export function save(d) { return d.toString(); }
