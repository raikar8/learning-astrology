// Case-study library and life timeline. Lines up dated events with the dasha clock and slow-planet
// transits so the learner can look for patterns; it states no cause and no outcome.

import { PLANET_NAMES, SIGNS } from '../core/constants.js';
import { caseInput, eventContext, lordRole, TRUST_TEXT } from '../core/cases.js';
import { pratyantars, transitPath, transitHouse } from '../core/timing.js';

export const CATEGORIES = [
  ['spiritual', 'Spiritual'], ['politician', 'Politicians'], ['singer', 'Singers'], ['actor', 'Actors'],
  ['painter', 'Painters'], ['scientist', 'Scientists'], ['rose-fall', 'Rose then fell'], ['fall-rise', 'Fell then rose'],
];
const CAT_NAME = Object.fromEntries(CATEGORIES);
const AREA = { career: ['Career / status', 'var(--c-career)'], study: ['Study', 'var(--c-study)'], marriage: ['Marriage', 'var(--c-marriage)'], travel: ['Travel / residence', 'var(--c-travel)'] };
const PCOL = { Su: '#e8a33d', Mo: '#9aa5b1', Ma: '#d64545', Me: '#3fa34d', Ju: '#e6c229', Ve: '#d98cb3', Sa: '#4a5a8a', Ra: '#7a6a58', Ke: '#a0785a' };
const ordinal = (n) => `${n}${n === 1 ? 'st' : n === 2 ? 'nd' : n === 3 ? 'rd' : 'th'}`;
const yr = (ms) => new Date(ms).getUTCFullYear();

let DB = null;
export async function loadCases() {
  if (!DB) DB = fetch('data/cases.json').then((r) => r.json());
  return DB;
}

/** The library: category and reliability filters, one card per person. */
export function renderLibrary(el, db, { esc, filter, onPick, onFilter }) {
  const f = filter || { cat: 'all', trust: 'timing' };
  const list = db.cases.filter((r) => (f.cat === 'all' || r.category === f.cat) && (f.trust === 'all' || r.trust === f.trust));
  const counts = Object.fromEntries(CATEGORIES.map(([k]) => [k, db.cases.filter((r) => r.category === k && (f.trust === 'all' || r.trust === f.trust)).length]));
  const catBtns = [['all', 'All'], ...CATEGORIES].map(([k, n]) => `<button class="chip ${f.cat === k ? 'on' : ''}" data-cat="${k}">${n}${k === 'all' ? '' : ` <span class="muted">${counts[k]}</span>`}</button>`).join('');
  const trustBtns = [['timing', 'AA/A only'], ['caution', 'B'], ['unsafe', 'C/DD'], ['untimed', 'No time'], ['all', 'All ratings']]
    .map(([k, n]) => `<button class="chip ${f.trust === k ? 'on' : ''}" data-trust="${k}">${n}</button>`).join('');
  el.innerHTML = `
    <div class="card small">
      <h3>Case studies: famous charts with dated events</h3>
      <p>Pick a person to load their chart into every tab and see their life laid against the dasha clock and the slow planets' transits. Use it to test what the classics say, on real lives — the app shows the facts side by side and draws no conclusion.</p>
      <p><b>Data quality matters more than anything else here.</b> Birth times carry a Rodden rating: AA = birth certificate or record, A = quoted from the person or family, B = biography, C = approximate or rectified, DD = conflicting sources, X = no time. Only AA/A charts are fit for Lagna, house and dasha work. Birth data from Astro-Databank (astro.com) or Astrotheme as stated per chart; event dates from encyclopaedias, each with its source link.</p>
      <div class="chips">${catBtns}</div>
      <div class="chips">${trustBtns}</div>
    </div>
    <div class="casegrid">${list.map((r) => `
      <button class="casecard t-${r.trust}" data-id="${esc(r.id)}">
        <b>${esc(r.name)}</b>
        <span class="small muted">${esc(CAT_NAME[r.category] || r.category)} · ${esc(r.date)} ${esc(r.time || '(no time)')}</span>
        <span class="small">${esc(r.place)}</span>
        <span class="rating">${esc(r.rodden)}</span>
      </button>`).join('') || '<p class="muted">No charts match these filters.</p>'}</div>`;
  el.querySelectorAll('[data-cat]').forEach((b) => b.addEventListener('click', () => onFilter({ ...f, cat: b.dataset.cat })));
  el.querySelectorAll('[data-trust]').forEach((b) => b.addEventListener('click', () => onFilter({ ...f, trust: b.dataset.trust })));
  el.querySelectorAll('.casecard').forEach((b) => b.addEventListener('click', () => onPick(db.cases.find((r) => r.id === b.dataset.id))));
}

export { caseInput };

