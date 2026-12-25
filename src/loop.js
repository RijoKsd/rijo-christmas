/* Runs every frame */
import * as THREE from 'three';
import { state } from './state.js';
import { $, phone, still } from './utils/dom.js';
import { TAU, clamp, smooth } from './utils/math.js';
import { C, V } from './utils/three.js';
import { bell, chime, playing } from './audio/music-box.js';
import { wasDay } from './ui/countdown.js';
import { cv, renderer } from './scene/stage.js';
import { uDim, uLit, uTime } from './scene/uniforms.js';
import { starLight, treeLight } from './scene/lights.js';
import { globe } from './globe/globe.js';
import { G0 } from './globe/ground.js';
import { keyArm } from './globe/base.js';
import { PAL, burst, puffs, sparks } from './particles/sparks.js';
import { star } from './globe/tree.js';
import { chimneys } from './globe/village.js';
import { RT, cars } from './globe/train.js';
import { fly } from './globe/santa.js';
import { gifts } from './gifts/small-gifts.js';
import { unwrap, wrap } from './gifts/big-gift.js';
import { snow } from './globe/snow.js';
import { roomSnow } from './scene/room-snow.js';
import { aa, bloom, comp } from './render/pipeline.js';
import { fit, goal, rect, size } from './render/resize.js';
import { aim } from './scene/camera.js';
import { inkT, stepInk } from './show/name-in-lights.js';
import { firework, fireworks, shake } from './show/shake-and-fireworks.js';
import { setMode } from './show/modes.js';
import { ptr } from './ui/fingers.js';

let last = performance.now(),
  fr = 0,
  puffT = 0,
  slow = 0,
  cnt = 0,
  bellT = 0,
  starOn = false;

function frame(now) {
  requestAnimationFrame(frame);
  const raw = (now - last) / 1000;
  last = now;
  tickFrame(raw);
  comp.render();
  if (!cv.classList.contains('on')) cv.classList.add('on');
}

