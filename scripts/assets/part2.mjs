import { Doc, C, bg, stars, grid, place, vignette, halo } from './core.mjs';
import { write } from './out.mjs';
import * as S1 from './scenes1.mjs';
import * as S2 from './scenes2.mjs';
import * as S3 from './scenes3.mjs';
import { vg, brick, star5 } from './util.mjs';

// ---------- banners 720x360 (text sits on the left ~45%) ----------
function banner(id, i, [c1, c2], ca, cb, draw) {
  const d = new Doc(720, 360, id, 300 + i);
  bg(d, c1, c2, [[540, 160, 280, ca, 0.38], [660, 330, 200, cb, 0.25], [60, 60, 180, cb, 0.18]]);
  stars(d, 60);
  grid(d, 270, ca, 0.3, 480);
  draw(d, ca, cb);
  vignette(d, 0.45);
  write(`banners/${id}.svg`, d);
}

banner('b1', 0, ['#14206a', '#050818'], C.cyan, C.violet, (d, a, b) => {
  d.add(place(520, 150, 1.05, S3.rocket(d, a, b), 18));
  d.add(place(640, 270, 0.7, S3.miniBot(d, a)));
  d.add(`<ellipse cx="560" cy="300" rx="150" ry="20" fill="${a}" opacity=".18" filter="${d.url('bl')}"/>`);
});
banner('b2', 1, ['#2a1060', '#080620'], C.magenta, C.violet, (d, a, b) => {
  const pts = [[330, 290], [420, 220], [500, 250], [570, 150], [660, 100]];
  d.add(S3.constellation(d, pts, a, C.amber));
  d.add(place(470, 190, 0.5, S1.scratchStory(d, { a: b, b: a })));
  d.add(place(640, 270, 0.42, S1.pythonStart(d, { a: C.lime, b: C.amber, c: b })));
});
banner('b3', 2, ['#062a40', '#040a14'], C.cyan, C.lime, (d, a, b) => {
  d.add(place(540, 160, 1.0, S2.aiVision(d, { a: C.violet, b: a })));
  d.add(S3.neural(d, a, b, 540, 160).replace('<g ', '<g opacity=".0" '));
});
banner('b4', 3, ['#3a1630', '#0a0714'], C.amber, C.coral, (d, a, b) => {
  d.add(place(540, 292, 1, S3.arenaFloor(d, a, b)));
  d.add(place(540, 150, 0.95, S3.trophy(d)));
  d.add(place(410, 252, 0.55, S3.miniBot(d, C.cyan)));
  d.add(place(670, 252, 0.55, S3.miniBot(d, C.lime, '#ffe9dd', '#e0a898')));
});

// ---------- stages 600x400 ----------
function stage(id, i, [c1, c2], ca, cb, draw) {
  const d = new Doc(600, 400, id, 400 + i);
  bg(d, c1, c2, [[300, 190, 260, ca, 0.35], [520, 340, 160, cb, 0.22]]);
  stars(d, 45);
  grid(d, 290, cb, 0.3);
  draw(d, ca, cb);
  vignette(d, 0.4);
  write(`stages/${id}.svg`, d);
}

stage('s1', 0, ['#2a1630', '#0a0716'], C.amber, C.coral, (d, a, b) => {
  d.add(place(300, 170, 0.62, S1.brickPet(d, { a, b })));
  d.add(brick(d, 70, 300, 80, 30, C.cyan, '#1a8fb0', 2, 6) + brick(d, 150, 300, 60, 30, C.lime, '#2fa070', 2, 6) + brick(d, 110, 270, 70, 30, C.magenta, '#a03a90', 2, 6));
  d.add(star5(500, 90, 18, C.amber) + star5(80, 100, 12, C.cyan) + star5(530, 230, 9, '#fff', 0.8));
  d.add(place(470, 270, 0.45, S3.miniBot(d, C.cyan)));
});
stage('s2', 1, ['#0b2640', '#050a18'], C.lime, C.cyan, (d, a, b) => {
  d.add(place(175, 170, 0.58, S1.scratchGame(d, { a, b })));
  d.add(place(430, 195, 0.58, S1.sensorBot(d, { a: b, b: C.blue })));
  d.add(star5(540, 70, 14, C.amber) + star5(300, 60, 8, '#fff', 0.8));
});
stage('s3', 2, ['#18124a', '#050818'], C.violet, C.cyan, (d, a, b) => {
  d.add(place(130, 170, 0.5, S1.pythonStart(d, { a: C.lime, b: C.amber, c: C.blue })));
  d.add(place(320, 250, 0.55, S2.smartCar(d, { a: C.coral, b })));
  d.add(place(470, 110, 0.55, S2.drone(d, { a: b, b: a })));
});
stage('s4', 3, ['#2a0f3a', '#060616'], C.magenta, C.cyan, (d, a, b) => {
  d.add(place(150, 160, 0.62, S2.aiVision(d, { a: C.violet, b })));
  d.add(place(310, 140, 0.9, S3.algoTree(d, C.amber, b)));
  d.add(place(470, 190, 0.55, S2.mechArm(d, { a: C.amber, b: C.violet })));
});
