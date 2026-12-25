/* Toy train and its track */
import * as THREE from 'three';
import { TAU } from '../utils/math.js';
import { ball, box, cyl, extrude, kit, pea } from '../scene/kit.js';
import { globe } from './globe.js';
import { G0 } from './ground.js';

export const RT = 2.12,
  cars = [];
{
  const k = kit(),
    Y = G0 + 0.03;
  [RT - 0.09, RT + 0.09].forEach((r) =>
    k.add(
      'metal',
      new THREE.TorusGeometry(r, 0.012, 6, 120),
      '#c9a25a',
      [0, Y + 0.03, 0],
      [Math.PI / 2, 0, 0],
    ),
  );
  for (let i = 0; i < 76; i++) {
    const a = (i / 76) * TAU;
    k.add(
      'lit',
      box,
      '#6a3d28',
      [Math.cos(a) * RT, Y, Math.sin(a) * RT],
      [0, -a, 0],
      [0.27, 0.025, 0.06],
    );
  }
  globe.add(k.done());
  const wheels = (k, xs, r) =>
    xs.forEach((x) =>
      [-1, 1].forEach((s) =>
        k
          .add('metal', cyl, '#e0ab4e', [x, r, s * 0.1], [Math.PI / 2, 0, 0], [r, 0.025, r])
          .add(
            'lit',
            cyl,
            '#a30f26',
            [x, r, s * 0.115],
            [Math.PI / 2, 0, 0],
            [r * 0.62, 0.012, r * 0.62],
          ),
      ),
    );
  const e = kit();
  wheels(e, [-0.15, 0, 0.15], 0.06);
  e.add('lit', box, '#1c5c43', [0, 0.1, 0], [0, 0, 0], [0.52, 0.06, 0.2])
    .add('lit', cyl, '#c9182f', [0.07, 0.22, 0], [0, 0, Math.PI / 2], [0.095, 0.34, 0.095])
    .add('metal', cyl, '#e0ab4e', [0.245, 0.22, 0], [0, 0, Math.PI / 2], [0.1, 0.025, 0.1])
    .add('metal', cyl, '#e0ab4e', [0.02, 0.22, 0], [0, 0, Math.PI / 2], [0.099, 0.02, 0.099])
    .add('lit', box, '#1c5c43', [-0.17, 0.27, 0], [0, 0, 0], [0.17, 0.3, 0.21])
    .add('glow', box, '#ffb14a', [-0.17, 0.33, 0], [0, 0, 0], [0.1, 0.09, 0.214], 1.3)
    .add('lit', box, '#eaf0ff', [-0.17, 0.435, 0], [0, 0, 0], [0.22, 0.035, 0.26])
    .add('lit', cyl, '#1d1a26', [0.17, 0.36, 0], [0, 0, 0], [0.028, 0.13, 0.028])
    .add('metal', cyl, '#e0ab4e', [0.17, 0.43, 0], [0, 0, 0], [0.044, 0.03, 0.044])
    .add('metal', ball, '#e0ab4e', [0.05, 0.325, 0], [0, 0, 0], 0.035)
    .add('glow', ball, '#fff0c0', [0.265, 0.22, 0], [0, 0, 0], 0.034, 1.8)
    .add(
      'lit',
      extrude(
        [
          [0, 0],
          [0.12, 0],
          [0, 0.1],
        ],
        0.2,
      ),
      '#a30f26',
      [0.25, 0.035, 0],
    );
  cars.push(e.done());
  [
    ['#e8b04a', 0],
    ['#c9182f', 1],
    ['#1c5c43', 2],
  ].forEach(([c, n]) => {
    const w = kit();
    wheels(w, [-0.12, 0.12], 0.05);
    w.add('lit', box, c, [0, 0.13, 0], [0, 0, 0], [0.4, 0.1, 0.22])
      .add('metal', box, '#e0ab4e', [0, 0.185, 0], [0, 0, 0], [0.42, 0.018, 0.235])
      .add('lit', box, '#33221d', [0.25, 0.08, 0], [0, 0, 0], [0.14, 0.02, 0.03]);
    if (n === 1)
      [
        [-0.11, 0],
        [0.02, 0.04],
        [0.12, -0.03],
        [-0.03, -0.05],
      ].forEach((p, i) =>
        w.add(
          'lit',
          ball,
          ['#f5e6d0', '#e8b04a', '#4f86a8', '#c9182f'][i],
          [p[0], 0.23 + (i % 2) * 0.03, p[1]],
          [0, 0, 0],
          0.062,
        ),
      );
    else
      [
        [-0.1, 0.13, '#f5e6d0', '#c9182f'],
        [0.09, 0.16, n ? '#c9182f' : '#4f86a8', '#ffd98a'],
      ].forEach(([x, s, a, b]) =>
        w
          .add('lit', box, a, [x, 0.19 + s / 2, 0], [0, 0.15, 0], s)
          .add('lit', box, b, [x, 0.19 + s / 2, 0], [0, 0.15, 0], [s * 1.04, s * 1.03, s * 0.22])
          .add('lit', box, b, [x, 0.19 + s / 2, 0], [0, 0.15, 0], [s * 0.22, s * 1.03, s * 1.04])
          .add('lit', pea, b, [x, 0.2 + s, 0], [0, 0, 0], 0.03),
      );
    cars.push(w.done());
  });
  cars.forEach((c) => globe.add(c));
}
