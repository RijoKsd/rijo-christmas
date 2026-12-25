/* Colours, a spare vector and textures drawn on a canvas */
import * as THREE from 'three';

export const C = (hex, k = 1) => new THREE.Color(hex).convertSRGBToLinear().multiplyScalar(k);
export const canvasTex = (w, h, f) => {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  f(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.encoding = THREE.sRGBEncoding;
  t.anisotropy = 8;
  return t;
};

export const V = new THREE.Vector3();
