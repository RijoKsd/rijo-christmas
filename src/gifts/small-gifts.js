/* The five small gifts beside the globe */
import * as THREE from 'three';
import { scene } from '../scene/stage.js';
import { ball, box, kit } from '../scene/kit.js';
import { FLOOR } from '../scene/room.js';

export const gifts = [];
[
  [-4.55, 3.0, 1.55, 1.35, '#1c6a4b', '#f7dfae', 0.35],
  [-2.95, 4.95, 1.2, 0.95, '#fff0da', '#c9182f', -0.25],
  [3.15, 4.8, 1.3, 1.05, '#e9ae45', '#7a0d20', 0.3],
  [4.75, 2.75, 1.45, 1.6, '#fff0da', '#1c6a4b', -0.4],
  [-5.2, 0.9, 1.3, 2.0, '#e9ae45', '#fff0da', 0.1],
].forEach(([x, z, s, h, col, rib, ry], i) => {
  const g = new THREE.Group(),
    body = kit(),
    lid = kit(),
    r = s * 0.16;
  const mats = (k, H, W) =>
    k
      .add('lit', box, col, [0, H / 2, 0], [0, 0, 0], [W, H, W])
      .add('lit', box, rib, [0, H / 2, 0], [0, 0, 0], [W * 1.012, H, r])
      .add('lit', box, rib, [0, H / 2, 0], [0, 0, 0], [r, H, W * 1.012]);
  mats(body, h, s);
  body.add('glow', box, '#ffd27a', [0, h - 0.005, 0], [0, 0, 0], [s * 0.9, 0.03, s * 0.9], 1.5);
  mats(lid, 0.24, s * 1.09);
  lid
    .add('lit', box, rib, [0, 0.235, 0], [0, 0, 0], [s * 1.095, 0.02, r])
    .add('lit', box, rib, [0, 0.235, 0], [0, 0, 0], [r, 0.02, s * 1.095]);
  const loop = new THREE.TorusGeometry(0.2, 0.06, 8, 22);
  for (let k = 0; k < 4; k++) {
    const a = (k * Math.PI) / 2 + 0.4;
    lid.add(
      'lit',
      loop,
      rib,
      [Math.cos(a) * 0.22 * s, 0.42, -Math.sin(a) * 0.22 * s],
      [0, a, 0.5],
      [s, s * 0.72, s * 1.5],
    );
  }
  lid.add('lit', ball, rib, [0, 0.36, 0], [0, 0, 0], [0.13 * s, 0.1 * s, 0.13 * s]);
  const L = lid.done();
  L.position.y = h - 0.14;
  g.add(body.done(), L);
  g.position.set(x, FLOOR, z);
  g.rotation.y = ry;
  scene.add(g);
  gifts.push({ g, L, h, open: false, k: 0, i });
});
