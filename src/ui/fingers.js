/* Dragging, pinching, tapping and the arrow keys */
import * as THREE from 'three';
import { state } from '../state.js';
import { clamp } from '../utils/math.js';
import { V } from '../utils/three.js';
import { chime } from '../audio/music-box.js';
import { cam, cv } from '../scene/stage.js';
import { glass } from '../globe/glass.js';
import { PAL, burst } from '../particles/sparks.js';
import { gifts } from '../gifts/small-gifts.js';
import { H, W } from '../render/resize.js';
import { shake } from '../show/shake-and-fireworks.js';
import { openGift } from '../show/open-small-gift.js';
import { setMode } from '../show/modes.js';
import { openBox } from '../show/open-big-gift.js';

const ptr = new Map(),
  ray = new THREE.Raycaster();
let moved = 0,
  pinch = 0,
  downAt = 0;
cv.addEventListener('pointerdown', (e) => {
  try {
    cv.setPointerCapture(e.pointerId);
  } catch (er) {}
  ptr.set(e.pointerId, [e.clientX, e.clientY]);
  moved = 0;
  pinch = 0;
  downAt = performance.now();
});

cv.addEventListener('pointermove', (e) => {
  const p = ptr.get(e.pointerId);
  if (!p) return;
  const dx = e.clientX - p[0],
    dy = e.clientY - p[1];
  p[0] = e.clientX;
  p[1] = e.clientY;
  if (ptr.size === 2) {
    const [a, b] = [...ptr.values()],
      d = Math.hypot(a[0] - b[0], a[1] - b[1]);
    if (pinch) state.zoom = clamp((state.zoom * pinch) / d, 0.55, 1.25);
    pinch = d;
    moved = 99;
    return;
  }
  moved += Math.abs(dx) + Math.abs(dy);
  if (state.mode === 'ride') {
    state.lookA = clamp(state.lookA + dx * 0.006, -2.4, 2.4);
    return;
  }
  state.yawSpeed = -dx * 0.0055 * 60;
  state.pitchSpeed = dy * 0.0035 * 60;
  state.yaw -= dx * 0.0055;
  state.pitch = clamp(state.pitch + dy * 0.0035, -0.02, 1.1);
  state.spin = clamp(state.spin + dx * 0.0045, -3, 3);
  if (Math.abs(dx) > 45) state.storm = Math.min(0.8, state.storm + 0.12);
});

const lift = (e) => {
  if (
    !ptr.delete(e.pointerId) ||
    e.type !== 'pointerup' ||
    moved > 9 ||
    performance.now() - downAt > 500
  )
    return;
  if (!state.opened) return openBox();
  if (state.auto && state.mode !== 'out') return setMode('out');
  state.auto = false;
  const b = cv.getBoundingClientRect();
  ray.setFromCamera(
    new THREE.Vector2(((e.clientX - b.left) / W) * 2 - 1, 1 - ((e.clientY - b.top) / H) * 2),
    cam,
  );
  if (state.inside > 0.6) {
    const d = ray.ray.direction,
      o = ray.ray.origin,
      bb = o.dot(d),
      s = -bb + Math.sqrt(bb * bb - o.lengthSq() + 16);
    V.copy(o).addScaledVector(d, s);
    if (V.y > -0.6) {
      const c = PAL[(Math.random() * 6) | 0];
      burst(V.x, V.y, V.z, 110, 1.7, 0.1, [c, c, PAL[2]], 1.5, 0.5);
      chime('G5', 'D6');
    }
    return;
  }
  for (const g of gifts) if (ray.intersectObject(g.g, true).length) return openGift(g);
  if (ray.intersectObject(glass).length) shake(0.6);
};

cv.addEventListener('pointerup', lift);
cv.addEventListener('pointercancel', lift);
cv.addEventListener(
  'wheel',
  (e) => {
    e.preventDefault();
    state.zoom = clamp(state.zoom * Math.exp(e.deltaY * 0.001), 0.55, 1.25);
  },
  { passive: false },
);
cv.addEventListener('keydown', (e) => {
  const m = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key];
  if (m) {
    e.preventDefault();
    state.yawSpeed = m[0] * 1.6;
    state.pitchSpeed = m[1] * 0.9;
  }
});

export { ptr };
