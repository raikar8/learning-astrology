// Gochara (transits) per Phaladeepika 26 and 23, plus the classical dasha-timing rules that use the
// nakshatras (Jataka Parijata 18.23–25) and the sign's rising mode (Phal. 20.33; JP 18.24), and the
// marriage-timing verses (Phal. 10.12–14; JP 14.28–30).
// Every step returns its own flag and verse. The order of the steps is DERIVED (no verse orders them);
// the app shows the chain, so the student can see where a result is cancelled and why.

import { SIGNS, PLANET_NAMES, PLANETS, SIGN_LORDS, DASHA_ORDER, NAKSHATRAS } from './constants.js';
import { siderealAt } from './timing.js';
import { aspectFraction, houseFrom, COMBUST_ORB } from './relations.js';
import { signDignity, lordOf } from './lifeareas.js';
import { nakshatraOf } from './jyotish.js';
import { norm360 } from './math.js';

const N = (p) => PLANET_NAMES[p];
const ord = (n) => `${n}${n % 100 >= 11 && n % 100 <= 13 ? 'th' : n % 10 === 1 ? 'st' : n % 10 === 2 ? 'nd' : n % 10 === 3 ? 'rd' : 'th'}`;

/** Phal. 26.2: good houses from the natal Moon. "All planets in the 11th"; Rahu and Ketu "similar to the Sun". */
export const GOOD_HOUSES = {
  Su: [3, 6, 10, 11], Mo: [1, 3, 6, 7, 10, 11], Ma: [3, 6, 11], Me: [2, 4, 6, 8, 10, 11],
  Ju: [2, 5, 7, 9, 11], Ve: [1, 2, 3, 4, 5, 8, 9, 11, 12], Sa: [3, 6, 11], Ra: [3, 6, 10, 11], Ke: [3, 6, 10, 11],
};
/** Phal. 26.3–8: good house → vedha house (a planet there cancels the good result). */
export const VEDHA = {
  Su: { 11: 5, 3: 9, 10: 4, 6: 12 },
  Mo: { 7: 2, 1: 5, 6: 12, 11: 8, 10: 4, 3: 9 },
  Ma: { 3: 12, 11: 5, 6: 9 },
  Sa: { 3: 12, 11: 5, 6: 9 },
  Me: { 2: 5, 4: 3, 6: 9, 8: 1, 10: 8, 11: 12 },
  Ju: { 2: 12, 11: 8, 9: 10, 5: 4, 7: 3 },
  Ve: { 1: 8, 2: 7, 3: 1, 4: 10, 5: 9, 8: 5, 9: 11, 12: 6, 11: 3 },
};
// Rahu and Ketu: 26.2 says they are "similar to the Sun"; applying the Sun's vedha row to them is DERIVED.
VEDHA.Ra = VEDHA.Su; VEDHA.Ke = VEDHA.Su;
export const VEDHA_SOURCE = { Su: 'Phal. 26.3', Mo: 'Phal. 26.4', Ma: 'Phal. 26.5', Sa: 'Phal. 26.5', Me: 'Phal. 26.6', Ju: 'Phal. 26.7', Ve: 'Phal. 26.8', Ra: 'Phal. 26.2–3 (Sun\'s row; DERIVED)', Ke: 'Phal. 26.2–3 (Sun\'s row; DERIVED)' };
/** Exemptions: the Sun and Saturn do not obstruct each other (26.3, 26.5); the Moon and Mercury neither (26.4, 26.6). */
const EXEMPT = { Su: ['Sa'], Sa: ['Su'], Mo: ['Me'], Me: ['Mo'] };

/** Phal. 26.25: the part of a sign in which a planet gives its transit result. SAR 53.10: same thirds, Mercury whole sign, Rahu omitted. */
export const THIRD = { Su: 0, Ma: 0, Ju: 1, Ve: 1, Mo: 2, Sa: 2, Me: 'all', Ra: 'all' };
/** Phal. 23.16–19: kakshya lords of the eight 3°45′ parts, from the start of the sign. */
export const KAKSHYA = ['Sa', 'Ju', 'Ma', 'Su', 'Ve', 'Me', 'Mo', 'As'];
/** Phal. 23.11: effects of 1–8 dots in the transiting planet's own Ashtakavarga (0 dots is longevity material: not shown). */
export const BINDU_TEXT = ['—', 'destruction or loss', 'expenditure', 'fear', 'fear', 'accomplishment of the desired object', 'acquisition of a damsel', 'gain of wealth or property', 'a kingdom or high government position'];

