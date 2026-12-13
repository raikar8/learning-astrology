// Interpretive building blocks that are pure calculation: nakshatra, dignity, natural and
// functional nature, Vimshottari periods. Nothing here makes a prediction.

import {
  SIGNS, SIGN_LORDS, NAKSHATRAS, NAK_SPAN, PADA_SPAN, DASHA_ORDER, DASHA_YEARS,
  DIGNITY_ZONES, DEEP_EXALTATION, PLANET_NAMES,
} from './constants.js';
import { norm360 } from './math.js';

export function signOf(lon) { return Math.floor(norm360(lon) / 30); }
export function degInSign(lon) { return norm360(lon) - signOf(lon) * 30; }

/** Nakshatra, pada and Vimshottari lord, with the working. */
export function nakshatraOf(lon) {
  const l = norm360(lon);
  const index = Math.floor(l / NAK_SPAN);            // 0 = Ashwini
  const into = l - index * NAK_SPAN;
  const pada = Math.floor(into / PADA_SPAN) + 1;
  const lord = DASHA_ORDER[index % 9];
  return {
    index, name: NAKSHATRAS[index], pada, lord, into, fraction: into / NAK_SPAN,
    explain: [
      `Nakshatra index = floor(${l.toFixed(4)}° / 13.3333°) = ${index} → ${NAKSHATRAS[index]} (counting Ashwini as 0).`,
      `Degrees into the nakshatra = ${into.toFixed(4)}°. Pada = floor(${into.toFixed(4)} / 3.3333) + 1 = ${pada}.`,
      `Vimshottari lord = order[index mod 9] = order[${index % 9}] = ${PLANET_NAMES[lord]} (order from Ashwini: Ketu, Venus, Sun, Moon, Mars, Rahu, Jupiter, Saturn, Mercury).`,
    ],
  };
}

/** Dignity by BPHS 3.49–54 zones. Rahu/Ketu dignities are disputed and not assigned. */
export function dignityOf(planet, lon) {
  const zones = DIGNITY_ZONES[planet];
  if (!zones) return { label: '—', note: 'Node dignities differ between texts (Santhanam note to BPHS 3.49–50); not assigned.' };
  const s = signOf(lon);
  const d = degInSign(lon);
  for (const [zs, from, to, label] of zones) {
    if (zs === s && d >= from && d < to) {
      let note = '';
      if (label === 'Exalted') note = `deep exaltation at ${SIGNS[DEEP_EXALTATION[planet][0]]} ${DEEP_EXALTATION[planet][1]}°`;
      if (label === 'Debilitated') note = `deep debilitation at ${SIGNS[(DEEP_EXALTATION[planet][0] + 6) % 12]} ${DEEP_EXALTATION[planet][1]}°`;
      return { label, note };
    }
  }
  return { label: `in ${PLANET_NAMES[SIGN_LORDS[s]]}'s sign`, note: '' };
}

/**
 * Natural (naisargika) nature, BPHS (Santhanam) 3.11, evaluated for this chart:
 * Moon is malefic when waning; Mercury is malefic when it joins a malefic.
 * elongation = Moon − Sun (0–360). Conjunction here = same sign (whole-sign association).
 */
export function naturalNature(planet, ctx) {
  const base = { Su: 'malefic', Ma: 'malefic', Sa: 'malefic', Ra: 'malefic', Ke: 'malefic', Ju: 'benefic', Ve: 'benefic' };
  if (base[planet]) return { nature: base[planet], why: 'fixed by BPHS 3.11' };
  if (planet === 'Mo') {
    const waxing = ctx.elongation < 180;
    return { nature: waxing ? 'benefic' : 'malefic',
      why: `Moon is ${waxing ? 'waxing' : 'waning'} (Moon − Sun = ${ctx.elongation.toFixed(1)}°; ${waxing ? '< 180°' : '≥ 180°'}). BPHS 3.11: decreasing Moon is malefic.` };
  }
  if (planet === 'Me') {
    const mates = ctx.sameSign.Me.filter((p) => p !== 'Me' && naturalNatureSimple(p, ctx) === 'malefic');
    return mates.length
      ? { nature: 'malefic', why: `Mercury shares its sign with ${mates.map((p) => PLANET_NAMES[p]).join(', ')} (malefic). BPHS 3.11: Mercury joining a malefic is malefic.` }
      : { nature: 'benefic', why: 'Mercury is not in the same sign as a malefic (BPHS 3.11).' };
  }
  return { nature: '—', why: '' };
}
function naturalNatureSimple(p, ctx) {
  if (p === 'Mo') return ctx.elongation < 180 ? 'benefic' : 'malefic';
  return ({ Su: 'malefic', Ma: 'malefic', Sa: 'malefic', Ra: 'malefic', Ke: 'malefic', Ju: 'benefic', Ve: 'benefic' })[p] || 'benefic';
}

