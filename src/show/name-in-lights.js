/* A name written in lights */
import { state } from '../state.js';
import { phone } from '../utils/dom.js';
import { TAU, clamp, mix, smooth } from '../utils/math.js';
import { buzz } from '../utils/haptics.js';
import { C } from '../utils/three.js';
import { chime } from '../audio/music-box.js';
import { cam, scene } from '../scene/stage.js';
import { uDim } from '../scene/uniforms.js';
import { cloud, pMat } from '../particles/cloud.js';
import { H, rect } from '../render/resize.js';

scene.add(cam);
const NL = phone ? 2200 : 3200,
  ink = cloud(NL, pMat(true), cam),
  dots = [];
ink.m.material.depthTest = false;
ink.m.renderOrder = 40;
ink.m.visible = false;
export let inkT = -1;

export function writeName() {
  const lines = state.toName
      ? state.toName.length > 9 && state.toName.includes(' ')
        ? state.toName.split(' ')
        : [state.toName]
      : ['Merry', 'Christmas'],
    c = document.createElement('canvas'),
    x = c.getContext('2d');
  c.width = 640;
  c.height = lines.length * 230 + 90;
  let z = 230;
  x.textAlign = 'center';
  do {
    x.font = z + 'px "Berkshire Swash",Georgia,serif';
    z -= 4;
  } while (Math.max(...lines.map((l) => x.measureText(l).width)) > 610 && z > 24);
  lines.forEach((l, i) =>
    x.fillText(l, 320, c.height / 2 + z * 0.32 + (i - (lines.length - 1) / 2) * z * 0.98),
  );
  const px = x.getImageData(0, 0, c.width, c.height).data,
    on = [];
  let area = 0;
  for (let i = 3; i < px.length; i += 4) if (px[i] > 128) area++;
  const g = Math.max(2, Math.sqrt(area / NL)); /* one light per cell keeps the letters even */
  for (let y = 0; y < c.height; y += g)
    for (let q = 0; q < 640; q += g) {
      const X = Math.min(639, (q + Math.random() * g * 0.6) | 0),
        Y = Math.min(c.height - 1, (y + Math.random() * g * 0.6) | 0);
      if (px[(Y * 640 + X) * 4 + 3] > 128) on.push([X, Y]);
    }
  if (!on.length) return;
  const wpp = (2 * 20 * Math.tan((16 * Math.PI) / 180)) / H,
    sc = (Math.min(rect.w * 0.92, 620) / 640) * wpp,
    gold = [C('#ffc04a', 1.5), C('#ffe9b0', 1.4), C('#ffab30', 1.6)];
  dots.length = 0;
  for (let i = 0; i < NL; i++) {
    const p = on[i % on.length],
      a = Math.random() * TAU;
    dots.push({
      x: (p[0] - 320 + Math.random() * 2) * sc,
      y: (c.height / 2 - p[1] + Math.random() * 2) * sc + rect.h * 0.1 * wpp,
      a,
      d: Math.random() * 0.9 + (p[0] / 640) * 0.7,
      r: (1 + Math.random() * 3) * 90 * wpp,
      v: Math.random(),
    });
    gold[i % 3].toArray(ink.c, i * 4);
    ink.s[i] = (Math.random() * 0.7 + 1.9) * g * sc;
  }
  inkT = 0;
  chime('G5', 'A5', 'B5', 'D6', 'E6', 'G6', 'A6', 'B6', 'D7');
  buzz([20, 40, 20, 40, 20]);
}

export function stepInk(dt) {
  if (state.nameWait > 0 && (state.nameWait -= dt) <= 0) writeName();
  uDim.value += ((inkT >= 0 && inkT < 7 ? 1 : 0) - uDim.value) * (1 - Math.exp(-2.6 * dt));
  if (inkT < 0) return;
  inkT += dt;
  ink.m.visible = inkT < 9.4;
  if (!ink.m.visible) {
    inkT = -1;
    return;
  }
  const sy = (rect.h * 0.2 * 40 * Math.tan((16 * Math.PI) / 180)) / H,
    f = Math.max(0, inkT - 7);
  dots.forEach((q, i) => {
    const u = clamp((inkT - q.d) / 1.5, 0, 1),
      e = 1 - (1 - u) ** 3,
      w = 1 - e,
      an = q.a + inkT * 3 * w;
    ink.p[i * 3] = q.x * e + Math.cos(an) * q.r * w + Math.sin(q.a * 5 + inkT) * f * 0.08;
    ink.p[i * 3 + 1] = mix(sy, q.y, e) + Math.sin(an) * q.r * w - f * f * (0.12 + q.v * 0.5);
    ink.p[i * 3 + 2] = -20;
    ink.c[i * 4 + 3] =
      smooth(0, 0.15, u) *
      (0.72 + 0.28 * Math.sin(inkT * 5 + q.a * 9)) *
      (1 - smooth(0.4, 2.2, f + q.v * 0.3));
  });
  ink.up();
}