const BENEFIC_T = (p, pos) => (p === 'Ju' || p === 'Ve' || p === 'Me' ? true : p === 'Mo' ? norm360(pos.Mo.lon - pos.Su.lon) < 180 : false);

/**
 * Evaluate every planet's transit at a moment against the natal Moon. Returns one record per planet
 * with the verse chain: base (26.2) → vedha (26.3–8) → dignity (26.31–32) → aspect (26.30), then the
 * Ashtakavarga readings (23.11, 23.20/24.37, 26.41) and timing inside the sign (26.25, 23.16–19).
 */
export function gocharaAt(c, ms, av) {
  const pos = siderealAt(ms, c.settings);
  const moon = c.points.Mo.sign;
  const sign = Object.fromEntries(PLANETS.map((p) => [p, Math.floor(pos[p].lon / 30)]));
  const house = Object.fromEntries(PLANETS.map((p) => [p, houseFrom(moon, sign[p])]));
  return PLANETS.map((p) => {
    const h = house[p]; const s = sign[p]; const deg = pos[p].lon - s * 30;
    const chain = [];
    const good = GOOD_HOUSES[p].includes(h);
    let status = good ? 'good' : 'bad';
    chain.push({ step: 'House from the natal Moon', verse: 'Phal. 26.1–2', text: `${ord(h)} from the Moon (${SIGNS[s]}): ${good ? 'a good house' : 'not a good house'} for ${N(p)}` });
    // Vedha
    if (good && VEDHA[p][h]) {
      const vh = VEDHA[p][h]; const vs = (moon + vh - 1) % 12;
      const blockers = PLANETS.filter((q) => q !== p && sign[q] === vs && !(EXEMPT[p] || []).includes(q) && !((p === 'Ra' && q === 'Ke') || (p === 'Ke' && q === 'Ra')));
      if (blockers.length) { status = 'cancelled'; chain.push({ step: 'Vedha', verse: VEDHA_SOURCE[p], text: `${list(blockers)} in the ${ord(vh)} from the Moon (the vedha place for the ${ord(h)}) cancels the good result` }); }
      else chain.push({ step: 'Vedha', verse: VEDHA_SOURCE[p], text: `vedha place ${ord(vh)} from the Moon (${SIGNS[vs]}) is free${(EXEMPT[p] || []).length ? ` (${list(EXEMPT[p])} would not obstruct)` : ''}` });
    }
    // Dignity
    const dg = signDignity(p, s);
    let combust = false;
    if (COMBUST_ORB[p]) { const sep = Math.abs(((pos[p].lon - pos.Su.lon + 540) % 360) - 180); combust = sep < (pos[p].retro ? COMBUST_ORB[p].retro : COMBUST_ORB[p].direct); }
    if (dg.key === 'exalted' || dg.key === 'own') {
      if (status === 'bad') { status = 'no harm'; chain.push({ step: 'Dignity', verse: 'Phal. 26.31', text: `${dg.text} in an unfavourable house: no harm` }); }
      else if (status === 'good') { status = 'full good'; chain.push({ step: 'Dignity', verse: 'Phal. 26.31', text: `${dg.text} in a favourable house: full beneficial results` }); }
    } else if (dg.key === 'debilitated' || dg.key === 'enemy' || combust) {
      const why = combust ? 'combust' : dg.text;
      if (status === 'good') { status = 'void'; chain.push({ step: 'Dignity', verse: 'Phal. 26.32', text: `${why} in a favourable house: the good result is void` }); }
      else if (status === 'bad') { status = 'aggravated'; chain.push({ step: 'Dignity', verse: 'Phal. 26.32', text: `${why} in an unfavourable house: bad results in an aggravated form` }); }
    }
    // Aspect void (26.30): a good result aspected by a malefic, or a bad one aspected by a benefic, is void.
    const asp = PLANETS.filter((q) => q !== p && sign[q] !== s && aspectFraction(q, sign[q], s) === 1);
    const malA = asp.filter((q) => !BENEFIC_T(q, pos)); const benA = asp.filter((q) => BENEFIC_T(q, pos));
    if ((status === 'good' || status === 'full good') && malA.length) { status = 'void'; chain.push({ step: 'Aspect', verse: 'Phal. 26.30', text: `aspected by ${list(malA)} (malefic): the good result becomes void` }); }
    else if ((status === 'bad' || status === 'aggravated') && benA.length) { status = 'void'; chain.push({ step: 'Aspect', verse: 'Phal. 26.30', text: `aspected by ${list(benA)} (benefic): the bad result becomes void` }); }
    // Ashtakavarga
    let avr = null;
    if (av && av.bav[p]) {
      const b = av.bav[p][s]; const sav = av.sav[s];
      const k = Math.min(7, Math.floor(deg / 3.75)); const kl = KAKSHYA[k];
      const gave = av.contrib[p][kl]?.[s] === 1;
      avr = {
        bindus: b, binduText: BINDU_TEXT[b] || '—', binduGood: b >= 5, sav,
        savPD: sav > 28 ? 'good (above 28; Phal. 23.20)' : 'not above 28 (Phal. 23.20)',
        savBPHS: sav >= 30 ? 'good (30+; Phal. 24.37, BPHS 72.3–6)' : sav >= 25 ? 'middling (25–30)' : 'adverse (below 25)',
        tension: b >= 5 && [6, 8, 12].includes(h),
        kakshya: { n: k + 1, lord: kl, gave },
      };
    }
    // Sign third
    const third = Math.floor(deg / 10); const act = THIRD[p];
    const inThird = act === undefined ? null : act === 'all' ? true : act === third;
    return { p, sign: s, deg, house: h, retro: pos[p].retro, status, chain, dignity: dg, combust, av: avr, third, inThird };
  });
}
function list(ps) { return ps.length ? ps.map(N).join(', ') : 'none'; }

