// Krishnamurti Paddhati (KP): a 20th-century stellar system by Prof. K.S. Krishnamurti.
// MODERN, and a different method from Parashara: KP houses start at Placidus cusps, and every
// judgement goes through star lords and sub lords. Nothing here is mixed into the Parashari tabs.
//
// Every rule is taken from K.S. Krishnamurti's own KP Readers I–VI, read in the archive.org
// item "kp-readers" (OCR text of the printed Readers). Page numbers are the printed page
// markers found in that OCR text; check them against a printed copy before quoting.

import * as Astronomy from '../lib/astronomy.js';
import { tropicalAll } from './ephemeris.js';
import { ayanamsa } from './ayanamsa.js';
import { vimshottari } from './jyotish.js';
import { pratyantars } from './timing.js';
import { PLANETS, PLANET_NAMES, DASHA_ORDER, DASHA_YEARS, SIGN_LORDS, NAKSHATRAS } from './constants.js';
const N = (p) => PLANET_NAMES[p];
const names = (arr) => arr.map(N).join(', ');
import { norm360 } from './math.js';

const d2r = Math.PI / 180;
const sin = (x) => Math.sin(x * d2r), cos = (x) => Math.cos(x * d2r), tan = (x) => Math.tan(x * d2r);
const asin = (x) => Math.asin(Math.max(-1, Math.min(1, x))) / d2r;
const atan2 = (y, x) => norm360(Math.atan2(y, x) / d2r);
const NAK = 40 / 3;   // 13°20′

export const KP_LABEL = 'MODERN: K.S. Krishnamurti';
export const KP_SOURCE = 'K.S. Krishnamurti, KP Readers I–VI (archive.org item "kp-readers", OCR of the printed Readers)';

/** Where each KP rule comes from. Page = the printed page marker in the OCR text. */
export const KP_REF = {
  subs: 'Reader VI (Horary Astrology), p. 77: each star is divided among the nine planets in proportion to their Vimshottari years, the first sub going to the star\'s own lord and the rest following in dasha order. Reader I (preface) says the same.',
  subs249: 'Reader VI, p. 77: 27 × 9 = 243 subs, but subs that straddle a sign boundary count twice (different sign lord), giving 249.',
  subsub: 'Reader VI, p. 138: "in that sub in a sub sub" — the sub is divided again the same way.',
  placidus: 'Reader I (Casting the Horoscope), pp. 128–129: cusps are taken from Raphael\'s Tables of Houses (the Placidus "semi-arc" system named on an earlier page of Reader I); each cusp is the beginning of its house.',
  ayan: 'Reader I and Reader VI, p. 128: use the Krishnamurti ayanamsa only.',
  starSub: 'Reader III (Predictive Stellar Astrology), introduction: the star lord shows the matter; the sub lord decides whether it is favourable. Repeated in Reader III, p. 486.',
  sigOrder: 'Reader VI, pp. 197, 245 and 247; Reader VI, p. 276: significators, strongest first — (1) planets in the star of an occupant, (2) occupants, (3) planets in the star of the house lord, (4) the house lord. A planet in the star of a planet is stronger than that planet itself; an occupant is stronger than the lord (p. 245).',
  lord: 'Reader VI, p. 276: the lord of a house is the owner of the sign in which its cusp lies.',
  sig5: 'Reader VI, pp. 197 and 247 add (5) planets conjoined with or aspected by the significators, but give no orb or aspect list there, so the app does not compute level 5.',
  nodes: 'Reader VI, p. 276: a node gives first the results of planets conjoined with it, then of its star lord, then of planets aspecting it, last of its sign lord. Reader II (Fundamental Principles), p. 462: Rahu and Ketu are agents of their sign lord, star lord and sub lord.',
  career: 'Reader VI, p. 276: for employment take houses 2 (bank position), 6 (daily service) and 10 (profession). Reader III, p. 149: "Service: take houses 2, 6 and 10."',
  marriage: 'Reader VI, pp. 244–247: houses 2 (family), 7 (partner) and 11 (permanent tie) denote marriage; first ask whether marriage is promised from the sub lord of the 7th cusp.',
  marriageDeny: 'Reader IV (Marriage, Married Life, Children), pp. 105–106: marriage is denied when the 7th-cusp sub lord is connected with houses printed as "4, 6 and 10"; the same page reasons that these are the 12th from 2, 7 and 11, which would be 1, 6 and 10.',
  travel: 'Reader VI, pp. 267–268: houses 3, 9 and 12 for going overseas; judge the sub lord of the 12th cusp to see whether one goes at all — when its star lord and sub lord are both connected with the 12th, life in a foreign place is indicated.',
  travelFar: 'Reader VI, p. 239: 3 and 12 show leaving home for a nearby place; 9 and 12 show life in a far-off place.',
  study: 'Reader III, pp. 264–265: the 4th house shows whether one studies at all; education succeeds when the lords of 4 and 9 are in the sub of a significator of 11; it ends in the periods of significators of 3, 5 or 8; Mars, Mercury and Jupiter connected with 4, 9 and 11 promise success in competitive examinations.',
  timing: 'Reader VI, p. 276: all significators of the houses give those results in their periods; which comes first is chosen with the ruling planets. Reader III, p. 149 and Reader IV, p. 198 time events by the dasha, bhukti and antara of significators.',
  ruling: 'Reader VI, p. 125: ruling planets at the moment of judgement are the lords of (1) the weekday, (2) the Moon\'s star, (3) the Moon\'s sign, (4) the rising sign and (5) the rising star.',
};

