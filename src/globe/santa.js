/* Santa, the sleigh and the reindeer */
import * as THREE from 'three';
import { state } from '../state.js';
import { C, V } from '../utils/three.js';
import { ball, box, cone, cyl, extrude, kit, litMat, pea } from '../scene/kit.js';
import { globe } from './globe.js';
import { PAL, sparks } from '../particles/sparks.js';
import { star } from './tree.js';

const deer = [];
let bodyI, foreI, hindI;
const sleigh = new THREE.Group(),
  RS = 3.05;
[
  [0, 0],
  [1, -0.11],
  [1, 0.11],
  [2, -0.11],
  [2, 0.11],
  [3, -0.11],
  [3, 0.11],
].forEach(([row, side]) => deer.push({ row, side }));
{
  const f = '#8a5432',
    dk = '#5a3420',
    k = kit();
  k.add('lit', ball, f, [0, 0.2, 0], [0, 0, 0], [0.15, 0.068, 0.06])
    .add('lit', ball, '#c99a72', [0, 0.185, 0], [0, 0, 0], [0.12, 0.058, 0.05])
    .add('lit', cyl, f, [0.145, 0.275, 0], [0, 0, -0.6], [0.033, 0.16, 0.033])
    .add('lit', ball, f, [0.21, 0.345, 0], [0, 0, -0.25], [0.066, 0.042, 0.036])
    .add('lit', pea, '#241310', [0.272, 0.33, 0], [0, 0, 0], 0.015)
    .add('lit', pea, '#f7ead8', [-0.15, 0.22, 0], [0, 0, 0], [0.03, 0.028, 0.022])
    .add(
      'lit',
      new THREE.TorusGeometry(0.043, 0.011, 6, 14),
      '#d3122f',
      [0.14, 0.265, 0],
      [0, Math.PI / 2, 0.6],
    )
    .add('lit', box, '#d3122f', [-0.01, 0.225, 0], [0, 0, 0], [0.05, 0.1, 0.125]);
  [-1, 1].forEach((s) => {
    k.add('lit', cone, f, [0.17, 0.385, s * 0.045], [s * 1.1, 0, 0], [0.014, 0.05, 0.01]);
    k.add('lit', cyl, '#e2c39a', [0.17, 0.43, s * 0.04], [s * 0.45, 0, 0.2], [0.0075, 0.12, 0.0075])
      .add('lit', cyl, '#e2c39a', [0.14, 0.5, s * 0.075], [s * 0.2, 0, 0.75], [0.006, 0.1, 0.006])
      .add('lit', cyl, '#e2c39a', [0.19, 0.49, s * 0.07], [s * 0.4, 0, -0.6], [0.006, 0.08, 0.006])
      .add('lit', cyl, '#e2c39a', [0.115, 0.56, s * 0.088], [0, 0, -0.2], [0.005, 0.06, 0.005]);
  });
  const leg = () => {
    const l = kit();
    [-1, 1].forEach((s) =>
      l
        .add('lit', cyl, f, [0, -0.05, s * 0.034], [0, 0, 0], [0.014, 0.11, 0.014])
        .add('lit', cyl, dk, [-0.012, -0.135, s * 0.034], [0, 0, -0.2], [0.01, 0.09, 0.01]),
    );
    return l.geo('lit');
  };
  const mk = (g) => {
    const m = new THREE.InstancedMesh(g, litMat, 7);
    m.frustumCulled = false;
    m.castShadow = true;
    globe.add(m);
    return m;
  };
  bodyI = mk(k.geo('lit'));
  foreI = mk(leg());
  hindI = mk(leg());
  const s = kit(),
    R = '#c9182f',
    S = '#f0c4a0',
    W = '#fff6ea';
  s.add(
    'lit',
    extrude(
      [
        [-0.26, 0.1],
        [0.2, 0.1],
        [0.33, 0.12, 0.36, 0.24, 0.3, 0.3],
        [0.24, 0.2, 0.14, 0.2, 0.06, 0.2],
        [-0.02, 0.2, -0.06, 0.24, -0.1, 0.34],
        [-0.16, 0.44, -0.32, 0.48, -0.36, 0.4],
        [-0.26, 0.36, -0.3, 0.2, -0.26, 0.1],
      ],
      0.25,
      0.012,
    ),
    R,
  ).add(
    'metal',
    extrude(
      [
        [-0.36, 0.4],
        [-0.31, 0.455, -0.17, 0.44, -0.1, 0.34],
        [-0.06, 0.24, -0.02, 0.2, 0.06, 0.2],
        [0.14, 0.2, 0.24, 0.2, 0.3, 0.3],
        [0.23, 0.175, 0.14, 0.18, 0.05, 0.18],
        [-0.03, 0.18, -0.08, 0.22, -0.12, 0.32],
        [-0.18, 0.41, -0.31, 0.43, -0.36, 0.4],
      ],
      0.285,
    ),
    '#ffd36b',
  );
  [-1, 1].forEach((z) => {
    const c = new THREE.CatmullRomCurve3(
      [
        [-0.36, 0.03],
        [-0.1, 0.015],
        [0.25, 0.015],
        [0.4, 0.06],
        [0.43, 0.16],
        [0.37, 0.21],
      ].map((p) => new THREE.Vector3(p[0], p[1], z * 0.12)),
    );
    s.add('metal', new THREE.TubeGeometry(c, 30, 0.012, 6), '#ffd36b');
    [-0.2, 0.15].forEach((x) =>
      s.add('metal', cyl, '#ffd36b', [x, 0.06, z * 0.12], [0, 0, 0], [0.009, 0.1, 0.009]),
    );
  });
  s.add('lit', ball, '#a8743c', [-0.21, 0.4, 0], [0, 0, 0.2], [0.13, 0.16, 0.12])
    .add('lit', cone, '#a8743c', [-0.24, 0.57, 0], [0, 0, 0.2], [0.05, 0.09, 0.05])
    .add('lit', box, '#4f86a8', [-0.13, 0.52, 0.05], [0.3, 0.4, 0.2], 0.07)
    .add('lit', box, '#f0b545', [-0.24, 0.52, -0.07], [0.2, 0.8, 0.3], 0.065);
  s.add('lit', ball, R, [0.04, 0.33, 0], [0, 0, 0], [0.105, 0.125, 0.11])
    .add(
      'lit',
      new THREE.TorusGeometry(0.104, 0.014, 6, 20),
      '#1d1a26',
      [0.04, 0.31, 0],
      [Math.PI / 2, 0, 0],
    )
    .add('lit', ball, S, [0.06, 0.48, 0], [0, 0, 0], 0.064)
    .add('lit', ball, W, [0.088, 0.445, 0], [0, 0, 0.2], [0.05, 0.07, 0.06])
    .add('lit', pea, '#e88a72', [0.124, 0.485, 0], [0, 0, 0], 0.014)
    .add(
      'lit',
      new THREE.TorusGeometry(0.058, 0.019, 8, 18),
      W,
      [0.052, 0.515, 0],
      [Math.PI / 2, 0.2, 0],
    )
    .add('lit', cone, R, [0.025, 0.59, 0], [0, 0, 0.35], [0.057, 0.15, 0.057])
    .add('lit', pea, W, [-0.005, 0.665, 0], [0, 0, 0], 0.024);
  [-1, 1].forEach((z) => {
    s.add('lit', cyl, R, [0.12, 0.37, z * 0.1], [0, 0, 1.2], [0.03, 0.16, 0.03])
      .add('lit', pea, W, [0.19, 0.395, z * 0.1], [0, 0, 0], 0.031)
      .add('lit', pea, '#1c5c43', [0.215, 0.405, z * 0.1], [0, 0, 0], 0.028)
      .add('lit', pea, '#16121c', [0.115, 0.505, z * 0.024], [0, 0, 0], 0.008);
  });
  sleigh.add(s.done());
  globe.add(sleigh);
}

