/* Starts here: the words first, then the 3D */
import './styles/main.css';
import './ui/names.js';
import './ui/countdown.js';
import './ui/send-dialog.js';
import { countVisit } from './services/visits.js';
import { $ } from './utils/dom.js';

countVisit();
import('./experience.js').catch((error) => {
  console.error(error);
  document.body.classList.remove('closed');
  $('hint').textContent =
    'The 3D globe could not start in this browser, but the wish is just as warm.';
});
if (import.meta.env.DEV) import('./dev-tools.js');