/** SVG life timeline: mahadasha band, antardasha band, Jupiter and Saturn by house from the Moon, event markers. */
function timeline(c, rec, rows) {
  const W = 1000; const L = 70; const R = 10;
  const t0 = c.utcMs;
  const lastEv = Math.max(...rows.map((r) => r.ctx.span.to), t0 + 20 * 365.25 * 864e5);
  const t1 = Math.min(c.dasha.periods.at(-1).end, lastEv + 3 * 365.25 * 864e5);
  const x = (ms) => L + ((ms - t0) / (t1 - t0)) * (W - L - R);
  const clip = (a, b) => [Math.max(a, t0), Math.min(b, t1)];
  let svg = '';
  const band = (y, h, label) => { svg += `<text x="4" y="${y + h / 2 + 4}" class="tl-lab">${label}</text>`; };
  // Mahadasha
  band(20, 26, 'Dasha');
  for (const p of c.dasha.periods) {
    const [a, b] = clip(p.start, p.end); if (b <= a) continue;
    svg += `<rect x="${x(a)}" y="20" width="${x(b) - x(a)}" height="26" fill="${PCOL[p.lord]}" opacity=".85"><title>${PLANET_NAMES[p.lord]} mahadasha ${yr(p.start)}–${yr(p.end)}</title></rect>`;
    if (x(b) - x(a) > 26) svg += `<text x="${(x(a) + x(b)) / 2}" y="37" class="tl-in">${p.lord}</text>`;
    // Antardasha
    for (const ad of p.antar) {
      const [c1, c2] = clip(ad.start, ad.end); if (c2 <= c1) continue;
      svg += `<rect x="${x(c1)}" y="50" width="${Math.max(0.5, x(c2) - x(c1) - 0.5)}" height="14" fill="${PCOL[ad.lord]}" opacity=".7"><title>${PLANET_NAMES[p.lord]}–${PLANET_NAMES[ad.lord]} ${yr(ad.start)}–${yr(ad.end)}</title></rect>`;
      if (x(c2) - x(c1) > 16) svg += `<text x="${(x(c1) + x(c2)) / 2}" y="61" class="tl-in tl-s">${ad.lord}</text>`;
    }
  }
  band(50, 14, 'Antar');
  // Transits from the Moon (sampled every 10 days)
  const tp = transitPath(c.settings, t0, t1, 10, ['Ju', 'Sa']);
  const moon = c.points.Mo.sign;
  [['Ju', 78], ['Sa', 100]].forEach(([k, y]) => {
    band(y, 16, `${k} from ☽`);
    let segStart = 0;
    for (let i = 1; i <= tp.t.length; i++) {
      const h0 = transitHouse(tp.lon[k][segStart], moon);
      const h1 = i < tp.t.length ? transitHouse(tp.lon[k][i], moon) : -1;
      if (h1 !== h0) {
        const a = x(tp.t[segStart]); const b = x(tp.t[Math.min(i, tp.t.length - 1)]);
        svg += `<rect x="${a}" y="${y}" width="${Math.max(0.5, b - a)}" height="16" class="tl-h h${h0}"><title>${PLANET_NAMES[k]} in the ${ordinal(h0)} from the natal Moon (${SIGNS[(moon + h0 - 1) % 12]}), ${new Date(tp.t[segStart]).toISOString().slice(0, 10)}</title></rect>`;
        if (b - a > 11) svg += `<text x="${(a + b) / 2}" y="${y + 12}" class="tl-in tl-s">${h0}</text>`;
        segStart = i;
      }
    }
  });
  // Year ticks
  for (let y = Math.ceil(yr(t0) / 10) * 10; y <= yr(t1); y += 10) {
    const xx = x(Date.UTC(y, 0, 1));
    svg += `<line x1="${xx}" x2="${xx}" y1="16" y2="122" class="tl-tick"/><text x="${xx}" y="134" class="tl-yr">${y}</text>`;
  }
  // Events
  rows.forEach((r, i) => {
    const a = x(r.ctx.span.from); const b = x(r.ctx.span.to);
    const col = AREA[r.ctx.area]?.[1] || 'var(--muted)';
    svg += `<rect x="${a}" y="14" width="${Math.max(2, b - a)}" height="110" fill="${col}" opacity=".18"/><line x1="${(a + b) / 2}" x2="${(a + b) / 2}" y1="14" y2="124" stroke="${col}" stroke-width="1.5"/>
      <circle cx="${(a + b) / 2}" cy="8" r="7.5" fill="${col}"/><text x="${(a + b) / 2}" y="11.5" class="tl-num">${i + 1}</text>`;
  });
  return `<svg viewBox="0 0 ${W} 140" class="timeline" role="img" aria-label="Life timeline">${svg}</svg>`;
}

