import { Doc, C, bg, stars, grid, place, vignette } from './assets/core.mjs';
import { write } from './assets/out.mjs';
import * as S1 from './assets/scenes1.mjs';
import * as S2 from './assets/scenes2.mjs';

// ---------- courses ----------
const COURSES = {
  c01: [S1.brickPet, ['#2a1630', '#0c0716'], C.coral, C.amber, {}],
  c02: [S1.scratchStory, ['#1c1450', '#0a0722'], C.violet, C.magenta, {}],
  c03: [S1.scratchGame, ['#0a2a2e', '#040d14'], C.lime, C.cyan, {}],
  c04: [S1.sensorBot, ['#0c2250', '#050b1c'], C.cyan, C.blue, {}],
  c05: [S1.microbit, ['#2a1048', '#080a1c'], C.magenta, C.cyan, {}],
  c06: [S1.pythonStart, ['#0b2a2a', '#050c16'], C.lime, C.amber, {}],
  c07: [S2.smartCar, ['#2e1226', '#070b1a'], C.coral, C.cyan, {}],
  c08: [S2.drone, ['#141a4a', '#050818'], C.cyan, C.violet, {}],
  c09: [S2.mechArm, ['#2a1c40', '#080a1a'], C.amber, C.violet, {}],
  c10: [S2.aiVision, ['#1d1650', '#050818'], C.violet, C.cyan, {}],
  c11: [S2.pythonPro, ['#10244a', '#050818'], C.lime, C.violet, {}],
  c12: [S2.cppOi, ['#2a2010', '#060a1a'], C.amber, C.cyan, {}],
};

function cover(id, i, [fn, [c1, c2], ca, cb, opt]) {
  const d = new Doc(640, 400, id, 100 + i);
  bg(d, c1, c2, [[480, 170, 260, ca, 0.35], [120, 380, 220, cb, 0.18]]);
  stars(d, 46);
  grid(d, 300, cb, 0.28);
  d.add(place(430, 170, 0.98, fn(d, { a: ca, b: cb, ...opt })));
  vignette(d, 0.5);
  return d;
}

Object.entries(COURSES).forEach(([id, spec], i) => write(`courses/${id}.svg`, cover(id, i, spec)));

await import('./assets/part2.mjs');
await import('./assets/part3.mjs');
await import('./assets/part4.mjs');
await import('./assets/part5.mjs');
await import('./assets/part6.mjs');
console.log('assets done');
