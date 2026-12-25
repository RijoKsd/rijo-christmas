/* The big tree, its lights and the star */
import * as THREE from 'three';
import { phone } from '../utils/dom.js';
import { TAU, mix } from '../utils/math.js';
import { rnd, rr } from '../utils/random.js';
import { C, canvasTex } from '../utils/three.js';
import { uLit, uTime } from '../scene/uniforms.js';
import { env } from '../scene/reflections.js';
import { O, ball, cone, cyl, extrude, kit } from '../scene/kit.js';
import { globe } from './globe.js';
import { G0 } from './ground.js';
import { cloud, pMat } from '../particles/cloud.js';

const TB = -1.52,
  TH = 4.05;
const tips = [];
{
  const need = [],
    w = new THREE.Vector3(),
    q = new THREE.Quaternion(),
    up = new THREE.Vector3(0, 1, 0);
  const NB = phone ? 270 : 360,
    green = ['#0d4a35', '#14603f', '#1d7048', '#0a3a30', '#2b8052'].map((h) => C(h)),
    snowC = C('#e6eeff');
  for (let i = 0; i < NB; i++) {
    const t = Math.pow(i / NB, 0.9),
      y0 = TB + TH * t,
      L = 1.62 * Math.pow(1 - t, 0.85) * rr(0.86, 1.08) + 0.08,
      a = i * 2.39996 + rr(-0.2, 0.2),
      ca = Math.cos(a),
      sa = Math.sin(a);
    const at = (s) => [ca * L * s, y0 - L * 0.34 * s * s + L * 0.1 * s * s * s * s, sa * L * s];
    tips.push([...at(1), t, a, ...at(0.72)]);
    for (let s = 0.22; s <= 1.001; s += 0.085 / Math.max(L, 0.3))
      for (let k = 0; k < 5; k++) {
        const p = at(Math.min(s, 1)),
          side = (k - 2) * 0.42 + rr(-0.2, 0.2),
          b = a + side,
          len = rr(0.17, 0.29) * (0.65 + 0.35 * L);
        w.set(Math.cos(b), rr(-0.5, 0.28) - s * 0.15, Math.sin(b)).normalize();
        need.push([
          p,
          q.setFromUnitVectors(up, w).clone(),
          len,
          rnd() < 0.1 + 0.22 * s && k % 2 === 0 ? snowC : green[(rnd() * 5) | 0],
        ]);
      }
  }
  const g = new THREE.ConeGeometry(0.026, 1, 3, 1, true).translate(0, 0.5, 0);
  const m = new THREE.InstancedMesh(
    g,
    new THREE.MeshStandardMaterial({ roughness: 0.85 }),
    need.length,
  );
  need.forEach(([p, r, l, c], i) => {
    O.position.set(...p);
    O.quaternion.copy(r);
    O.scale.set(1, l, 1);
    O.updateMatrix();
    m.setMatrixAt(i, O.matrix);
    m.setColorAt(i, c);
  });
  O.scale.set(1, 1, 1);
  m.frustumCulled = false;
  m.receiveShadow = true;
  globe.add(m);
  const k = kit();
  k.add('lit', cyl, '#4a2a1c', [0, G0 + 0.2, 0], [0, 0, 0], [0.16, 0.7, 0.16]);
  for (let i = 0; i < 6; i++) {
    const t = i / 6;
    k.add(
      'lit',
      cone,
      '#04170f',
      [0, TB + TH * t + 0.3, 0],
      [0, 0, 0],
      [
        0.8 * Math.pow(1 - t, 0.85) + 0.04,
        1.15 * (1 - t * 0.3),
        0.8 * Math.pow(1 - t, 0.85) + 0.04,
      ],
    );
  }
  globe.add(k.done());
}

