/* A few slow flakes in the room */
import { smooth } from '../utils/math.js';
import { rr } from '../utils/random.js';
import { scene } from './stage.js';
import { cloud, pMat } from '../particles/cloud.js';

/* a few slow flakes in the room */
const rm = cloud(130, pMat(false), scene),
  rf = Array.from({ length: 130 }, () => [
    rr(-17, 17),
    rr(-6, 14),
    rr(-12, 13),
    rr(0, 9),
    rr(0.25, 0.6),
  ]);
rf.forEach((r, i) => {
  const big = i < 16;
  rm.c.set([1, 0.82, 0.78, big ? 0.1 : rr(0.25, 0.6)], i * 4);
  rm.s[i] = big ? rr(0.7, 1.5) : rr(0.07, 0.16);
  if (big) r[2] = rr(8, 14);
});

export const roomSnow = (t) => {
  rf.forEach((r, i) => {
    const y = ((((r[1] + 6 - t * r[4]) % 20) + 20) % 20) - 6;
    rm.p.set([r[0] + Math.sin(t * 0.3 + r[3]) * 0.8, y, r[2]], i * 3);
    if (i < 16) rm.c[i * 4 + 3] = 0.1 * smooth(-5.2, -3, y) * smooth(14, 12, y);
  });
  rm.up();
};