/** The study view for a loaded case: header, timeline and event-by-event table. */
export function renderCaseStudy(el, c, rec, { esc, badge }) {
  const rows = rec.events.map((ev) => ({ ev, ctx: eventContext(c, ev) })).filter((r) => r.ctx && r.ctx.area !== 'death');
  const role = (p) => { const r = lordRole(c, p); return `${PLANET_NAMES[p]} (${r.rules.length ? `rules ${r.rules.map(ordinal).join(' & ')}, ` : ''}in ${ordinal(r.sits)})`; };
  const alt = rec.alternatives ? `<p class="small"><b>Alternative times on record:</b> ${esc(typeof rec.alternatives === 'string' ? rec.alternatives : JSON.stringify(rec.alternatives))}. Load the chart, change the time and compare the Lagna in the Birth-time sensitivity tab.</p>` : '';
  const trs = rows.map(({ ev, ctx }, i) => {
    const pd = ctx.at ? pratyantars(ctx.at.md.lord, ctx.at.ad).find((x) => ctx.span.mid >= x.start && ctx.span.mid < x.end) : null;
    const dashaCell = ctx.span.precision === 'year'
      ? `${ctx.overlapping.map((o) => `${o.md}–${o.ad}`).join(', ')} <span class="muted">(year only: every antardasha running that year)</span>`
      : `${ctx.at.md.lord}–${ctx.at.ad.lord}–${pd ? pd.lord : '?'}${ctx.span.precision === 'month' ? ' <span class="muted">(mid-month)</span>' : ''}`;
    const lordList = ctx.span.precision === 'year' ? ctx.overlapping.flatMap((o) => [o.md, o.ad]) : ctx.at ? [ctx.at.md.lord, ctx.at.ad.lord] : [];
    const lords = [...new Set(lordList)].map(role).join('; ');
    const t = ctx.transit;
    return `<tr><td class="num"><span class="evnum" style="background:${AREA[ctx.area][1]}">${i + 1}</span></td>
      <td class="num">${esc(ev.date)}</td>
      <td>${esc(ev.event)} ${ev.source ? `<a href="${esc(ev.source)}" target="_blank" rel="noopener" class="small">source</a>` : ''}<br><span class="small muted">${AREA[ctx.area][0]}</span></td>
      <td>${dashaCell}<br><span class="small muted">${lords}</span></td>
      <td class="small">Ju ${t.Ju.fromMoon} / ${t.Ju.fromLagna}<br>Sa ${t.Sa.fromMoon} / ${t.Sa.fromLagna}<br>Ra ${t.Ra.fromMoon} / ${t.Ra.fromLagna}</td></tr>`;
  }).join('');
  el.innerHTML = `
    <div class="card case-head t-${rec.trust}">
      <h3>${esc(rec.name)} <span class="rating">${esc(rec.rodden)}</span></h3>
      <p class="small">${esc(rec.date)} ${esc(rec.time || '(no time — noon used)')} ${esc(rec.timeBasis === 'LMT' ? 'local mean time' : 'clock time')} (UTC${esc(caseInput(rec).offsetText)}), ${esc(rec.place)} · <a href="${esc(String(rec.source).match(/https?:\/\/\S+/)?.[0] || '#')}" target="_blank" rel="noopener">birth-data source</a></p>
      <p class="small"><b>${esc(TRUST_TEXT[rec.trust])}</b> ${esc(String(rec.source).replace(/https?:\/\/\S+/, '').trim())}</p>
      ${alt}
    </div>
    <div class="card">
      <h3>Life timeline</h3>
      <div class="tlwrap">${timeline(c, rec, rows)}</div>
      <p class="small muted">Top: mahadasha and antardasha (Vimshottari, BPHS 46 and 51). Then Jupiter and Saturn by transit, numbered by house counted from the natal Moon — the reference Phaladeepika 26 uses for transit results. Numbered markers are the events below, coloured by life area: ${Object.values(AREA).map(([n, col]) => `<span style="color:${col}">■</span> ${n}`).join(' · ')}. A shaded band means the date is known only to the year or month. Hover for details.</p>
    </div>
    <div class="tablewrap"><table class="case-events"><thead><tr><th></th><th>Date</th><th>Event</th><th>Dasha running (MD–AD–PD) · what the lords rule and occupy</th><th>Transit house<br>from Moon / Lagna</th></tr></thead><tbody>${trs}</tbody></table></div>
    <div class="card small">
      <h3>How to study this ${badge('DERIVED')}</h3>
      <ol>
        <li>For each event, note which houses the mahadasha and antardasha lords rule and occupy (from the Lagna). Ask whether they connect to the event's house — the 10th for career, the 4th/5th (and 2nd) for study, the 7th (and 2nd) for marriage, the 9th/12th for travel and residence.</li>
        <li>Look at Jupiter and Saturn by transit from the Moon and Lagna at the same moment.</li>
        <li>Compare events of the same kind across several people before trusting a pattern. One chart proves nothing.</li>
      </ol>
      <p class="muted">Event areas are tagged from the event wording by keyword (DERIVED), only to colour and filter. Deaths are left out: longevity is outside this app's scope. Event dates and descriptions come from encyclopaedias and should be checked before drawing conclusions.</p>
    </div>`;
}