// ---------- nakshatra timing of dashas ----------
export const TARA_NAMES = ['Janma', 'Sampat', 'Vipat', 'Kshema', 'Pratyak', 'Sadhana', 'Vadha', 'Maitra', 'Atimaitra'];
/** JP 18.23: the dasha lord's star counted from the birth star → when the dasha's character shows. */
export function starTiming(c, p) {
  const n = ((c.points[p].nak.index - c.points.Mo.nak.index + 27) % 27) + 1;
  const g = n <= 9 ? 0 : n <= 18 ? 1 : 2;
  return { n, group: ['Janma (1–9)', 'Karma (10–18)', 'Adhana (19–27)'][g],
    text: ['shows from the start of the dasha ("foreruns or inaugurates")', 'shows some time after the dasha has set in', 'may not take place; if it does, only while the dasha lasts'][g] };
}
/**
 * JP 18.25 / Phal. 20.23: tara of a bhukti lord, two readings — (a) the star the planet occupies,
 * (b) the stars the planet rules in Vimshottari (all three share one tara number from the birth star).
 */
export function taraOf(c, p) {
  const occ = ((c.points[p].nak.index - c.points.Mo.nak.index + 27) % 27) % 9 + 1;
  const ruled = ((DASHA_ORDER.indexOf(p) - DASHA_ORDER.indexOf(c.points.Mo.nak.lord) + 9) % 9) + 1;
  const desc = (t) => `${t} ${TARA_NAMES[t - 1]}${[2, 4, 6, 8, 9].includes(t) ? ' — favoured (JP 18.25)' : [3, 5, 7].includes(t) ? ' — troubled in a malefic\'s dasha (Phal. 20.23)' : ''}`;
  return { occupied: occ, ruled, text: `occupied star: ${desc(occ)}; ruled stars: ${desc(ruled)}` };
}
/** Phal. 20.33 / JP 18.24: rising mode of the sign → part of the dasha. Gemini disputed (PD 1.8 ubhayodaya; SAR 3.24 and BPHS shirshodaya). */
export const RISE = ['Pr', 'Pr', 'Sh*', 'Pr', 'Sh', 'Sh', 'Sh', 'Sh', 'Pr', 'Pr', 'Sh', 'Ub'];
export function risingPhase(c, p) {
  const r = RISE[c.points[p].sign];
  const t = { Pr: 'prishtodaya: results at the end of the period', Sh: 'shirshodaya: results at the beginning', Ub: 'ubhayodaya: results in the middle (Phal. 20.33) or throughout (JP 18.24)', 'Sh*': 'Gemini: shirshodaya (SAR 3.24, BPHS) → beginning; ubhayodaya (Phal. 1.8) → middle' }[r];
  return { mode: r, text: `${N(p)} in ${SIGNS[c.points[p].sign]} — ${t}` };
}

