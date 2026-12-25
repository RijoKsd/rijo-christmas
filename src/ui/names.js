/* Who the gift is for and from, read from the link: #Anna or #Anna--Rijo */
import { FROM } from '../config.js';
import { state } from '../state.js';
import { $ } from '../utils/dom.js';

export const clean = (s) => s.replace(/-+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 24);

function readHash() {
  let h = location.hash.slice(1);
  try {
    h = decodeURIComponent(h);
  } catch (e) {}
  const [a = '', b = ''] = h.split('--');
  setNames(clean(a), clean(b));
}

function setNames(a, b) {
  state.toName = a;
  state.byName = b;
  $('title').textContent = a ? 'Merry Christmas, ' + a : 'Merry Christmas';
  $('wish').textContent = a
    ? 'May your day be warm, bright and full of good company.'
    : 'To everyone, near and far: may your day be warm, bright and full of good company.';
  $('from').textContent = b || FROM ? 'With love, ' + (b || FROM) : '';
  $('ctitle').textContent = 'A gift for ' + (a || 'you');
  $('cfrom').textContent = 'from ' + (b || FROM);
  state.onNames();
}

readHash();
addEventListener('hashchange', readHash);
