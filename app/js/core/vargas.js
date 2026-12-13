// Divisional charts (Shodashavarga), BPHS (Santhanam) Ch. 6 vv. 5–41.
// With s = sign index (Aries 0), d = degrees in sign, i = floor(d × N / 30), every varga except
// D2 and D30 is (start + i) mod 12 — only the start sign rule differs (DERIVED from the verses;
// cross-checked against PyJHora's "Traditional Parasara" method; research note
// foundations_vargas_strength.md §7).

import { SIGNS } from './constants.js';

const isOdd = (s) => s % 2 === 0;          // Aries (0), Gemini (2)… are odd signs
const quality = (s) => s % 3;              // 0 movable, 1 fixed, 2 dual
const element = (s) => s % 4;              // 0 fire, 1 earth, 2 air, 3 water
const Q = ['movable', 'fixed', 'dual'];
const E = ['fire', 'earth', 'air', 'water'];
const sn = (s) => SIGNS[((s % 12) + 12) % 12];

// Each rule returns { start, why } for the sign s.
const RULES = {
  1: { verse: 'v.5', uses: 'body, overall chart', start: (s) => ({ start: s, why: 'D1 is the sign itself' }) },
  3: { verse: 'v.7–8', uses: 'siblings, courage', step: 4,
    start: (s) => ({ start: s, why: 'parts go to the 1st, 5th and 9th sign from the sign (step of 4 signs)' }) },
  4: { verse: 'v.9', uses: 'fortune, property', step: 3,
    start: (s) => ({ start: s, why: 'parts go to the 1st, 4th, 7th and 10th from the sign (step of 3 signs)' }) },
  7: { verse: 'v.10–11', uses: 'children',
    start: (s) => (isOdd(s) ? { start: s, why: 'odd sign: count from the sign itself' }
      : { start: s + 6, why: `even sign: count from the 7th sign (${sn(s + 6)})` }) },
  9: { verse: 'v.12', uses: 'spouse, dharma',
    start: (s) => [
      { start: s, why: 'movable sign: count from the sign itself' },
      { start: s + 8, why: `fixed sign: count from the 9th sign (${sn(s + 8)})` },
      { start: s + 4, why: `dual sign: count from the 5th sign (${sn(s + 4)})` },
    ][quality(s)] },
  10: { verse: 'v.13–14', uses: 'career, power, position',
    start: (s) => (isOdd(s) ? { start: s, why: 'odd sign: count from the sign itself' }
      : { start: s + 8, why: `even sign: count from the 9th sign (${sn(s + 8)})` }) },
  12: { verse: 'v.15', uses: 'parents', start: (s) => ({ start: s, why: 'count from the sign itself' }) },
  16: { verse: 'v.16', uses: 'vehicles, comforts',
    start: (s) => ({ start: [0, 4, 8][quality(s)], why: `${Q[quality(s)]} sign: count from ${['Aries', 'Leo', 'Sagittarius'][quality(s)]}` }) },
  20: { verse: 'v.17–21', uses: 'worship, spiritual practice',
    start: (s) => ({ start: [0, 8, 4][quality(s)], why: `${Q[quality(s)]} sign: count from ${['Aries', 'Sagittarius', 'Leo'][quality(s)]}` }) },
  24: { verse: 'v.22–23', uses: 'learning',
    start: (s) => (isOdd(s) ? { start: 4, why: 'odd sign: count from Leo' } : { start: 3, why: 'even sign: count from Cancer' }) },
  27: { verse: 'v.24–26', uses: 'strength and weakness',
    start: (s) => ({ start: [0, 3, 6, 9][element(s)], why: `${E[element(s)]} sign: count from ${['Aries', 'Cancer', 'Libra', 'Capricorn'][element(s)]}` }) },
  40: { verse: 'v.29–30', uses: 'auspicious/inauspicious effects (maternal legacy in later texts)',
    start: (s) => (isOdd(s) ? { start: 0, why: 'odd sign: count from Aries' } : { start: 6, why: 'even sign: count from Libra' }) },
  45: { verse: 'v.31–32', uses: 'all indications (paternal legacy in later texts)',
    start: (s) => ({ start: [0, 4, 8][quality(s)], why: `${Q[quality(s)]} sign: count from ${['Aries', 'Leo', 'Sagittarius'][quality(s)]}` }) },
};

// D30 (Trimsamsa), BPHS 6.27–28: odd signs Mars 5°, Saturn 5°, Jupiter 8°, Mercury 7°, Venus 5°;
// even signs reversed. The *sign* drawn is the lord's odd/even sign (DERIVED drawing convention).
const D30_ODD = [[5, 0, 'Mars'], [10, 10, 'Saturn'], [18, 8, 'Jupiter'], [25, 2, 'Mercury'], [30, 6, 'Venus']];
const D30_EVEN = [[5, 1, 'Venus'], [12, 5, 'Mercury'], [20, 11, 'Jupiter'], [25, 9, 'Saturn'], [30, 7, 'Mars']];