// ---------- marriage timing (Phal. 10.12–14; JP 14.27–30) ----------
const fmtLon = (lon) => { const s = Math.floor(lon / 30); const d = lon - s * 30; return `${SIGNS[s]} ${Math.floor(d)}°${String(Math.floor((d % 1) * 60)).padStart(2, '0')}′`; };
const trineOf = (s) => [s, (s + 4) % 12, (s + 8) % 12];
/**
 * Samples every stepDays from fromMs to toMs and returns the bands for each classical rule:
 * R14: dasha of the stronger of the 7th lord's rasi and navamsa dispositors, while Jupiter transits a trine
 *      to the 7th lord's rasi or navamsa (Phal. 10.14; JP 14.28); R14b: the same with the stronger of Venus
 *      and the Moon (JP 14.28 fallback); R13: dasha of a planet in, aspecting or owning the 7th (Phal. 10.13),
 *      and R13t: the Lagna lord transiting the 7th sign; R12: Venus or the 7th lord transiting a trine to the
 *      Lagna lord's rasi or navamsa (Phal. 10.12); R29: dasha/bhukti of the 7th lord if it is with Venus (JP 14.29).
 */
export function marriageTiming(c, strength, fromMs, toMs, stepDays = 7) {
  const s7 = (c.lagnaSign + 6) % 12; const L7 = SIGN_LORDS[s7]; const L1 = SIGN_LORDS[c.lagnaSign];
  const ratio = (p) => strength?.planets?.[p]?.ratio ?? 0;
  const dR = SIGN_LORDS[c.points[L7].sign]; const dN = SIGN_LORDS[c.points[L7].vargas[9].sign];
  const pick14 = ratio(dR) >= ratio(dN) ? dR : dN;
  const pick14b = ratio('Ve') >= ratio('Mo') ? 'Ve' : 'Mo';
  const jTrines = new Set([...trineOf(c.points[L7].sign), ...trineOf(c.points[L7].vargas[9].sign)]);
  const lTrines = new Set([...trineOf(c.points[L1].sign), ...trineOf(c.points[L1].vargas[9].sign)]);
  const set13 = new Set([L7, ...PLANETS.filter((p) => c.points[p].sign === s7), ...PLANETS.filter((p) => c.points[p].sign !== s7 && aspectFraction(p, c.points[p].sign, s7) === 1)]);
  const with29 = c.points[L7].sign === c.points.Ve.sign;
  // JP 14.27: "figures" = longitudes (Sastri's notes to JP 13.48–49: "figures representing the positions", whose sum
  // "denotes" a Rasi and Navamsa). Sum, drop whole circles, read the sign; Jupiter transiting that sign.
  const sumOf = (a, b) => { const lon = norm360(c.points[a].lon + c.points[b].lon); return { a, b, lon, sign: Math.floor(lon / 30), nav: Math.floor((lon % 30) / (30 / 9)) }; };
  const moonStarLord = c.points.Mo.nak.lord;
  const s27a = sumOf(L1, L7); const s27b = sumOf(moonStarLord, L7);
  const rows = { R14: [], R14b: [], R13: [], R13t: [], R12: [], R29: [], R27a: [], R27b: [] };
  for (let t = fromMs; t <= toMs; t += stepDays * 86400000) {
    const md = c.dasha.periods.find((p) => t >= p.start && t < p.end); if (!md) continue;
    const ad = md.antar.find((a) => t >= a.start && t < a.end);
    const pos = siderealAt(t, c.settings); const sg = (p) => Math.floor(pos[p].lon / 30);
    const jup = jTrines.has(sg('Ju'));
    rows.R14.push(md.lord === pick14 && jup);
    rows.R14b.push(md.lord === pick14b && jup);
    rows.R13.push(set13.has(md.lord) || set13.has(ad.lord));
    rows.R13t.push(sg(L1) === s7);
    rows.R12.push(lTrines.has(sg('Ve')) || lTrines.has(sg(L7)));
    rows.R29.push(with29 && (md.lord === L7 || ad.lord === L7));
    rows.R27a.push(sg('Ju') === s27a.sign);
    rows.R27b.push(sg('Ju') === s27b.sign);
  }
  return {
    step: stepDays * 86400000, from: fromMs, rows,
    explain: {
      R14: `Dasha of ${N(pick14)} (stronger of ${N(dR)}, lord of the 7th lord's sign, and ${N(dN)}, lord of its navamsa) while Jupiter is in a trine to ${SIGNS[c.points[L7].sign]} or ${SIGNS[c.points[L7].vargas[9].sign]} — Phal. 10.14; JP 14.28`,
      R14b: `Dasha of ${N(pick14b)} (stronger of Venus and the Moon) with the same Jupiter condition — JP 14.28 (fallback); Phal. 10.14`,
      R13: `Mahadasha or antardasha of ${[...set13].map(N).join(', ')} (in, aspecting or owning the 7th) — Phal. 10.13 (antardasha extension DERIVED)`,
      R13t: `Lagna lord ${N(L1)} transiting the 7th sign ${SIGNS[s7]} — Phal. 10.13`,
      R12: `Venus or the 7th lord ${N(L7)} transiting a trine to the Lagna lord's sign ${SIGNS[c.points[L1].sign]} or navamsa ${SIGNS[c.points[L1].vargas[9].sign]} — Phal. 10.12`,
      R27a: `Jupiter transiting ${SIGNS[s27a.sign]}: longitude of the Lagna lord ${N(L1)} (${fmtLon(c.points[L1].lon)}) + the 7th lord ${N(L7)} (${fmtLon(c.points[L7].lon)}) = ${fmtLon(s27a.lon)} — JP 14.27`,
      R27b: `Jupiter transiting ${SIGNS[s27b.sign]}: longitude of ${N(moonStarLord)}, lord of the Moon's star ${c.points.Mo.nak.name} (${fmtLon(c.points[moonStarLord].lon)}) + the 7th lord ${N(L7)} = ${fmtLon(s27b.lon)} — JP 14.27 (second method)`,
      R29: with29 ? `Dasha or bhukti of the 7th lord ${N(L7)}, which is with Venus — JP 14.29` : `JP 14.29 does not apply: the 7th lord ${N(L7)} is not with Venus (its fallback clause is garbled in the scan)`,
    },
    sums: { a: s27a, b: s27b },
    phase: (() => { // JP 14.30, for the R14 planet
      const p = pick14; const ben = ['Ju', 'Ve', 'Me', 'Mo'].includes(p); const hs = c.points[p].house; const benHouse = [1, 2, 4, 5, 7, 9, 10, 11].includes(hs);
      return `JP 14.30 for ${N(p)}: ${ben ? 'benefic' : 'malefic'} in the ${ord(hs)} house (${benHouse ? 'good' : 'malefic'} house; DERIVED reading of "benefic house") → ${ben && benHouse ? 'at the start of its dasha' : ben ? 'in the middle' : benHouse ? 'not stated for a malefic in a good house' : 'at the end'}`;
    })(),
  };
}

