/* The group that holds everything in the globe */
import * as THREE from 'three';
import { scene } from '../scene/stage.js';
import { starLight, treeLight } from '../scene/lights.js';

export const globe = new THREE.Group();
scene.add(globe);
globe.add(treeLight, starLight);
treeLight.position.set(0, -0.6, 0);
starLight.position.set(0, 2.9, 0.3);