// ---------- the 249 subs ----------

let SUB_TABLE = null;
/** Every sign/star/sub division of the zodiac: { start, end, signLord, starLord, subLord, star }. */
export function subTable() {
  if (SUB_TABLE) return SUB_TABLE;
  const rows = [];
  for (let s = 0; s < 27; s++) {
    const starLord = DASHA_ORDER[s % 9];
    let a = s * NAK;
    const i0 = DASHA_ORDER.indexOf(starLord);
    for (let j = 0; j < 9; j++) {
      const subLord = DASHA_ORDER[(i0 + j) % 9];
      const b = a + NAK * DASHA_YEARS[subLord] / 120;
      // split where a sign boundary falls inside this sub
      const cut = Math.floor(a / 30 + 1e-9) * 30 + 30;
      const parts = cut < b - 1e-9 ? [[a, cut], [cut, b]] : [[a, b]];
      for (const [x, y] of parts) rows.push({ start: x, end: y, signLord: SIGN_LORDS[Math.floor(x / 30 + 1e-9) % 12], star: s, starLord, subLord });
      a = b;
    }
  }
  SUB_TABLE = rows;
  return rows;
}

/** Sign lord, star lord, sub lord and sub-sub lord of a sidereal longitude. */
export function kpLords(lon) {
  const l = norm360(lon);
  const s = Math.min(26, Math.floor(l / NAK));
  const starLord = DASHA_ORDER[s % 9];
  let a = s * NAK, i0 = DASHA_ORDER.indexOf(starLord);
  let subLord = starLord, subStart = a, subLen = NAK;
  for (let j = 0; j < 9; j++) {
    const p = DASHA_ORDER[(i0 + j) % 9];
    const w = NAK * DASHA_YEARS[p] / 120;
    if (l < a + w || j === 8) { subLord = p; subStart = a; subLen = w; break; }
    a += w;
  }
  // the sub divided again in the same proportions, starting from the sub lord
  let b = subStart, k0 = DASHA_ORDER.indexOf(subLord), subSub = subLord;
  for (let j = 0; j < 9; j++) {
    const p = DASHA_ORDER[(k0 + j) % 9];
    const w = subLen * DASHA_YEARS[p] / 120;
    if (l < b + w || j === 8) { subSub = p; break; }
    b += w;
  }
  return { sign: Math.floor(l / 30), signLord: SIGN_LORDS[Math.floor(l / 30)], star: s, starName: NAKSHATRAS[s], starLord, subLord, subSub, subStart, subEnd: subStart + subLen };
}

// ---------- Placidus ----------

/**
 * Placidus cusps (tropical) from RAMC, obliquity and latitude. A cusp's right ascension sits a
 * fixed fraction of its own semi-arc from the meridian: houses 11, 12 at 1/3, 2/3 of the
 * diurnal semi-arc east of the MC; houses 2, 3 at 2/3, 1/3 of the nocturnal semi-arc before
 * the IC. Solved by iteration, because the semi-arc depends on the cusp's own declination.
 */
