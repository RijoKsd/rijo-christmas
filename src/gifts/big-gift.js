/* The big wrapped gift around the globe, and how it falls open */
import * as THREE from 'three';
import { still } from '../utils/dom.js';
import { TAU, clamp, smooth } from '../utils/math.js';
import { C, canvasTex } from '../utils/three.js';
import { scene } from '../scene/stage.js';
import { env } from '../scene/reflections.js';
import { ball } from '../scene/kit.js';
import { FLOOR } from '../scene/room.js';
import { gifts } from './small-gifts.js';
import { foot } from './pine-sprigs.js';

const wrap = new THREE.Group(),
  lidG = new THREE.Group(),
  walls = [],
  HB = 5.35,
  HH = 11.8;
scene.add(wrap);
{
  const paper = canvasTex(1024, 1024, (x, w, h) => {
    x.fillStyle = '#0f4f3a';
    x.fillRect(0, 0, w, h);
    const starAt = (cx, cy, R, n, col) => {
      x.fillStyle = col;
      x.beginPath();
      for (let i = 0; i < n * 2; i++) {
        const a = (i / n) * Math.PI - Math.PI / 2,
          q = i % 2 ? R * 0.42 : R;
        x.lineTo(cx + Math.cos(a) * q, cy + Math.sin(a) * q);
      }
      x.fill();
    };
    const treeAt = (cx, cy, z) => {
      x.fillStyle = '#e9d9ae';
      for (let i = 0; i < 3; i++) {
        const q = z * (0.55 + i * 0.25),
          y = cy - z * 0.9 + i * z * 0.5;
        x.beginPath();
        x.moveTo(cx, y);
        x.lineTo(cx - q, y + z * 0.75);
        x.lineTo(cx + q, y + z * 0.75);
        x.fill();
      }
      x.fillRect(cx - z * 0.12, cy + z * 0.85, z * 0.24, z * 0.3);
    };
    for (let r = 0; r < 6; r++)
      for (let c = 0; c < 6; c++) {
        const cx = (((c + 0.5 + (r % 2) * 0.5) * w) / 6) % w,
          cy = ((r + 0.5) * h) / 6;
        (r + c) % 2 ? starAt(cx, cy, 30, 5, '#e9b44c') : treeAt(cx, cy, 32);
        x.fillStyle = '#e9d9ae';
        [
          [-60, -46],
          [62, 40],
          [8, 74],
        ].forEach((p) => {
          x.beginPath();
          x.arc(cx + p[0], cy + p[1], 5, 0, TAU);
          x.fill();
        });
      }
  });
  const pap = new THREE.MeshStandardMaterial({
      map: paper,
      roughness: 0.5,
      envMap: env,
      envMapIntensity: 0.45,
    }),
    rib = new THREE.MeshStandardMaterial({
      color: C('#d9a03a'),
      metalness: 0.45,
      roughness: 0.3,
      envMap: env,
      envMapIntensity: 1.1,
      side: THREE.DoubleSide,
    });
  const put = (g, geo, m, x, y, z) => {
    const o = new THREE.Mesh(geo, m);
    o.position.set(x, y, z);
    o.castShadow = o.receiveShadow = true;
    g.add(o);
    return o;
  };
  for (let i = 0; i < 4; i++) {
    const side = new THREE.Group(),
      h = new THREE.Group();
    side.rotation.y = (i * Math.PI) / 2;
    h.position.set(0, FLOOR, HB);
    put(h, new THREE.BoxGeometry(HB * 2, HH, 0.12), pap, 0, HH / 2, 0);
    put(h, new THREE.BoxGeometry(1.7, HH, 0.2), rib, 0, HH / 2, 0);
    side.add(h);
    wrap.add(side);
    walls.push(h);
  }
  const band = pap.clone();
  band.map = paper.clone();
  band.map.needsUpdate = true;
  band.map.wrapS = band.map.wrapT = THREE.RepeatWrapping;
  band.map.repeat.set(1, 0.15);
  band.map.offset.y = 0.177;
  put(
    lidG,
    new THREE.BoxGeometry(HB * 2 + 0.5, 1.5, HB * 2 + 0.5),
    [band, band, pap, pap, band, band],
    0,
    0,
    0,
  );
  put(lidG, new THREE.BoxGeometry(1.7, 1.56, HB * 2 + 0.62), rib, 0, 0, 0);
  put(lidG, new THREE.BoxGeometry(HB * 2 + 0.62, 1.56, 1.7), rib, 0, 0, 0);
  const strip = (f, w, n = 40) => {
    const P = [],
      I = [];
    for (let i = 0; i <= n; i++) {
      const u = i / n,
        [a, b, z] = f(u),
        q = w(u) / 2;
      P.push(a, b, z - q, a, b, z + q);
      if (i < n) {
        const j = i * 2;
        I.push(j, j + 1, j + 2, j + 1, j + 3, j + 2);
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
    g.setIndex(I);
    g.computeVertexNormals();
    return g;
  };
  const loop = (L, up) =>
    strip(
      (u) => {
        const c = (1 - Math.cos(u * TAU)) / 2;
        return [L * c, 0.1 + up * Math.sin(u * TAU) * 0.5 * Math.sqrt(c) + c * up * 0.55, 0];
      },
      (u) => 0.55 + 1.25 * Math.sin(u * Math.PI),
    );
  for (let i = 0; i < 6; i++)
    put(lidG, loop(i % 2 ? 2.9 : 3.5, i % 2 ? 2.6 : 1.9), rib, 0, 0.75, 0).rotation.y =
      (i * TAU) / 6 + 0.35;
  for (let i = 0; i < 3; i++)
    put(lidG, loop(1.9, 3), rib, 0, 0.95, 0).rotation.y = (i * TAU) / 3 + 0.9;
  [0.9, 3.6].forEach((a) => {
    put(
      lidG,
      strip(
        (u) => [u * 4.6, 0.12 + Math.sin(u * Math.PI * 1.6) * 0.5, 0],
        () => 1.15,
      ),
      rib,
      0,
      0.75,
      0,
    ).rotation.y = a;
  });
  const kn = put(lidG, ball, rib, 0, 1.3, 0);
  kn.scale.set(0.75, 0.62, 0.75);
  wrap.add(lidG);
}

const LY = FLOOR + HH - 0.05;
const bounce = (x) => {
  x = clamp(x, 0, 1);
  const n = 7.5625,
    d = 2.75;
  return x < 1 / d
    ? n * x * x
    : x < 2 / d
      ? n * (x -= 1.5 / d) * x + 0.75
      : x < 2.5 / d
        ? n * (x -= 2.25 / d) * x + 0.9375
        : n * (x -= 2.625 / d) * x + 0.984375;
};

const pop = (x) => {
  x = clamp(x, 0, 1);
  return x === 0 ? 0.0001 : 1 + 2.7 * (x - 1) ** 3 + 1.7 * (x - 1) ** 2;
};

export function unwrap(q, time) {
  /* q = seconds since the tap, or -1 while closed */
  if (q < 0) {
    const c = time % 2.9,
      e = c < 0.8 && !still ? Math.sin((c / 0.8) * Math.PI) : 0;
    wrap.position.y = e * 0.55;
    wrap.rotation.z = Math.sin(c * 26) * 0.022 * e;
    lidG.position.y = LY + e * 0.28;
    lidG.rotation.set(0, 0, Math.sin(c * 26 + 1) * 0.02 * e);
  } else {
    wrap.position.y = 0;
    wrap.rotation.z = 0;
    const l = clamp(q / 1.5, 0, 1);
    lidG.position.set(l * l * 7, LY + 30 * (1 - (1 - l) ** 2), -l * 5);
    lidG.rotation.set(l * 1.2, l * 2.2, -l * 1.5);
    walls.forEach((h, i) => {
      h.rotation.x = (Math.PI / 2) * bounce((q - 0.42 - i * 0.07) / 1.35);
      h.position.y = FLOOR + 0.1 * smooth(0.4, 1, q) - 0.5 * smooth(2.5, 3.3, q);
    });
    lidG.visible = l < 1;
    wrap.visible = q < 3.4;
  }
  const f = q < 0 ? 0 : q;
  foot.scale.setScalar(Math.max(0.0001, smooth(2.2, 3.1, f)));
  foot.position.y = FLOOR * (1 - foot.scale.x);
  foot.visible = f > 2.2;
  gifts.forEach((g, i) => {
    const z = pop((f - 2.5 - i * 0.17) / 0.6);
    g.g.scale.setScalar(z);
    g.g.visible = z > 0.001;
  });
}

export { wrap };
