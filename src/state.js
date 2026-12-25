/* Values that more than one file changes */
import { phone } from './utils/dom.js';

export const state = {
  /* the link */
  toName: '',
  byName: '',
  onNames: () => {}, // runs when the names change
  onMidnight: () => {}, // runs when Christmas Day begins

  /* the gift */
  opened: false,
  sinceOpen: -1, // seconds since the tap, or -1 while it is closed
  auto: false, // the first tour, until somebody taps

  /* where we are */
  time: 0, // seconds since the page opened
  mode: 'out', // out, in or ride
  inside: 0, // 0 outside, 1 inside the globe
  riding: 0, // 0 off, 1 on the sleigh
  sleighAngle: 2.2,
  lookA: 0, // looking around during the ride
  homeTime: 0, // turning back to the front

  /* turning the globe */
  yaw: 0.52,
  pitch: 0.2,
  yawSpeed: 0,
  pitchSpeed: 0,
  zoom: 1,
  tiltX: 0, // the phone's own tilt
  tiltY: 0,
  tiltGoalX: 0,
  tiltGoalY: 0,

  /* the show */
  spin: 0, // snow turning round
  storm: 0, // snow flying up
  sinceShake: 9,
  tagTime: 0, // how long a wish stays up
  nameWait: -1, // before the name in lights
  show: [], // seconds until each firework

  pixelRatio: Math.min(devicePixelRatio || 1, phone ? 2 : 1.75), // goes down on a slow phone
};
