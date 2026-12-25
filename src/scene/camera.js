/* Where the camera is: outside, inside the globe or riding behind the sleigh */
import * as THREE from 'three';
import { state } from '../state.js';
import { wide } from '../utils/dom.js';
import { TAU, clamp, mix, smooth } from '../utils/math.js';
import { cam } from './stage.js';
import { uMid } from './uniforms.js';
import { RS, sky } from '../globe/santa.js';
import { H, W, rect } from '../render/resize.js';

let dLast = 0;
const A = new THREE.Vector3(),
  B = new THREE.Vector3(),
  T = new THREE.Vector3();
const R1 = new THREE.Vector3(),
  T2 = new THREE.Vector3(),
  UP = new THREE.Vector3(0, 1, 0);

export function aim() {
  const e = state.inside * state.inside * (3 - 2 * state.inside),
    tan = Math.tan((16 * Math.PI) / 180),
    tall = W < H,
    q = state.sinceOpen < 0 ? 0 : smooth(0.2, 2.7, state.sinceOpen),
    Y = state.yaw + state.tiltX;
  const upp = Math.max((wide.matches ? 12.9 : 13.2) / rect.h, 12.9 / rect.w),
    D = ((upp * H) / 2 / tan) * state.zoom * mix(1.36, 1, q);
  const P = state.pitch + state.tiltY,
    p = clamp(P, -0.02, 1.1),
    dir = A.set(Math.sin(Y) * Math.cos(p), Math.sin(p), Math.cos(Y) * Math.cos(p));
  const ip = clamp(P, 0.02, 0.8),
    inR = 4.25,
    iy = -0.72 + ip * 2.2,
    ir = Math.min(inR, Math.sqrt(4.45 ** 2 - iy * iy)),
    ty = mix(1.1, -0.75, q);
  const d = Math.exp(mix(Math.log(D), Math.log(ir), e));
  cam.position.copy(dir).multiplyScalar(d);
  cam.position.y += ty;
  B.set(Math.sin(Y) * ir, iy, Math.cos(Y) * ir);
  cam.position.lerp(B, smooth(0.55, 1, e));
  T.set(0, mix(ty, mix(tall ? 1.35 : 0.62, 0.1, ip), e), 0);
  let fov = mix(32, tall ? 78 : 64, smooth(0.25, 1, e)),
    o = mix(1, 0.8, e),
    roll = 0;
  if (state.riding > 0) {
    /* ride along behind the sleigh: swing round the tree, never through it */
    const r = state.riding * state.riding * (3 - 2 * state.riding),
      ai = Math.atan2(cam.position.z, cam.position.x),
      ri = Math.hypot(cam.position.x, cam.position.z),
      ar = state.sleighAngle - (tall ? 0.8 : 0.58);
    let df = ar - ai;
    df -= TAU * Math.round((df - dLast) / TAU);
    dLast = df;
    const a = ai + df * r,
      rad = mix(ri, RS + 0.3, r),
      y = mix(cam.position.y, sky(state.sleighAngle) + (tall ? 0.86 : 0.66), r);
    cam.position.set(Math.cos(a) * rad, y, Math.sin(a) * rad);
    T.lerp(
      R1.set(
        Math.cos(state.sleighAngle + 0.42) * 2.78,
        sky(state.sleighAngle + 0.2) - (tall ? 0.05 : 0.12),
        Math.sin(state.sleighAngle + 0.42) * 2.78,
      ),
      r,
    );
    T2.copy(T)
      .sub(cam.position)
      .applyAxisAngle(UP, (state.lookA + state.tiltX * 0.8) * r);
    T.copy(cam.position).add(T2);
    fov = mix(fov, tall ? 80 : 60, r);
    o *= 1 - r * (tall ? 1 : 0.55);
    roll = Math.sin(state.time * 0.8) * 0.035 * r;
  } else dLast = 0;
  cam.lookAt(T);
  cam.rotateZ(roll);
  cam.fov = fov;
  cam.aspect = W / H;
  const cx = rect.x + rect.w / 2,
    cy = rect.y + rect.h / 2;
  cam.setViewOffset(W, H, (W / 2 - cx) * o, (H / 2 - cy) * o, W, H);
  uMid.value.set(cx / W, 1 - cy / H);
}
