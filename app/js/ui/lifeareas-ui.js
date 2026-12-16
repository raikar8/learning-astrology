// Life areas tab: the reading sequence for one area as cited checks, a balance-of-indications chart,
// and timing windows for all four areas across the life. Visual evidence only — never a verdict.

import { PLANET_NAMES, SIGNS } from '../core/constants.js';
import { lifeArea, STEPS, WEIGHT_LABEL, AREA_META, doubleTransit, jupiterSaturnPath, signOfHouse } from '../core/lifeareas.js';
import { eventContext } from '../core/cases.js';
import { marriageTiming } from '../core/gochara.js';

const AREAS = ['career', 'study', 'travel', 'marriage'];
const COL = { career: 'var(--c-career)', study: 'var(--c-study)', travel: 'var(--c-travel)', marriage: 'var(--c-marriage)' };
const GRADE = ['none', 'very small (MD lord only)', 'limited (AD lord only)', 'par excellence (both lords)'];
const yr = (ms) => new Date(ms).getUTCFullYear();
let pathCache = null;

function evidenceBars(t, esc) {
  const rows = [['Classical (Parashari)', t.cols.classical], ['Jaimini', t.cols.jaimini], ['Modern (not added in)', t.cols.modern]];
  const max = Math.max(1, ...rows.flatMap(([, c]) => [c.plus, c.minus]));
  const W = 560; const mid = 280; const sc = (v) => (v / max) * 200;
  let svg = `<line x1="${mid}" x2="${mid}" y1="4" y2="${rows.length * 34 + 4}" stroke="var(--line)"/>`;
  rows.forEach(([name, c], i) => {
    const y = 10 + i * 34;
    svg += `<text x="4" y="${y + 13}" class="ev-lab">${esc(name)}</text>`;
    svg += `<rect x="${mid - sc(c.minus)}" y="${y}" width="${sc(c.minus)}" height="18" class="ev-minus"><title>${c.items.filter((x) => x.startsWith('−')).join(', ') || 'none'}</title></rect>`;
    svg += `<rect x="${mid}" y="${y}" width="${sc(c.plus)}" height="18" class="ev-plus"><title>${c.items.filter((x) => x.startsWith('+')).join(', ') || 'none'}</title></rect>`;
    svg += `<text x="${mid - sc(c.minus) - 4}" y="${y + 13}" class="ev-num" text-anchor="end">${c.minus ? `−${c.minus}` : ''}</text><text x="${mid + sc(c.plus) + 4}" y="${y + 13}" class="ev-num">${c.plus ? `+${c.plus}` : ''}</text>`;
  });
  return `<svg viewBox="0 0 ${W} ${rows.length * 34 + 10}" class="evbars" role="img" aria-label="Balance of indications">${svg}</svg>`;
}