const nose = new THREE.Sprite(
  new THREE.SpriteMaterial({
    map: star.glow.material.map,
    color: C('#ff3020', 2.2),
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    transparent: true,
  }),
);
nose.scale.setScalar(0.2);
nose.renderOrder = 7;
globe.add(nose);
const reins = [-1, 1].map(() => {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(15), 3));
  const l = new THREE.Line(g, new THREE.LineBasicMaterial({ color: C('#ffd36b') }));
  l.frustumCulled = false;
  globe.add(l);
  return l;
});

const F = new THREE.Object3D(),
  F2 = new THREE.Object3D();
F.rotation.order = 'YZX';
sleigh.rotation.order = 'YZX';
export const sky = (a) => 1.42 + 0.34 * Math.sin(a * 2 + 0.6);

function place(o, a, side = 0, dy = 0) {
  const r = RS + side;
  o.position.set(Math.cos(a) * r, sky(a) + dy, Math.sin(a) * r);
  o.rotation.set(-0.1, -(a + Math.PI / 2), Math.atan((0.68 * Math.cos(a * 2 + 0.6)) / RS));
  o.updateMatrix();
}

export function fly(t, a, dt) {
  deer.forEach((d, i) => {
    const p = t * 7.5 + i * 1.3;
    place(F, a + (1.05 - d.row * 0.215) + 0.02, d.side, 0.035 * Math.sin(p));
    bodyI.setMatrixAt(i, F.matrix);
    F2.position.set(0.1, 0.17, 0);
    F2.rotation.set(0, 0, 0.35 + 0.75 * Math.sin(p));
    F2.updateMatrix();
    foreI.setMatrixAt(i, F2.matrix.premultiply(F.matrix));
    F2.position.set(-0.1, 0.17, 0);
    F2.rotation.set(0, 0, -0.25 + 0.75 * Math.sin(p + 2.2));
    F2.updateMatrix();
    hindI.setMatrixAt(i, F2.matrix.premultiply(F.matrix));
    if (!i) {
      nose.position.set(0.285, 0.333, 0).applyMatrix4(F.matrix);
      d.at = V.set(0.12, 0.26, 0).applyMatrix4(F.matrix).clone();
    } else
      d.at = V.set(0.12, 0.26, Math.sign(d.side) * 0.05)
        .applyMatrix4(F.matrix)
        .clone();
  });
  bodyI.instanceMatrix.needsUpdate =
    foreI.instanceMatrix.needsUpdate =
    hindI.instanceMatrix.needsUpdate =
      true;
  place(sleigh, a, 0, 0.03 * Math.sin(t * 2.2));
  reins.forEach((l, j) => {
    const q = [
      V.set(0.21, 0.4, j ? 0.1 : -0.1)
        .applyMatrix4(sleigh.matrix)
        .clone(),
      deer[5 + j].at,
      deer[3 + j].at,
      deer[1 + j].at,
      deer[0].at,
    ];
    q.forEach((v, i) => v.toArray(l.geometry.attributes.position.array, i * 3));
    l.geometry.attributes.position.needsUpdate = true;
  });
  const trail = 1 - 0.5 * state.riding; /* fewer sparks in the way during a ride */
  if (dt > 0)
    for (let i = 0; i < 2; i++) {
      V.set(
        -0.46 - Math.random() * 0.12,
        0.02 + Math.random() * 0.16,
        (Math.random() - 0.5) * 0.25,
      ).applyMatrix4(sleigh.matrix);
      sparks.put(
        V.x,
        V.y,
        V.z,
        (Math.random() - 0.5) * 0.12,
        -0.05,
        (Math.random() - 0.5) * 0.12,
        PAL[Math.random() < 0.75 ? 0 : 2],
        (0.05 + Math.random() * 0.06) * trail,
        1.5 + Math.random(),
        0.06,
        0.5,
      );
    }
}

export { RS };
