/* Outside, inside or riding with Santa */
import { state } from '../state.js';
import { $ } from '../utils/dom.js';

const HINT = {
  out: 'Drag to turn the globe. Tap a gift to open it.',
  in: 'Tap the sky for fireworks.',
  ride: 'Hold on! Drag to look around.',
};

export function setMode(m, byAuto = false) {
  if (m === 'out' && state.mode !== 'out') state.homeTime = 4;
  state.mode = m;
  state.auto = byAuto;
  $('hint').textContent = HINT[m];
  $('inside').setAttribute('aria-pressed', m === 'in');
  $('inside').lastElementChild.textContent = m === 'in' ? 'Outside' : 'Inside';
  $('santa').setAttribute('aria-pressed', m === 'ride');
  $('santa').lastElementChild.textContent = m === 'ride' ? 'Get off' : 'Santa';
  document.body.classList.toggle('in', m !== 'out');
}
