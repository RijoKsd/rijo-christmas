/* Always the same sequence, so the globe looks the same on every visit */

let seed = 7;
export const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
export const rr = (a, b) => a + rnd() * (b - a);
