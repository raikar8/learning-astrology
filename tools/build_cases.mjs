// Builds app/data/cases.json (famous charts for case studies) from the research notes.
// Usage: node tools/build_cases.mjs <notes-dir> <out.json>
// Each notes file ends with a ```json array; birth data were read from Astro-Databank
// (or Astrotheme where stated), events from encyclopaedias — sources are kept per record.
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const [dir, out] = process.argv.slice(2);
const FILES = ['famous_spiritual_scientists.md', 'famous_politicians_rise_fall.md', 'famous_singers_actors.md', 'famous_painters_fall_rise.md'];
const CAT = (c) => (/rose.?then.?fell/i.test(c) ? 'rose-fall' : /fell.?then.?rose/i.test(c) ? 'fall-rise' : c.toLowerCase());
const TRUST = (r, time) => {
  if (!time || !/^\d{1,2}:\d{2}/.test(time)) return 'untimed';
  if (r === 'AA' || r === 'A') return 'timing';
  if (r === 'B') return 'caution';
  if (r === 'C' || r === 'DD') return 'unsafe';
  return 'untimed';
};
const recs = [];
for (const f of FILES) {
  const t = readFileSync(join(dir, f), 'utf8');
  const m = [...t.matchAll(/```json\s*\n([\s\S]*?)\n```/g)].at(-1);
  for (const r of JSON.parse(m[1])) {
    const time = String(r.time || '');
    recs.push({
      id: r.name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
      name: r.name, category: CAT(r.category), flaggedNote: /flagged/i.test(r.category) ? r.category : undefined,
      date: r.date, time, timeBasis: r.timeBasis, place: r.place, lat: +r.lat, lon: +r.lon,
      utcOffset: +r.utcOffset, tzName: r.tzName || null, rodden: r.rodden || 'unrated', trust: TRUST(r.rodden, time),
      source: r.source, alternatives: r.alternatives || undefined,
      events: (r.events || []).map((e) => ({ date: String(e.date), event: e.event, source: e.source })),
    });
  }
}
const seen = new Set();
const uniq = recs.filter((r) => (seen.has(r.id) ? false : seen.add(r.id)));
writeFileSync(out, JSON.stringify({ built: new Date().toISOString().slice(0, 10), note: 'Birth data and Rodden ratings: Astro-Databank (astro.com) or Astrotheme as stated per record; events: encyclopaedias, sources per event. Ratings: AA birth record, A from memory/quoted, B biography, C caution, DD conflicting, X no time.', cases: uniq }, null, 1));
console.log(uniq.length, 'cases;', Object.entries(uniq.reduce((a, r) => ((a[r.trust] = (a[r.trust] || 0) + 1), a), {})).map((x) => x.join(' ')).join(', '));
for (const r of uniq) if (r.trust === 'untimed' || !/^\d{4}-\d{2}-\d{2}$/.test(r.date)) console.log('  ', r.name, r.date, JSON.stringify(r.time), r.rodden);
