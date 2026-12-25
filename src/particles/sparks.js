/* Sparks and puffs of smoke */
import { phone } from '../utils/dom.js';
import { TAU } from '../utils/math.js';
import { C } from '../utils/three.js';
import { scene } from '../scene/stage.js';
import { cloud, pMat } from './cloud.js';

function pool(n, add) {
  const a = cloud(n, pMat(add), scene),
    q = Array.from({ length: n }, () => ({ l: 0 }));
  let i = 0;
  a.m.renderOrder = add ? 6 : 5;
  return {
    put(x, y, z, vx, vy, vz, col, size, life, grav = 0, drag = 1, grow = 0) {
      Object.assign(q[i], { x, y, z, vx, vy, vz, col, size, l: life, L: life, grav, drag, grow });
      i = (i + 1) % n;
    },
    step(dt) {
      q.forEach((o, j) => {
        if (o.l <= 0) {
          a.s[j] = 0;
          a.c[j * 4 + 3] = 0;
          return;
        }
        o.l -= dt;
        const k = Math.exp(-o.drag * dt);
        o.vx *= k;
        o.vy = o.vy * k - o.grav * dt;
        o.vz *= k;
        o.x += o.vx * dt;
        o.y += o.vy * dt;
        o.z += o.vz * dt;
        const t = Math.max(o.l / o.L, 0);
        a.p.set([o.x, o.y, o.z], j * 3);
        a.c.set([o.col.r, o.col.g, o.col.b, add ? t : t * (1 - t) * 2.4], j * 4);
        a.s[j] = o.size * (add ? 0.4 + 0.6 * t : 1 + (1 - t) * o.grow);
      });
      a.up();
    },
  };
}

export const sparks = pool(phone ? 900 : 1600, true),
  puffs = pool(70, false);
export const PAL = ['#ffd36b', '#ff5a4d', '#fff1cf', '#57d68d', '#6fb7ff', '#ff8ac2'].map((h) =>
  C(h, 1.5),
);

export function burst(x, y, z, n, sp, size, cols, life = 1.6, grav = 0.9) {
  for (let i = 0; i < n; i++) {
    const u = Math.random() * 2 - 1,
      a = Math.random() * TAU,
      r = Math.sqrt(1 - u * u),
      v = sp * (0.75 + Math.random() * 0.35);
    sparks.put(
      x,
      y,
      z,
      r * Math.cos(a) * v,
      u * v,
      r * Math.sin(a) * v,
      cols[i % cols.length],
      size,
      life * (0.7 + Math.random() * 0.5),
      grav,
      1.5,
    );
  }
}