function timingChart(c, results, rec) {
  const W = 1000; const L = 92; const R = 10;
  const t0 = c.utcMs; const t1 = Math.min(c.dasha.periods.at(-1).end, t0 + 90 * 365.25 * 864e5);
  if (!pathCache || pathCache.key !== `${c.utcMs}|${c.settings.ayanamsa}`) pathCache = { key: `${c.utcMs}|${c.settings.ayanamsa}`, tp: jupiterSaturnPath(c, t0, t1, 30) };
  const tp = pathCache.tp;
  const x = (ms) => L + ((Math.min(Math.max(ms, t0), t1) - t0) / (t1 - t0)) * (W - L - R);
  let svg = ''; let y = 18;
  for (const a of AREAS) {
    const r = results[a]; const col = COL[a];
    svg += `<text x="4" y="${y + 9}" class="tl-lab" font-weight="700">${AREA_META[a].name.split(' ')[0]}</text>`;
    // dasha support
    for (const s of r.support) {
      if (s.end < t0 || s.start > t1 || !s.grade) continue;
      svg += `<rect x="${x(s.start)}" y="${y}" width="${Math.max(0.6, x(s.end) - x(s.start))}" height="12" fill="${col}" opacity="${[0, 0.22, 0.5, 0.9][s.grade]}"><title>${PLANET_NAMES[s.md]}–${PLANET_NAMES[s.ad]} ${yr(s.start)}–${yr(s.end)}: ${GRADE[s.grade]}${s.flag ? `; ${s.flag}` : ''}</title></rect>`;
    }
    svg += `<text x="${L - 4}" y="${y + 9}" class="tl-lab" text-anchor="end">dasha</text>`;
    // double transit
    const dt = doubleTransit(c, a, tp);
    for (let i = 0; i < dt.length; i++) if (dt[i].on) {
      const b = i + 1 < dt.length ? dt[i + 1].t : t1;
      svg += `<rect x="${x(dt[i].t)}" y="${y + 14}" width="${Math.max(0.6, x(b) - x(dt[i].t))}" height="6" fill="${col}" opacity=".55"><title>Jupiter (${SIGNS[dt[i].ju]}) and Saturn (${SIGNS[dt[i].sa]}) both on the ${AREA_META[a].house}th or its lord — double transit (MODERN: K.N. Rao)</title></rect>`;
    }
    svg += `<text x="${L - 4}" y="${y + 20}" class="tl-lab" text-anchor="end">Ju+Sa</text>`;
    // windows: grade ≥ 2 and double transit on
    for (let i = 0; i < dt.length; i++) {
      if (!dt[i].on) continue;
      const s = r.support.find((q) => dt[i].t >= q.start && dt[i].t < q.end);
      if (!s || s.grade < 2) continue;
      const b = i + 1 < dt.length ? dt[i + 1].t : t1;
      svg += `<rect x="${x(dt[i].t)}" y="${y + 22}" width="${Math.max(0.8, x(b) - x(dt[i].t))}" height="6" fill="${col}"><title>Window: period support (${GRADE[s.grade]}) and double transit together — DERIVED combination</title></rect>`;
    }
    svg += `<text x="${L - 4}" y="${y + 28}" class="tl-lab" text-anchor="end">window</text>`;
    y += 40;
  }
  for (let yy = Math.ceil(yr(t0) / 10) * 10; yy <= yr(t1); yy += 10) {
    const xx = x(Date.UTC(yy, 0, 1));
    svg += `<line x1="${xx}" x2="${xx}" y1="12" y2="${y - 6}" class="tl-tick"/><text x="${xx}" y="${y + 6}" class="tl-yr">${yy}</text>`;
  }
  const now = Date.now();
  if (now > t0 && now < t1) svg += `<line x1="${x(now)}" x2="${x(now)}" y1="8" y2="${y - 4}" stroke="var(--accent)" stroke-width="1.5"/><text x="${x(now)}" y="8" class="tl-yr" fill="var(--accent)">now</text>`;
  if (rec) {
    rec.events.forEach((ev, i) => {
      const ctx = eventContext(c, ev); if (!ctx || ctx.area === 'death') return;
      const row = AREAS.indexOf(ctx.area); const yy = 18 + row * 40;
      const xm = (x(ctx.span.from) + x(ctx.span.to)) / 2;
      svg += `<line x1="${xm}" x2="${xm}" y1="${yy - 3}" y2="${yy + 31}" class="tl-mark" stroke-width="1.4"/><circle cx="${xm}" cy="${yy - 4}" r="5.5" class="tl-mark"/><text x="${xm}" y="${yy - 1.5}" class="tl-num">${i + 1}</text><title>${ev.date}: ${ev.event}</title>`;
    });
  }
  return `<div class="tlwrap"><svg viewBox="0 0 ${W} ${y + 12}" class="timeline" role="img" aria-label="Timing windows">${svg}</svg></div>`;
}

