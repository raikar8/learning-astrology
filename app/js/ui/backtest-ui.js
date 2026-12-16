// Rule tests tab: do events fall inside each timing rule's windows more often than chance?
// Data: data/backtest.json, built by tools/build_backtest.mjs over the AA/A case charts.

const OBS = 'var(--obs)'; const CHANCE = 'var(--muted)';
const AREA_NAME = { career: 'Career', marriage: 'Marriage', study: 'Study', travel: 'Travel' };
const pct = (x) => `${Math.round(x * 100)}%`;
const SHORT = {
  dasha2: 'Antardasha of an area planet', dasha1: 'Any dasha lord an area planet', dt: 'Jupiter–Saturn double transit', win: 'Window (antardasha + double transit)',
  kpB: 'KP: bhukti lord', kp2: 'KP: dasha + bhukti lords', kp3: 'KP: dasha + bhukti + antara',
  R14: 'Phal. 10.14 / JP 14.28', R14b: 'JP 14.28 fallback (Venus/Moon)', R13: 'Phal. 10.13 dasha', R13t: 'Phal. 10.13 Lagna-lord transit',
  R12: 'Phal. 10.12 Venus/7th-lord transit', R29: 'JP 14.29 (7th lord with Venus)', R27a: 'JP 14.27 (Lagna + 7th lords)', R27b: 'JP 14.27 (star lord + 7th lord)',
};

export async function loadBacktest() {
  const r = await fetch('data/backtest.json');
  if (!r.ok) throw new Error(`backtest.json: ${r.status}`);
  return r.json();
}

function verdict(r, alpha) {
  if (!r.nEvents) return 'no events to test';
  if (r.nEvents < 20) return 'too few events to judge';
  if (r.p <= alpha) return 'above chance, survives the correction';
  if (r.p <= 0.05) return 'above chance at 5%, but not after correcting for the number of rules tested';
  if (r.lift !== null && r.lift < 1) return 'below chance';
  return 'no better than chance';
}

function dotPlot(rows, esc) {
  const W = 760; const L = 250; const R = 24; const rh = 26; const top = 30;
  const x = (v) => L + v * (W - L - R);
  let svg = '';
  for (let v = 0; v <= 1.0001; v += 0.25) svg += `<line x1="${x(v)}" x2="${x(v)}" y1="${top - 8}" y2="${top + rows.length * rh}" stroke="var(--line)" stroke-width="1"/><text x="${x(v)}" y="${top - 12}" class="tl-yr" text-anchor="middle">${pct(v)}</text>`;
  rows.forEach((r, i) => {
    const y = top + i * rh + rh / 2;
    const o = r.nEvents ? r.observed / r.nEvents : 0; const e = r.nEvents ? r.expected / r.nEvents : 0;
    svg += `<text x="${L - 10}" y="${y + 4}" class="tl-lab" text-anchor="end">${esc(r.short)}</text>`;
    if (!r.nEvents) return;
    svg += `<line x1="${x(Math.min(o, e))}" x2="${x(Math.max(o, e))}" y1="${y}" y2="${y}" stroke="var(--muted)" stroke-width="2"/>`;
    svg += `<circle cx="${x(e)}" cy="${y}" r="6" fill="var(--panel)" stroke="${CHANCE}" stroke-width="2"><title>${esc(r.name)} — chance (same ages, other charts): ${pct(e)} of events</title></circle>`;
    svg += `<circle cx="${x(o)}" cy="${y}" r="6" fill="${OBS}" stroke="var(--panel)" stroke-width="2"><title>${esc(r.name)} — observed: ${r.observed.toFixed(1)} of ${r.nEvents} events (${pct(o)}) inside its windows; p = ${r.p.toFixed(3)}</title></circle>`;
    // invisible wider hit target
    svg += `<rect x="${L}" y="${y - rh / 2}" width="${W - L - R}" height="${rh}" fill="transparent"><title>${esc(r.name)}: observed ${pct(o)} vs chance ${pct(e)} of events in window; window open ${pct(r.coverage)} of the record; p = ${r.p.toFixed(3)}</title></rect>`;
  });
  const h = top + rows.length * rh + 8;
  return `<div class="tlwrap"><svg viewBox="0 0 ${W} ${h}" class="btplot" role="img" aria-label="Share of events inside each rule's windows, observed versus chance">${svg}</svg></div>
    <p class="small legend"><span style="color:${OBS}">●</span> observed: share of events inside the rule's windows &nbsp; <span style="color:${CHANCE}">○</span> chance: the same event ages on the other charts</p>`;
}