/** Houses owned by each planet for a lagna sign (whole-sign). DERIVED: H = ((S − L) mod 12) + 1. */
export function lordships(lagnaSign) {
  const own = { Su: [], Mo: [], Ma: [], Me: [], Ju: [], Ve: [], Sa: [] };
  for (let s = 0; s < 12; s++) own[SIGN_LORDS[s]].push(((s - lagnaSign + 12) % 12) + 1);
  for (const k of Object.keys(own)) own[k].sort((a, b) => a - b);
  return own;
}

// BPHS (Santhanam) 34.19–44, the lagna-by-lagna lists. Wording is paraphrased from noisy OCR
// in the research notes (yogas_laghu_parashari_texts.md) — check against print.
// Maraka remarks are deliberately left out: longevity is taught as history only.
export const BPHS34 = [
  { v: '19–22', malefic: ['Sa', 'Me', 'Ve'], auspicious: ['Ju', 'Su'], note: 'Jupiter + Sun association (OCR unclear).' },
  { v: '23–24', malefic: ['Ju', 'Ve', 'Mo'], auspicious: ['Sa', 'Su'], note: 'Saturn can give Raja yoga alone.' },
  { v: '25–26', malefic: ['Ma', 'Ju', 'Su'], auspicious: ['Ve'], note: '"Venus only" is auspicious.' },
  { v: '27–28', malefic: ['Ve', 'Me'], auspicious: ['Ma', 'Ju', 'Mo'], note: 'Mars is the strongest (yogakaraka).' },
  { v: '29–30', malefic: ['Me', 'Ve', 'Sa'], auspicious: ['Ma', 'Ju', 'Su'], note: 'Jupiter–Venus conjunction not auspicious (paraphrase).' },
  { v: '31–32', malefic: ['Ma', 'Ju', 'Mo'], auspicious: ['Me', 'Ve'], note: 'Mercury + Venus conjunction gives yoga.' },
  { v: '33–34', malefic: ['Ju', 'Su', 'Ma'], auspicious: ['Sa', 'Me'], note: 'Moon + Mercury cause Raja yoga (paraphrase).' },
  { v: '35–36', malefic: ['Ve', 'Me', 'Sa'], auspicious: ['Ju', 'Mo'], note: 'Sun and Moon as a pair are yogakarakas.' },
  { v: '37–38', malefic: ['Ve'], auspicious: ['Ma', 'Su'], note: '"Only Venus" is malefic; Sun + Mercury a strong yoga.' },
  { v: '39–40', malefic: ['Ma', 'Ju', 'Mo'], auspicious: ['Ve', 'Me'], note: 'Venus is the best yogakaraka.' },
  { v: '41–42', malefic: ['Ju', 'Mo', 'Ma'], auspicious: ['Ve', 'Sa'], note: 'Venus is the only Raja-yoga planet.' },
  { v: '43–44', malefic: ['Sa', 'Ve', 'Su', 'Me'], auspicious: ['Ma', 'Mo'], note: 'Mars + Jupiter give yoga.' },
];

/**
 * Functional reasoning for one planet from its lordships (BPHS 34.2–15 rules), plus the
 * BPHS 34 list verdict for the lagna. Returns the reasoning chain, not a verdict on life events.
 */
