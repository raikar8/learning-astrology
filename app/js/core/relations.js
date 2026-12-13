// Planetary relationships: aspects (drishti), friendships (maitri), combustion (asta) and
// planetary war (graha yuddha). Every rule carries its source; see research notes
// foundations_vargas_strength.md §4–6.

import { PLANETS, PLANET_NAMES, SIGNS, SIGN_LORDS, DEEP_EXALTATION } from './constants.js';
import { norm360 } from './math.js';

/** Count houses from sign a to sign b, inclusive (the 1st from a sign is the sign itself). */
export const houseFrom = (a, b) => ((b - a + 12) % 12) + 1;

export const KENDRA = [1, 4, 7, 10];
export const TRIKONA = [1, 5, 9];
export const DUSTHANA = [6, 8, 12];
export const UPACHAYA = [3, 6, 10, 11];

export const exaltSign = (p) => (DEEP_EXALTATION[p] ? DEEP_EXALTATION[p][0] : null);
export const debilSign = (p) => (DEEP_EXALTATION[p] ? (DEEP_EXALTATION[p][0] + 6) % 12 : null);
export const ownSigns = (p) => SIGN_LORDS.map((l, s) => (l === p ? s : -1)).filter((s) => s >= 0);

// ---------------------------------------------------------------------------------------
// Graha drishti. BPHS (Santhanam) 26.2–5: aspects on the 3rd/10th, 5th/9th, 4th/8th and 7th
// rise in quarters (¼, ½, ¾, full); all planets aspect the 7th fully; Saturn, Jupiter and
// Mars have full special aspects on 3/10, 5/9 and 4/8.
// ---------------------------------------------------------------------------------------
export const ASPECT_SOURCE = 'BPHS (Santhanam) 26.2–5';
const BASE_ASPECT = { 3: 0.25, 4: 0.75, 5: 0.5, 7: 1, 8: 0.75, 9: 0.5, 10: 0.25 };
const SPECIAL = { Ma: [4, 8], Ju: [5, 9], Sa: [3, 10] };

/**
 * Fraction of full aspect that planet p (in sign fromSign) casts on sign toSign.
 * Nodes: BPHS gives no node aspect list. nodeMode 'seventh' shows only the 7th (the minimum
 * every planet has); '579' adds the modern 5th/9th convention. Both are labelled in the UI.
 */
export function aspectFraction(p, fromSign, toSign, nodeMode = 'seventh') {
  const n = houseFrom(fromSign, toSign);
  if (p === 'Ra' || p === 'Ke') {
    if (n === 7) return 1;
    if (nodeMode === '579' && (n === 5 || n === 9)) return 1;
    return 0;
  }
  if (SPECIAL[p] && SPECIAL[p].includes(n)) return 1;
  return BASE_ASPECT[n] || 0;
}

/** Why an aspect has its strength, as a sentence. */
export function aspectWhy(p, fromSign, toSign, nodeMode = 'seventh') {
  const n = houseFrom(fromSign, toSign);
  const f = aspectFraction(p, fromSign, toSign, nodeMode);
  const name = PLANET_NAMES[p];
  if (!f) return `${SIGNS[toSign]} is the ${ordinal(n)} from ${name}: no aspect.`;
  if (p === 'Ra' || p === 'Ke') {
    return n === 7
      ? `${SIGNS[toSign]} is the 7th from ${name}. BPHS lists no node aspects; the 7th is shown as the minimum every planet has.`
      : `${SIGNS[toSign]} is the ${ordinal(n)} from ${name}: a modern convention (5th/9th node aspects), no BPHS verse.`;
  }
  if (SPECIAL[p] && SPECIAL[p].includes(n)) return `${SIGNS[toSign]} is the ${ordinal(n)} from ${name}: ${name}'s special full aspect (${ASPECT_SOURCE}).`;
  if (n === 7) return `${SIGNS[toSign]} is the 7th from ${name}: every planet aspects the 7th fully (${ASPECT_SOURCE}).`;
  return `${SIGNS[toSign]} is the ${ordinal(n)} from ${name}: ${fraction(f)} aspect (${ASPECT_SOURCE}).`;
}

/**
 * Exact aspect strength in virupas (60 = full). BPHS (Santhanam) 26.6–8 with Santhanam's
 * simplified rules. theta = longitude(aspected) − longitude(aspector).
 */
