/* Little pines */
import * as THREE from 'three';
import { rr } from '../utils/random.js';
import { O, cyl, kit, litMat } from '../scene/kit.js';
import { globe } from './globe.js';
import { gh } from './ground.js';

{
  const k = kit(),
    tc = new THREE.ConeGeometry(1, 1, 9);
  k.add('lit', cyl, '#4b2c1f', [0, 0.08, 0], [0, 0, 0], [0.04, 0.2, 0.04]);
  for (let i = 0; i < 4; i++) {
    const s = 1 - i * 0.22;
    k.add(
      'lit',
      tc,
      i % 2 ? '#1f6a4c' : '#175a42',
      [0, 0.32 + i * 0.2, 0],
      [0, i, 0],
      [0.3 * s, 0.36, 0.3 * s],
    );
    k.add('lit', tc, '#e3ebff', [0, 0.4 + i * 0.2, 0], [0, i, 0], [0.2 * s, 0.24, 0.2 * s]);
  }
  const g = k.geo('lit'),
    spots = [];
  for (let i = 0; i < 900 && spots.length < 92; i++) {
    const a = rr(-Math.PI, Math.PI),
      r = rr(2.85, 4.35);
    if (Math.abs(a) < 0.55) continue;
    if (Math.abs(a) < 1.9 && r < 3.95) continue;
    const x = Math.sin(a) * r,
      z = Math.cos(a) * r;
    if (
      [
        [-2.15, 2.75],
        [2.95, 1.75],
        [-3.3, -0.5],
        [2.35, -2.5],
      ].some((h) => Math.hypot(x - h[0], z - h[1]) < 0.95) ||
      spots.some((s) => Math.hypot(x - s[0], z - s[1]) < 0.27)
    )
      continue;
    spots.push([x, z]);
  }
  const m = new THREE.InstancedMesh(g, litMat, spots.length);
  spots.forEach(([x, z], i) => {
    const s = rr(0.62, 1.2) * (z > 0 ? 0.7 : 1);
    O.position.set(x, gh(x, z) - 0.04, z);
    O.rotation.set(0, rr(0, 6), 0);
    O.scale.set(s, s * rr(0.95, 1.25), s);
    O.updateMatrix();
    m.setMatrixAt(i, O.matrix);
  });
  O.scale.set(1, 1, 1);
  m.castShadow = m.receiveShadow = true;
  globe.add(m);
}