export function functionalNature(planet, lagnaSign) {
  if (planet === 'Ra' || planet === 'Ke') {
    return { houses: [], chain: ['BPHS 34.16–17: the nodes give results by the house they occupy and the lord they join; a node in a kendra with a trikona lord (or in a trikona with a kendra lord) acts as a yogakaraka.'], list: '—' };
  }
  const houses = lordships(lagnaSign)[planet];
  const chain = [];
  const tri = houses.filter((h) => [1, 5, 9].includes(h));
  const ken = houses.filter((h) => [1, 4, 7, 10].includes(h));
  const tsa = houses.filter((h) => [3, 6, 11].includes(h));
  chain.push(`Owns house${houses.length > 1 ? 's' : ''} ${houses.join(' and ')} for ${SIGNS[lagnaSign]} Lagna (count from the Lagna sign to each sign it rules).`);
  if (tri.length) chain.push(`Trikona lord (${tri.join(', ')}): BPHS 34.3 — trine lords give auspicious results.`);
  if (ken.length && !ken.every((h) => h === 1)) chain.push(`Kendra lord (${ken.filter((h) => h !== 1).join(', ')}): BPHS 34.2 — kendra lordship removes a planet's natural nature (benefics stop being benefic, malefics stop being malefic).`);
  // The Lagna is both kendra and trikona, so it is excluded from the yogakaraka test (DERIVED reading).
  if (ken.some((h) => h !== 1) && tri.some((h) => h !== 1)) {
    chain.push('Owns a kendra and a trikona (other than the Lagna): BPHS 34.13 — a yogakaraka.');
  }
  if (tsa.length) chain.push(`Lord of ${tsa.join(', ')}: BPHS 34.4 — lords of 3, 6 and 11 give evil results.`);
  if (houses.includes(8)) chain.push(planet === 'Su' || planet === 'Mo'
    ? '8th lord: BPHS 34.6–7 — 8th lordship is not evil for the Sun and Moon.'
    : '8th lord: BPHS 34.6 — inauspicious, being the 12th from the 9th (unless it is also the Lagna lord, per the notes\' reading).');
  if (houses.some((h) => h === 2 || h === 12)) chain.push(`Lord of ${houses.filter((h) => h === 2 || h === 12).join(', ')}: BPHS 34.5 — the 2nd and 12th lords act according to their associations.`);
  if (houses.length > 1) chain.push('Two lordships: BPHS 24.145–148 — a planet owning two houses gives both results; contradictory results cancel; strength scales the result (full, half, quarter).');
  const row = BPHS34[lagnaSign];
  const list = row.malefic.includes(planet) ? 'malefic' : row.auspicious.includes(planet) ? 'auspicious' : 'not named';
  return { houses, chain, list, listSource: `BPHS (Santhanam) 34.${row.v}`, listNote: row.note };
}

/**
 * Vimshottari mahadashas from the Moon's longitude.
 * Balance uses the arc remaining in the nakshatra (common software practice). BPHS 46 strictly
 * uses the time the Moon takes to cross the nakshatra; the difference is usually small.
 * yearDays: 365.25 (Julian), 365.256363 (sidereal solar year), 360 (savana).
 */
export function vimshottari(moonLon, birthUtMs, yearDays = 365.25) {
  const n = nakshatraOf(moonLon);
  const firstLord = n.lord;
  const elapsedYears = n.fraction * DASHA_YEARS[firstLord];
  const balanceYears = DASHA_YEARS[firstLord] - elapsedYears;
  const msPerYear = yearDays * 86400000;
  let start = birthUtMs - elapsedYears * msPerYear;
  const startIdx = DASHA_ORDER.indexOf(firstLord);
  const periods = [];
  for (let k = 0; k < 9; k++) {
    const lord = DASHA_ORDER[(startIdx + k) % 9];
    const end = start + DASHA_YEARS[lord] * msPerYear;
    const antar = [];
    let aStart = start;
    for (let j = 0; j < 9; j++) {
      const al = DASHA_ORDER[(DASHA_ORDER.indexOf(lord) + j) % 9];
      const len = DASHA_YEARS[lord] * DASHA_YEARS[al] / 120;
      antar.push({ lord: al, start: aStart, end: aStart + len * msPerYear, years: len });
      aStart += len * msPerYear;
    }
    periods.push({ lord, start, end, years: DASHA_YEARS[lord], antar });
    start = end;
  }
  return {
    nak: n, firstLord, elapsedYears, balanceYears, periods,
    explain: [
      `Moon is in ${n.name} (lord ${PLANET_NAMES[firstLord]}), ${(n.fraction * 100).toFixed(3)}% of the way through it.`,
      `Elapsed = ${n.fraction.toFixed(6)} × ${DASHA_YEARS[firstLord]} years = ${elapsedYears.toFixed(4)} years.`,
      `Balance at birth = ${DASHA_YEARS[firstLord]} − ${elapsedYears.toFixed(4)} = ${balanceYears.toFixed(4)} years of ${PLANET_NAMES[firstLord]} mahadasha.`,
      `Antardasha length = mahadasha years × antardasha lord's years ÷ 120 (BPHS 51.1). Year length used: ${yearDays} days.`,
    ],
  };
}
