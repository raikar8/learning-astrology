// Precompute the rule backtest over the case library (AA/A birth times only) with the default settings.
// Usage: node tools/build_backtest.mjs app/data/cases.json app/data/backtest.json
import { readFileSync, writeFileSync } from 'node:fs';
import { computeChart, DEFAULT_SETTINGS } from '../app/js/core/chart.js';
import { computeStrength } from '../app/js/core/strength.js';
import { detectYogas } from '../app/js/core/yogas.js';
import { caseInput } from '../app/js/core/cases.js';
import { ruleSeries, scoreRules, recordRange, caseEvents, STEP_DAYS } from '../app/js/core/backtest.js';

const [inPath, outPath] = process.argv.slice(2);
const db = JSON.parse(readFileSync(inPath, 'utf8'));
const people = [];
const t0 = Date.now();
for (const rec of db.cases.filter((r) => r.trust === 'timing')) {
  const c = computeChart(caseInput(rec), DEFAULT_SETTINGS);
  const st = computeStrength(c);
  const yogas = detectYogas(c, DEFAULT_SETTINGS.nodeAspects, st);
  const { from, to } = recordRange(c, rec);
  people.push({ id: rec.id, name: rec.name, birth: c.utcMs, s: ruleSeries(c, st, yogas, from, to), events: caseEvents(rec) });
  process.stderr.write('.');
}
const results = scoreRules(people, { draws: 4000, seed: 20261216 });
const out = {
  generated: new Date().toISOString().slice(0, 10), settings: 'default (Lahiri ayanamsa, Vimshottari 365.25-day year)',
  stepDays: STEP_DAYS, draws: 4000, people: people.length,
  rules: results,
};
writeFileSync(outPath, JSON.stringify(out));
process.stderr.write(`\n${people.length} charts, ${((Date.now() - t0) / 1000).toFixed(0)} s\n`);
for (const r of results) console.log(r.id.padEnd(18), String(r.nEvents).padStart(4), 'cov', (r.coverage * 100).toFixed(0).padStart(3) + '%', 'obs', r.observed.toFixed(1).padStart(6), 'exp', r.expected.toFixed(1).padStart(6), 'lift', r.lift === null ? '  -  ' : r.lift.toFixed(2), 'p', r.p === null ? '-' : r.p.toFixed(3));
