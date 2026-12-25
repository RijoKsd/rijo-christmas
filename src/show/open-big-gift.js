/* The moment the big gift opens */
import { state } from '../state.js';
import { $, phone, still } from '../utils/dom.js';
import { buzz } from '../utils/haptics.js';
import { chime, music, playing, startSongIn } from '../audio/music-box.js';
import { PAL, burst } from '../particles/sparks.js';
import { fit } from '../render/resize.js';

export function openBox() {
  if (state.opened) return;
  state.opened = true;
  dispatchEvent(new Event('giftopen'));
  state.sinceOpen = still ? 30 : 0;
  state.auto = !still;
  music(true);
  if (playing) {
    startSongIn(1.9);
    chime('G4', 'A4', 'B4', 'D5', 'E5', 'G5', 'A5', 'B5', 'D6', 'E6', 'G6', 'A6', 'B6', 'D7');
  }
  document.body.classList.add('opening');
  buzz([30, 50, 30, 50, 120]);
  state.storm = 0.95;
  state.spin = 2.2;
  state.yawSpeed = 0;
  if (!still) {
    burst(0, 5.5, 0, phone ? 240 : 420, 11, 0.42, PAL, 2, 5);
  }
  setTimeout(
    () => {
      document.body.classList.remove('closed', 'opening');
      fit();
      $('title').focus({ preventScroll: true });
    },
    still ? 0 : 1250,
  );
}
