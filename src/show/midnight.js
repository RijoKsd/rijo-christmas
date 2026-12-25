/* What happens when Christmas Day begins */
import { state } from '../state.js';
import { fireworks } from './shake-and-fireworks.js';
import { setMode } from './modes.js';

state.onMidnight = () => {
  if (state.opened) {
    setMode('out');
    fireworks(18);
    state.nameWait = 2;
  }
};