export function renderBacktest(el, bt, ui, { esc, badge }) {
  const area = ui.area || 'marriage';
  const k = bt.rules.length; const alpha = 0.05 / k;
  const rows = bt.rules.filter((r) => r.area === area).map((r) => ({ ...r, short: SHORT[r.id.split('.')[1]] || r.name }));
  const n = rows[0]?.nEvents ?? 0;
  const table = rows.map((r) => `<tr>
      <td>${esc(r.name)}<br><span class="small muted">${esc(r.source)}</span></td><td>${badge(r.label)}</td>
      <td class="num">${pct(r.coverage)}</td><td class="num">${r.nEvents}</td>
      <td class="num">${r.nEvents ? `${r.observed.toFixed(1)} (${pct(r.observed / r.nEvents)})` : '—'}</td>
      <td class="num">${r.nEvents ? `${r.expected.toFixed(1)} (${pct(r.expected / r.nEvents)})` : '—'}</td>
      <td class="num">${r.lift === null ? '—' : r.lift.toFixed(2)}</td><td class="num">${r.p === null ? '—' : r.p.toFixed(3)}</td>
      <td class="small">${verdict(r, alpha)}</td></tr>`).join('');
  const details = rows.filter((r) => r.nEvents).map((r) => `<details class="small"><summary>${esc(r.name)} — the ${r.nEvents} events</summary><table class="checks"><thead><tr><th>Person</th><th>Date</th><th>Event</th><th>Window open</th><th>Chance</th></tr></thead><tbody>${r.events.map((e) => `<tr><td>${esc(e.name)}</td><td class="num">${esc(e.date)}</td><td>${esc(e.event)}</td><td class="num">${pct(e.open)}</td><td class="num">${pct(e.expected)}</td></tr>`).join('')}</tbody></table></details>`).join('');
  el.innerHTML = `
    <div class="card small">
      <h3>Rule tests: do events fall inside the windows more often than chance? ${badge('DERIVED')}</h3>
      <p>A timing rule is only useful if events fall inside its windows more often than they would by luck. A rule whose window is open most of a life will "catch" most events and still tell you nothing. This tab tests every timing rule the app draws against the dated events of the ${bt.people} case charts with AA or A birth times.</p>
      <ol>
        <li>Each rule becomes a week-by-week open/closed series for each chart, from age 14 to death, today or age 80.</li>
        <li>An event dated to the day counts 1 if the window is open that week, 0 if not. An event known only to the month or year counts the share of its weeks that are open.</li>
        <li><b>Chance</b> is age-matched: the same event ages laid on the other ${bt.people - 1} charts. Most marriages fall in the twenties, so a plain "any date" baseline would flatter rules that happen to favour those years.</li>
        <li><b>p</b>: each event is moved to a random other chart at the same age, ${bt.draws.toLocaleString()} times. p is the share of these shuffles that catch at least as many events as the rule did. <b>Lift</b> = observed ÷ chance.</li>
        <li>${k} rules are tested, so about one in twenty will look "significant" at 5% by luck alone. A rule needs p below 0.05 ÷ ${k} = ${alpha.toFixed(4)} (Bonferroni correction) to count.</li>
      </ol>
      <div class="chips">${['career', 'marriage', 'study', 'travel'].map((a) => `<button type="button" class="chip${a === area ? ' on' : ''}" data-bt="${a}">${AREA_NAME[a]}</button>`).join('')}</div>
    </div>
    <div class="card">
      <h3>${AREA_NAME[area]}: ${n} dated events</h3>
      ${dotPlot(rows, esc)}
    </div>
    <div class="tablewrap"><table class="checks bttable"><thead><tr><th>Rule</th><th>Label</th><th>Window open (share of life)</th><th>Events</th><th>Inside windows</th><th>Chance</th><th>Lift</th><th>p</th><th>Reading</th></tr></thead><tbody>${table}</tbody></table></div>
    <div class="card">${details}</div>
    <div class="card small muted">
      <p><b>Limits.</b> ${bt.people} charts is a small sample, and these are famous people whose biographers chose which events to record. The area of an event is a keyword match on its wording. Career events include falls as well as rises, so the test asks only "does something career-related happen inside the window". Several events of one person share that person's chart, which makes the p-values somewhat too optimistic. Year-only dates blur the test. Settings: ${esc(bt.settings)}; built ${esc(bt.generated)} by <code>tools/build_backtest.mjs</code>.</p>
      <p>A rule that fails here is not disproved, and one that passes is not proved: the texts give these rules with conditions (strength, the promise in the birth chart) that a bare window ignores. What this does show is how much a window, taken alone, narrows the time.</p>
    </div>`;
  el.querySelectorAll('[data-bt]').forEach((b) => b.addEventListener('click', () => ui.onArea(b.dataset.bt)));
}

// ---------- chart promise: do the Life-areas checks score differently where an event is recorded? ----------
export async function loadPromise() {
  const r = await fetch('data/promise.json');
  if (!r.ok) throw new Error(`promise.json: ${r.status}`);
  return r.json();
}
const COMP_NAME = { study: 'Study', travel: 'Travel', marriage: 'Marriage', 'marriage-quality': 'Marriage: break or remarriage' };

