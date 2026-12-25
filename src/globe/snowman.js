/* Snowman and lamp post */
import * as THREE from 'three';
import { C } from '../utils/three.js';
import { ball, box, cone, cyl, kit, pea } from '../scene/kit.js';
import { globe } from './globe.js';
import { gh } from './ground.js';

/* snowman and lamp post */
{
  const k = kit(),
    W = '#eef3ff';
  k.add('lit', ball, W, [0, 0.2, 0], [0, 0, 0], [0.25, 0.22, 0.25])
    .add('lit', ball, W, [0, 0.5, 0], [0, 0, 0], [0.18, 0.17, 0.18])
    .add('lit', ball, W, [0, 0.75, 0], [0, 0, 0], 0.13)
    .add('lit', cone, '#ff7a1f', [0, 0.75, 0.2], [Math.PI / 2, 0, 0], [0.028, 0.2, 0.028]);
  [
    [-0.045, 0.79],
    [0.045, 0.79],
  ].forEach((p) => k.add('lit', pea, '#16121c', [p[0], p[1], 0.118], [0, 0, 0], 0.018));
  for (let i = 0; i < 5; i++) {
    const a = (i - 2) * 0.3;
    k.add(
      'lit',
      pea,
      '#16121c',
      [Math.sin(a) * 0.075, 0.71 - Math.cos(a) * 0.03, 0.118],
      [0, 0, 0],
      0.01,
    );
  }
  [0.46, 0.53].forEach((y) => k.add('lit', pea, '#16121c', [0, y, 0.175], [0, 0, 0], 0.018));
  k.add(
    'lit',
    new THREE.TorusGeometry(0.12, 0.04, 8, 20),
    '#d3122f',
    [0, 0.64, 0],
    [Math.PI / 2, 0, 0],
  ).add('lit', box, '#d3122f', [0.08, 0.54, 0.15], [-0.2, 0, 0.12], [0.06, 0.2, 0.03]);
  k.add('lit', cyl, '#1d1a26', [0, 0.85, 0], [0, 0, -0.08], [0.17, 0.02, 0.17])
    .add('lit', cyl, '#1d1a26', [0.012, 0.95, 0], [0, 0, -0.08], [0.105, 0.19, 0.105])
    .add('lit', cyl, '#d3122f', [0.005, 0.885, 0], [0, 0, -0.08], [0.108, 0.04, 0.108]);
  [-1, 1].forEach((s) =>
    k
      .add('lit', cyl, '#5b3823', [s * 0.26, 0.58, 0], [0, 0, -s * 1.05], [0.011, 0.28, 0.011])
      .add('lit', cyl, '#5b3823', [s * 0.35, 0.68, 0], [0, 0, -s * 0.3], [0.008, 0.1, 0.008]),
  );
  const g = k.done();
  g.position.set(1.42, gh(1.42, 2.75) - 0.03, 2.75);
  g.rotation.y = 0.05;
  globe.add(g);
  const l = kit();
  l.add('lit', cyl, '#14261f', [0, 0.5, 0], [0, 0, 0], [0.022, 1, 0.022])
    .add('lit', cyl, '#14261f', [0, 0.05, 0], [0, 0, 0], [0.055, 0.12, 0.055])
    .add('glow', ball, '#ffd08a', [0, 1.09, 0], [0, 0, 0], [0.065, 0.085, 0.065], 1.6)
    .add('lit', cone, '#14261f', [0, 1.21, 0], [0, 0, 0], [0.1, 0.08, 0.1])
    .add('lit', cone, '#eaf0ff', [0, 1.25, 0], [0, 0, 0], [0.075, 0.06, 0.075])
    .add('lit', new THREE.TorusGeometry(0.07, 0.024, 8, 18), '#2a8a55', [0, 0.82, 0.03])
    .add('glow', pea, '#ff4a3d', [0, 0.755, 0.055], [0, 0, 0], 0.02, 1.2);
  const h = l.done();
  h.position.set(-1.25, gh(-1.25, 2.4) - 0.02, 2.4);
  globe.add(h);
  const pl = new THREE.PointLight(C('#ffb765'), 0.9, 2.2, 1.8);
  pl.position.set(-1.25, -0.7, 2.5);
  globe.add(pl);
}
