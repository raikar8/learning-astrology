// The calculation pipeline: turns birth data into a Kundli and records every step,
// so the learning app can show how each number was produced.

import * as Astronomy from '../lib/astronomy.js';
import { localToUtc, julianDay, utcParts, formatOffset } from './time.js';
import { tropicalAll } from './ephemeris.js';
import { ayanamsa, AYANAMSAS } from './ayanamsa.js';
import { angles, sripati, sripatiPlacement, wholeSignHouse } from './houses.js';
import { varga, VARGA_LIST } from './vargas.js';
import { nakshatraOf, dignityOf, signOf, degInSign, naturalNature, functionalNature, vimshottari } from './jyotish.js';
import { PLANETS, PLANET_NAMES, SIGNS } from './constants.js';
import { norm360, dms, fixed } from './math.js';

export const DEFAULT_SETTINGS = {
  ayanamsa: 'lahiri',
  node: 'mean',
  d60: 'sign',
  yearDays: 365.25,
  sunrise: 'hindu',
};

/**
 * input: { name, year, month, day, hour, minute, second, latitude, longitude, tzMode, timeZone, offsetMinutes, place }
 */
export function computeChart(input, settings = DEFAULT_SETTINGS) {
  const steps = [];

  // 1. Local time → UT
  const { utcMs, offsetMinutes, source } = localToUtc(input);
  const u = utcParts(utcMs);
  steps.push({
    id: 'ut', title: '1. Local time → Universal Time (UT)',
    what: 'Astronomy works in Universal Time. Subtract the time-zone offset (including any daylight-saving or wartime change in force on that date) from the clock time.',
    formula: 'UT = local clock time − zone offset',
    rows: [
      ['Clock time entered', `${pad(input.year, 4)}-${pad(input.month)}-${pad(input.day)} ${pad(input.hour)}:${pad(input.minute)}:${pad(input.second || 0)}`],
      ['Zone offset used', `${formatOffset(offsetMinutes)} (${source})`],
      ['Universal Time', `${pad(u.year, 4)}-${pad(u.month)}-${pad(u.day)} ${pad(u.hour)}:${pad(u.minute)}:${pad(Math.floor(u.second))} UT`],
    ],
    note: 'For births before about 1970, check the offset: local mean time and changing official zones were common. You can switch to a manual offset.',
    label: 'STANDARD',
  });

  // 2. Julian Day
  const dayFrac = u.day + (u.hour + u.minute / 60 + u.second / 3600) / 24;
  const jdr = julianDay(u.year, u.month, dayFrac);
  const utDays = (utcMs - Date.UTC(2000, 0, 1, 12)) / 86400000;
  const time = Astronomy.MakeTime(utDays);
  const jdLib = time.ut + 2451545.0;
  const deltaT = (time.tt - time.ut) * 86400;
  steps.push({
    id: 'jd', title: '2. Julian Day (a single continuous day count)',
    what: 'Calendars have months of different lengths and leap years. Astronomers count days continuously from 4713 BCE so time differences are simple subtraction.',
    formula: 'If month ≤ 2: Y = year − 1, M = month + 12. A = floor(Y/100), B = 2 − A + floor(A/4) (Gregorian).\nJD = floor(365.25 (Y + 4716)) + floor(30.6001 (M + 1)) + D + B − 1524.5',
    rows: [
      ['Y, M (after Jan/Feb shift)', `${jdr.Y}, ${jdr.M}`],
      ['A, B', `${jdr.A}, ${jdr.B}${jdr.gregorian ? ' (Gregorian calendar)' : ' (Julian calendar, B = 0)'}`],
      ['D (day + fraction of day)', fixed(dayFrac, 6)],
      ['Julian Day (UT), by formula', fixed(jdr.jd, 6)],
      ['Julian Day (UT), library check', fixed(jdLib, 6)],
      ['T = centuries since J2000 (TT)', fixed(time.tt / 36525, 9)],
      ['ΔT = TT − UT', `${deltaT.toFixed(1)} seconds (Earth's rotation is irregular; planetary theories run on uniform Terrestrial Time)`],
    ],
    note: 'Source: Meeus, Astronomical Algorithms, ch. 7. ΔT model: Espenak & Meeus (inside astronomy-engine).',
    label: 'STANDARD',
  });

  // 3. Nutation and obliquity
  const tilt = Astronomy.e_tilt(time);
  steps.push({
    id: 'tilt', title: '3. Earth\'s axis: obliquity and nutation',
    what: 'The tilt of Earth\'s axis (obliquity ε) sets how the ecliptic sits against the equator; it is needed for the Lagna. Nutation is a small wobble that shifts the equinox by up to ±17″.',
    formula: 'true obliquity ε = mean obliquity + Δε;   true equinox = mean equinox + Δψ',
    rows: [
      ['Mean obliquity', dms(tilt.mobl)],
      ['True obliquity ε', dms(tilt.tobl)],
      ['Nutation in longitude Δψ', `${tilt.dpsi.toFixed(3)}″`],
      ['Nutation in obliquity Δε', `${tilt.deps.toFixed(3)}″`],
    ],
    note: 'Computed by astronomy-engine (IAU 2000B nutation model).',
    label: 'STANDARD',
  });

  // 4. Tropical positions
  const trop = tropicalAll(utDays, settings.node, tilt.dpsi);
  steps.push({
    id: 'trop', title: '4. Tropical planetary positions (true equinox of date)',
    what: 'Where each planet appears along the ecliptic, measured from the moving spring equinox. "Apparent" positions include light-time and aberration, as seen from Earth\'s centre.',
    formula: 'Sun: SunPosition(); Moon: GeoMoon(); planets: GeoVector(aberration = on) → rotated to the true ecliptic of date',
    rows: PLANETS.map((p) => [PLANET_NAMES[p], `${dms(trop[p].lon)}   speed ${trop[p].speed >= 0 ? '+' : ''}${trop[p].speed.toFixed(4)}°/day${trop[p].retro && p !== 'Ra' && p !== 'Ke' ? '  (retrograde)' : ''}`]),
    note: `astronomy-engine (MIT licence): VSOP87 planets, about ±1′ accuracy. Rahu = ${settings.node === 'true' ? 'true (osculating) node: from the Moon\'s position r and velocity v, h = r × v, Ω = atan2(hₓ, −h_y)' : 'mean node: Ω = 125.0445479° − 1934.1362891° T + … (Meeus eq. 47.7), plus Δψ'}. Ketu = Rahu + 180°.`,
    label: 'STANDARD',
  });

  // 5. Ayanamsa
  const ay = ayanamsa(settings.ayanamsa, time);
  steps.push({
    id: 'ayan', title: '5. Ayanamsa: from the tropical to the sidereal zodiac',
    what: 'Jyotish measures longitude from a fixed point among the stars. The equinox drifts west about 50.3″ a year (precession), so the gap — the ayanamsa — grows.',
    formula: ay.def.kind === 'mean'
      ? 'ayanamsa(mean) = value at J2000 + p_A(T),  p_A = 5028.796195″T + 1.1054348″T² + … (IAU 2006 precession)\nayanamsa(true) = mean + Δψ'
      : 'ayanamsa = (true tropical longitude of Spica) − 180°',
    rows: ay.def.kind === 'mean' ? [
      ['System', `${ay.def.name} — ${ay.def.note}`],
      ['Value at J2000.0', dms(ay.def.j2000)],
      ['Precession since J2000, p_A', `${ay.precession.toFixed(3)}″ = ${dms(ay.precession / 3600, { signed: true })}`],
      ['Mean ayanamsa', dms(ay.mean)],
      ['True ayanamsa (+ Δψ)', dms(ay.true)],
    ] : [
      ['System', `${ay.def.name} — ${ay.def.note}`],
      ['Spica true tropical longitude', dms(ay.spicaLon)],
      ['Ayanamsa', dms(ay.true)],
    ],
    note: 'Lahiri was fixed by India\'s Calendar Reform Committee (1955). Constants at J2000 are the Swiss Ephemeris values (MODERN); this app\'s values are checked against Swiss Ephemeris in the test suite.',
    label: ay.def.kind === 'mean' ? 'MODERN' : 'DERIVED',
  });

  // 6. Sidereal positions
  const sid = {};
  for (const p of PLANETS) sid[p] = { ...trop[p], lon: norm360(trop[p].lon - ay.true) };
  steps.push({
    id: 'sid', title: '6. Sidereal (nirayana) positions',
    what: 'Subtract the ayanamsa from each tropical longitude. Then the sign is floor(longitude ÷ 30°) and the degree in the sign is the remainder.',
    formula: 'sidereal = tropical − ayanamsa;  sign = floor(λ / 30°);  degrees in sign = λ − 30° × sign',
    rows: PLANETS.map((p) => [PLANET_NAMES[p], `${dms(trop[p].lon)} − ${dms(ay.true)} = ${dms(sid[p].lon)} → ${SIGNS[signOf(sid[p].lon)]} ${dms(degInSign(sid[p].lon))}`]),
    label: 'DERIVED',
  });

  // 7. Lagna and MC
  const ang = angles(time, input.latitude, input.longitude);
  const ascSid = norm360(ang.asc - ay.true);
  const mcSid = norm360(ang.mc - ay.true);
  steps.push({
    id: 'asc', title: '7. Sidereal time and the Lagna (ascendant)',
    what: 'The Lagna is the point of the ecliptic rising on the eastern horizon. It depends on which part of the sky is overhead (local sidereal time), the latitude, and the obliquity.',
    formula: 'RAMC θ = GAST × 15° + east longitude\nLagna = atan2( cos θ, −(sin θ cos ε + tan φ sin ε) )\nMC = atan2( sin θ, cos θ cos ε )',
    rows: [
      ['Place', `${input.place || 'custom'}: latitude φ = ${input.latitude.toFixed(4)}°, longitude = ${input.longitude.toFixed(4)}° (east +)`],
      ['Greenwich apparent sidereal time (GAST)', `${ang.gast.toFixed(6)} h`],
      ['Local sidereal time (LST)', `${ang.lst.toFixed(6)} h`],
      ['RAMC θ', dms(ang.ramc)],
      ['True obliquity ε', dms(ang.eps)],
      ['Tropical Lagna', dms(ang.asc)],
      ['Tropical MC', dms(ang.mc)],
      ['Sidereal Lagna (− ayanamsa)', `${dms(ascSid)} → ${SIGNS[signOf(ascSid)]} ${dms(degInSign(ascSid))}`],
      ['Sidereal MC', `${dms(mcSid)} → ${SIGNS[signOf(mcSid)]} ${dms(degInSign(mcSid))}`],
    ],
    note: Math.abs(input.latitude) > 66 ? 'Warning: above about 66° latitude some ecliptic degrees never rise, and the Lagna formula becomes unreliable.' : 'Sidereal time: astronomy-engine (includes the equation of the equinoxes).',
    label: 'STANDARD',
  });

  // 8. Houses
  const lagnaSign = signOf(ascSid);
  const sp = sripati(ascSid, mcSid);
  steps.push({
    id: 'houses', title: '8. Houses: whole-sign (rashi) and Sripati (bhava chalit)',
    what: 'Whole-sign: the Lagna sign is house 1, the next sign house 2, and so on — this carries lordship. Sripati: house mid-points (madhya) start from the Lagna and MC and trisect each quadrant; junctions (sandhi) lie halfway between mid-points.',
    formula: 'whole-sign house = ((planet sign − Lagna sign) mod 12) + 1\nSripati madhya: 1 = Lagna, 4 = IC, 7 = Desc, 10 = MC; 2, 3 = Lagna + q/3, + 2q/3 (q = arc Lagna→IC); and so on',
    rows: Array.from({ length: 12 }, (_, i) => i + 1).map((h) => [`Bhava ${h}`,
      `whole-sign: ${SIGNS[(lagnaSign + h - 1) % 12]};  Sripati madhya ${dms(sp.madhya[h])} (${SIGNS[signOf(sp.madhya[h])]} ${dms(degInSign(sp.madhya[h]))}), sandhi ${dms(sp.sandhi[h])}`]),
    note: 'Phaladeepika 15.13–14: a planet at the madhya gives full effect, at the sandhi none, in proportion between. Placidus (for KP) comes with the KP module.',
    label: 'CLASSICAL',
  });

  // Build the per-point records.
  const elongation = norm360(sid.Mo.lon - sid.Su.lon);
  const sameSign = {};
  for (const p of PLANETS) sameSign[p] = PLANETS.filter((q) => signOf(sid[q].lon) === signOf(sid[p].lon));
  const ctx = { elongation, sameSign };
  const points = {};
  const all = [['As', { lon: ascSid, speed: 0, retro: false }], ...PLANETS.map((p) => [p, sid[p]])];
  for (const [key, val] of all) {
    const vargas = {};
    for (const N of VARGA_LIST) vargas[N] = varga(N, val.lon, { d60: settings.d60 });
    points[key] = {
      key, name: PLANET_NAMES[key], lon: val.lon, tropical: key === 'As' ? ang.asc : trop[key].lon,
      lat: key === 'As' ? 0 : (trop[key].lat || 0),
      sign: signOf(val.lon), deg: degInSign(val.lon), speed: val.speed, retro: key !== 'Ra' && key !== 'Ke' && val.retro,
      house: wholeSignHouse(lagnaSign, signOf(val.lon)),
      chalit: sripatiPlacement(val.lon, sp),
      nak: nakshatraOf(val.lon),
      dignity: key === 'As' ? { label: '—', note: '' } : dignityOf(key, val.lon),
      natural: key === 'As' ? null : naturalNature(key, ctx),
      functional: key === 'As' ? null : functionalNature(key, lagnaSign),
      vargas,
      vargottama: vargas[1].sign === vargas[9].sign,
    };
  }

  // Lagna speed (degrees per minute of clock time) for the birth-time sensitivity panel.
  const ascAt = (dtMin) => {
    const t = Astronomy.MakeTime(utDays + dtMin / 1440);
    const a = angles(t, input.latitude, input.longitude).asc;
    return norm360(a - ayanamsa(settings.ayanamsa, t).true);
  };
  let dAsc = norm360(ascAt(2) - ascAt(-2));
  if (dAsc > 180) dAsc -= 360;
  const ascSpeedPerMin = dAsc / 4;

  const dasha = vimshottari(sid.Mo.lon, utcMs, settings.yearDays);

  return {
    input, settings, utcMs, offsetMinutes, jd: jdr.jd, jdLib, deltaT, time: { ut: time.ut, tt: time.tt },
    ayanamsa: ay, angles: ang, ascSid, mcSid, lagnaSign, sripati: sp,
    utDays,
    points, steps, elongation, ascSpeedPerMin, dasha,
  };
}

function pad(n, w = 2) { return String(n).padStart(w, '0'); }

export { AYANAMSAS };