export function placidus(ramc, eps, lat) {
  const lonFromRA = (ra) => atan2(sin(ra), cos(ra) * cos(eps));
  const decOf = (lon) => asin(sin(eps) * sin(lon));
  const ad = (dec) => asin(tan(lat) * tan(dec));    // ascensional difference
  const solve = (raOf) => {
    let ra = raOf(0), lon = 0;
    for (let i = 0; i < 100; i++) {
      lon = lonFromRA(ra);
      const nra = raOf(ad(decOf(lon)));
      if (Math.abs(((nra - ra + 540) % 360) - 180) < 1e-10) { ra = nra; break; }
      ra = nra;
    }
    return lonFromRA(ra);
  };
  const c = {};
  c[10] = lonFromRA(ramc);
  c[11] = solve((A) => ramc + (90 + A) / 3);
  c[12] = solve((A) => ramc + 2 * (90 + A) / 3);
  c[1] = atan2(cos(ramc), -(sin(ramc) * cos(eps) + tan(lat) * sin(eps)));
  c[2] = solve((A) => ramc + 180 - 2 * (90 - A) / 3);
  c[3] = solve((A) => ramc + 180 - (90 - A) / 3);
  for (const h of [4, 5, 6, 7, 8, 9]) c[h] = norm360(c[h <= 6 ? h + 6 : h - 6] + 180);
  return c;
}

/** Which house a longitude falls in, with each cusp the start of its house. */
export function houseOfLon(lon, cusps) {
  const l = norm360(lon);
  for (let h = 1; h <= 12; h++) {
    const a = cusps[h], b = cusps[h === 12 ? 1 : h + 1];
    const span = norm360(b - a);
    if (norm360(l - a) < span) return h;
  }
  return 1;
}

// ---------- the KP chart ----------

const J2000_MS = Date.UTC(2000, 0, 1, 12);

function kpPositions(utMs, node) {
  const utDays = (utMs - J2000_MS) / 86400000;
  const time = Astronomy.MakeTime(utDays);
  const tilt = Astronomy.e_tilt(time);
  const trop = tropicalAll(utDays, node, tilt.dpsi);
  const ay = ayanamsa('kp', time);
  return { time, tilt, trop, ay };
}

/** Build the KP chart from a Parashari chart object (only its time and place are used). */
export function kpChart(c) {
  const { time, tilt, trop, ay } = kpPositions(c.utcMs, c.settings.node);
  const lat = c.input.latitude, lon = c.input.longitude;
  const ramc = norm360(Astronomy.SiderealTime(time) * 15 + lon);
  const tropCusps = placidus(ramc, tilt.tobl, lat);
  const cusps = {};
  for (let h = 1; h <= 12; h++) cusps[h] = norm360(tropCusps[h] - ay.true);
  const planets = {};
  for (const p of PLANETS) {
    const l = norm360(trop[p].lon - ay.true);
    planets[p] = { lon: l, retro: p !== 'Ra' && p !== 'Ke' && trop[p].retro, house: houseOfLon(l, cusps), ...kpLords(l) };
  }
  const cuspLords = {};
  for (let h = 1; h <= 12; h++) cuspLords[h] = kpLords(cusps[h]);
  const sig = significators(planets, cuspLords);
  const dasha = vimshottari(planets.Mo.lon, c.utcMs, c.settings.yearDays);
  return {
    ayanamsa: ay.true, ramc, eps: tilt.tobl, lat, tropCusps, cusps, cuspLords, planets, sig, dasha,
    highLat: Math.abs(lat) > 60,
  };
}

/**
 * Significators of every house at the four levels (Reader VI, pp. 197, 245–247, 276).
 * Returns { byHouse: {h: {L1, L2, L3, L4}}, byPlanet: {p: {L1:[h], L2:[h], L3:[h], L4:[h], all:[h]}} }.
 * byPlanet[p].L1 lists houses where p is in the star of an occupant, and so on.
 */
