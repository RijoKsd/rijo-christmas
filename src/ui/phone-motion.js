/* Real phone: shake it for snow, tilt it to look around */
import { state } from '../state.js';
import { still } from '../utils/dom.js';
import { clamp } from '../utils/math.js';
import { shake } from '../show/shake-and-fireworks.js';

/* real phone: shake it for snow, tilt it to look around */
let pa = null,
  jolt = 0,
  lastJolt = 0,
  g0 = null,
  b0 = 0;
const onMove = (e) => {
  const a = e.accelerationIncludingGravity;
  if (!a || a.x === null) return;
  shake.felt = true;
  if (pa) jolt = jolt * 0.82 + Math.hypot(a.x - pa[0], a.y - pa[1], a.z - pa[2]);
  pa = [a.x, a.y, a.z];
  if (jolt > 34 && state.opened && performance.now() - lastJolt > 900) {
    lastJolt = performance.now();
    jolt = 0;
    shake(1);
  }
};

const onTilt = (e) => {
  if (e.gamma === null || still) return;
  const side = Math.abs((screen.orientation && screen.orientation.angle) || 0) === 90,
    g = side ? e.beta : e.gamma,
    b = side ? e.gamma : e.beta;
  if (g0 === null || Math.abs(g - g0) > 50 || Math.abs(b - b0) > 50) {
    g0 = g;
    b0 = b;
  }
  g0 += (g - g0) * 0.012;
  b0 += (b - b0) * 0.012;
  state.tiltGoalX = clamp((g - g0) * -0.014, -0.38, 0.38);
  state.tiltGoalY = clamp((b - b0) * 0.008, -0.16, 0.16);
};

export function listen() {
  [
    ['devicemotion', onMove],
    ['deviceorientation', onTilt],
  ].forEach(([n, f]) => {
    removeEventListener(n, f);
    addEventListener(n, f);
  });
}

listen(); /* silent on iPhones until the Shake button has asked */
