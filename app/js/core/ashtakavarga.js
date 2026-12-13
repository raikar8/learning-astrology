// Ashtakavarga. Benefic places (rekhas) per BPHS (Santhanam) ch. 66, following Parashara where
// he differs from Varahamihira (table cross-checked against PyJHora; totals 48, 49, 39, 54, 56,
// 52, 39 = 337). Note the naming: in BPHS / Santhanam, rekhas (lines) are the benefic points
// and dots (bindus) the malefic ones — the reverse of much modern usage.
// SAV readings: BPHS 72 (more than 30 good, 25–30 middling, below 25 adverse) and
// Phaladeepika 23.20 (above 28 good). Trikona shodhana: BPHS 67.

import { PLANET_NAMES, SIGNS } from './constants.js';

export const AV_PLANETS = ['Su', 'Mo', 'Ma', 'Me', 'Ju', 'Ve', 'Sa'];
export const AV_REFS = ['Su', 'Mo', 'Ma', 'Me', 'Ju', 'Ve', 'Sa', 'As'];

// BAV[planet][reference] = houses (counted from the reference) where the reference gives a rekha.
export const BAV_TABLE = {
  Su: { Su: [1, 2, 4, 7, 8, 9, 10, 11], Mo: [3, 6, 10, 11], Ma: [1, 2, 4, 7, 8, 9, 10, 11], Me: [3, 5, 6, 9, 10, 11, 12], Ju: [5, 6, 9, 11], Ve: [6, 7, 12], Sa: [1, 2, 4, 7, 8, 9, 10, 11], As: [3, 4, 6, 10, 11, 12] },
  Mo: { Su: [3, 6, 7, 8, 10, 11], Mo: [1, 3, 6, 7, 9, 10, 11], Ma: [2, 3, 5, 6, 10, 11], Me: [1, 3, 4, 5, 7, 8, 10, 11], Ju: [1, 2, 4, 7, 8, 10, 11], Ve: [3, 4, 5, 7, 9, 10, 11], Sa: [3, 5, 6, 11], As: [3, 6, 10, 11] },
  Ma: { Su: [3, 5, 6, 10, 11], Mo: [3, 6, 11], Ma: [1, 2, 4, 7, 8, 10, 11], Me: [3, 5, 6, 11], Ju: [6, 10, 11, 12], Ve: [6, 8, 11, 12], Sa: [1, 4, 7, 8, 9, 10, 11], As: [1, 3, 6, 10, 11] },
  Me: { Su: [5, 6, 9, 11, 12], Mo: [2, 4, 6, 8, 10, 11], Ma: [1, 2, 4, 7, 8, 9, 10, 11], Me: [1, 3, 5, 6, 9, 10, 11, 12], Ju: [6, 8, 11, 12], Ve: [1, 2, 3, 4, 5, 8, 9, 11], Sa: [1, 2, 4, 7, 8, 9, 10, 11], As: [1, 2, 4, 6, 8, 10, 11] },
  Ju: { Su: [1, 2, 3, 4, 7, 8, 9, 10, 11], Mo: [2, 5, 7, 9, 11], Ma: [1, 2, 4, 7, 8, 10, 11], Me: [1, 2, 4, 5, 6, 9, 10, 11], Ju: [1, 2, 3, 4, 7, 8, 10, 11], Ve: [2, 5, 6, 9, 10, 11], Sa: [3, 5, 6, 12], As: [1, 2, 4, 5, 6, 7, 9, 10, 11] },
  Ve: { Su: [8, 11, 12], Mo: [1, 2, 3, 4, 5, 8, 9, 11, 12], Ma: [3, 4, 6, 9, 11, 12], Me: [3, 5, 6, 9, 11], Ju: [5, 8, 9, 10, 11], Ve: [1, 2, 3, 4, 5, 8, 9, 10, 11], Sa: [3, 4, 5, 8, 9, 10, 11], As: [1, 2, 3, 4, 5, 8, 9, 11] },
  Sa: { Su: [1, 2, 4, 7, 8, 10, 11], Mo: [3, 6, 11], Ma: [3, 5, 6, 10, 11, 12], Me: [6, 8, 9, 10, 11, 12], Ju: [5, 6, 11, 12], Ve: [6, 11, 12], Sa: [3, 5, 6, 11], As: [1, 3, 4, 6, 10, 11] },
};
export const BAV_SOURCE = 'BPHS (Santhanam) 66 (Parashara\'s version)';

