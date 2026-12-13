// Step 5: ayanamsa — the gap between the tropical zodiac (measured from the moving equinox)
// and the sidereal zodiac (fixed to the stars). Sidereal longitude = tropical − ayanamsa.

import * as Astronomy from '../lib/astronomy.js';
import { norm360 } from './math.js';

// Value of each mean ayanamsa at J2000.0 (JD 2451545.0 TT), in degrees.
// MODERN: these are the Swiss Ephemeris constants; the research notes record them
// (delineation_resources_tech.md). Lahiri's official definition is 23°15′00″ (true) on
// 21 March 1956, 0h UT (Indian Calendar Reform Committee, 1955).
export const AYANAMSAS = {
  lahiri: { name: 'Lahiri (Chitrapaksha)', j2000: 23.857092, kind: 'mean',
    note: 'Official in India since 1955. Default.' },
  kp: { name: 'Krishnamurti (KP)', j2000: 23.76024, kind: 'mean',
    note: 'KP Reader I tabulates its own values; about 6′ less than Lahiri.' },
  raman: { name: 'B.V. Raman', j2000: 22.410791, kind: 'mean',
    note: 'Used in B.V. Raman\'s books; about 1°27′ less than Lahiri.' },
  truechitra: { name: 'True Chitra (Spica at 180°)', kind: 'star',
    note: 'Puts the star Spica (Chitra) at exactly 0° Libra on every date.' },
};

/**
 * General precession in longitude since J2000 (IAU 2006, Capitaine et al. 2003), arcseconds.
 * T = Julian centuries of Terrestrial Time from J2000.
 */
export function precessionArcsec(T) {
  return 5028.796195 * T + 1.1054348 * T ** 2 + 0.00007964 * T ** 3 - 0.000023857 * T ** 4;
}

// Spica (α Virginis), J2000 position (Hipparcos). Proper motion is ignored (~4″ per century).
const SPICA_RA_HOURS = 13 + 25 / 60 + 11.5794 / 3600;
const SPICA_DEC = -(11 + 9 / 60 + 40.759 / 3600);
let spicaDefined = false;

/**
 * Returns the ayanamsa for an AstroTime, with the working:
 * { mean, true, dpsi, T, precession, steps }
 * "true" adds nutation in longitude, because the planets are computed against the true
 * equinox of date; subtracting the true ayanamsa gives the same sidereal longitude as
 * subtracting the mean ayanamsa from mean-equinox longitudes.
 */
export function ayanamsa(key, time) {
  const tilt = Astronomy.e_tilt(time);
  const dpsiDeg = tilt.dpsi / 3600;
  const T = time.tt / 36525;
  const def = AYANAMSAS[key];
  if (def.kind === 'mean') {
    const p = precessionArcsec(T);
    const mean = def.j2000 + p / 3600;
    return { key, mean, true: mean + dpsiDeg, dpsi: tilt.dpsi, T, precession: p, def };
  }
  // True Chitra: measure Spica's true tropical longitude and subtract 180°.
  if (!spicaDefined) {
    Astronomy.DefineStar(Astronomy.Body.Star1, SPICA_RA_HOURS, SPICA_DEC, 250);
    spicaDefined = true;
  }
  const vec = Astronomy.GeoVector(Astronomy.Body.Star1, time, true);
  const spicaLon = Astronomy.Ecliptic(vec).elon;
  const tru = norm360(spicaLon - 180);
  return { key, mean: tru - dpsiDeg, true: tru, dpsi: tilt.dpsi, T, spicaLon, def };
}