export function aspectVirupa(p, theta) {
  const t = norm360(theta);
  let v;
  if (t >= 30 && t < 60) v = (t - 30) / 2;
  else if (t >= 60 && t < 90) v = t - 60 + 15;
  else if (t >= 90 && t < 120) v = (120 - t) / 2 + 30;
  else if (t >= 120 && t < 150) v = 150 - t;
  else if (t >= 150 && t < 180) v = 2 * (t - 150);
  else if (t >= 180 && t < 300) v = (300 - t) / 2;
  else v = 0;
  if (p === 'Ma' && ((t >= 90 && t < 120) || (t >= 210 && t < 240))) v += 15;
  if (p === 'Ju' && ((t >= 120 && t < 150) || (t >= 240 && t < 270))) v += 30;
  if (p === 'Sa' && ((t >= 60 && t < 90) || (t >= 270 && t < 300))) v += 45;
  return Math.min(v, 60);
}

// Rashi drishti. BPHS (Santhanam) 8.1–3: movable signs aspect the fixed signs except the
// adjacent one; fixed signs aspect the movable signs except the adjacent one; dual signs
// aspect the other dual signs. A planet aspects as its sign does. Used mainly in Jaimini.
export const RASHI_ASPECT_SOURCE = 'BPHS (Santhanam) 8.1–3';
export function rashiAspects(a, b) {
  if (a === b) return false;
  const qa = a % 3; const qb = b % 3; // 0 movable, 1 fixed, 2 dual
  if (qa === 0) return qb === 1 && b !== (a + 1) % 12;
  if (qa === 1) return qb === 0 && b !== (a + 11) % 12;
  return qb === 2;
}

// ---------------------------------------------------------------------------------------
// Friendship. Natural: Santhanam's table under BPHS 3.55 (1 friend, 0 neutral, −1 enemy).
// Temporal: BPHS 3.56 (2nd, 3rd, 4th, 10th, 11th, 12th from each other = friends).
// Compound: BPHS 3.57–58.
// ---------------------------------------------------------------------------------------
export const NATURAL_REL = {
  Su: { Mo: 1, Ma: 1, Ju: 1, Me: 0, Ve: -1, Sa: -1 },
  Mo: { Su: 1, Me: 1, Ma: 0, Ju: 0, Ve: 0, Sa: 0 },
  Ma: { Su: 1, Mo: 1, Ju: 1, Ve: 0, Sa: 0, Me: -1 },
  Me: { Su: 1, Ve: 1, Ma: 0, Ju: 0, Sa: 0, Mo: -1 },
  Ju: { Su: 1, Mo: 1, Ma: 1, Sa: 0, Me: -1, Ve: -1 },
  Ve: { Me: 1, Sa: 1, Ma: 0, Ju: 0, Su: -1, Mo: -1 },
  Sa: { Me: 1, Ve: 1, Ju: 0, Su: -1, Mo: -1, Ma: -1 },
  // Santhanam's commentary only (no verse found): label as such in the UI.
  Ra: { Ju: 1, Ve: 1, Sa: 1, Me: 0, Su: -1, Mo: -1, Ma: -1 },
  Ke: { Ma: 1, Ve: 1, Sa: 1, Me: 0, Ju: 0, Su: -1, Mo: -1 },
};
const COMPOUND_NAMES = { 2: 'Adhimitra (great friend)', 1: 'Mitra (friend)', 0: 'Sama (neutral)', '-1': 'Shatru (enemy)', '-2': 'Adhishatru (great enemy)' };

export function relationship(p, q, signs) {
  const nat = NATURAL_REL[p]?.[q];
  if (nat === undefined) return null;
  const n = houseFrom(signs[p], signs[q]);
  const temp = [2, 3, 4, 10, 11, 12].includes(n) ? 1 : -1;
  const total = nat + temp;
  const natName = nat === 1 ? 'friend' : nat === 0 ? 'neutral' : 'enemy';
  return {
    natural: nat, temporal: temp, compound: total, name: COMPOUND_NAMES[total],
    why: `Natural: ${PLANET_NAMES[q]} is ${PLANET_NAMES[p]}'s ${natName} (${p === 'Ra' || p === 'Ke' ? "Santhanam's commentary on BPHS 3.55" : 'BPHS 3.55 table'}). `
      + `Temporal: ${PLANET_NAMES[q]} is ${ordinal(n)} from ${PLANET_NAMES[p]} → ${temp > 0 ? 'friend' : 'enemy'} (BPHS 3.56: 2, 3, 4, 10, 11, 12 are friends). `
      + `Compound: ${COMPOUND_NAMES[total]} (BPHS 3.57–58).`,
  };
}

