/* Village houses and the church */
import * as THREE from 'three';
import { ball, box, extrude, kit, pea } from '../scene/kit.js';
import { globe } from './globe.js';
import { gh } from './ground.js';

export const chimneys = [];

function house(x, z, ry, w, d, h, wall, trim, church) {
  const k = kit(),
    rh = w * 0.62,
    sl = Math.hypot(w / 2, rh),
    an = Math.atan2(rh, w / 2);
  k.add('lit', box, wall, [0, h / 2, 0], [0, 0, 0], [w, h, d]).add(
    'lit',
    extrude(
      [
        [-w / 2, h],
        [w / 2, h],
        [0, h + rh],
      ],
      d,
    ),
    wall,
  );
  [-1, 1].forEach((s) => {
    k.add(
      'lit',
      box,
      '#5c2c22',
      [((s * w) / 4) * 1.08, h + rh / 2 - 0.012, 0],
      [0, 0, -s * an],
      [sl * 1.16, 0.035, d * 1.16],
    );
    k.add(
      'lit',
      box,
      '#eaf0ff',
      [((s * w) / 4) * 1.05 + s * 0.02, h + rh / 2 + 0.042, 0],
      [0, 0, -s * an],
      [sl * 1.17, 0.08, d * 1.2],
    );
    for (let i = 0; i < 8; i++)
      k.add(
        'glow',
        pea,
        ['#ffc35c', '#ff5548', '#6fd08d', '#7fc0ff'][i % 4],
        [
          s * w * 0.5 * (1.14 - (i / 7) * 1.12),
          h - 0.07 * 1 + rh * (i / 7) * 1.0 - 0.02,
          d * 0.6 + 0.012,
        ],
        [0, 0, 0],
        0.017,
        1.6,
      );
  });
  k.add('lit', ball, '#eaf0ff', [0, h + rh + 0.05, 0], [0, 0, 0], [0.055, 0.05, d * 0.6]);
  const win = (a, b, c, r, s = 1) =>
    k
      .add('glow', box, '#ffb14a', [a, b, c], [0, r, 0], [0.15 * s, 0.19 * s, 0.02], 1.35)
      .add(
        'lit',
        box,
        trim,
        [a + Math.sin(r) * 0.008, b, c + Math.cos(r) * 0.008],
        [0, r, 0],
        [0.014, 0.2 * s, 0.02],
      )
      .add(
        'lit',
        box,
        trim,
        [a + Math.sin(r) * 0.008, b, c + Math.cos(r) * 0.008],
        [0, r, 0],
        [0.16 * s, 0.014, 0.02],
      )
      .add(
        'lit',
        box,
        '#eaf0ff',
        [a + Math.sin(r) * 0.02, b - 0.11 * s, c + Math.cos(r) * 0.02],
        [0, r, 0],
        [0.19 * s, 0.03, 0.05],
      );
  const f = d / 2 + 0.004;
  win(-w * 0.29, h * 0.55, f, 0);
  win(w * 0.29, h * 0.55, f, 0);
  win(0, h + rh * 0.36, f, 0, 0.75);
  [-1, 1].forEach((s) => {
    win(s * (w / 2 + 0.004), h * 0.55, -d * 0.22, (s * Math.PI) / 2);
    win(s * (w / 2 + 0.004), h * 0.55, d * 0.22, (s * Math.PI) / 2);
  });
  k.add('lit', box, trim, [0, 0.17, f], [0, 0, 0], [0.2, 0.34, 0.03])
    .add('lit', new THREE.TorusGeometry(0.055, 0.02, 8, 16), '#2a8a55', [0, 0.23, f + 0.025])
    .add('glow', pea, '#ff4a3d', [0, 0.175, f + 0.045], [0, 0, 0], 0.016, 1.2)
    .add('lit', box, '#dfe7fb', [0, 0.02, f + 0.1], [0, 0, 0], [0.3, 0.05, 0.2]);
  if (church)
    k.add('lit', box, wall, [0, h + rh * 0.75, d * 0.2], [0, 0, 0], [0.26, 0.75, 0.26])
      .add(
        'lit',
        new THREE.ConeGeometry(1, 1, 4),
        '#5c2c22',
        [0, h + rh * 0.75 + 0.64, d * 0.2],
        [0, Math.PI / 4, 0],
        [0.24, 0.56, 0.24],
      )
      .add(
        'lit',
        new THREE.ConeGeometry(1, 1, 4),
        '#eaf0ff',
        [0, h + rh * 0.75 + 0.76, d * 0.2],
        [0, Math.PI / 4, 0],
        [0.17, 0.4, 0.17],
      )
      .add(
        'glow',
        box,
        '#ffb14a',
        [0, h + rh * 0.9, d * 0.2 + 0.132],
        [0, 0, 0],
        [0.1, 0.16, 0.01],
        1.35,
      )
      .add(
        'metal',
        box,
        '#ffd36b',
        [0, h + rh * 0.75 + 1.02, d * 0.2],
        [0, 0, 0],
        [0.02, 0.17, 0.02],
      )
      .add(
        'metal',
        box,
        '#ffd36b',
        [0, h + rh * 0.75 + 1.04, d * 0.2],
        [0, 0, 0],
        [0.1, 0.02, 0.02],
      );
  else {
    k.add(
      'lit',
      box,
      '#8a4a38',
      [w * 0.24, h + rh * 0.82, -d * 0.2],
      [0, 0, 0],
      [0.13, 0.42, 0.13],
    ).add(
      'lit',
      box,
      '#eaf0ff',
      [w * 0.24, h + rh * 0.82 + 0.22, -d * 0.2],
      [0, 0, 0],
      [0.16, 0.05, 0.16],
    );
  }
  const g = k.done();
  g.position.set(x, gh(x, z) - 0.05, z);
  g.rotation.y = ry;
  globe.add(g);
  if (!church)
    chimneys.push(
      new THREE.Vector3(w * 0.24, h + rh * 0.82 + 0.3, -d * 0.2)
        .applyAxisAngle(new THREE.Vector3(0, 1, 0), ry)
        .add(g.position),
    );
}

house(-2.15, 2.75, 0.35, 0.78, 0.72, 0.5, '#c5423a', '#fff0dc');
house(2.95, 1.75, -0.5, 0.86, 0.8, 0.52, '#e0a04a', '#7a2a1e');
house(-3.3, -0.5, 1.0, 0.84, 0.84, 0.56, '#4f86a8', '#fff0dc');
house(2.35, -2.5, -0.35, 0.74, 1.0, 0.62, '#f0dfca', '#7a2a1e', true);
