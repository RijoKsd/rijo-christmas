/* The buttons on the page */
import { state } from '../state.js';
import { $ } from '../utils/dom.js';
import { shake } from '../show/shake-and-fireworks.js';
import { openGift } from '../show/open-small-gift.js';
import { setMode } from '../show/modes.js';
import { openBox } from '../show/open-big-gift.js';
import { listen } from './phone-motion.js';

$('open').onclick = openBox;
$('shake').onclick = async () => {
  shake(1);
  const M = window.DeviceMotionEvent; /* iPhones ask first, and only after a tap */
  if (M && M.requestPermission && !shake.asked) {
    shake.asked = true;
    try {
      if ((await M.requestPermission()) === 'granted') {
        listen();
        if (matchMedia('(pointer:coarse)').matches) shake.felt = true;
      }
    } catch (e) {}
  }
  if (shake.felt) $('hint').textContent = 'Now shake your phone!';
};

$('inside').onclick = () => setMode(state.mode === 'in' ? 'out' : 'in');
$('santa').onclick = () => setMode(state.mode === 'ride' ? 'out' : 'ride');
$('gift').onclick = () => {
  setMode('out');
  openGift();
};
