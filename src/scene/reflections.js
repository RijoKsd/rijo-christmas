/* A small light box that metal and glass reflect */
import * as THREE from 'three';
import { C } from '../utils/three.js';
import { renderer } from './stage.js';

export const env = (() => {
  const s = new THREE.Scene(),
    pm = new THREE.PMREMGenerator(renderer);
  const add = (col, k, w, h, d, x, y, z, side) => {
    const m = new THREE.Mesh(
      new THREE.BoxGeometry(w, h, d),
      new THREE.MeshBasicMaterial({ color: C(col, k), side: side || THREE.FrontSide }),
    );
    m.position.set(x, y, z);
    s.add(m);
  };
  add('#7a1526', 0.5, 40, 24, 40, 0, 4, 0, THREE.BackSide);
  add('#fff4e0', 9, 0.5, 9, 8, -16, 8, 6);
  add('#ffd9b0', 5, 7, 5, 0.5, 11, 6, 14);
  add('#dfe8ff', 4, 14, 0.5, 10, 0, 15, 0);
  add('#ffb36b', 3, 4, 7, 0.5, 6, 3, -16);
  return pm.fromScene(s, 0.02).texture;
})();