{
  /* bulbs, baubles, garland */
  const n = tips.length * 2,
    a = cloud(
      n,
      pMat(
        true,
        'float o=(position.y+1.8)/4.6;float on=smoothstep(o,o+.06,uLit*1.1);float tw=.62+.38*sin(uTime*(1.4+fract(aSize*917.)*2.6)+position.x*31.+position.z*17.);c.rgb*=on*tw;gl_PointSize*=.75+.25*tw;',
      ),
      globe,
    );
  const cols = ['#ffcf6a', '#ffcf6a', '#fff0cc', '#ff4a3d', '#5fc4ff', '#ff7fb0'].map((h) =>
    C(h, 1.7),
  );
  tips.forEach((t, i) => {
    a.p.set([t[0] * 1.03, t[1] + 0.03, t[2] * 1.03], i * 6);
    a.p.set([t[5] * 1.03, t[6] + 0.06, t[7] * 1.03], i * 6 + 3);
    for (let k = 0; k < 2; k++) {
      cols[(i + k * 2) % 6].toArray(a.c, (i * 2 + k) * 4);
      a.c[(i * 2 + k) * 4 + 3] = 1;
      a.s[i * 2 + k] = rr(0.15, 0.21);
    }
  });
  a.m.renderOrder = 4;
  const pick = tips.filter((t, i) => i % 4 === 1 && t[3] < 0.93),
    bm = new THREE.InstancedMesh(
      ball,
      new THREE.MeshStandardMaterial({
        metalness: 0.85,
        roughness: 0.16,
        envMap: env,
        envMapIntensity: 1.5,
      }),
      pick.length,
    );
  const bc = ['#d3122f', '#f0b545', '#f5e6d0', '#d3122f', '#2f7fd0'].map((h) => C(h));
  pick.forEach((t, i) => {
    const s = mix(0.105, 0.06, t[3]);
    O.position.set(t[0] * 0.97, t[1] - s * 1.1, t[2] * 0.97);
    O.quaternion.identity();
    O.scale.setScalar(s);
    O.updateMatrix();
    bm.setMatrixAt(i, O.matrix);
    bm.setColorAt(i, bc[i % 5]);
  });
  O.scale.set(1, 1, 1);
  globe.add(bm);
  const pts = [];
  for (let i = 0; i <= 260; i++) {
    const t = i / 260,
      r = 1.6 * Math.pow(1 - t, 0.85) + 0.06,
      b = t * TAU * 6.5;
    pts.push(
      new THREE.Vector3(
        Math.cos(b) * r,
        TB - 0.3 + TH * t + 0.04 * Math.sin(b * 6),
        Math.sin(b) * r,
      ),
    );
  }
  const gar = new THREE.Mesh(
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 700, 0.017, 5),
    new THREE.ShaderMaterial({
      uniforms: { uTime, uLit },
      vertexShader:
        'varying float u;void main(){u=uv.x;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader:
        'varying float u;uniform float uTime,uLit;void main(){if(u>uLit)discard;float s=pow(.5+.5*sin(u*150.-uTime*3.),6.);gl_FragColor=vec4(mix(vec3(.95,.55,.16),vec3(1.6,1.2,.6),s),1.);}',
    }),
  );
  globe.add(gar);
}

export const star = new THREE.Group();
{
  const p = [];
  for (let i = 0; i < 10; i++) {
    const r = i % 2 ? 0.145 : 0.34,
      a = (i / 10) * TAU + Math.PI / 2;
    p.push([Math.cos(a) * r, Math.sin(a) * r]);
  }
  const m = new THREE.Mesh(
    extrude(p, 0.04, 0.035),
    new THREE.MeshStandardMaterial({
      color: C('#ffc24d'),
      metalness: 0.6,
      roughness: 0.25,
      envMap: env,
      emissive: C('#ffb12e'),
    }),
  );
  star.add(m);
  star.mat = m.material;
  const t = canvasTex(256, 256, (x) => {
    const g = x.createRadialGradient(128, 128, 0, 128, 128, 128);
    g.addColorStop(0, 'rgba(255,225,150,.95)');
    g.addColorStop(0.18, 'rgba(255,190,90,.38)');
    g.addColorStop(1, 'rgba(255,150,50,0)');
    x.fillStyle = g;
    x.fillRect(0, 0, 256, 256);
    x.globalCompositeOperation = 'lighter';
    [
      [1, 0.035],
      [0.035, 1],
    ].forEach(([a, b]) => {
      x.save();
      x.translate(128, 128);
      x.scale(a, b);
      const h = x.createRadialGradient(0, 0, 0, 0, 0, 126);
      h.addColorStop(0, 'rgba(255,240,200,.9)');
      h.addColorStop(1, 'rgba(255,220,150,0)');
      x.fillStyle = h;
      x.beginPath();
      x.arc(0, 0, 126, 0, TAU);
      x.fill();
      x.restore();
    });
  });
  star.glow = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: t,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      transparent: true,
    }),
  );
  star.glow.renderOrder = 7;
  star.add(star.glow);
  star.position.y = TB + TH + 0.25;
  globe.add(star);
}