function promisePlot(rows, esc) {
  const W = 760; const L = 250; const R = 24; const rh = 26; const top = 30;
  const x = (v) => L + ((v + 1) / 2) * (W - L - R);
  let svg = '';
  for (let v = -1; v <= 1.0001; v += 0.5) svg += `<line x1="${x(v)}" x2="${x(v)}" y1="${top - 8}" y2="${top + rows.length * rh}" stroke="var(--line)" stroke-width="${v === 0 ? 2 : 1}"/><text x="${x(v)}" y="${top - 12}" class="tl-yr" text-anchor="middle">${v > 0 ? '+' : ''}${v}</text>`;
  rows.forEach((r, i) => {
    const y = top + i * rh + rh / 2;
    svg += `<text x="${L - 10}" y="${y + 4}" class="tl-lab" text-anchor="end">${esc(r.id)} · ${esc((r.source || '').split(/[;,]/)[0].slice(0, 26))}</text>`;
    svg += `<line x1="${x(Math.min(r.meanYes, r.meanNo))}" x2="${x(Math.max(r.meanYes, r.meanNo))}" y1="${y}" y2="${y}" stroke="var(--muted)" stroke-width="2"/>`;
    svg += `<circle cx="${x(r.meanNo)}" cy="${y}" r="6" fill="var(--panel)" stroke="${CHANCE}" stroke-width="2"><title>${esc(r.id)} — without: mean ${r.meanNo.toFixed(2)}</title></circle>`;
    svg += `<circle cx="${x(r.meanYes)}" cy="${y}" r="6" fill="${OBS}" stroke="var(--panel)" stroke-width="2"><title>${esc(r.id)} — with: mean ${r.meanYes.toFixed(2)}; p = ${r.p.toFixed(3)}</title></circle>`;
  });
  return `<svg viewBox="0 0 ${W} ${top + rows.length * rh + 6}" class="btplot" role="img" aria-label="Mean score with and without the event">${svg}</svg>`;
}

export function renderPromise(el, pr, ui, { esc, badge }) {
  const comp = ui.comp in pr.comps ? ui.comp : 'marriage-quality';
  const v = pr.comps[comp];
  const alpha = 0.05 / Math.max(1, v.tests);
  const tot = v.checks.find((c) => c.id === '_classical');
  const rows = v.checks.filter((c) => !c.id.startsWith('_') && c.p !== null);
  const verdictP = (c) => (c.p <= alpha ? 'differs, survives the correction' : c.p <= 0.05 ? 'differs at 5%, not after correction' : 'no clear difference');
  const table = v.checks.filter((c) => c.p !== null).map((c) => `<tr><td>${c.id.startsWith('_') ? `<b>${esc(c.id.slice(1))} column total</b>` : `${esc(c.id)} <span class="muted">${esc(c.source || '')}</span>`}</td>
      <td class="num">${c.meanYes.toFixed(2)}</td><td class="num">${c.meanNo.toFixed(2)}</td><td class="num">${c.diff > 0 ? '+' : ''}${c.diff.toFixed(2)}</td><td class="num">${c.p.toFixed(3)}</td><td class="num">${c.fired}</td><td class="small">${verdictP(c)}</td></tr>`).join('');
  el.innerHTML = `
    <div class="card small">
      <h3>Chart promise: do the Life-areas checks score differently where the event is recorded? ${badge('DERIVED')}</h3>
      <p>The timing rules above ask <i>when</i>. This test asks about the promise: the house, lord, karaka, navamsa and Jaimini checks of the Life areas tab, run on the same ${pr.people} AA/A charts. Each check scores +1, −1 or 0 per chart (times its weight). The charts are split into those with an event of the area recorded and those without, and the two group means are compared. <b>p</b> comes from shuffling the group labels ${pr.draws.toLocaleString()} times; with ${v.tests} checks tested, a check needs p below ${alpha.toFixed(4)} to count.</p>
      <p><b>Read with care.</b> Each person's event list is a selection of 5–8 events, so "not recorded" does not mean "did not happen". All these people are famous, so career cannot be split at all. ${esc(v.expect)}</p>
      <div class="chips">${Object.keys(pr.comps).map((k) => `<button type="button" class="chip${k === comp ? ' on' : ''}" data-pc="${k}">${COMP_NAME[k]}</button>`).join('')}</div>
    </div>
    <div class="card">
      <h3>${COMP_NAME[comp]}: ${v.nYes} charts with "${esc(v.yes)}", ${v.nNo} with "${esc(v.no)}"</h3>
      <p class="small">Classical column total: <b>${tot.meanYes.toFixed(2)}</b> with, <b>${tot.meanNo.toFixed(2)}</b> without (difference ${tot.diff > 0 ? '+' : ''}${tot.diff.toFixed(2)}, p ${tot.p.toFixed(3)}): ${verdictP(tot)}.
        <span style="color:${OBS}">●</span> with the event · <span class="muted">○</span> without. Dots further right mean the check scored more favourably in that group.</p>
      ${promisePlot(rows, esc)}
    </div>
    <div class="tablewrap"><table class="checks bttable"><thead><tr><th>Check</th><th>Mean with</th><th>Mean without</th><th>Difference</th><th>p</th><th>Charts where it scored</th><th>Reading</th></tr></thead><tbody>${table}</tbody></table></div>`;
  el.querySelectorAll('[data-pc]').forEach((b) => b.addEventListener('click', () => ui.onComp(b.dataset.pc)));
}
