/* Keeps the picture the size of the window and clear of the text */
import { state } from '../state.js';
import { $, wide } from '../utils/dom.js';
import { cv, renderer } from '../scene/stage.js';
import { uPx, uRes } from '../scene/uniforms.js';
import { aa, bloom, comp } from './pipeline.js';

export let W = 1,
  H = 1;
export const rect = { x: 0, y: 0, w: 1, h: 1 };
export let goal = null;

export function size() {
  W = cv.clientWidth || innerWidth;
  H = cv.clientHeight || innerHeight;
  renderer.setPixelRatio(state.pixelRatio);
  renderer.setSize(W, H, false);
  comp.setPixelRatio(state.pixelRatio);
  comp.setSize(W, H);
  if (aa) aa.setSize(W * state.pixelRatio, H * state.pixelRatio);
  bloom.setSize(W * state.pixelRatio * 0.5, H * state.pixelRatio * 0.5);
  uPx.value = (H * state.pixelRatio) / 2;
  uRes.value.set(W * state.pixelRatio, H * state.pixelRatio);
  fit();
}

export function fit() {
  const shut = document.body.classList.contains('closed'),
    hd = (shut ? $('cover') : document.querySelector('header')).getBoundingClientRect(),
    dk = (shut ? $('open') : $('dock')).getBoundingClientRect();
  goal = wide.matches
    ? { x: Math.max(hd.left + hd.width, W * 0.4), y: H * 0.02, h: H * 0.93 }
    : { x: 0, y: hd.bottom, h: Math.max(dk.top - hd.bottom - H * 0.035, H * 0.4) };
  goal.w = W - goal.x;
  if (rect.w === 1) Object.assign(rect, goal);
}

new ResizeObserver(size).observe(cv);
new ResizeObserver(size).observe(document.querySelector('header'));
