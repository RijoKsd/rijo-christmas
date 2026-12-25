/* Only with `npm run dev`: drive the globe from the browser console, for example dev.step(60) */
import './experience.js';
import { state } from './state.js';
import { renderer } from './scene/stage.js';
import { comp } from './render/pipeline.js';
import { openBox } from './show/open-big-gift.js';
import { setMode } from './show/modes.js';
import { writeName } from './show/name-in-lights.js';
import { tickFrame } from './loop.js';

window.dev = {
  state,
  renderer,
  openBox,
  setMode,
  writeName,
  step(frames = 1, seconds = 1 / 30) {
    for (let i = 0; i < frames; i++) tickFrame(seconds);
    comp.render();
  },
};
