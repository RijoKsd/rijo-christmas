/* Short helpers for the page */

export const $ = (id) => document.getElementById(id);
export const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
export const wide = matchMedia('(min-aspect-ratio:5/4)');
export const phone = Math.min(innerWidth, innerHeight) < 560;