export function significators(planets, cuspLords) {
  const occ = {};
  for (let h = 1; h <= 12; h++) occ[h] = PLANETS.filter((p) => planets[p].house === h);
  const inStarOf = (q) => PLANETS.filter((p) => planets[p].starLord === q);
  const byHouse = {};
  for (let h = 1; h <= 12; h++) {
    const lord = cuspLords[h].signLord;
    byHouse[h] = {
      L1: [...new Set(occ[h].flatMap(inStarOf))],
      L2: occ[h],
      L3: inStarOf(lord),
      L4: [lord],
    };
  }
  const byPlanet = {};
  for (const p of PLANETS) {
    const r = { L1: [], L2: [], L3: [], L4: [] };
    for (let h = 1; h <= 12; h++) for (const L of ['L1', 'L2', 'L3', 'L4']) if (byHouse[h][L].includes(p)) r[L].push(h);
    r.all = [...new Set([...r.L1, ...r.L2, ...r.L3, ...r.L4])].sort((a, b) => a - b);
    byPlanet[p] = r;
  }
  // Nodes as agents (Reader VI p. 276; Reader II p. 462): also the houses their star lord and sign lord signify.
  for (const n of ['Ra', 'Ke']) {
    const sl = planets[n].starLord, gl = planets[n].signLord;
    byPlanet[n].agentOf = { starLord: sl, signLord: gl, houses: [...new Set([...byPlanet[sl].all, ...byPlanet[gl].all])].sort((a, b) => a - b) };
  }
  return { byHouse, byPlanet, occ };
}

/** All houses a planet signifies, including (for a node) those it carries as agent. */
export function housesOf(k, p) {
  const b = k.sig.byPlanet[p];
  return [...new Set([...b.all, ...(b.agentOf?.houses || [])])].sort((a, c) => a - c);
}

// ---------- the four life areas ----------

export const KP_AREAS = {
  career: { name: 'Career (service)', houses: [2, 6, 10], cusp: 10, ref: 'career' },
  study: { name: 'Study', houses: [4, 9, 11], cusp: 4, ref: 'study' },
  travel: { name: 'Travel and foreign residence', houses: [3, 9, 12], cusp: 12, ref: 'travel' },
  marriage: { name: 'Marriage', houses: [2, 7, 11], cusp: 7, ref: 'marriage' },
};

/** Connection of a planet to a set of houses, at each level. */
function link(k, p, houses) {
  const b = k.sig.byPlanet[p];
  const hit = (arr) => arr.filter((h) => houses.includes(h));
  return { L1: hit(b.L1), L2: hit(b.L2), L3: hit(b.L3), L4: hit(b.L4), agent: hit(b.agentOf?.houses || []), any: hit(housesOf(k, p)) };
}

/**
 * KP reading of one area: the area's houses and their significators, the cuspal sub lord and
 * what it is connected to, and the area-specific tests the Readers give. Facts only.
 */