// Parashara vs Varahamihira differences (as summarised by P.V.R. Narasimha Rao, pp. 161–162).
export const AV_VARIANTS = [
  'Moon\'s BAV: Parashara gives a rekha in the 9th from the Moon (not the 9th from Mars); Varahamihira reverses this.',
  'Moon\'s BAV: Parashara gives a rekha in the 2nd from Jupiter (not the 12th); Varahamihira reverses this.',
  'Venus\'s BAV: Parashara gives a rekha in the 4th from Mars (not the 5th); Varahamihira reverses this.',
];

/** BPHS 67.1–5 as read: reduce each trine group by its smallest value; a group with a 0 is left alone. */
export function trikonaShodhana(arr) {
  const out = [...arr];
  for (let g = 0; g < 4; g++) {
    const grp = [g, g + 4, g + 8];
    const vals = grp.map((s) => arr[s]);
    if (vals.some((v) => v === 0)) continue;
    const mn = Math.min(...vals);
    for (const s of grp) out[s] = arr[s] - mn;
  }
  return out;
}

export function computeAshtakavarga(c) {
  const sign = (r) => (r === 'As' ? c.lagnaSign : c.points[r].sign);
  // contrib[planet][ref][sign] = 1 if ref gives planet a rekha in that sign
  const contrib = {};
  const bav = {};
  for (const p of AV_PLANETS) {
    contrib[p] = {};
    bav[p] = Array(12).fill(0);
    for (const r of AV_REFS) {
      contrib[p][r] = Array(12).fill(0);
      for (const h of BAV_TABLE[p][r]) {
        const s = (sign(r) + h - 1) % 12;
        contrib[p][r][s] = 1;
        bav[p][s] += 1;
      }
    }
  }
  const sav = Array(12).fill(0);
  for (const p of AV_PLANETS) for (let s = 0; s < 12; s++) sav[s] += bav[p][s];

  // Trikona shodhana (BPHS 67.1–5): in each trine group, reduce every sign by the smallest;
  // if any sign of the group has 0, no reduction; if all three are equal, all become 0.
  const trikona = {};
  for (const p of AV_PLANETS) trikona[p] = trikonaShodhana(bav[p]);

  const savReading = (n) => ({
    bphs: n > 30 ? 'good (more than 30)' : n >= 25 ? 'middling (25–30)' : 'adverse (below 25)',
    pd: n > 28 ? 'good (above 28)' : 'below 28',
  });
  return { contrib, bav, sav, trikona, savReading, total: sav.reduce((a, b) => a + b, 0) };
}

/** Explain one BAV cell: which references gave the rekha. */
export function explainCell(av, c, p, s) {
  const givers = AV_REFS.filter((r) => av.contrib[p][r][s]);
  const sign = (r) => (r === 'As' ? c.lagnaSign : c.points[r].sign);
  const parts = AV_REFS.map((r) => {
    const h = ((s - sign(r) + 12) % 12) + 1;
    const yes = av.contrib[p][r][s] === 1;
    return `${r === 'As' ? 'Lagna' : PLANET_NAMES[r]} (in ${SIGNS[sign(r)]}): ${SIGNS[s]} is its ${h}${['th', 'st', 'nd', 'rd'][(h % 100 - 20) % 10] || ['th', 'st', 'nd', 'rd'][h] || 'th'} → ${yes ? 'rekha' : 'none'} (rekha houses ${BAV_TABLE[p][r].join(', ')})`;
  });
  return { count: givers.length, givers, parts };
}
