/* Shaking the globe, and fireworks */
import { state } from '../state.js';
import { phone } from '../utils/dom.js';
import { buzz } from '../utils/haptics.js';
import { chime } from '../audio/music-box.js';
import { PAL, burst } from '../particles/sparks.js';

export function shake(p = 1) {
  state.sinceShake = 0;
  shake.p = p;
  state.storm = Math.max(state.storm, 0.95 * p);
  state.spin += (Math.random() < 0.5 ? -1 : 1) * 1.7 * p;
  chime('E6', 'G6', 'C7', 'E6', 'G6');
  buzz([18, 30, 18, 30, 18]);
}

export function firework() {
  if (state.mode === 'out' && Math.random() < 0.4) {
    const c = PAL[(Math.random() * 6) | 0];
    burst(
      (Math.random() - 0.5) * 11,
      5.6 + Math.random() * 3.4,
      -4 + Math.random() * 3,
      phone ? 80 : 130,
      5.4,
      0.3,
      [c, c, PAL[2]],
      1.6,
      1.6,
    );
    chime('E5', 'B5');
    return;
  }
  const a = state.yaw + Math.PI + (Math.random() - 0.5) * 2.4,
    y = 1.6 + Math.random() * 1.7,
    r = Math.min(3.5, Math.sqrt(19 - y * y)),
    c = PAL[(Math.random() * 6) | 0];
  burst(Math.sin(a) * r, y, Math.cos(a) * r, phone ? 70 : 110, 1.7, 0.1, [c, c, PAL[2]], 1.5, 0.5);
  chime('G5', 'D6');
}

export const fireworks = (n) => {
  for (let i = 0; i < n; i++) state.show.push(0.25 + i * 0.42);
};