function marriageChart(c, strength, rec, esc) {
  const Y = 365.25 * 864e5; const from = c.utcMs + 14 * Y; const to = c.utcMs + 50 * Y;
  const mt = marriageTiming(c, strength, from, to, 7);
  const W = 1000; const L = 205; const R = 10; const x = (ms) => L + ((ms - from) / (to - from)) * (W - L - R);
  const names = { R14: 'Phal. 10.14 / JP 14.28', R14b: 'JP 14.28 fallback', R13: 'Phal. 10.13 dasha', R13t: 'Phal. 10.13 transit', R12: 'Phal. 10.12 transit', R29: 'JP 14.29', R27a: 'JP 14.27 (Lagna + 7th lords)', R27b: 'JP 14.27 (star lord + 7th lord)' };
  let svg = ''; let y = 14;
  for (const k of Object.keys(mt.rows)) {
    const arr = mt.rows[k]; let i = 0;
    const cov = arr.length ? arr.filter(Boolean).length / arr.length : 0;
    svg += `<text x="4" y="${y + 10}" class="tl-lab">${names[k]}</text><text x="${L - 6}" y="${y + 10}" class="tl-lab" text-anchor="end">${Math.round(cov * 100)}%</text>`;
    while (i < arr.length) {
      if (!arr[i]) { i++; continue; }
      let j = i; while (j < arr.length && arr[j]) j++;
      svg += `<rect x="${x(from + i * mt.step)}" y="${y}" width="${Math.max(0.8, x(from + j * mt.step) - x(from + i * mt.step))}" height="12" fill="var(--c-marriage)" opacity="${k === 'R14' || k === 'R14b' ? 0.9 : 0.5}"><title>${esc(mt.explain[k])}</title></rect>`;
      i = j;
    }
    y += 18;
  }
  for (let a = 15; a <= 50; a += 5) { const xx = x(c.utcMs + a * Y); svg += `<line x1="${xx}" x2="${xx}" y1="10" y2="${y}" class="tl-tick"/><text x="${xx}" y="${y + 10}" class="tl-yr">age ${a}</text>`; }
  if (rec) rec.events.forEach((ev, i) => {
    const ctx = eventContext(c, ev); if (!ctx || ctx.area !== 'marriage' || ctx.span.from < from || ctx.span.from > to) return;
    const xm = (x(ctx.span.from) + x(ctx.span.to)) / 2;
    svg += `<line x1="${xm}" x2="${xm}" y1="8" y2="${y}" class="tl-mark" stroke-width="1.5"/><circle cx="${xm}" cy="7" r="5.5" class="tl-mark"/><text x="${xm}" y="9.5" class="tl-num">${i + 1}</text><title>${esc(ev.date)}: ${esc(ev.event)}</title>`;
  });
  return `<div class="card">
      <h3>Classical marriage timing, rule by rule (ages 14–50)</h3>
      <div class="tlwrap"><svg viewBox="0 0 ${W} ${y + 16}" class="timeline" role="img" aria-label="Marriage timing">${svg}</svg></div>
      <ul class="small">${Object.keys(mt.rows).map((k) => `<li><b>${names[k]}:</b> ${esc(mt.explain[k])}</li>`).join('')}<li><b>JP 14.30 (when in the dasha):</b> ${esc(mt.phase)}</li></ul>
      <p class="small muted">The % beside each row is how much of ages 14–50 its window is open: a rule open most of the time narrows little. The Rule tests tab measures each against the case library. Each row is one verse, computed separately (sampled weekly); the texts give alternatives, not a combined rule, so the rows are not merged. Phal. 10.14 / JP 14.28 is the most specific (a dasha AND a Jupiter transit) and is drawn darker. "Stronger" = higher Shadbala ratio (DERIVED reading). JP 14.27: "figures" are read as longitudes, after Sastri's notes to JP 13.48–49 ("figures representing the positions", whose sum "denotes" a Rasi and Navamsa); the verse's "Rasi, etc." is taken at the sign level. Its last clause (Jupiter's navamsa and the number of wives) is not computed: it does not say whether natal or transit Jupiter is meant. ${rec ? 'Amber markers: this person\'s marriage-type events.' : ''}</p>
    </div>`;
}

