// Guided readings tab: the teacher. Pick a lesson (one chart per category) or any event of a case chart,
// then walk through the reading step by step. The engine is core/lesson.js; this file only draws it.

import { SIGNS, PLANET_NAMES } from '../core/constants.js';
import { northChart, southChart } from './charts.js';
import { LESSONS, SCHOOLS, buildLesson, customLesson } from '../core/lesson.js';
import { eventArea } from '../core/cases.js';

const N = (p) => PLANET_NAMES[p] || p;
const CAT = { spiritual: 'Spiritual teacher', scientist: 'Scientist', politician: 'Politician', singer: 'Singer', actor: 'Actor', painter: 'Painter', 'rose-fall': 'Rose, then fell', 'fall-rise': 'Fell, then rose' };
const AREA = { career: 'Career', study: 'Study', travel: 'Travel', marriage: 'Marriage' };
const POL = (p) => (p === null || p === undefined ? '<span class="pol zero" title="data">·</span>' : p > 0 ? '<span class="pol plus" title="for">+</span>' : p < 0 ? '<span class="pol minus" title="against">−</span>' : '<span class="pol zero" title="neutral">0</span>');

function points(c, N_) {
  return ['As', 'Su', 'Mo', 'Ma', 'Me', 'Ju', 'Ve', 'Sa', 'Ra', 'Ke'].map((k) => {
    const p = c.points[k]; const v = N_ === 1 ? { sign: p.sign } : p.vargas[N_];
    return { key: k, sign: v.sign, deg: N_ === 1 ? p.deg : null, retro: p.retro, vargottama: p.vargottama };
  });
}
function drawStepChart(c, spec, style) {
  if (!spec) return '';
  const draw = style === 'north' ? northChart : southChart;
  let pts; let lagna; let title;
  if (spec.transit) {
    pts = [{ key: 'As', sign: c.lagnaSign, deg: c.points.As.deg }, ...spec.transit];
    lagna = c.lagnaSign; title = 'Transits';
  } else {
    pts = points(c, spec.varga); lagna = pts[0].sign; title = `D${spec.varga}`;
  }
  let svg = draw(pts, lagna, { title, showDeg: spec.varga === 1 && !spec.transit });
  const H = new Set(spec.houses || []); const P = new Set(spec.planets || []);
  svg = svg.replace(/class="house([^"]*)" data-house="(\d+)"/g, (m, cls, h) => (H.has(+h) ? `class="house${cls} hl" data-house="${h}"` : m));
  svg = svg.replace(/class="pl([^"]*)" data-point="(\w+)"/g, (m, cls, k) => (P.has(k) ? `class="pl${cls} hlp" data-point="${k}"` : m));
  const cap = spec.transit ? 'The sky on the event date, placed around the birth Lagna.' : spec.varga === 1 ? 'Highlighted: the houses this step looks at.' : `D${spec.varga}: the divisional chart this step reads.`;
  return `<div class="chartbox">${svg}<div class="legend">${cap}</div></div>`;
}

function contrastTable(st, esc) {
  const [a, b] = st.contrast;
  const g = (x) => x.d;
  const row = (label, fa, fb) => `<tr><td>${label}</td><td>${fa}</td><td>${fb}</td></tr>`;
  const dash = (x) => (g(x) ? `${N(x.d.md)} / ${N(x.d.ad)}${x.d.pd ? ` / ${N(x.d.pd)}` : ''}` : '—');
  const dt = (x) => (x.t.dtLagna.onHouse || x.t.dtLagna.onLord ? 'from Lagna' : '') + (x.t.dtMoon.onHouse || x.t.dtMoon.onLord ? `${x.t.dtLagna.onHouse || x.t.dtLagna.onLord ? ', ' : ''}from Moon` : '') || 'no';
  return `<div class="tablewrap"><table class="checks"><thead><tr><th>Factor</th><th>${esc(a.ev.date)}: ${esc(a.ev.event)}</th><th>${esc(b.ev.date)}: ${esc(b.ev.event)}</th></tr></thead><tbody>
    ${row('Mahadasha / antardasha / pratyantardasha', dash(a), dash(b))}
    ${row('Raman\'s grade (0–3)', g(a)?.grade ?? '—', g(b)?.grade ?? '—')}
    ${row('Antardasha from mahadasha (Phal. 20.29)', g(a) ? `${g(a).r} (${g(a).rGood ? 'favourable' : '6/8/12'})` : '—', g(b) ? `${g(b).r} (${g(b).rGood ? 'favourable' : '6/8/12'})` : '—')}
    ${row('Mahadasha reading (majority)', g(a)?.mdRead.overall ?? '—', g(b)?.mdRead.overall ?? '—')}
    ${row('Antardasha reading (majority)', g(a)?.adRead.overall ?? '—', g(b)?.adRead.overall ?? '—')}
    ${row('Jupiter from the Moon (Phal. 26)', `${a.t.ju.house}: ${a.t.ju.status}`, `${b.t.ju.house}: ${b.t.ju.status}`)}
    ${row('Saturn from the Moon (Phal. 26)', `${a.t.sa.house}: ${a.t.sa.status}`, `${b.t.sa.house}: ${b.t.sa.status}`)}
    ${row('Jupiter / Saturn bindus (Phal. 23.11)', a.t.ju.av ? `${a.t.ju.av.bindus} / ${a.t.sa.av.bindus}` : '—', b.t.ju.av ? `${b.t.ju.av.bindus} / ${b.t.sa.av.bindus}` : '—')}
    ${row('Double transit (K.N. Rao)', dt(a), dt(b))}
  </tbody></table></div>`;
}