export { NAKSHATRAS, nakshatraOf, lordOf };

// ---------- star-level transit rules (Phaladeepika 26.28, 26.42–47) ----------
// Read from the 1950 V. Subrahmanya Sastri translation. The seven-line (saptashalaka) diagram of 26.26 was read
// from the printed page image (p. 297; archive.org item Phaladeepika2ndEd.1950ByVSubrahmanyaSastri, scan page n331):
// vertical lines join the north end (top) to the south end (bottom); horizontal lines join east to west.
const starOf = (lon) => Math.floor(norm360(lon) / (360 / 27));
const countFwd = (from, n) => (from + n - 1) % 27;
const countBack = (from, n) => (from - (n - 1) + 27 * 2) % 27;

/** Phal. 26.42–44: forward Lattas (counted onward) and rear Lattas (counted backward) from each planet's transit star. */
export const LATTA = {
  Su: { n: 12, dir: 'forward' }, Ma: { n: 3, dir: 'forward' }, Ju: { n: 6, dir: 'forward' }, Sa: { n: 8, dir: 'forward' },
  Ve: { n: 5, dir: 'rear' }, Me: { n: 7, dir: 'rear' }, Ra: { n: 9, dir: 'rear' }, Mo: { n: 22, dir: 'rear' },
};
/** Phal. 26.45–46 as printed. Mars and Saturn are not given an effect there; Jupiter's death clause is left out (longevity is out of scope). */
export const LATTA_EFFECT = {
  Su: 'ruin of every business', Ra: 'misery', Ju: 'ruin of relations, a general fear or insecurity (the verse also names death: longevity, not shown)',
  Ve: 'quarrel', Me: 'loss of position or a similar untoward event', Mo: 'a great loss', Ma: 'no effect stated in 26.45–46', Sa: 'no effect stated in 26.45–46',
};
/** Phal. 26.28: stars counted from the birth star that are hurt by a malefic's transit. */
export const STARS_2628 = [19, 10, 3, 1, 23, 5, 7];