export function renderLifeAreas(el, c, strength, yogas, ui, { esc, badge }) {
  const results = Object.fromEntries(AREAS.map((a) => [a, lifeArea(c, strength, a, { yogas })]));
  const r = results[ui.area];
  const chips = AREAS.map((a) => `<button class="chip ${a === ui.area ? 'on' : ''}" data-area="${a}">${AREA_META[a].name}</button>`).join('');
  const sign = (p) => (p > 0 ? '<span class="pol plus" title="supports">+</span>' : p < 0 ? '<span class="pol minus" title="against">−</span>' : '<span class="pol zero" title="information">·</span>');
  const byStep = STEPS.map((name, i) => {
    const ks = r.checks.filter((k) => k.step === i); if (!ks.length) return '';
    return `<details class="step" ${i <= 3 ? 'open' : ''}><summary><span>Step ${i}. ${esc(name)}</span></summary><div class="body"><table class="checks"><tbody>${ks.map((k) => `
      <tr><td>${sign(k.polarity)}</td>
        <td><b>${esc(k.title)}</b><div class="small">${esc(k.rule)}</div>${k.detail ? `<div class="small muted">${esc(k.detail)}</div>` : ''}</td>
        <td class="small">${esc(k.source)}<br>${badge(k.label)} <span class="wt" title="${esc(WEIGHT_LABEL[k.weight])}">${esc(k.weight)}</span> <span class="muted">${esc(k.id)}</span></td></tr>`).join('')}</tbody></table></div></details>`;
  }).join('');
  const gates = r.tally.gates.map((g) => `<span class="gate ${g.polarity > 0 ? 'ok' : 'no'}" title="${esc(g.rule)} (${esc(g.source)})">${g.polarity > 0 ? '✓' : '✗'} ${esc(g.title)}</span>`).join('');
  const t = r.tally.cols.classical;
  el.innerHTML = `
    <div class="card small">
      <h3>Life areas: the reading sequence, the evidence and the timing</h3>
      <p>Pick an area. The checks below run in the order a careful reading follows — the anchor first, then the house, its lord, the karakas, the navamsa, other vargas, Jaimini, and modern methods last in their own column. <b>The order is DERIVED</b>: no classical text numbers these steps; every rule inside a step is cited to its verse. Nothing here is a prediction: each line shows what was computed and what the text says about it.</p>
      <div class="chips">${chips}</div>
    </div>
    <div class="card">
      <h3>${esc(r.meta.name)}: balance of indications</h3>
      <div class="gates">${gates || '<span class="muted small">No gate conditions for this area.</span>'}</div>
      ${evidenceBars(r.tally, esc)}
      <p class="small muted">Right (green): indications that ${esc(r.meta.plus)}; left (red): that ${esc(r.meta.minus)}. Weights: D1 = 1, navamsa = ½, D10/D16/D60 = ¼ (Phaladeepika 3.3), D24/D4 = ¼ (DERIVED). Classical: +${t.plus} / −${t.minus}. Gates (✓/✗ above) are master conditions and are not added in. When indications are mixed, BPHS (Santhanam) 74.11–13 has the majority prevail, then the stronger side, else a mixed result — its scope beyond Sudarshana is unclear. The bars show the evidence; they do not say what will happen.</p>
    </div>
    ${byStep}
    <div class="card small">
      <h3>Planets that time this area</h3>
      <table class="checks"><tbody>${r.periodPlanets.map((x) => `<tr><td><b>${PLANET_NAMES[x.p]}</b></td><td>${x.why.map(esc).join('; ')}</td></tr>`).join('')}</tbody></table>
      <p class="muted">The set is assembled from the cited dasha verses (the assembly is DERIVED). Grading of each sub-period: both the mahadasha and antardasha lords in the set → par excellence; antardasha lord only → limited; mahadasha lord only → very small — B.V. Raman, How to Judge a Horoscope (MODERN: Raman).</p>
    </div>
    <div class="card">
      <h3>Timing windows across the life (all four areas)</h3>
      ${timingChart(c, results, ui.caseRec)}
      <p class="small muted">For each area: <b>dasha</b> — sub-periods whose lords time the area, darker for stronger grading (Raman, MODERN); travel adds the classical flag of an antardasha lord 6/8/12 from the mahadasha lord (BPHS 52–60). <b>Ju+Sa</b> — Jupiter and Saturn both occupying or aspecting the area's house from the Lagna, or the sign of its lord (double transit, MODERN: K.N. Rao, popular formulation; not counted when Jupiter is 8th/12th from Saturn). <b>window</b> — both together (DERIVED). The running period outranks the transit (BPHS 70.12–14 in structure). ${ui.caseRec ? 'Amber markers: this person\'s dated events, on the row of their life area — check whether they fall in windows, and how often windows pass with no event.' : 'Load a case study to see real events on these rows.'} Hover any band for details.</p>
    </div>
    ${ui.area === 'marriage' ? marriageChart(c, strength, ui.caseRec, esc) : ''}`;
  el.querySelectorAll('[data-area]').forEach((b) => b.addEventListener('click', () => ui.onArea(b.dataset.area)));
}

export { signOfHouse };