// ---------------------------------------------------------------------------------------
// Combustion. Orbs: Surya Siddhanta 9.6–8 (Burgess) and Santhanam's table in his note to
// BPHS 7.28–29 (direct / retrograde). Saturn: 15° in SS, 16° in Santhanam's table.
// Rahu and Ketu are never combust (same note).
// ---------------------------------------------------------------------------------------
export const COMBUST_ORB = {
  Mo: { direct: 12, retro: 12 },
  Ma: { direct: 17, retro: 8 },
  Me: { direct: 14, retro: 12 },
  Ju: { direct: 11, retro: 11 },
  Ve: { direct: 10, retro: 8 },
  Sa: { direct: 15, retro: 16 },
};
export const COMBUST_SOURCE = 'Surya Siddhanta 9.6–8; Santhanam note to BPHS 7.28–29';

export function combustion(p, points) {
  if (!COMBUST_ORB[p]) return null;
  const sep = angularSep(points[p].lon, points.Su.lon);
  const orb = points[p].retro ? COMBUST_ORB[p].retro : COMBUST_ORB[p].direct;
  return {
    combust: sep < orb, sep, orb,
    // BPHS 7.28–29 (Santhanam): full effect at 180° from the Sun, none at 0°, rule of three between.
    effective: sep / 180,
    why: `${PLANET_NAMES[p]} is ${sep.toFixed(2)}° from the Sun; orb ${orb}° (${points[p].retro ? 'retrograde' : 'direct'}) → ${sep < orb ? 'combust' : 'not combust'}.`,
  };
}

// Planetary war. Surya Siddhanta ch. 7: only between Mars, Mercury, Jupiter, Venus and
// Saturn, when within 1°. The winner rules are not computed here.
export const WAR_PLANETS = ['Ma', 'Me', 'Ju', 'Ve', 'Sa'];
export function planetaryWars(points) {
  const out = [];
  for (let i = 0; i < WAR_PLANETS.length; i++) {
    for (let j = i + 1; j < WAR_PLANETS.length; j++) {
      const a = WAR_PLANETS[i]; const b = WAR_PLANETS[j];
      const sep = angularSep(points[a].lon, points[b].lon);
      if (sep < 1) out.push({ a, b, sep });
    }
  }
  return out;
}

export function angularSep(x, y) {
  const d = norm360(x - y);
  return d > 180 ? 360 - d : d;
}

export function ordinal(n) {
  const s = ['th', 'st', 'nd', 'rd'];
  const v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
}
function fraction(f) { return { 0.25: '¼', 0.5: '½', 0.75: '¾', 1: 'full' }[f] || String(f); }

/** All relationship data for a chart, for the UI. */
export function chartRelations(c, nodeMode = 'seventh') {
  const P = c.points;
  const signs = Object.fromEntries(PLANETS.map((p) => [p, P[p].sign]));
  // aspects[p][h] = fraction p casts on house h (1..12)
  const aspectsOnHouse = {};
  for (const p of PLANETS) {
    aspectsOnHouse[p] = {};
    for (let h = 1; h <= 12; h++) aspectsOnHouse[p][h] = aspectFraction(p, P[p].sign, (c.lagnaSign + h - 1) % 12, nodeMode);
  }
  // aspects between planets, with virupa
  const planetAspects = [];
  for (const p of PLANETS) {
    for (const q of PLANETS) {
      if (p === q) continue;
      const f = aspectFraction(p, P[p].sign, P[q].sign, nodeMode);
      if (!f) continue;
      const vir = (p === 'Ra' || p === 'Ke') ? null : aspectVirupa(p, P[q].lon - P[p].lon);
      planetAspects.push({ from: p, to: q, fraction: f, virupa: vir, why: aspectWhy(p, P[p].sign, P[q].sign, nodeMode) });
    }
  }
  const rel = {};
  for (const p of PLANETS) {
    rel[p] = {};
    for (const q of PLANETS) if (p !== q) rel[p][q] = relationship(p, q, signs);
  }
  const combust = {};
  for (const p of PLANETS) combust[p] = combustion(p, P);
  return { aspectsOnHouse, planetAspects, rel, combust, wars: planetaryWars(P), nodeMode };
}
