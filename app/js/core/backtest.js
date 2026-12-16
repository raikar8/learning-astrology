// Rule backtest: how often each timing rule's window is open, and whether recorded events fall inside it
// more often than chance. Everything here is DERIVED (statistics, not astrology): no classical text tests its rules.
//
// Method
//  1. For each chart, each rule becomes a weekly open/closed series from age 14 to the end of the record
//     (death, today, or age 80, whichever is first).
//  2. An event dated to the day counts 1 if the window is open that week, 0 if not. An event dated only to the
//     month or year counts the fraction of its weeks that are open (so "1903" with a window open half that year = 0.5).
//  3. Chance baseline, age-matched: the same event ages, laid on the OTHER charts in the set. This keeps the fact
//     that marriages cluster in the twenties from flattering a rule. Expected = the mean over those charts.
//  4. p-value by Monte Carlo (seeded, reproducible): each event is moved to a random other chart at the same age,
//     many times; p = share of shuffles whose total is at least the observed total.

import { lifeArea, doubleTransit, jupiterSaturnPath, AREA_META } from './lifeareas.js';
import { marriageTiming } from './gochara.js';
import { eventArea, eventSpan } from './cases.js';
import { kpChart, kpSeries } from './kp.js';

export const YEAR = 365.25 * 864e5;
export const STEP_DAYS = 7;
const STEP = STEP_DAYS * 864e5;

export const AREAS = ['career', 'marriage', 'study', 'travel'];
const GENERIC = [
  { key: 'dasha2', name: 'Antardasha lord is one of the area\'s period planets', label: 'MODERN', source: 'grading after B.V. Raman; period planets cited per area in Life areas' },
  { key: 'dasha1', name: 'Mahadasha or antardasha lord is one of them', label: 'MODERN', source: 'grading after B.V. Raman' },
  { key: 'dt', name: 'Jupiter–Saturn double transit on the house or its lord', label: 'MODERN', source: 'K.N. Rao' },
  { key: 'win', name: 'Window: antardasha support and double transit together', label: 'DERIVED', source: 'this app\'s combination' },
];
const MARRIAGE = [
  { key: 'R14', name: 'Dasha of the stronger 7th-lord dispositor + Jupiter in trine', label: 'CLASSICAL', source: 'Phal. 10.14; JP 14.28' },
  { key: 'R14b', name: 'Dasha of the stronger of Venus and Moon + Jupiter in trine', label: 'CLASSICAL', source: 'JP 14.28 (fallback)' },
  { key: 'R13', name: 'Dasha of a planet in, aspecting or owning the 7th', label: 'CLASSICAL', source: 'Phal. 10.13' },
  { key: 'R13t', name: 'Lagna lord transiting the 7th sign', label: 'CLASSICAL', source: 'Phal. 10.13' },
  { key: 'R12', name: 'Venus or 7th lord in a trine to the Lagna lord\'s sign or navamsa', label: 'CLASSICAL', source: 'Phal. 10.12' },
  { key: 'R29', name: 'Dasha or bhukti of the 7th lord joined with Venus', label: 'CLASSICAL', source: 'JP 14.29' },
  { key: 'R27a', name: 'Jupiter over the sum of the Lagna and 7th lords', label: 'CLASSICAL', source: 'JP 14.27' },
  { key: 'R27b', name: 'Jupiter over the sum of the Moon\'s star lord and 7th lord', label: 'CLASSICAL', source: 'JP 14.27' },
];
// KP (Krishnamurti Paddhati), its own method: Placidus houses, KP ayanamsa, four-level significators.
// The Readers time events in the periods of significators (Reader VI p. 276; Reader IV p. 198); how many
// of the period lords must signify is not fixed there, so three strictnesses are tested.
const KP_SRC = 'KP Readers: Reader VI p. 276, Reader IV p. 198 (houses per area: Life area table in the KP tab)';
const KP_RULES = [
  { key: 'kpB', name: 'KP: bhukti lord signifies the area\'s houses', label: 'MODERN: K.S. Krishnamurti', source: KP_SRC },
  { key: 'kp2', name: 'KP: dasha and bhukti lords both signify them', label: 'MODERN: K.S. Krishnamurti', source: KP_SRC + '; the "both" condition is this app\'s summary' },
  { key: 'kp3', name: 'KP: dasha, bhukti and antara lords all signify them', label: 'MODERN: K.S. Krishnamurti', source: KP_SRC + '; the "all three" condition is this app\'s summary' },
];
export const RULES = [
  ...AREAS.flatMap((a) => GENERIC.map((g) => ({ ...g, id: `${a}.${g.key}`, area: a }))),
  ...AREAS.flatMap((a) => KP_RULES.map((g) => ({ ...g, id: `${a}.${g.key}`, area: a }))),
  ...MARRIAGE.map((m) => ({ ...m, id: `marriage.${m.key}`, area: 'marriage' })),
];

