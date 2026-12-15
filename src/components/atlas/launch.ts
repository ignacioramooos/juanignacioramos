import { places, rad } from "./earth";

// Flight path of the hidden rocket, in Earth-fixed coordinates with the globe radius as 1.
export const ORBIT = 1.2;
export const ASCENT = 4.6; // seconds from lift-off to orbit insertion
export const LAP = 8.5; // seconds per orbit

const a = places[0].lat * rad,
  l = places[0].lon * rad;
export const pad = [Math.cos(a) * Math.cos(l), Math.cos(a) * Math.sin(l), Math.sin(a)];
const east = [-Math.sin(l), Math.cos(l), 0];
const north = [-Math.sin(a) * Math.cos(l), -Math.sin(a) * Math.sin(l), Math.cos(a)];
const tilt = 24 * rad;
const heading = east.map((e, i) => e * Math.cos(tilt) + north[i] * Math.sin(tilt));

/** Vertical lift-off, a gravity turn to the east, then a circular orbit. */
export function position(seconds: number) {
  const u = Math.min(1, Math.max(0, seconds) / ASCENT);
  const r = 1 + (ORBIT - 1) * u * u * (3 - 2 * u);
  const rate = (2 * Math.PI) / LAP;
  const theta = rate * ASCENT * (u ** 3 - u ** 4 / 2) + rate * Math.max(0, seconds - ASCENT);
  return pad.map((p, i) => r * (p * Math.cos(theta) + heading[i] * Math.sin(theta)));
}

/** Rows of the rotation taking Earth-fixed vectors to the globe's screen axes; matches project(). */
export function orient(lon: number, lat: number) {
  const c = Math.cos(lon * rad),
    s = Math.sin(lon * rad),
    cp = Math.cos(lat * rad),
    sp = Math.sin(lat * rad);
  return [
    [-s, c, 0],
    [-sp * c, -sp * s, cp],
    [cp * c, cp * s, sp],
  ];
}
