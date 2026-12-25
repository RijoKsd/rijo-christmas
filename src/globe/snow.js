/* Snow inside the globe */
import { state } from '../state.js';
import { phone } from '../utils/dom.js';
import { TAU, mix } from '../utils/math.js';
import { rr } from '../utils/random.js';
import { globe } from './globe.js';
import { G0, gh } from './ground.js';
import { cloud, pMat } from '../particles/cloud.js';

const NS = phone ? 1000 : 1700,
  sn = cloud(NS, pMat(false), globe),
  fl = [];
for (let i = 0; i < NS; i++) {
  let x, y, z;
  do {
    x = rr(-4.7, 4.7);
    y = rr(-1.8, 4.7);
    z = rr(-4.7, 4.7);
  } while (x * x + y * y + z * z > 22);
  fl.push({ x, y, z, p: rr(0, 50), f: rr(0.22, 0.5), vy: 0 });
  sn.c.set([0.95, 0.97, 1.05, rr(0.6, 0.95)], i * 4);
  sn.s[i] = rr(0.028, 0.062);
}

sn.m.renderOrder = 8;

export function snow(dt, t) {
  state.spin *= Math.exp(-0.45 * dt);
  state.storm *= Math.exp(-0.38 * dt);
  for (let i = 0; i < NS; i++) {
    const o = fl[i],
      w = Math.sin(t * 0.7 + o.p),
      u = Math.cos(t * 0.9 + o.p * 1.7),
      e = state.storm;
    const om = state.spin * (0.7 + 0.3 * w);
    o.x += (-o.z * om + w * (0.12 + e * 1.9) + e * Math.sin(o.p * 9 + t * 2.3)) * dt;
    o.z += (o.x * om + u * (0.12 + e * 1.9)) * dt;
    o.vy = mix(
      o.vy,
      -o.f * (1 - e * 0.6) + e * 3.2 * Math.sin(o.p * 5 + t * 1.9 + o.x),
      1 - Math.exp(-3 * dt),
    );
    o.y += o.vy * dt;
    const l = Math.hypot(o.x, o.y, o.z);
    if (l > 4.78) {
      const k = 4.78 / l;
      o.x *= k;
      o.y *= k;
      o.z *= k;
    }
    if (o.y < G0 + 0.02 && o.y < gh(o.x, o.z)) {
      if (e > 0.12) o.vy = 1.2 + e * 2;
      else {
        const a = Math.random() * TAU,
          r = Math.sqrt(Math.random()) * 4.1;
        o.x = Math.cos(a) * r;
        o.z = Math.sin(a) * r;
        o.y = Math.sqrt(22.4 - r * r) * (0.75 + Math.random() * 0.25);
        o.vy = -o.f;
      }
    }
    sn.p[i * 3] = o.x;
    sn.p[i * 3 + 1] = o.y;
    sn.p[i * 3 + 2] = o.z;
  }
  sn.m.geometry.attributes.position.needsUpdate = true;
}