/** End of the usable record: death (if dated), today, or age 80. */
export function recordRange(c, rec) {
  const death = (rec?.events || []).filter((e) => eventArea(e.event) === 'death').map((e) => eventSpan(e.date)?.from).filter(Boolean);
  const end = Math.min(c.utcMs + 80 * YEAR, Date.now(), ...death);
  return { from: c.utcMs + 14 * YEAR, to: end };
}

/** Weekly open/closed series (Uint8Array) for every rule, over [from, to]. */
export function ruleSeries(c, strength, yogas, from, to) {
  const n = Math.max(0, Math.floor((to - from) / STEP) + 1);
  const t = Array.from({ length: n }, (_, i) => from + i * STEP);
  const out = {};
  const tp = jupiterSaturnPath(c, from, from + (n - 1) * STEP, STEP_DAYS);
  for (const a of AREAS) {
    const la = lifeArea(c, strength, a, { yogas });
    const grade = new Uint8Array(n); let j = 0;
    const sup = la.support;
    for (let i = 0; i < n; i++) { while (j < sup.length && sup[j].end <= t[i]) j++; grade[i] = j < sup.length && t[i] >= sup[j].start ? sup[j].grade : 0; }
    const dt = doubleTransit(c, a, tp).map((x) => (x.on ? 1 : 0));
    out[`${a}.dasha2`] = grade.map((g) => (g >= 2 ? 1 : 0));
    out[`${a}.dasha1`] = grade.map((g) => (g >= 1 ? 1 : 0));
    out[`${a}.dt`] = Uint8Array.from(dt);
    out[`${a}.win`] = grade.map((g, i) => (g >= 2 && dt[i] ? 1 : 0));
  }
  const k = kpChart(c);
  for (const a of AREAS) {
    const ks = kpSeries(k, a, from, STEP, n);
    out[`${a}.kpB`] = ks.bh; out[`${a}.kp2`] = ks.both; out[`${a}.kp3`] = ks.all3;
  }
  const mt = marriageTiming(c, strength, from, from + (n - 1) * STEP, STEP_DAYS);
  for (const m of MARRIAGE) {
    const r = mt.rows[m.key];
    out[`marriage.${m.key}`] = Uint8Array.from({ length: n }, (_, i) => (r[i] ? 1 : 0));
  }
  return { from, step: STEP, n, series: out };
}

/** Share of weeks open between two moments (clipped to the series). null if the span is outside it. */
export function openFraction(s, arr, a, b) {
  const i0 = Math.floor((a - s.from) / s.step); const i1 = Math.floor((b - 1 - s.from) / s.step);
  if (i0 < 0 || i1 >= s.n || i1 < i0) return null;
  let k = 0; for (let i = i0; i <= i1; i++) k += arr[i];
  return k / (i1 - i0 + 1);
}

function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

/**
 * people: [{ id, name, birth, s (ruleSeries), events: [{date, event, from, to}] }]
 * Returns one result per rule.
 */
export function scoreRules(people, { draws = 4000, seed = 1 } = {}) {
  return RULES.map((rule) => {
    const evs = [];
    for (const p of people) {
      const arr = p.s.series[rule.id];
      for (const e of p.events) {
        if (e.area !== rule.area) continue;
        const obs = openFraction(p.s, arr, e.from, e.to);
        if (obs === null) continue;
        // age-matched alternatives: the same ages on every other chart that covers them
        const alts = [];
        for (const q of people) {
          if (q === p) continue;
          const v = openFraction(q.s, q.s.series[rule.id], q.birth + (e.from - p.birth), q.birth + (e.to - p.birth));
          if (v !== null) alts.push(v);
        }
        if (!alts.length) continue;
        evs.push({ id: p.id, name: p.name, date: e.date, event: e.event, open: obs, expected: alts.reduce((x, y) => x + y, 0) / alts.length, alts });
      }
    }
    const coverage = people.length ? people.reduce((x, p) => { const a = p.s.series[rule.id]; let k = 0; for (const v of a) k += v; return x + (a.length ? k / a.length : 0); }, 0) / people.length : 0;
    const observed = evs.reduce((x, e) => x + e.open, 0);
    const expected = evs.reduce((x, e) => x + e.expected, 0);
    let ge = 0; const R = rng(seed);
    for (let d = 0; d < draws; d++) {
      let sum = 0; for (const e of evs) sum += e.alts[Math.floor(R() * e.alts.length)];
      if (sum >= observed - 1e-9) ge++;
    }
    return {
      ...rule, nEvents: evs.length, nPeople: new Set(evs.map((e) => e.id)).size, coverage, observed, expected,
      lift: expected > 0 ? observed / expected : null, p: evs.length ? (ge + 1) / (draws + 1) : null,
      events: evs.map(({ alts, ...e }) => e),
    };
  });
}

/** Events of a case record, tagged by area, as moments. */
export function caseEvents(rec) {
  return rec.events.map((e) => { const sp = eventSpan(e.date); const area = eventArea(e.event); return sp && area !== 'death' ? { date: e.date, event: e.event, area, from: sp.from, to: sp.to } : null; }).filter(Boolean);
}

export { AREA_META };
