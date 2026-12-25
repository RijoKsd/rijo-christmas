/* Bakes many coloured shapes into one mesh, so phones draw them quickly */
import * as THREE from 'three';
import { C } from '../utils/three.js';
import { env } from './reflections.js';

export const litMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.78 });
const metalMat = new THREE.MeshStandardMaterial({
  vertexColors: true,
  roughness: 0.24,
  metalness: 0.92,
  envMap: env,
  envMapIntensity: 1.25,
});

const glowMat = new THREE.MeshBasicMaterial({ vertexColors: true });
export const O = new THREE.Object3D();

export function kit() {
  const b = { lit: [], metal: [], glow: [] };
  const add = (k, geo, col, p = [0, 0, 0], r = [0, 0, 0], s = [1, 1, 1], pow = 1) => {
    const g = geo.index ? geo.toNonIndexed() : geo.clone();
    O.position.set(...p);
    O.rotation.set(...r);
    O.scale.set(...(typeof s === 'number' ? [s, s, s] : s));
    O.updateMatrix();
    g.applyMatrix4(O.matrix);
    b[k].push([g, C(col, pow)]);
    return api;
  };
  const geo = (k) => {
    let n = 0;
    b[k].forEach(([g]) => (n += g.attributes.position.count));
    const P = new Float32Array(n * 3),
      M = new Float32Array(n * 3),
      K = new Float32Array(n * 3);
    let o = 0;
    b[k].forEach(([g, c]) => {
      P.set(g.attributes.position.array, o * 3);
      M.set(g.attributes.normal.array, o * 3);
      for (let i = 0; i < g.attributes.position.count; i++) c.toArray(K, (o + i) * 3);
      o += g.attributes.position.count;
    });
    const r = new THREE.BufferGeometry();
    r.setAttribute('position', new THREE.BufferAttribute(P, 3));
    r.setAttribute('normal', new THREE.BufferAttribute(M, 3));
    r.setAttribute('color', new THREE.BufferAttribute(K, 3));
    return r;
  };
  const done = () => {
    const g = new THREE.Group();
    [
      ['lit', litMat],
      ['metal', metalMat],
      ['glow', glowMat],
    ].forEach(([k, m]) => {
      if (b[k].length) {
        const x = new THREE.Mesh(geo(k), m);
        x.castShadow = k !== 'glow';
        x.receiveShadow = k === 'lit';
        g.add(x);
      }
    });
    return g;
  };
  const api = { add, geo, done };
  return api;
}

export const box = new THREE.BoxGeometry(1, 1, 1),
  ball = new THREE.SphereGeometry(1, 20, 14),
  pea = new THREE.SphereGeometry(1, 8, 6);
export const cyl = new THREE.CylinderGeometry(1, 1, 1, 18),
  cone = new THREE.ConeGeometry(1, 1, 18);
export const extrude = (pts, d, bevel = 0) => {
  const s = new THREE.Shape();
  pts.forEach((p, i) =>
    i ? (p.length === 6 ? s.bezierCurveTo(...p) : s.lineTo(...p)) : s.moveTo(...p),
  );
  const g = new THREE.ExtrudeGeometry(s, {
    depth: d,
    bevelEnabled: bevel > 0,
    bevelSize: bevel,
    bevelThickness: bevel,
    bevelSegments: 2,
    curveSegments: 10,
  });
  return g.translate(0, 0, -d / 2);
};
