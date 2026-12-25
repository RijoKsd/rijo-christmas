/* Snowy ground */
import * as THREE from 'three';
import { TAU, mix, smooth } from '../utils/math.js';
import { C } from '../utils/three.js';
import { globe } from './globe.js';

/* snow ground: hills towards the rim, then down the glass to the base */
export const G0 = -1.9;
export const gh = (x, z) => {
  const r = Math.hypot(x, z),
    a = Math.atan2(x, z);
  return (
    G0 +
    smooth(2.7, 4.5, r) *
      (0.34 + 0.2 * Math.sin(a * 3 + 1.2) + 0.1 * Math.sin(a * 7 + 0.4)) *
      (1 - 0.55 * smooth(0.3, 1, Math.cos(a))) +
    0.018 * Math.sin(x * 5) * Math.cos(z * 6)
  );
};

{
  const S = 128,
    R = 60,
    K = 12,
    P = [],
    K2 = [],
    I = [],
    c1 = C('#d3defa'),
    c2 = C('#aebfee'),
    t = new THREE.Color();
  for (let j = 0; j <= R + K; j++)
    for (let i = 0; i <= S; i++) {
      const a = (i / S) * TAU,
        s = Math.sin(a),
        c = Math.cos(a);
      let r = Math.min(j / R, 1) * 4.86,
        y = gh(s * r, c * r),
        l = Math.hypot(r, y);
      if (l > 4.9) {
        r *= 4.9 / l;
        y *= 4.9 / l;
      }
      if (j > R) {
        const e = mix(Math.asin(y / 4.9), Math.asin(-3.5 / 4.9), (j - R) / K);
        r = Math.cos(e) * 4.9;
        y = Math.sin(e) * 4.9;
      }
      P.push(s * r, y, c * r);
      t.copy(c2)
        .lerp(c1, smooth(-2, -1.3, y))
        .toArray(K2, K2.length);
      if (j < R + K && i < S) {
        const p = j * (S + 1) + i;
        I.push(p, p + S + 1, p + 1, p + 1, p + S + 1, p + S + 2);
      }
    }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(K2, 3));
  g.setIndex(I);
  g.computeVertexNormals();
  const m = new THREE.Mesh(
    g,
    new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.92 }),
  );
  m.receiveShadow = true;
  globe.add(m);
}