export function kpArea(k, area) {
  const A = KP_AREAS[area];
  const sigs = {};
  for (const h of A.houses) sigs[h] = k.sig.byHouse[h];
  const strength = PLANETS.map((p) => ({ p, ...link(k, p, A.houses) }))
    .filter((r) => r.any.length)
    .map((r) => ({ ...r, best: r.L1.length ? 1 : r.L2.length ? 2 : r.L3.length ? 3 : r.L4.length ? 4 : 5 }))
    .sort((a, b) => a.best - b.best || b.any.length - a.any.length);
  const cl = k.cuspLords[A.cusp];
  const sub = cl.subLord;
  const subSig = housesOf(k, sub);
  const subStar = k.planets[sub].starLord;
  const subStarSig = housesOf(k, subStar);
  const tests = [];
  if (area === 'marriage') {
    tests.push({
      id: 'promise', title: '7th-cusp sub lord signifies 2, 7 or 11', ref: 'marriage',
      met: subSig.some((h) => [2, 7, 11].includes(h)),
      detail: `7th cusp sub lord ${N(sub)} signifies houses ${subSig.join(', ') || 'none'}.`,
    });
    const denyStarSig = subStarSig;
    tests.push({
      id: 'deny-printed', title: 'Denial, as printed: 7th-cusp sub lord in the star of a significator of 4, 6, 10', ref: 'marriageDeny', against: true,
      met: denyStarSig.some((h) => [4, 6, 10].includes(h)) && !denyStarSig.some((h) => [2, 7, 11].includes(h)),
      detail: `Its star lord ${N(subStar)} signifies ${subStarSig.join(', ') || 'none'}. Shown as met only when the star lord touches 4, 6 or 10 and none of 2, 7, 11 (the Reader does not say how mixed cases go; this split is the app\'s).`,
      label: 'DERIVED',
    });
    tests.push({
      id: 'deny-12th', title: 'Denial, by the Reader\'s own reasoning: 12th from 2, 7, 11 = houses 1, 6, 10', ref: 'marriageDeny', against: true,
      met: denyStarSig.some((h) => [1, 6, 10].includes(h)) && !denyStarSig.some((h) => [2, 7, 11].includes(h)),
      detail: `Same test with houses 1, 6, 10. ${N(subStar)} signifies ${subStarSig.join(', ') || 'none'}.`,
      label: 'DERIVED',
    });
  }
  if (area === 'travel') {
    const sl = k.cuspLords[12].starLord;
    tests.push({
      id: 'abroad', title: '12th-cusp star lord and sub lord both connected with the 12th', ref: 'travel',
      met: housesOf(k, sl).includes(12) && subSig.includes(12),
      detail: `12th cusp: star lord ${N(sl)} signifies ${housesOf(k, sl).join(', ') || 'none'}; sub lord ${N(sub)} signifies ${subSig.join(', ') || 'none'}.`,
    });
    const any = (hs) => PLANETS.some((p) => hs.every((h) => housesOf(k, p).includes(h)));
    tests.push({ id: 'near', title: 'Some planet signifies both 3 and 12 (move to a nearby place)', ref: 'travelFar', met: any([3, 12]), detail: names(PLANETS.filter((p) => [3, 12].every((h) => housesOf(k, p).includes(h)))) || 'none' });
    tests.push({ id: 'far', title: 'Some planet signifies both 9 and 12 (life far away)', ref: 'travelFar', met: any([9, 12]), detail: names(PLANETS.filter((p) => [9, 12].every((h) => housesOf(k, p).includes(h)))) || 'none' });
  }
  if (area === 'study') {
    const sig11 = PLANETS.filter((p) => housesOf(k, p).includes(11));
    const l4 = k.cuspLords[4].signLord, l9 = k.cuspLords[9].signLord;
    const sub4 = k.planets[l4].subLord, sub9 = k.planets[l9].subLord;
    tests.push({
      id: 'success', title: 'Lords of 4 and 9 in the sub of a significator of 11', ref: 'study',
      met: sig11.includes(sub4) && sig11.includes(sub9),
      detail: `Lord of 4 ${N(l4)} is in the sub of ${N(sub4)}; lord of 9 ${N(l9)} is in the sub of ${N(sub9)}. Significators of 11: ${names(sig11) || 'none'}.`,
    });
    const breakers = PLANETS.filter((p) => housesOf(k, p).some((h) => [3, 5, 8].includes(h)));
    tests.push({ id: 'ends', title: 'Significators of 3, 5 or 8 (education ends in their periods)', ref: 'study', against: true, met: breakers.length > 0, detail: names(breakers) || 'none', info: true });
    const exam = ['Ma', 'Me', 'Ju'].filter((p) => housesOf(k, p).some((h) => [4, 9, 11].includes(h)));
    tests.push({ id: 'exam', title: 'Mars, Mercury or Jupiter connected with 4, 9, 11 (competitive examinations)', ref: 'study', met: exam.length > 0, detail: names(exam) || 'none' });
  }
  if (area === 'career') {
    tests.push({
      id: 'sub10', title: '10th-cusp sub lord signifies 2, 6 or 10', ref: 'starSub',
      met: subSig.some((h) => [2, 6, 10].includes(h)),
      detail: `10th cusp sub lord ${N(sub)} signifies ${subSig.join(', ') || 'none'}. The Readers judge each matter's cusp by its sub lord (Reader III, introduction); applying it to the 10th for service is the app\'s.`,
      label: 'DERIVED',
    });
  }
  return { area, ...A, sigs, strength, cusp: { h: A.cusp, ...cl, subSig, subStar, subStarSig }, tests };
}

// ---------- timing ----------

