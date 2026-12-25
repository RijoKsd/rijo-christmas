/* Soft round particles */
import * as THREE from 'three';
import { uLit, uPx, uTime } from '../scene/uniforms.js';

export const pMat = (add, extra = '') =>
  new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: add ? THREE.AdditiveBlending : THREE.NormalBlending,
    uniforms: { uPx, uTime, uLit },
    vertexShader: `attribute vec4 aCol;attribute float aSize;uniform float uPx,uTime,uLit;varying vec4 c;void main(){c=aCol;vec4 v=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*v;gl_PointSize=min(aSize*projectionMatrix[1][1]*uPx/max(-v.z,.1),uPx*.22);${extra}}`,
    fragmentShader: `varying vec4 c;void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.)discard;${add ? 'float a=pow(1.-d,2.)*.75+smoothstep(.34,.12,d);' : 'float a=smoothstep(1.,.35,d);'}gl_FragColor=vec4(c.rgb,c.a*a);}`,
  });
export const cloud = (n, mat, parent) => {
  const g = new THREE.BufferGeometry(),
    a = { p: new Float32Array(n * 3), c: new Float32Array(n * 4), s: new Float32Array(n) };
  g.setAttribute('position', new THREE.BufferAttribute(a.p, 3));
  g.setAttribute('aCol', new THREE.BufferAttribute(a.c, 4));
  g.setAttribute('aSize', new THREE.BufferAttribute(a.s, 1));
  const m = new THREE.Points(g, mat);
  m.frustumCulled = false;
  parent.add(m);
  a.up = () => {
    for (const k in g.attributes) g.attributes[k].needsUpdate = true;
  };
  a.m = m;
  return a;
};
