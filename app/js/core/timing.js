// Timing machinery shared by every life area: where the dasha clock stands on a date, the three
// Vimshottari levels, and where the planets are by transit. No judgement lives here — only
// arithmetic and positions, so the rules that use them (life areas, case studies) stay visible.

import * as Astronomy from '../lib/astronomy.js';
import { tropicalAll } from './ephemeris.js';
import { ayanamsa } from './ayanamsa.js';
import { norm360 } from './math.js';
import { PLANETS, DASHA_ORDER, DASHA_YEARS } from './constants.js';
import { signOf, nakshatraOf } from './jyotish.js';

const J2000_MS = Date.UTC(2000, 0, 1, 12);

/** Sidereal longitude of every graha at a UT moment (ms), with the chart's ayanamsa and node setting. */
export function siderealAt(utMs, settings) {
  const utDays = (utMs - J2000_MS) / 86400000;
  const time = Astronomy.MakeTime(utDays);
  const tilt = Astronomy.e_tilt(time);
  const trop = tropicalAll(utDays, settings.node, tilt.dpsi);
  const ay = ayanamsa(settings.ayanamsa, time).true;
  const out = {};
  for (const p of PLANETS) out[p] = { lon: norm360(trop[p].lon - ay), speed: trop[p].speed, retro: trop[p].retro };
  return out;
}

/**
 * Pratyantardashas inside one antardasha. Length = MD years × AD years × PD years ÷ 120² —
 * the antardasha rule (BPHS 51.1) applied one level down (BPHS 61). The sequence starts
 * from the antardasha lord, in Vimshottari order.
 */
export function pratyantars(mdLord, ad) {
  const msPerYear = (ad.end - ad.start) / ad.years;
  const out = []; let s = ad.start;
  const i0 = DASHA_ORDER.indexOf(ad.lord);
  for (let j = 0; j < 9; j++) {
    const pl = DASHA_ORDER[(i0 + j) % 9];
    const yrs = DASHA_YEARS[mdLord] * DASHA_YEARS[ad.lord] * DASHA_YEARS[pl] / 14400;
    out.push({ lord: pl, start: s, end: s + yrs * msPerYear, years: yrs });
    s += yrs * msPerYear;
  }
  return out;
}

/** The running mahadasha, antardasha and pratyantardasha at a UT moment (ms). */
export function dashaAt(dasha, ms) {
  const md = dasha.periods.find((p) => ms >= p.start && ms < p.end);
  if (!md) return null;
  const ad = md.antar.find((a) => ms >= a.start && ms < a.end);
  const pd = pratyantars(md.lord, ad).find((x) => ms >= x.start && ms < x.end);
  return { md, ad, pd };
}

/**
 * Transit path: each planet's sidereal longitude every stepDays between two dates.
 * Returns { t: [ms...], lon: { Ju: [...], ... } } for drawing and for finding sign changes.
 */
export function transitPath(settings, fromMs, toMs, stepDays = 5, keys = ['Ju', 'Sa', 'Ra']) {
  const t = []; const lon = Object.fromEntries(keys.map((k) => [k, []]));
  for (let ms = fromMs; ms <= toMs; ms += stepDays * 86400000) {
    const s = siderealAt(ms, settings);
    t.push(ms);
    for (const k of keys) lon[k].push(s[k].lon);
  }
  return { t, lon };
}

/** Sign of a planet by transit on a date, and the house it occupies counted from a reference sign. */
export function transitHouse(lon, fromSign) {
  return ((signOf(lon) - fromSign + 12) % 12) + 1;
}

export { signOf, nakshatraOf };