/** KP periods (dasha, bhukti, antara) running on a date, and what each lord signifies for the area. */
export function kpTimingAt(k, area, ms) {
  const md = k.dasha.periods.find((p) => ms >= p.start && ms < p.end);
  if (!md) return null;
  const ad = md.antar.find((a) => ms >= a.start && ms < a.end);
  const pd = pratyantars(md.lord, ad).find((x) => ms >= x.start && ms < x.end);
  const hs = KP_AREAS[area].houses;
  const row = (lvl, x) => ({ level: lvl, lord: x.lord, start: x.start, end: x.end, ...link(k, x.lord, hs) });
  return [row('Dasha', md), row('Bhukti', ad), row('Antara', pd)];
}

/**
 * Windows across a life when the dasha lord AND the bhukti lord both signify one of the area's
 * houses. The "both lords" condition is the app's summary of the Readers' worked examples,
 * which time events in the joint period of significators (Reader IV p. 198; Reader VI p. 276).
 */
export function kpWindows(k, area, fromMs, toMs) {
  const hs = KP_AREAS[area].houses;
  const sig = (p) => housesOf(k, p).some((h) => hs.includes(h));
  const out = [];
  for (const md of k.dasha.periods) {
    if (md.end < fromMs || md.start > toMs) continue;
    for (const ad of md.antar) {
      if (ad.end < fromMs || ad.start > toMs) continue;
      if (sig(md.lord) && sig(ad.lord)) out.push({ md: md.lord, ad: ad.lord, start: Math.max(ad.start, fromMs), end: Math.min(ad.end, toMs) });
    }
  }
  return out;
}

// ---------- ruling planets ----------

const WEEKDAY_LORD = ['Su', 'Mo', 'Ma', 'Me', 'Ju', 'Ve', 'Sa'];

/**
 * Ruling planets at a moment and place (Reader VI, p. 125). The weekday is the civil weekday at
 * the place's offset; the Reader's example does not say whether the day starts at sunrise.
 */
export function rulingPlanets(utMs, latitude, longitude, offsetMinutes, node = 'mean') {
  const { time, tilt, trop, ay } = kpPositions(utMs, node);
  const ramc = norm360(Astronomy.SiderealTime(time) * 15 + longitude);
  const asc = norm360(placidus(ramc, tilt.tobl, latitude)[1] - ay.true);
  const moon = norm360(trop.Mo.lon - ay.true);
  const local = new Date(utMs + offsetMinutes * 60000);
  const day = WEEKDAY_LORD[local.getUTCDay()];
  const ml = kpLords(moon), al = kpLords(asc);
  const list = [
    { what: 'Weekday lord', p: day },
    { what: 'Moon\'s star lord', p: ml.starLord },
    { what: 'Moon\'s sign lord', p: ml.signLord },
    { what: 'Rising sign lord', p: al.signLord },
    { what: 'Rising star lord', p: al.starLord },
  ];
  return { list, set: [...new Set(list.map((x) => x.p))], asc, moon };
}

/**
 * Weekly open/closed series for the Rule tests tab: for each week, does the KP bhukti lord signify
 * the area's houses; do the dasha and bhukti lords both; do dasha, bhukti and antara lords all.
 */
export function kpSeries(k, area, from, step, n) {
  const hs = KP_AREAS[area].houses;
  const sigMemo = {};
  const sig = (p) => (sigMemo[p] ??= housesOf(k, p).some((h) => hs.includes(h)));
  const bh = new Uint8Array(n), both = new Uint8Array(n), all3 = new Uint8Array(n);
  let mi = 0, adKey = null, pds = null;
  const P = k.dasha.periods;
  for (let i = 0; i < n; i++) {
    const t = from + i * step;
    while (mi < P.length && P[mi].end <= t) mi++;
    if (mi >= P.length || t < P[mi].start) continue;
    const md = P[mi];
    const ad = md.antar.find((a) => t >= a.start && t < a.end);
    if (!ad) continue;
    if (adKey !== ad) { adKey = ad; pds = pratyantars(md.lord, ad); }
    const pd = pds.find((x) => t >= x.start && t < x.end);
    const a = sig(md.lord), b = sig(ad.lord), c = pd ? sig(pd.lord) : false;
    bh[i] = b ? 1 : 0; both[i] = a && b ? 1 : 0; all3[i] = a && b && c ? 1 : 0;
  }
  return { bh, both, all3 };
}
