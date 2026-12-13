// Steps 3–4: tropical planetary longitudes (true equinox of date, apparent) and the lunar nodes.

import * as Astronomy from '../lib/astronomy.js';
import { norm360, sind, cosd } from './math.js';

const BODY = {
  Su: Astronomy.Body.Sun, Mo: Astronomy.Body.Moon, Ma: Astronomy.Body.Mars,
  Me: Astronomy.Body.Mercury, Ju: Astronomy.Body.Jupiter, Ve: Astronomy.Body.Venus,
  Sa: Astronomy.Body.Saturn,
};

/** Apparent geocentric tropical longitude/latitude, true ecliptic of date. */
export function tropicalPosition(key, time) {
  if (key === 'Su') {
    const s = Astronomy.SunPosition(time);
    return { lon: s.elon, lat: s.elat };
  }
  // GeoVector(..., aberration=true) corrects for light-time and aberration (apparent place).
  // Ecliptic() rotates from the J2000 equator to the true ecliptic of date.
  const vec = key === 'Mo' ? Astronomy.GeoMoon(time) : Astronomy.GeoVector(BODY[key], time, true);
  const e = Astronomy.Ecliptic(vec);
  return { lon: e.elon, lat: e.elat };
}

/**
 * Mean lunar node (Rahu), Meeus, Astronomical Algorithms, eq. 47.7. Degrees, mean equinox of date.
 */
export function meanNode(time) {
  const T = time.tt / 36525;
  return norm360(125.0445479 - 1934.1362891 * T + 0.0020754 * T ** 2 + T ** 3 / 467441 - T ** 4 / 60616000);
}

/**
 * True (osculating) node: where the Moon's instantaneous orbital plane crosses the ecliptic.
 * h = r × v is perpendicular to the orbit; the ascending node lies along (ecliptic pole × h).
 * In ecliptic coordinates h = |h|(sin i sin Ω, −sin i cos Ω, cos i), so Ω = atan2(hx, −hy).
 */
export function trueNode(time) {
  const st = Astronomy.GeoMoonState(time);
  const rot = Astronomy.Rotation_EQJ_ECT(time);
  const r = Astronomy.RotateVector(rot, new Astronomy.Vector(st.x, st.y, st.z, time));
  const v = Astronomy.RotateVector(rot, new Astronomy.Vector(st.vx, st.vy, st.vz, time));
  const hx = r.y * v.z - r.z * v.y;
  const hy = r.z * v.x - r.x * v.z;
  const hz = r.x * v.y - r.y * v.x;
  const lon = norm360(Math.atan2(hx, -hy) * 180 / Math.PI);
  return { lon, h: [hx, hy, hz] };
}

/**
 * All grahas, tropical (true equinox of date), with daily speed from a ±12 h difference.
 * nodeType: 'mean' | 'true'. Returns { Su: {lon, lat, speed, retro}, ..., Ra, Ke }.
 */
export function tropicalAll(utDays, nodeType, dpsiArcsec) {
  const t0 = Astronomy.MakeTime(utDays);
  const tm = Astronomy.MakeTime(utDays - 0.5);
  const tp = Astronomy.MakeTime(utDays + 0.5);
  const out = {};
  for (const k of Object.keys(BODY)) {
    const p = tropicalPosition(k, t0);
    let d = norm360(tropicalPosition(k, tp).lon - tropicalPosition(k, tm).lon);
    if (d > 180) d -= 360;
    out[k] = { lon: p.lon, lat: p.lat, speed: d, retro: d < 0 };
  }
  const nodeAt = (t) => (nodeType === 'true'
    ? trueNode(t).lon
    // Mean node is referred to the mean equinox; add nutation to put it on the same
    // (true-equinox) footing as the planets before the true ayanamsa is subtracted.
    : norm360(meanNode(t) + Astronomy.e_tilt(t).dpsi / 3600));
  const ra = nodeAt(t0);
  let dn = norm360(nodeAt(tp) - nodeAt(tm));
  if (dn > 180) dn -= 360;
  out.Ra = { lon: ra, lat: 0, speed: dn, retro: dn < 0 };
  out.Ke = { lon: norm360(ra + 180), lat: 0, speed: dn, retro: dn < 0 };
  return out;
}

// Exposed for the pipeline display.
export { sind, cosd };
