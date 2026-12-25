/* Walnut base, brass rings, name plaque and winding key */
import * as THREE from 'three';
import { state } from '../state.js';
import { TAU } from '../utils/math.js';
import { rnd, rr } from '../utils/random.js';
import { C, canvasTex } from '../utils/three.js';
import { env } from '../scene/reflections.js';
import { cyl } from '../scene/kit.js';
import { globe } from './globe.js';

/* base: turned walnut, brass, plaque and a winding key */
export const brass = new THREE.MeshStandardMaterial({
  color: C('#e0ab4e'),
  metalness: 1,
  roughness: 0.22,
  envMap: env,
  envMapIntensity: 1.5,
});

const wood = canvasTex(1024, 256, (x, w, h) => {
  x.fillStyle = '#5a2716';
  x.fillRect(0, 0, w, h);
  for (let i = 0; i < 260; i++) {
    const y = rnd() * h,
      a = rr(2, 8);
    x.strokeStyle =
      rnd() < 0.6 ? `rgba(32,9,4,${rr(0.08, 0.34)})` : `rgba(170,92,52,${rr(0.05, 0.2)})`;
    x.lineWidth = rr(0.6, 2.6);
    x.beginPath();
    for (let k = 0; k <= 32; k++) x.lineTo(k * 32, y + Math.sin((k / 32) * TAU * 2 + i) * a);
    x.stroke();
  }
});

wood.wrapS = THREE.RepeatWrapping;
wood.repeat.set(3, 1);
const prof = [
  [0, -3.3],
  [3.7, -3.2],
  [3.98, -3.24],
  [4.06, -3.4],
  [4.0, -3.6],
  [3.8, -3.72],
  [3.74, -3.9],
  [3.74, -4.1],
  [3.74, -5.1],
  [3.78, -5.2],
  [3.95, -5.3],
  [4.2, -5.48],
  [4.3, -5.7],
  [4.3, -5.92],
  [4.22, -6],
];
const baseM = new THREE.Mesh(
  new THREE.LatheGeometry(prof.map((p) => new THREE.Vector2(...p)).reverse(), 96),
  new THREE.MeshStandardMaterial({
    map: wood,
    roughness: 0.32,
    metalness: 0.05,
    envMap: env,
    envMapIntensity: 0.8,
    side: THREE.DoubleSide,
  }),
);
baseM.castShadow = baseM.receiveShadow = true;
globe.add(baseM);
[
  [3.93, -3.18, 0.1],
  [3.77, -3.98, 0.05],
  [3.79, -5.14, 0.05],
].forEach(([r, y, t]) => {
  const m = new THREE.Mesh(new THREE.TorusGeometry(r, t, 12, 120), brass);
  m.rotation.x = Math.PI / 2;
  m.position.y = y;
  globe.add(m);
});

const plate = new THREE.MeshStandardMaterial({
  metalness: 0.75,
  roughness: 0.3,
  envMap: env,
  envMapIntensity: 1.1,
});

const pm = new THREE.Mesh(
  new THREE.CylinderGeometry(3.79, 3.79, 0.84, 40, 1, true, -0.44, 0.88),
  plate,
);
pm.position.y = -4.56;
globe.add(pm);
state.onNames = () => {
  const big = state.toName || 'Merry Christmas',
    small = state.toName ? 'Christmas ' + year() : 'To everyone, ' + year();
  if (plate.map) plate.map.dispose();
  plate.map = canvasTex(1024, 258, (x, w, h) => {
    const g = x.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#f3cd7c');
    g.addColorStop(0.5, '#e2ab50');
    g.addColorStop(1, '#f6d894');
    x.fillStyle = g;
    x.fillRect(0, 0, w, h);
    x.strokeStyle = '#6b3d0f';
    x.lineWidth = 5;
    x.strokeRect(18, 18, w - 36, h - 36);
    x.textAlign = 'center';
    x.fillStyle = '#3f1a06';
    let s = 118;
    do {
      x.font = s + 'px "Berkshire Swash",Georgia,serif';
      s -= 4;
    } while (x.measureText(big).width > w - 110 && s > 30);
    x.fillText(big, w / 2, 142);
    x.font = '700 44px "Nunito Sans",sans-serif';
    x.fillText(small, w / 2, 212);
    [
      [44, 44],
      [w - 44, 44],
      [44, h - 44],
      [w - 44, h - 44],
    ].forEach(([a, b]) => {
      x.beginPath();
      x.arc(a, b, 9, 0, TAU);
      x.fill();
    });
  });
  plate.needsUpdate = true;
};

const year = () => {
  const n = new Date();
  return n.getMonth() === 0 ? n.getFullYear() - 1 : n.getFullYear();
};

state.onNames();
if (document.fonts) {
  Promise.all([
    document.fonts.load('40px "Berkshire Swash"'),
    document.fonts.load('700 40px "Nunito Sans"'),
  ]).then(
    () => state.onNames(),
    () => {},
  );
}

const key = new THREE.Group(),
  keyArm = new THREE.Group();
{
  const s = new THREE.Mesh(cyl, brass);
  s.scale.set(0.1, 0.7, 0.1);
  s.rotation.z = Math.PI / 2;
  s.position.x = 0.3;
  keyArm.add(s);
  [-1, 1].forEach((k) => {
    const t = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.08, 10, 24), brass);
    t.rotation.y = Math.PI / 2;
    t.position.set(0.68, 0.27 * k, 0);
    keyArm.add(t);
  });
  key.add(keyArm);
  key.position.set(Math.sin(1.32) * 3.74, -4.55, Math.cos(1.32) * 3.74);
  key.rotation.y = 1.32 - Math.PI / 2;
  globe.add(key);
}

export { keyArm };