/** Phal. 26.26 diagram, p. 297: the star at the other end of the same line. 14 lines, 28 stars with Abhijit. */
export const SAPTASHALAKA = [
  // horizontal lines, east end → west end (top to bottom)
  ['Krittika', 'Shravana'], ['Rohini', 'Abhijit'], ['Mrigashira', 'Uttara Ashadha'], ['Ardra', 'Purva Ashadha'],
  ['Punarvasu', 'Mula'], ['Pushya', 'Jyeshtha'], ['Ashlesha', 'Anuradha'],
  // vertical lines, north end → south end (east to west)
  ['Bharani', 'Magha'], ['Ashwini', 'Purva Phalguni'], ['Revati', 'Uttara Phalguni'], ['Uttara Bhadrapada', 'Hasta'],
  ['Purva Bhadrapada', 'Chitra'], ['Shatabhisha', 'Swati'], ['Dhanishtha', 'Vishakha'],
];
const VEDHA_STAR = Object.fromEntries(SAPTASHALAKA.flatMap(([a, b]) => [[a, b], [b, a]]));
export const vedhaStar = (name) => VEDHA_STAR[name];
/** The three stars of 26.26 and what the verse says when the Sun is in their vedha star. */
const TARGETS_2626 = [
  { n: 1, name: 'Janma (birth star)', sun: 'danger to life (longevity: named, not described)' },
  { n: 19, name: 'Adhana (19th)', sun: 'fear and anxiety' },
  { n: 10, name: 'Karma (10th)', sun: 'loss of wealth' },
];

export function starTransits(c, ms) {
  const pos = siderealAt(ms, c.settings);
  const janma = c.points.Mo.nak.index;
  const fromJanma = (s) => ((s - janma + 27) % 27) + 1;
  const benefic = (p) => BENEFIC_T(p, pos);
  const lattas = Object.entries(LATTA).map(([p, L]) => {
    const s = starOf(pos[p].lon);
    const star = L.dir === 'forward' ? countFwd(s, L.n) : countBack(s, L.n);
    return { p, from: s, star, n: L.n, dir: L.dir, hit: star === janma, effect: LATTA_EFFECT[p] };
  });
  const hits = lattas.filter((l) => l.hit);
  const stars = PLANETS.map((p) => {
    const s = starOf(pos[p].lon); const n = fromJanma(s);
    const listed = STARS_2628.includes(n);
    return { p, star: s, n, listed, benefic: benefic(p),
      text: !listed ? '' : benefic(p) ? 'a benefic here: "failure in business will be the only result"' : 'a malefic here: the verse names danger to life (longevity, not described)' };
  });
  // 26.26–27: a planet in the star that pierces the birth, 10th or 19th star.
  const vedhas = [];
  for (const t of TARGETS_2626) {
    const target = (janma + t.n - 1) % 27; const tName = NAKSHATRAS[target]; const vName = vedhaStar(tName);
    const inIt = vName === 'Abhijit' ? [] : PLANETS.filter((p) => NAKSHATRAS[starOf(pos[p].lon)] === vName);
    vedhas.push({ ...t, target: tName, vedha: vName, abhijit: vName === 'Abhijit',
      planets: inIt.map((p) => ({ p, benefic: benefic(p),
        text: p === 'Su' ? `the Sun here: ${t.sun} (26.26)`
          : benefic(p) ? 'a benefic here: "there will be no danger to life" (26.27)'
          : 'a malefic other than the Sun here: the verse names death (26.27; longevity, not described)' })) });
  }
  return {
    janma, lattas, hits, vedhas,
    combined: hits.length >= 2 ? `${hits.length} Lattas fall together on the birth star: Phal. 26.47 says the effect increases "twice or thrice" and only evil is to be predicted` : '',
    stars,
  };
}
export const STAR_NAME = (i) => NAKSHATRAS[i];
