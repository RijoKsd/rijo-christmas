/* Lights */
import * as THREE from 'three';
import { phone } from '../utils/dom.js';
import { C } from '../utils/three.js';
import { scene } from './stage.js';

scene.add(new THREE.HemisphereLight(C('#b9c6ff'), C('#7a1c2c'), 0.55));
const sun = new THREE.DirectionalLight(C('#fff0dc'), 0.95);
sun.position.set(-9, 14, 12);
sun.castShadow = true;
sun.shadow.mapSize.set(phone ? 1024 : 2048, phone ? 1024 : 2048);
Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 5, far: 40 });
sun.shadow.bias = -0.0005;
sun.shadow.normalBias = 0.03;
scene.add(sun);
export const treeLight = new THREE.PointLight(C('#ffb765'), 0, 6.5, 1.6),
  starLight = new THREE.PointLight(C('#ffe2a0'), 0, 5, 1.6);
