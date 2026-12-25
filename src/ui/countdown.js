/* The line that counts down to Christmas Day */
import { state } from '../state.js';
import { $ } from '../utils/dom.js';

export let wasDay = null;

function tick() {
  const n = new Date(),
    y = n.getFullYear(),
    m = n.getMonth(),
    d = n.getDate();
  const day = m === 11 && d === 25;
  let s;
  if (day) s = "It's Christmas Day";
  else if ((m === 11 && d > 25) || (m === 0 && d < 7)) s = 'Happy holidays, and a bright new year';
  else {
    const left = new Date(y, 11, 25) - n,
      mins = Math.ceil(left / 6e4);
    if (left < 6e4) s = 'Christmas Day in ' + Math.ceil(left / 1e3) + ' s';
    else if (left < 864e5)
      s =
        'Christmas Day in ' +
        (mins >= 60 ? Math.floor(mins / 60) + ' h ' : '') +
        (mins % 60) +
        ' min';
    else s = Math.ceil(left / 864e5) + ' sleeps to Christmas';
  }
  if ($('when').textContent !== s) $('when').textContent = s;
  if (wasDay === false && day) state.onMidnight();
  wasDay = day;
}

tick();
setInterval(tick, 1000);
