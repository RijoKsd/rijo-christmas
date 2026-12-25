/* The renderer, the scene and the camera */
import * as THREE from 'three';
import { $ } from '../utils/dom.js';

export const cv = $('c');
export const renderer = new THREE.WebGLRenderer({
  canvas: cv,
  antialias: false,
  powerPreference: 'high-performance',
});

export const gl = renderer.getContext();
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.shadowMap.autoUpdate = false;
export const scene = new THREE.Scene();
export const cam = new THREE.PerspectiveCamera(32, 1, 0.05, 600);