/**
 * ui: { lesson, step, db, rec, chart, strength, yogas, av, extras, style, onLesson(lesson), onStep(i), onOpen(tab) }
 */
export function renderTeacher(el, ui, { esc, badge }) {
  const cards = LESSONS.map((L) => {
    const rec = ui.db?.cases.find((r) => r.id === L.caseId);
    const ev = rec?.events.find((e) => e.date === L.date);
    return `<button type="button" class="casecard lesson${ui.lesson?.id === L.id ? ' on' : ''}" data-lesson="${L.id}">
      <span class="muted small">${CAT[L.category]} · ${AREA[L.area]}</span><b>${esc(rec?.name || L.caseId)}</b>
      <span class="small">${esc(L.date)}: ${esc(ev?.event || '')}</span></button>`;
  }).join('');
  const own = ui.rec && ui.rec.events?.length ? `<div class="trbar small"><span>Or read any event of <b>${esc(ui.rec.name)}</b>:</span>
      <select id="tEvent">${ui.rec.events.filter((e) => eventArea(e.event) !== 'death').map((e) => `<option value="${esc(e.date)}"${ui.lesson?.date === e.date ? ' selected' : ''}>${esc(e.date)}: ${esc(e.event)}</option>`).join('')}</select>
      <select id="tArea">${Object.entries(AREA).map(([k, v]) => `<option value="${k}"${ui.lesson?.area === k ? ' selected' : ''}>${v}</option>`).join('')}</select>
      <button type="button" id="tGo">Read it</button></div>` : '<p class="small muted">Or load any case study (Case studies tab) to read one of its events here.</p>';
  const schools = Object.entries(SCHOOLS).map(([, s]) => `<li><b>${esc(s.name)}</b>, <i>${esc(s.work)}</i> ${badge(s.label)}: ${esc(s.gives)}</li>`).join('');

  let body = '';
  if (ui.lesson && ui.chart && ui.rec) {
    const L = buildLesson(ui.chart, ui.strength, ui.yogas, ui.av, ui.rec, ui.lesson, ui.extras || {});
    const i = Math.max(0, Math.min(ui.step || 0, L.steps.length - 1)); const st = L.steps[i];
    const nav = L.steps.map((s, k) => `<button type="button" class="chip${k === i ? ' on' : ''}${k < i ? ' done' : ''}" data-step="${k}" title="${esc(s.title)}">${k + 1}</button>`).join('');
    const sch = st.schools.map((k) => `<span class="school" title="${esc(SCHOOLS[k].work)}">${esc(SCHOOLS[k].name)}</span>`).join('') || '<span class="school">Testing, not a school</span>';
    const fs = st.findings.map((f) => `<li>${POL(f.pol)}<div><div>${esc(f.text)}</div>
        <div class="small muted">${esc(f.source || '')} ${f.label ? badge(f.label.split(':')[0]) : ''}${f.rule ? ` · <span title="${esc(f.rule)}">rule ⓘ</span>` : ''}</div>
        ${f.rule || f.detail ? `<details class="small"><summary>What the rule says</summary>${f.rule ? `<p>${esc(f.rule)}</p>` : ''}${f.detail ? `<p class="muted">${esc(f.detail)}</p>` : ''}</details>` : ''}</div></li>`).join('');
    const chart = drawStepChart(ui.chart, st.chart, ui.style);
    body = `
    <div class="card lesson-head">
      <div class="small muted">${esc(ui.rec.name)} · born ${esc(ui.rec.date)} ${esc(ui.rec.time || '')}, ${esc(ui.rec.place)} · Rodden ${esc(ui.rec.rodden)}</div>
      <h3>${AREA[L.area]} reading: ${esc(L.ev.date)}, ${esc(L.ev.event)}</h3>
      ${ui.lesson.why ? `<p class="small">${esc(ui.lesson.why)}</p>` : ''}
      <div class="chips stepnav">${nav}</div>
    </div>
    <div class="lesson-grid">
      <div class="card step">
        <div class="small muted">Step ${i + 1} of ${L.steps.length}</div>
        <h3>${esc(st.title)}</h3>
        <div class="schools">${sch}</div>
        <h4>How they read it</h4>
        <p>${esc(st.method)}</p>
        ${st.contrast ? `<h4>In this chart</h4>${contrastTable(st, esc)}` : fs ? `<h4>In this chart</h4><ul class="findings">${fs}</ul>` : ''}
        <div class="teacher"><b>Teacher's note.</b> ${esc(st.note)}</div>
        <div class="buttons">
          <button type="button" id="tPrev" ${i === 0 ? 'disabled' : ''}>← Back</button>
          <button type="button" class="primary" id="tNext" ${i === L.steps.length - 1 ? 'disabled' : ''}>Next →</button>
          <span class="small muted" style="align-self:center">See it in:</span>
          <button type="button" data-open="lifeareas">Life areas</button><button type="button" data-open="transits">Transits</button><button type="button" data-open="dasha">Vimshottari</button>
        </div>
      </div>
      <div>${chart}</div>
    </div>`;
  }

  el.innerHTML = `
    <div class="card small">
      <h3>Guided readings: read a chart the way the texts do, one layer at a time</h3>
      <p>Pick a person and an event. The teacher walks through the reading in order: first whether the birth time can be trusted, then the frame of the chart, then the promise layer by layer (house, lord, karakas, navamsa, other vargas, Jaimini, modern methods), then the weighing, then <i>when</i>: the dasha and the transits on the event date. At every step it says <b>whose method</b> it is, <b>what that method looks at</b>, and <b>what this chart shows</b>, with the verse. The order of the steps is ${badge('DERIVED')}: the classics give a frame and a few "first" rules, not a numbered procedure.</p>
      <p>Looking back at a known event shows which factors were active, not that they caused it. That is why every lesson ends by asking how often the same factors were active anyway, and by comparing a second event in the same life.</p>
      <div class="casegrid">${cards}</div>
      ${own}
      <details><summary>The schools and authors the lessons draw on</summary><ul class="schoolist">${schools}<li><b>Not covered:</b> K.S. Krishnamurti's KP system needs Placidus cusps and sub-lords; its usual rules were found only in practitioners' blogs, so it is left out.</li></ul></details>
    </div>
    ${body || '<p class="muted">Choose a lesson above to begin.</p>'}`;

  el.querySelectorAll('[data-lesson]').forEach((b) => b.addEventListener('click', () => ui.onLesson(LESSONS.find((L) => L.id === b.dataset.lesson))));
  el.querySelectorAll('[data-step]').forEach((b) => b.addEventListener('click', () => ui.onStep(+b.dataset.step)));
  el.querySelectorAll('[data-open]').forEach((b) => b.addEventListener('click', () => ui.onOpen(b.dataset.open)));
  el.querySelector('#tPrev')?.addEventListener('click', () => ui.onStep((ui.step || 0) - 1));
  el.querySelector('#tNext')?.addEventListener('click', () => ui.onStep((ui.step || 0) + 1));
  el.querySelector('#tGo')?.addEventListener('click', () => ui.onLesson(customLesson(ui.rec, el.querySelector('#tEvent').value, el.querySelector('#tArea').value)));
  el.querySelector('#tEvent')?.addEventListener('change', (e) => { const a = eventArea(ui.rec.events.find((x) => x.date === e.target.value)?.event || ''); if (AREA[a]) el.querySelector('#tArea').value = a; });
}
