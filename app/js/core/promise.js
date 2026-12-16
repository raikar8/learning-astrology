// Chart-promise comparison: do the Life-areas checks score differently in charts where an event of that
// area is recorded and in charts where none is? (DERIVED: a test of the rules, not a rule.)
// Each check's score for one chart is its polarity times its weight (the Life-areas tally weights; a
// gate counts ±1, a modern check ±1). Groups are compared by the difference in mean score, with a seeded
// permutation test (the group labels shuffled over the same charts).

import { lifeArea, WEIGHT } from './lifeareas.js';
import { caseEvents } from './backtest.js';

export const PROMISE_AREAS = ['study', 'travel', 'marriage', 'marriage-quality'];

/** One chart's scores: per area, per check id (summed over repeats), plus column totals. */
export function chartScores(c, strength, yogas) {
  const out = {};
  for (const area of ['career', 'study', 'travel', 'marriage']) {
    const la = lifeArea(c, strength, area, { yogas });
    const s = { _classical: 0, _jaimini: 0, _modern: 0 }; const title = {};
    for (const k of la.checks) {
      if (!k.polarity) { if (!(k.id in s) && k.weight !== 'info') s[k.id] = s[k.id] || 0; continue; }
      const w = k.weight === 'G' || k.weight === 'M0' || k.weight === 'T' ? 1 : (WEIGHT[k.weight] ?? 0);
      const v = k.polarity * w;
      s[k.id] = (s[k.id] || 0) + v;
      if (k.weight === 'J1') s._jaimini += v; else if (k.weight === 'M0') s._modern += v; else if (k.weight !== 'G' && k.weight !== 'T') s._classical += v;
    }
    for (const k of la.checks) if (k.weight !== 'info' && !title[k.id]) title[k.id] = { step: k.step, source: k.source, label: k.label, weight: k.weight, rule: k.rule };
    out[area] = { s, title };
  }
  return out;
}

const MARRIED = /marri|wedding|weds\b/i;
const BREAK = /divorc|separat|annul/i;

/** Group membership for each comparison: true = "event recorded", false = "not recorded", null = left out. */
export function groupOf(rec, comp) {
  const ev = caseEvents(rec);
  if (comp === 'study' || comp === 'travel' || comp === 'marriage') return ev.some((e) => e.area === comp);
  if (comp === 'marriage-quality') {
    const m = rec.events.filter((e) => MARRIED.test(e.event) && !BREAK.test(e.event)).length;
    const b = rec.events.some((e) => BREAK.test(e.event));
    if (m === 0 && !b) return null; // no marriage recorded: not part of this comparison
    return b || m >= 2;            // true = divorce or a second marriage recorded
  }
  return null;
}

export const COMP_TEXT = {
  study: { area: 'study', yes: 'study event recorded', no: 'none recorded', expect: 'Charts with a recorded study event should score higher if the study checks work.' },
  travel: { area: 'travel', yes: 'travel or residence abroad recorded', no: 'none recorded', expect: 'Charts with a recorded move or journey abroad should score higher if the travel checks work.' },
  marriage: { area: 'marriage', yes: 'marriage recorded', no: 'none recorded', expect: 'The marriage checks mostly judge the quality of marriage, not whether it happens, so little difference is expected here.' },
  'marriage-quality': { area: 'marriage', yes: 'divorce or a second marriage recorded', no: 'one marriage, no divorce recorded', expect: 'The classical 7th-house afflictions speak of unhappiness and breaks, so the "divorce or remarriage" group should score lower if they work.' },
};

function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const mean = (a) => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : null);

/**
 * rows: [{ id, name, scores (from chartScores), rec }]. Returns per comparison the list of checks with
 * the two group means, their difference, a two-sided permutation p and the counts.
 */
export function comparePromise(rows, { draws = 4000, seed = 20261216 } = {}) {
  const out = {};
  for (const comp of PROMISE_AREAS) {
    const area = COMP_TEXT[comp].area;
    const members = rows.map((r) => ({ r, g: groupOf(r.rec, comp) })).filter((x) => x.g !== null);
    const yes = members.filter((x) => x.g).length; const no = members.length - yes;
    const ids = new Set(); for (const { r } of members) for (const k of Object.keys(r.scores[area].s)) ids.add(k);
    const titles = {}; for (const { r } of members) Object.assign(titles, r.scores[area].title);
    const checks = [];
    for (const id of ids) {
      const vals = members.map(({ r, g }) => ({ v: r.scores[area].s[id] ?? 0, g }));
      const a = vals.filter((x) => x.g).map((x) => x.v); const b = vals.filter((x) => !x.g).map((x) => x.v);
      const diff = mean(a) - mean(b);
      const fired = vals.filter((x) => x.v !== 0).length;
      let p = null;
      if (yes >= 3 && no >= 3 && fired > 0) {
        const all = vals.map((x) => x.v); const R = rng(seed + id.length * 7919 + comp.length); let ge = 0;
        for (let d = 0; d < draws; d++) {
          const sh = all.slice(); for (let i = sh.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [sh[i], sh[j]] = [sh[j], sh[i]]; }
          const dd = mean(sh.slice(0, yes)) - mean(sh.slice(yes));
          if (Math.abs(dd) >= Math.abs(diff) - 1e-12) ge++;
        }
        p = (ge + 1) / (draws + 1);
      }
      checks.push({ id, ...(titles[id] || {}), meanYes: mean(a), meanNo: mean(b), diff, p, fired, plusYes: a.filter((v) => v > 0).length, minusYes: a.filter((v) => v < 0).length, plusNo: b.filter((v) => v > 0).length, minusNo: b.filter((v) => v < 0).length });
    }
    checks.sort((x, y) => (x.id.startsWith('_') ? -1 : 0) - (y.id.startsWith('_') ? -1 : 0) || (x.step ?? 9) - (y.step ?? 9) || x.id.localeCompare(y.id));
    out[comp] = { ...COMP_TEXT[comp], nYes: yes, nNo: no, tests: checks.filter((c) => c.p !== null).length, checks, members: members.map(({ r, g }) => ({ id: r.id, name: r.name, g, total: r.scores[area].s._classical })) };
  }
  return out;
}
