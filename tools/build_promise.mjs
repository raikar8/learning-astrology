// Precompute the chart-promise comparison and every case's Life-areas scores (AA/A birth times only).
// Usage: node tools/build_promise.mjs app/data/cases.json app/data/promise.json
import { readFileSync, writeFileSync } from 'node:fs';
import { computeChart, DEFAULT_SETTINGS } from '../app/js/core/chart.js';
import { computeStrength } from '../app/js/core/strength.js';
import { detectYogas } from '../app/js/core/yogas.js';
import { caseInput } from '../app/js/core/cases.js';
import { chartScores, comparePromise } from '../app/js/core/promise.js';

const [inPath, outPath] = process.argv.slice(2);
const db = JSON.parse(readFileSync(inPath, 'utf8'));
const rows = [];
for (const rec of db.cases.filter((r) => r.trust === 'timing')) {
  const c = computeChart(caseInput(rec), DEFAULT_SETTINGS);
  const st = computeStrength(c);
  const yogas = detectYogas(c, DEFAULT_SETTINGS.nodeAspects, st);
  rows.push({ id: rec.id, name: rec.name, category: rec.category, rec, scores: chartScores(c, st, yogas) });
  process.stderr.write('.');
}
const comps = comparePromise(rows, { draws: 4000, seed: 20261216 });
// Per-chart column totals, so a lesson can show where one chart stands among the 55.
const totals = rows.map((r) => ({ id: r.id, name: r.name, category: r.category, ...Object.fromEntries(Object.entries(r.scores).map(([a, v]) => [a, { classical: v.s._classical, jaimini: v.s._jaimini, modern: v.s._modern }])) }));
writeFileSync(outPath, JSON.stringify({ generated: new Date().toISOString().slice(0, 10), settings: 'default (Lahiri ayanamsa, mean node, 8 chara karakas)', draws: 4000, people: rows.length, comps, totals }));
process.stderr.write(`\n${rows.length} charts\n`);
for (const [k, v] of Object.entries(comps)) {
  console.log(`\n== ${k}: ${v.nYes} with / ${v.nNo} without, ${v.tests} tests, Bonferroni ${(0.05 / Math.max(1, v.tests)).toFixed(4)}`);
  for (const c of v.checks) console.log(c.id.padEnd(11), 'with', (c.meanYes ?? 0).toFixed(2).padStart(6), 'without', (c.meanNo ?? 0).toFixed(2).padStart(6), 'diff', c.diff.toFixed(2).padStart(6), 'p', c.p === null ? '  -  ' : c.p.toFixed(3), 'fired', c.fired);
}