export const VARGA_LIST = [1, 2, 3, 4, 7, 9, 10, 12, 16, 20, 24, 27, 30, 40, 45, 60];
export const VARGA_NAMES = {
  1: 'Rashi', 2: 'Hora', 3: 'Drekkana', 4: 'Chaturthamsa', 7: 'Saptamsa', 9: 'Navamsa',
  10: 'Dasamsa', 12: 'Dwadasamsa', 16: 'Shodasamsa', 20: 'Vimsamsa', 24: 'Chaturvimsamsa',
  27: 'Bhamsa', 30: 'Trimsamsa', 40: 'Khavedamsa', 45: 'Akshavedamsa', 60: 'Shashtyamsa',
};
// BPHS (Santhanam) 7.1–8: what each varga is consulted for.
export const VARGA_USES = {
  1: 'physique', 2: 'wealth', 3: 'happiness through siblings', 4: 'fortunes', 7: 'sons and grandsons',
  9: 'spouse', 10: 'power and position', 12: 'parents', 16: 'benefits and adversities through conveyances',
  20: 'worship', 24: 'learning', 27: 'strength and weakness', 30: 'evil effects',
  40: 'auspicious and inauspicious effects', 45: 'all indications', 60: 'all indications',
};

/**
 * Compute varga sign for sidereal longitude lon. options.d60: 'sign' | 'aries'.
 * Returns { sign, explain: [lines], source }.
 */
export function varga(N, lon, options = {}) {
  const s = Math.floor(lon / 30) % 12;
  const d = lon - s * 30;
  const L = [];
  L.push(`Planet at ${sn(s)} ${d.toFixed(4)}° → sign index s = ${s} (${isOdd(s) ? 'odd' : 'even'}, ${Q[quality(s)]}, ${E[element(s)]}), degrees in sign d = ${d.toFixed(4)}°.`);
  const src = `CLASSICAL · BPHS (Santhanam) 6.${N === 2 ? '5–6' : N === 30 ? '27–28' : N === 60 ? '33–41' : RULES[N]?.verse.slice(2)}`;

  if (N === 2) {
    const first = d < 15;
    const sun = isOdd(s) ? first : !first;
    const sign = sun ? 4 : 3;
    L.push(`D2 splits a sign into two 15° halves. ${isOdd(s) ? 'Odd' : 'Even'} sign, ${first ? 'first' : 'second'} half.`);
    L.push(`Odd signs: 1st half Sun (Leo), 2nd half Moon (Cancer); even signs reverse → ${sun ? 'Sun hora → Leo' : 'Moon hora → Cancer'}.`);
    return { sign, explain: L, source: src };
  }
  if (N === 30) {
    const table = isOdd(s) ? D30_ODD : D30_EVEN;
    const row = table.find((r) => d < r[0]) || table[table.length - 1];
    L.push(`D30 uses unequal bands. ${isOdd(s) ? 'Odd sign: Mars 0–5°, Saturn 5–10°, Jupiter 10–18°, Mercury 18–25°, Venus 25–30°.' : 'Even sign: Venus 0–5°, Mercury 5–12°, Jupiter 12–20°, Saturn 20–25°, Mars 25–30°.'}`);
    L.push(`d = ${d.toFixed(4)}° falls in the ${row[2]} band → drawn in ${sn(row[1])} (the lord's ${isOdd(s) ? 'odd' : 'even'} sign; BPHS names only the lord — the sign is a drawing convention, DERIVED).`);
    return { sign: row[1], explain: L, source: src, lord: row[2] };
  }
  const part = 30 / N;
  const i = Math.floor(d / part + 1e-12);
  L.push(`Part size = 30° / ${N} = ${part.toFixed(4)}°. Part number i = floor(${d.toFixed(4)} / ${part.toFixed(4)}) = ${i} (the ${i + 1}${ord(i + 1)} part, counting from 0).`);
  if (N === 60) {
    const fromAries = options.d60 === 'aries';
    const sign = fromAries ? i % 12 : (s + i) % 12;
    L.push(fromAries
      ? `D60 counted from Aries (one reading of the verse): sign = i mod 12 = ${i % 12} → ${sn(sign)}.`
      : `D60 counted from the planet's own sign (Santhanam's worked example): sign = (s + i) mod 12 = (${s} + ${i}) mod 12 = ${sign} → ${sn(sign)}.`);
    return { sign, explain: L, source: src, part: i + 1 };
  }
  const rule = RULES[N];
  const { start, why } = rule.start(s);
  const step = rule.step || 1;
  const sign = ((start + step * i) % 12 + 12) % 12;
  L.push(`Start rule: ${why}. Start sign index = ${((start % 12) + 12) % 12} (${sn(start)}).`);
  L.push(step === 1
    ? `Varga sign = (start + i) mod 12 = (${((start % 12) + 12) % 12} + ${i}) mod 12 = ${sign} → ${sn(sign)}.`
    : `Varga sign = (s + ${step} × i) mod 12 = (${s} + ${step} × ${i}) mod 12 = ${sign} → ${sn(sign)}.`);
  return { sign, explain: L, source: src };
}

function ord(n) {
  const t = n % 100;
  if (t >= 11 && t <= 13) return 'th';
  return ['th', 'st', 'nd', 'rd'][n % 10] || 'th';
}

/**
 * Distance from lon to the nearest boundary of its current part in varga N (degrees),
 * backward and forward. Used for the birth-time sensitivity panel.
 */
export function partBounds(N, lon) {
  const s = Math.floor(lon / 30) % 12;
  const d = lon - s * 30;
  if (N === 30) {
    const table = isOdd(s) ? D30_ODD : D30_EVEN;
    let lo = 0;
    for (const r of table) {
      if (d < r[0]) return { back: d - lo, fwd: r[0] - d };
      lo = r[0];
    }
  }
  const part = 30 / N;
  const i = Math.floor(d / part);
  return { back: d - i * part, fwd: (i + 1) * part - d };
}
