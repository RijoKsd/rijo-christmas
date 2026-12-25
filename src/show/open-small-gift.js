/* Opening a small gift shows a wish */
import { WISHES } from '../config.js';
import { state } from '../state.js';
import { $ } from '../utils/dom.js';
import { buzz } from '../utils/haptics.js';
import { chime } from '../audio/music-box.js';
import { FLOOR } from '../scene/room.js';
import { PAL, burst } from '../particles/sparks.js';
import { gifts } from '../gifts/small-gifts.js';
import { fireworks } from './shake-and-fireworks.js';

export function openGift(g) {
  if (gifts.every((x) => x.open) && !g) {
    gifts.forEach((x) => (x.open = false));
    $('tag').classList.remove('on');
    return;
  }
  g = g || gifts.find((x) => !x.open);
  const first = !g.open;
  g.open = true;
  $('tag').textContent = WISHES[g.i % WISHES.length];
  $('tag').classList.add('on');
  state.tagTime = 7;
  const p = g.g.position;
  burst(p.x, FLOOR + g.h + 0.3, p.z, 110, 5.2, 0.2, PAL, 1.7, 5);
  chime('C6', 'E6', 'G6', 'C7');
  buzz(25);
  if (first && gifts.every((x) => x.open)) {
    fireworks(12);
    state.tagTime = 3.4;
    state.nameWait = 3.2;
    $('hint').textContent = 'All five opened. Merry Christmas!';
  }
}
