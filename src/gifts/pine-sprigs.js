/* Pine sprigs, berries and baubles at the foot */
import * as THREE from 'three';
import { TAU } from '../utils/math.js';
import { rnd, rr } from '../utils/random.js';
import { C } from '../utils/three.js';
import { scene } from '../scene/stage.js';
import { env } from '../scene/reflections.js';
import { O, ball, cyl, kit } from '../scene/kit.js';
import { FLOOR } from '../scene/room.js';
import { brass } from '../globe/base.js';

/* pine sprigs, berries and baubles at the foot */
export const foot = new THREE.Group();
scene.add(foot);
{
  const nd = [],
    q = new THREE.Quaternion(),
    up = new THREE.Vector3(0, 1, 0),
    v = new THREE.Vector3(),
    gr = ['#0f5239', '#1b6b48', '#2a7f55', '#0b4032'].map((h) => C(h)),
    k = kit();
  [-1.42, -1.08, -0.72, -0.5, 0.52, 0.74, 1.1, 1.45, 1.8, -1.8].forEach((a, i) => {
    for (let b = -1; b < 2; b++) {
      const A = a + b * 0.16,
        X = Math.sin(A) * 4.1,
        Z = Math.cos(A) * 4.1,
        dir = A + b * 0.5,
        L = rr(1.2, 1.9);
      for (let s = 0.05; s < 1; s += 0.03) {
        const y = FLOOR + 0.16 + 0.2 * Math.sin(s * 3) + 0.1 * (b + 1);
        for (let n = 0; n < 6; n++) {
          const f = (n / 6) * TAU;
          v.set(
            Math.sin(dir) * 0.55 + Math.cos(dir) * Math.cos(f) * 0.8,
            Math.sin(f) * 0.7 + 0.12,
            Math.cos(dir) * 0.55 - Math.sin(dir) * Math.cos(f) * 0.8,
          ).normalize();
          nd.push([
            [X + Math.sin(dir) * L * s, y, Z + Math.cos(dir) * L * s],
            q.setFromUnitVectors(up, v).clone(),
            rr(0.26, 0.4) * (1.1 - s * 0.45),
            gr[(rnd() * 4) | 0],
          ]);
        }
      }
    }
    for (let n = 0; n < 3; n++)
      k.add(
        'lit',
        ball,
        '#d9152f',
        [
          Math.sin(a + (n - 1) * 0.05) * 4.95,
          FLOOR + 0.52 + (n % 2) * 0.1,
          Math.cos(a + (n - 1) * 0.05) * 4.95,
        ],
        [0, 0, 0],
        0.1,
      );
  });
  const m = new THREE.InstancedMesh(
    new THREE.ConeGeometry(0.026, 1, 4, 1, true).translate(0, 0.5, 0),
    new THREE.MeshStandardMaterial({ roughness: 0.8 }),
    nd.length,
  );
  nd.forEach(([p, r, l, c], i) => {
    O.position.set(...p);
    O.quaternion.copy(r);
    O.scale.set(1, l, 1);
    O.updateMatrix();
    m.setMatrixAt(i, O.matrix);
    m.setColorAt(i, c);
  });
  O.scale.set(1, 1, 1);
  m.frustumCulled = false;
  m.receiveShadow = true;
  foot.add(m);
  foot.add(k.done());
  [
    [1.75, 5.55, 0.42, '#e9ae45'],
    [-1.35, 5.95, 0.34, '#c9182f'],
    [4.35, 5.0, 0.38, '#f5e6d0'],
    [-4.5, 5.0, 0.4, '#2f7fd0'],
  ].forEach(([x, z, r, c]) => {
    const b = new THREE.Mesh(
      new THREE.SphereGeometry(r, 36, 26),
      new THREE.MeshStandardMaterial({
        color: C(c),
        metalness: 0.85,
        roughness: 0.12,
        envMap: env,
        envMapIntensity: 1.5,
      }),
    );
    b.position.set(x, FLOOR + r, z);
    b.castShadow = true;
    foot.add(b);
    const t = new THREE.Mesh(cyl, brass);
    t.scale.set(r * 0.22, r * 0.22, r * 0.22);
    t.position.set(x + r * 0.72, FLOOR + r + r * 0.72, z);
    t.rotation.z = -0.78;
    foot.add(t);
  });
}
