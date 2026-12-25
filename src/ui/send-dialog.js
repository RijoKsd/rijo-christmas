/* The form that makes a link for someone */
import { SITE } from '../config.js';
import { state } from '../state.js';
import { $ } from '../utils/dom.js';
import { clean } from './names.js';

let framed = true;
try {
  framed = self !== top;
} catch (e) {}
const native = !framed && !!navigator.share && matchMedia('(pointer:coarse)').matches;
if (native) {
  $('share').hidden = false;
  $('copy').className = 'second';
}

const part = (s) => encodeURIComponent(clean(s).replace(/ /g, '-'));

function link() {
  const a = part($('to').value),
    b = part($('by').value),
    h = a + (b ? '--' + b : '');
  return (framed ? SITE : location.href.split('#')[0].split('?')[0]) + (h ? '#' + h : '');
}

const showLink = () => {
  $('visit').href = $('out').textContent = link();
};

$('to').oninput = $('by').oninput = showLink;
$('send').onclick = () => {
  $('to').value = state.toName;
  $('by').value = state.byName;
  showLink();
  $('dlg').showModal();
};

$('close').onclick = () => $('dlg').close();
let copied;
$('copy').onclick = async () => {
  /* select the visible link first: works in chat-app browsers that block the clipboard, and leaves it ready to copy by hand */
  showLink();
  let ok = false;
  try {
    getSelection().selectAllChildren($('out'));
    ok = document.execCommand('copy');
  } catch (e) {}
  try {
    await navigator.clipboard.writeText(link());
    ok = true;
  } catch (e) {}
  $('copy').textContent = ok ? 'Copied!' : 'Copy it below';
  clearTimeout(copied);
  copied = setTimeout(() => ($('copy').textContent = 'Copy link'), 2200);
};

$('form').onsubmit = async (e) => {
  e.preventDefault();
  if (!native) return $('copy').click();
  const n = clean($('to').value);
  try {
    await navigator.share({
      title: 'A Christmas gift for you',
      text: (n ? n + ', there' : 'There') + ' is a Christmas gift waiting for you. Tap to open it:',
      url: link(),
    });
  } catch (er) {
    if (er.name !== 'AbortError') $('copy').click();
  }
};