export function tickFrame(raw) {
  const dt = Math.min(raw, 0.05),
    live = still ? 0 : dt;
  state.time += live;
  uTime.value = state.time;
  if (raw < 0.2) {
    slow += raw;
    if (++cnt === 50) {
      const ms = (slow / 50) * 1000;
      if (ms > 26) {
        if (aa && aa.samples > 2) {
          aa.samples = 2;
          aa.dispose();
        } else if (state.pixelRatio > (phone ? 1.25 : 0.9)) {
          state.pixelRatio = Math.max(phone ? 1.2 : 0.85, state.pixelRatio * 0.82);
          size();
        } else if (ms > 34 && bloom.enabled) bloom.enabled = false;
        else if (ms > 40 && state.pixelRatio > 0.9) {
          state.pixelRatio = 0.85;
          size();
        }
      }
      cnt = slow = 0;
    }
  }
  if (state.opened) {
    const was = state.sinceOpen;
    state.sinceOpen += dt;
    uLit.value =
      smooth(1.7, 4.7, state.sinceOpen) *
      (inkT < 0 ? 1 : 1 - 0.97 * smooth(0, 1.4, inkT) * (1 - smooth(7, 9.2, inkT)));
    if (state.sinceOpen < 2.6) {
      state.yaw += (0.1 - state.yaw) * (1 - Math.exp(-1.8 * dt));
      state.pitch += (0.13 - state.pitch) * (1 - Math.exp(-1.8 * dt));
    }
    if (state.auto && was < 7.4 && state.sinceOpen >= 7.4) setMode('ride', true);
    if (state.auto && was < 21 && state.sinceOpen >= 21) setMode('out');
  }
  if (state.homeTime > 0) {
    state.homeTime -= dt;
    if (ptr.size) state.homeTime = 0;
    const w = TAU * Math.round(state.yaw / TAU) + 0.1;
    state.yaw += (w - state.yaw) * (1 - Math.exp(-1.5 * dt));
  }
  if (state.sinceOpen < 4 || !state.opened) unwrap(state.sinceOpen, state.time);
  else if (wrap.visible || gifts[4].g.scale.x !== 1) {
    unwrap(30, state.time);
  }
  if (!starOn && uLit.value > 0.97) {
    starOn = true;
    burst(0, star.position.y, 0, 130, 2.3, 0.11, [PAL[0], PAL[2]], 1.9, 0.7);
    chime('D6', 'G6', 'B6', 'D7');
    fireworks(wasDay ? 9 : 4);
  }
  const fl2 = starOn ? (1 + 0.06 * Math.sin(state.time * 5)) * (1 - 0.7 * uDim.value) : 0.05;
  star.mat.emissiveIntensity = 0.9 * fl2;
  star.glow.scale.setScalar(1.7 * fl2);
  star.rotation.y = Math.sin(state.time * 0.6) * 0.5;
  treeLight.intensity = 1.9 * uLit.value * (1 + 0.05 * Math.sin(state.time * 3.1));
  starLight.intensity = starOn ? 0.9 : 0;
  const kGoal = state.mode === 'out' && state.riding < 0.35 ? 0 : 1,
    rGoal = state.mode === 'ride' && state.inside > 0.72 ? 1 : 0;
  state.inside += clamp(
    (state.mode === 'out' && state.riding >= 0.35 ? state.inside : kGoal) - state.inside,
    -dt / 3,
    dt / 3,
  );
  state.riding += clamp(rGoal - state.riding, -dt / 2.4, dt / 2.8);
  state.lookA *= ptr.size ? 1 : Math.exp(-0.9 * dt);
  state.tiltX += (state.tiltGoalX - state.tiltX) * (1 - Math.exp(-7 * dt));
  state.tiltY += (state.tiltGoalY - state.tiltY) * (1 - Math.exp(-7 * dt));
  if (goal) {
    const z = 1 - Math.exp(-3.5 * dt);
    for (const i in goal) rect[i] += (goal[i] - rect[i]) * z;
  }
  if (state.riding > 0.3 && (bellT += dt) > 0.21) {
    bellT = 0;
    bell(0.05 + 0.04 * Math.random());
  }
  state.sleighAngle += live * (0.3 + 0.1 * state.riding);
  stepInk(dt);
  state.yaw += state.yawSpeed * dt * (ptr.size ? 0 : 1);
  if (!ptr.size) {
    state.pitch = clamp(state.pitch + state.pitchSpeed * dt, -0.02, 1.1);
    state.yawSpeed *= Math.exp(-3 * dt);
    state.pitchSpeed *= Math.exp(-4 * dt);
    if (state.opened)
      state.yaw += live * (state.mode === 'out' ? 0.045 * Math.cos(state.time * 0.22) : 0.035);
  } else {
    state.yawSpeed *= 0.8;
    state.pitchSpeed *= 0.8;
  }
  state.sinceShake += dt;
  const s =
    state.sinceShake < 1.1
      ? Math.sin((state.sinceShake / 1.1) * Math.PI) * (shake.p || 0) * (still ? 0.3 : 1)
      : 0;
  globe.rotation.z = Math.sin(state.sinceShake * 24) * 0.085 * s;
  globe.rotation.x = Math.cos(state.sinceShake * 19) * 0.035 * s;
  globe.position.y = 0.55 * s;
  const ta = -state.time * 0.34;
  cars.forEach((c, i) => {
    const a = ta + (i ? 0.06 + i * 0.245 : 0);
    c.position.set(Math.cos(a) * RT, G0 + 0.065, Math.sin(a) * RT);
    c.rotation.y = -(a - Math.PI / 2);
  });
  fly(state.time, state.sleighAngle, live);
  puffT += live;
  if (puffT > 0.22) {
    puffT = 0;
    const w = C('#dfe6ff', 0.9);
    V.set(0.17, 0.48, 0)
      .applyAxisAngle(new THREE.Vector3(0, 1, 0), cars[0].rotation.y)
      .add(cars[0].position);
    puffs.put(V.x, V.y, V.z, 0, 0.3, 0, w, 0.13, 1.6, 0, 0.4, 2.4);
    const c = chimneys[(Math.random() * chimneys.length) | 0];
    puffs.put(c.x, c.y, c.z, 0.07, 0.22, 0.03, w, 0.13, 2.8, 0, 0.1, 2.6);
  }
  snow(still && state.storm < 0.02 ? 0 : dt, state.time);
  roomSnow(state.time);
  sparks.step(dt);
  puffs.step(dt);
  gifts.forEach((g) => {
    g.k += ((g.open ? 1 : 0) - g.k) * (1 - Math.exp(-6 * dt));
    const e = g.k;
    g.L.position.y = g.h - 0.14 + e * (1.0 + (still ? 0 : 0.07 * Math.sin(state.time * 2 + g.i)));
    g.L.rotation.set(e * -0.35, 0, e * 0.38);
  });
  if (playing && !still) keyArm.rotation.x += dt * 1.6;
  if (state.tagTime > 0 && (state.tagTime -= dt) <= 0) $('tag').classList.remove('on');
  state.show = state.show.filter((x) => true).map((x) => x - dt);
  while (state.show.length && state.show[0] <= 0) {
    state.show.shift();
    firework();
  }
  if (fr++ % 3 === 0) renderer.shadowMap.needsUpdate = true;
  if (fr % 30 === 0) fit();
  aim();
}

size();
unwrap(-1, 0);
$('open').disabled = false;
$('open').textContent = 'Open your gift';
requestAnimationFrame(frame);
