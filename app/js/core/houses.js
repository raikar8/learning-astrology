// Step 6–7: sidereal time, ascendant (Lagna), MC, and house systems.

import * as Astronomy from '../lib/astronomy.js';
import { norm360, sind, cosd, tand, atan2d } from './math.js';

/**
 * Ascendant and MC from local apparent sidereal time.
 * RAMC θ = GAST × 15° + east longitude.
 * Asc = atan2( cos θ, −(sin θ cos ε + tan φ sin ε) )     (rising point of the ecliptic)
 * MC  = atan2( sin θ, cos θ cos ε )                       (culminating point)
 * ε = true obliquity, φ = geographic latitude. Results are tropical (true equinox of date).
 */
export function angles(time, latitude, longitude) {
  const gast = Astronomy.SiderealTime(time); // hours, apparent (includes equation of equinoxes)
  const tilt = Astronomy.e_tilt(time);
  const eps = tilt.tobl;
  const ramc = norm360(gast * 15 + longitude);
  const asc = atan2d(cosd(ramc), -(sind(ramc) * cosd(eps) + tand(latitude) * sind(eps)));
  const mc = atan2d(sind(ramc), cosd(ramc) * cosd(eps));
  return { gast, lst: ramc / 15, ramc, eps, meanEps: tilt.mobl, asc, mc };
}

/** Whole-sign houses: house h holds sign (lagnaSign + h − 1) mod 12. */
export function wholeSignHouse(lagnaSign, planetSign) {
  return ((planetSign - lagnaSign + 12) % 12) + 1;
}

/**
 * Sripati bhavas (bhava chalit). Bhava madhyas (mid-points): 1 = Asc, 4 = IC, 7 = Desc, 10 = MC;
 * the others trisect each quadrant. Sandhis (junctions) lie halfway between adjacent madhyas.
 * Phaladeepika 15.13–14: a planet at the madhya gives full effect, at the sandhi none.
 * All inputs/outputs are sidereal degrees.
 */
export function sripati(ascSid, mcSid) {
  const ic = norm360(mcSid + 180);
  const desc = norm360(ascSid + 180);
  const arc = (a, b) => norm360(b - a);
  const madhya = new Array(13);
  madhya[1] = ascSid; madhya[4] = ic; madhya[7] = desc; madhya[10] = mcSid;
  const q1 = arc(ascSid, ic);   // houses 1→4
  const q2 = arc(ic, desc);     // 4→7
  madhya[2] = norm360(ascSid + q1 / 3); madhya[3] = norm360(ascSid + 2 * q1 / 3);
  madhya[5] = norm360(ic + q2 / 3); madhya[6] = norm360(ic + 2 * q2 / 3);
  madhya[8] = norm360(desc + q1 / 3); madhya[9] = norm360(desc + 2 * q1 / 3);
  madhya[11] = norm360(mcSid + q2 / 3); madhya[12] = norm360(mcSid + 2 * q2 / 3);
  // Sandhi before bhava h = midpoint of madhya[h-1] and madhya[h].
  const sandhi = new Array(13);
  for (let h = 1; h <= 12; h++) {
    const prev = madhya[h === 1 ? 12 : h - 1];
    sandhi[h] = norm360(prev + arc(prev, madhya[h]) / 2);
  }
  return { madhya, sandhi, q1, q2 };
}

/**
 * Which Sripati bhava a sidereal longitude falls in, and its strength weight w
 * (1 at the madhya, 0 at the sandhi, linear in between — Phaladeepika 15.14 reading).
 */
export function sripatiPlacement(lon, sp) {
  for (let h = 1; h <= 12; h++) {
    const start = sp.sandhi[h];
    const end = sp.sandhi[h === 12 ? 1 : h + 1];
    const width = norm360(end - start);
    const into = norm360(lon - start);
    if (into < width) {
      const mid = norm360(sp.madhya[h] - start);
      const w = into <= mid ? into / mid : (width - into) / (width - mid);
      return { house: h, weight: w };
    }
  }
  return { house: 1, weight: 0 };
}
