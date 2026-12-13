// UI controller: form → computeChart → render tabs. All computation happens in core/.
import { computeChart } from '../core/chart.js';
import { VARGA_LIST, VARGA_NAMES, VARGA_USES, partBounds } from '../core/vargas.js';
import { PLANETS, PLANET_NAMES, SIGNS, SIGN_LORDS, DASHA_YEARS } from '../core/constants.js';
import { lordships, BPHS34 } from '../core/jyotish.js';
import { dms, dm } from '../core/math.js';
import { northChart, southChart } from './charts.js';
import { PLACES, TIME_ZONES } from '../data/places.js';

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const badge = (l) => `<span class="badge ${l}">${l}</span>`;

const state = { chart: null, varga: 9, style: localStorage.getItem('jll.style') || 'north' };
const form = $('#birthForm');

// ---------- form setup ----------
$('#placeList').innerHTML = PLACES.map((p) => `<option value="${esc(p[0])}">`).join('');
$('#tzSelect').innerHTML = TIME_ZONES.map((z) => `<option>${z}</option>`).join('');
$('#style').value = state.style;

form.place.addEventListener('change', () => {
  const p = PLACES.find((x) => x[0] === form.place.value);
  if (p) {
    form.lat.value = p[1];
    form.lon.value = p[2];
    form.timeZone.value = p[3];
  }
});
for (const r of $$('input[name=tzMode]')) {
  r.addEventListener('change', () => {
    const manual = form.tzMode.value === 'offset';
    form.timeZone.hidden = manual;
    form.offset.hidden = !manual;
    form.offset.required = manual;
  });
}
$('#style').addEventListener('change', (e) => {
  state.style = e.target.value;
  localStorage.setItem('jll.style', state.style);
  if (state.chart) renderChartTab();
});

function readForm() {
  const [year, month, day] = form.date.value.split('-').map(Number);
  const [hour, minute, second = 0] = form.time.value.split(':').map(Number);
  let offsetMinutes = 0;
  if (form.tzMode.value === 'offset') {
    const m = form.offset.value.trim().match(/^([+-])?(\d{1,2}):(\d{2})$/);
    if (!m) throw new Error('Offset must look like +05:30 or -04:00');
    offsetMinutes = (m[1] === '-' ? -1 : 1) * (+m[2] * 60 + +m[3]);
  }
  return {
    input: {
      name: form.name.value.trim(), place: form.place.value.trim(),
      year, month, day, hour, minute, second,
      latitude: parseFloat(form.lat.value), longitude: parseFloat(form.lon.value),
      tzMode: form.tzMode.value, timeZone: form.timeZone.value, offsetMinutes,
      offsetText: form.offset.value.trim(),
    },
    settings: {
      ayanamsa: form.ayanamsa.value, node: form.node.value, d60: form.d60.value,
      yearDays: parseFloat(form.yearDays.value),
    },
  };
}

function fillForm(input, settings) {
  form.name.value = input.name || '';
  form.date.value = `${String(input.year).padStart(4, '0')}-${String(input.month).padStart(2, '0')}-${String(input.day).padStart(2, '0')}`;
  form.time.value = `${String(input.hour).padStart(2, '0')}:${String(input.minute).padStart(2, '0')}:${String(Math.floor(input.second || 0)).padStart(2, '0')}`;
  form.place.value = input.place || '';
  form.lat.value = input.latitude;
  form.lon.value = input.longitude;
  $$('input[name=tzMode]').forEach((r) => { r.checked = r.value === input.tzMode; r.dispatchEvent(new Event('change')); });
  form.timeZone.value = input.timeZone || 'Asia/Kolkata';
  form.offset.value = input.offsetText || '';
  if (settings) {
    form.ayanamsa.value = settings.ayanamsa; form.node.value = settings.node;
    form.d60.value = settings.d60; form.yearDays.value = String(settings.yearDays);
  }
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  build();
});
$('#nowBtn').addEventListener('click', () => {
  const zone = form.timeZone.value || 'Asia/Kolkata';
  const parts = Object.fromEntries(new Intl.DateTimeFormat('en-US', {
    timeZone: zone, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit',
  }).formatToParts(new Date()).map((x) => [x.type, x.value]));
  form.date.value = `${parts.year}-${parts.month}-${parts.day}`;
  form.time.value = `${parts.hour}:${parts.minute}:${parts.second}`;
  if (!form.lat.value) { form.place.value = 'Ujjain, India'; form.place.dispatchEvent(new Event('change')); }
  if (!form.name.value) form.name.value = 'Sky now';
  build();
});

function build() {
  try {
    const { input, settings } = readForm();
    if (Number.isNaN(input.latitude) || Number.isNaN(input.longitude)) throw new Error('Enter latitude and longitude (or pick a place).');
    state.chart = computeChart(input, settings);
    $('#empty').hidden = true;
    renderAll();
  } catch (err) {
    alert(err.message);
    console.error(err);
  }
}

// ---------- saved charts ----------
const SAVE_KEY = 'jll.charts';
const loadSaved = () => JSON.parse(localStorage.getItem(SAVE_KEY) || '[]');
function renderSaved() {
  const list = loadSaved();
  $('#savedList').innerHTML = list.length ? list.map((c, i) => `<li>
      <button class="load" data-i="${i}">${esc(c.input.name || 'Unnamed')} <span class="muted small">${c.input.year}-${String(c.input.month).padStart(2, '0')}-${String(c.input.day).padStart(2, '0')}</span></button>
      <button class="del" data-i="${i}" aria-label="Delete">✕</button></li>`).join('')
    : '<li class="muted">None yet. Build a chart and press Save.</li>';
}
$('#saveBtn').addEventListener('click', () => {
  try {
    const { input, settings } = readForm();
    if (!input.name) { input.name = prompt('Name for this chart?') || 'Unnamed'; form.name.value = input.name; }
    const list = loadSaved().filter((c) => c.input.name !== input.name);
    list.unshift({ input, settings });
    localStorage.setItem(SAVE_KEY, JSON.stringify(list));
    renderSaved();
  } catch (err) { alert(err.message); }
});
$('#savedList').addEventListener('click', (e) => {
  const i = e.target.closest('button')?.dataset.i;
  if (i === undefined) return;
  const list = loadSaved();
  if (e.target.closest('.del')) {
    if (!confirm(`Delete "${list[i].input.name}" from this browser?`)) return;
    list.splice(i, 1);
    localStorage.setItem(SAVE_KEY, JSON.stringify(list));
    renderSaved();
    return;
  }
  fillForm(list[i].input, list[i].settings);
  build();
});

// ---------- tabs ----------
$$('.tabs button').forEach((b) => b.addEventListener('click', () => {
  $$('.tabs button').forEach((x) => x.classList.toggle('active', x === b));
  $$('.tabpanel').forEach((p) => p.classList.toggle('active', p.dataset.panel === b.dataset.tab));
}));

function renderAll() {
  renderChartTab();
  renderPlanets();
  renderNature();
  renderVargas();
  renderDasha();
  renderSteps();
  renderAccuracy();
}

// ---------- chart tab ----------
function pointsForVarga(N) {
  const c = state.chart;
  return ['As', ...PLANETS].map((k) => {
    const p = c.points[k];
    const v = N === 1 ? { sign: p.sign } : p.vargas[N];
    return { key: k, sign: v.sign, deg: N === 1 ? p.deg : null, retro: p.retro, vargottama: p.vargottama };
  });
}
function drawChart(N, title) {
  const pts = pointsForVarga(N);
  const lagna = pts[0].sign;
  const draw = state.style === 'north' ? northChart : southChart;
  return draw(pts, lagna, { title, showDeg: N === 1 });
}
function renderChartTab() {
  const c = state.chart;
  const nm = c.input.name ? esc(c.input.name) : 'Chart';
  const opts = VARGA_LIST.filter((n) => n !== 1).map((n) => `<option value="${n}" ${n === state.varga ? 'selected' : ''}>D${n} ${VARGA_NAMES[n]}</option>`).join('');
  $('[data-panel=chart]').innerHTML = `
    <div class="card small">
      <b>${nm}</b> · ${esc(c.input.place || `${c.input.latitude}, ${c.input.longitude}`)} ·
      Lagna <b>${SIGNS[c.lagnaSign]} ${dm(c.points.As.deg)}</b> ·
      Moon in <b>${c.points.Mo.nak.name}</b> pada ${c.points.Mo.nak.pada} ·
      Ayanamsa ${esc(c.ayanamsa.def.name)} ${dms(c.ayanamsa.true)} ·
      ${c.settings.node === 'true' ? 'True' : 'Mean'} node
    </div>
    <div class="charts">
      <div class="chartbox"><header>D1 Rashi chart</header>${drawChart(1, 'D1')}
        <div class="legend">℞ retrograde · • vargottama (same sign in D1 and D9) · click a planet for its working</div></div>
      <div class="chartbox"><header><span>Divisional chart</span><select id="vargaPick">${opts}</select></header>
        ${drawChart(state.varga, `D${state.varga}`)}
        <div class="legend">D${state.varga} ${VARGA_NAMES[state.varga]}: consulted for ${VARGA_USES[state.varga]} (BPHS 7.1–8) ${badge('CLASSICAL')}</div></div>
    </div>`;
  $('#vargaPick').addEventListener('change', (e) => { state.varga = +e.target.value; renderChartTab(); });
  $$('[data-panel=chart] .pl').forEach((t) => t.addEventListener('click', () => openPoint(t.dataset.point, state.varga)));
}

// ---------- planets tab ----------
function renderPlanets() {
  const c = state.chart;
  const rows = ['As', ...PLANETS].map((k) => {
    const p = c.points[k];
    return `<tr class="click" data-point="${k}">
      <td><b>${p.name}</b>${p.retro ? ' ℞' : ''}</td>
      <td class="num">${dms(p.lon)}</td>
      <td>${SIGNS[p.sign]} <span class="num">${dm(p.deg)}</span></td>
      <td>${p.nak.name} ${p.nak.pada}</td>
      <td>${PLANET_NAMES[p.nak.lord]}</td>
      <td class="num">${p.house}</td>
      <td class="num">${p.chalit.house} <span class="muted">(${Math.round(p.chalit.weight * 100)}%)</span></td>
      <td>${esc(p.dignity.label)}</td>
      <td class="num">${k === 'As' ? '' : (p.speed >= 0 ? '+' : '') + p.speed.toFixed(3) + '°'}</td>
    </tr>`;
  }).join('');
  $('[data-panel=planets]').innerHTML = `
    <div class="tablewrap"><table>
      <thead><tr><th>Graha</th><th class="num">Sidereal longitude</th><th>Sign</th><th>Nakshatra, pada</th><th>Nakshatra lord</th>
      <th class="num">House (whole sign)</th><th class="num">Bhava chalit (strength)</th><th>Dignity</th><th class="num">Speed/day</th></tr></thead>
      <tbody>${rows}</tbody></table></div>
    <p class="note">Whole-sign house carries lordship. Bhava chalit (Sripati) shows where the planet falls by house mid-points; the percentage is its distance from the junction (100% at the mid-point, 0% at the sandhi), following Phaladeepika 15.13–14 ${badge('CLASSICAL')}. Dignity zones: BPHS 3.49–54 ${badge('CLASSICAL')}. Click a row for the working.</p>`;
  $$('[data-panel=planets] tr.click').forEach((r) => r.addEventListener('click', () => openPoint(r.dataset.point, 9)));
}

// ---------- natural vs functional ----------
function renderNature() {
  const c = state.chart;
  const L = c.lagnaSign;
  const own = lordships(L);
  const row = BPHS34[L];
  const rows = PLANETS.map((k) => {
    const p = c.points[k];
    const f = p.functional;
    const listCls = f.list === 'malefic' ? 'bad' : f.list === 'auspicious' ? 'good' : 'muted';
    return `<tr class="click" data-point="${k}">
      <td><b>${p.name}</b></td>
      <td class="${p.natural.nature === 'benefic' ? 'good' : 'bad'}">${p.natural.nature}<div class="small muted">${esc(p.natural.why)}</div></td>
      <td>${own[k] ? own[k].join(', ') : '—'}</td>
      <td><ol class="chain">${f.chain.map((x) => `<li>${esc(x)}</li>`).join('')}</ol></td>
      <td class="${listCls}">${f.list}</td>
    </tr>`;
  }).join('');
  $('[data-panel=nature]').innerHTML = `
    <div class="card">
      <h3>Two layers: natural nature and functional nature (${SIGNS[L]} Lagna)</h3>
      <p class="small"><b>Natural nature</b> (naisargika) is the same in every chart, apart from two chart-dependent rules: the Moon is malefic when waning and Mercury is malefic when it joins a malefic — BPHS 3.11 ${badge('CLASSICAL')}.
      <b>Functional nature</b> comes from the houses a planet rules <i>for this Lagna</i>, using the lordship rules of BPHS 34.2–17 ${badge('CLASSICAL')}.
      The same planet can be a natural benefic and a functional malefic (or the reverse); the app shows both layers side by side and does not merge them into one verdict.</p>
      <p class="small">BPHS (Santhanam) 34.${row.v} lists for ${SIGNS[L]} Lagna — malefic: <b>${row.malefic.map((x) => PLANET_NAMES[x]).join(', ')}</b>; auspicious: <b>${row.auspicious.map((x) => PLANET_NAMES[x]).join(', ')}</b>. Note: ${esc(row.note)}
      <span class="badge UNVERIFIED">CHECK PRINT</span> (paraphrased from scanned text in the research notes).</p>
    </div>
    <div class="tablewrap"><table>
      <thead><tr><th>Graha</th><th>Natural nature (this chart)</th><th>Houses owned</th><th>Functional reasoning chain</th><th>BPHS 34 list</th></tr></thead>
      <tbody>${rows}</tbody></table></div>
    <p class="note">Rahu and Ketu own no signs in BPHS's scheme; they act through the house they occupy and the lord they join (BPHS 34.16–17). Maraka (2nd/7th "killer") rules are deliberately not shown: longevity is taught as history only.</p>`;
  $$('[data-panel=nature] tr.click').forEach((r) => r.addEventListener('click', () => openPoint(r.dataset.point, 9)));
}

// ---------- vargas matrix ----------
function renderVargas() {
  const c = state.chart;
  const head = VARGA_LIST.map((n) => `<th class="num" title="${VARGA_NAMES[n]}: ${VARGA_USES[n]}">D${n}</th>`).join('');
  const rows = ['As', ...PLANETS].map((k) => {
    const p = c.points[k];
    const cells = VARGA_LIST.map((n) => {
      const s = p.vargas[n].sign;
      const vgt = n === 9 && p.vargottama;
      return `<td class="cell ${vgt ? 'vgt' : ''}" data-point="${k}" data-n="${n}" title="${SIGNS[s]}">${SIGNS[s].slice(0, 3)}</td>`;
    }).join('');
    return `<tr><td><b>${p.name}</b></td>${cells}</tr>`;
  }).join('');
  $('[data-panel=vargas]').innerHTML = `
    <div class="card small">Each cell is the sign a point occupies in that divisional chart. Click any cell to see the arithmetic: the part number, the start-sign rule from BPHS (Santhanam) 6.5–41, and the result.
    Highlighted D9 cells are vargottama. Rule summary: with s = sign, d = degrees in sign and i = floor(d × N ÷ 30), every varga except D2 and D30 is (start + i) mod 12 — only the start-sign rule changes ${badge('DERIVED')}.</div>
    <div class="tablewrap"><table><thead><tr><th>Point</th>${head}</tr></thead><tbody>${rows}</tbody></table></div>`;
  $$('[data-panel=vargas] td.cell').forEach((td) => td.addEventListener('click', () => openPoint(td.dataset.point, +td.dataset.n)));
}

// ---------- dasha ----------
function fmtDate(ms) {
  const d = new Date(ms);
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}-${String(d.getUTCDate()).padStart(2, '0')}`;
}
function renderDasha() {
  const c = state.chart;
  const d = c.dasha;
  const now = Date.now();
  const rows = d.periods.map((p, i) => {
    const cur = now >= p.start && now < p.end;
    const ad = p.antar.map((a) => `<tr class="dasha-ad${now >= a.start && now < a.end ? ' current' : ''}" data-md="${i}" hidden>
        <td>${PLANET_NAMES[p.lord]} – ${PLANET_NAMES[a.lord]}</td><td class="num">${fmtDate(a.start)}</td><td class="num">${fmtDate(a.end)}</td>
        <td class="num">${a.years.toFixed(4)} y</td><td class="small muted">${DASHA_YEARS[p.lord]} × ${DASHA_YEARS[a.lord]} ÷ 120</td></tr>`).join('');
    return `<tr class="dasha-md ${cur ? 'current' : ''}" data-md="${i}"><td>${PLANET_NAMES[p.lord]} mahadasha${i === 0 ? ' (balance at birth shown from its true start)' : ''}</td>
      <td class="num">${fmtDate(p.start)}</td><td class="num">${fmtDate(p.end)}</td><td class="num">${p.years} y</td><td></td></tr>${ad}`;
  }).join('');
  $('[data-panel=dasha]').innerHTML = `
    <div class="card">
      <h3>Vimshottari dasha: how the dates are worked out ${badge('CLASSICAL')}</h3>
      <div class="explain">${d.explain.map((x) => `<div>${esc(x)}</div>`).join('')}</div>
      <p class="note">Order and years: BPHS (Santhanam) 46.12–15. Antardasha formula: BPHS 51.1. The balance here uses the Moon's arc remaining in its nakshatra, as most software does; BPHS 46 strictly uses the time the Moon takes to cross the nakshatra, which can shift dates slightly. The year length is a setting (Phaladeepika 19.4 defines the dasha year as the Sun's return to its birth position). These are time periods for study — the app does not say what they will bring. Click a mahadasha to see its antardashas.</p>
    </div>
    <div class="tablewrap"><table><thead><tr><th>Period</th><th class="num">Start</th><th class="num">End</th><th class="num">Length</th><th>Working</th></tr></thead><tbody>${rows}</tbody></table></div>`;
  $$('[data-panel=dasha] tr.dasha-md').forEach((tr) => tr.addEventListener('click', () => {
    tr.classList.toggle('open');
    $$(`[data-panel=dasha] tr.dasha-ad[data-md="${tr.dataset.md}"]`).forEach((r) => { r.hidden = !tr.classList.contains('open'); });
  }));
}

// ---------- pipeline steps ----------
function renderSteps() {
  const c = state.chart;
  $('[data-panel=steps]').innerHTML = `
    <div class="card small">This is every step the app takes to build the chart, in order. Open a step to see what it does, the formula, and the actual numbers for this chart.</div>
    ${c.steps.map((s, i) => `<details class="step" ${i === 0 ? 'open' : ''}>
      <summary><span>${esc(s.title)}</span>${badge(s.label)}</summary>
      <div class="body">
        <p class="small">${esc(s.what)}</p>
        <pre class="formula">${esc(s.formula)}</pre>
        <dl class="kv">${s.rows.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>
        ${s.note ? `<p class="note">${esc(s.note)}</p>` : ''}
      </div></details>`).join('')}`;
}

// ---------- birth-time sensitivity ----------
function renderAccuracy() {
  const c = state.chart;
  const v = c.ascSpeedPerMin; // degrees per minute
  const rows = VARGA_LIST.map((n) => {
    const b = partBounds(n === 1 ? 1 : n, c.ascSid);
    const back = b.back / v;
    const fwd = b.fwd / v;
    const sign = n === 1 ? c.points.As.sign : c.points.As.vargas[n].sign;
    const warn = Math.min(back, fwd) < 5;
    return `<tr><td>D${n} ${VARGA_NAMES[n]}</td><td>${SIGNS[sign]}</td>
      <td class="num ${warn ? 'bad' : ''}">${back.toFixed(1)} min earlier</td><td class="num ${warn ? 'bad' : ''}">${fwd.toFixed(1)} min later</td></tr>`;
  }).join('');
  $('[data-panel=accuracy]').innerHTML = `
    <div class="card">
      <h3>How much birth-time error each chart can take</h3>
      <p class="small">The Lagna is moving at <b>${(v * 60).toFixed(2)}° per hour</b> (${(v).toFixed(4)}° per minute) at this birth. Each row shows how many minutes earlier or later the birth would have to be for that chart's Lagna to change sign.
      Rows in red change within 5 minutes — treat those charts with caution unless the birth time is verified.</p>
      <p class="small">Rule of thumb ${badge('DERIVED')}: the Lagna takes about 2 hours per sign, so a D<i>N</i> Lagna stays in one sign for about 120 ÷ <i>N</i> minutes on average (D9 ≈ 13 min, D60 ≈ 2 min). The exact numbers below use this chart's real rising speed.</p>
    </div>
    <div class="tablewrap"><table><thead><tr><th>Chart</th><th>Lagna sign</th><th class="num">Changes if birth was</th><th class="num">or</th></tr></thead><tbody>${rows}</tbody></table></div>`;
}

// ---------- point drawer ----------
function openPoint(key, N = 9) {
  const c = state.chart;
  const p = c.points[key];
  const vN = VARGA_LIST.includes(N) ? N : 9;
  const v = p.vargas[vN];
  let html = `<h2>${p.name}${p.retro ? ' ℞ (retrograde)' : ''}</h2>
    <dl class="kv">
      <dt>Tropical longitude</dt><dd>${dms(p.tropical)}</dd>
      <dt>− ayanamsa</dt><dd>${dms(c.ayanamsa.true)}</dd>
      <dt>Sidereal longitude</dt><dd>${dms(p.lon)}</dd>
      <dt>Sign</dt><dd>${SIGNS[p.sign]} ${dms(p.deg)} (lord ${PLANET_NAMES[SIGN_LORDS[p.sign]]})</dd>
      <dt>House (whole sign)</dt><dd>${p.house}</dd>
      <dt>Bhava chalit</dt><dd>${p.chalit.house} (${Math.round(p.chalit.weight * 100)}% of full strength)</dd>
    </dl>
    <h4>Nakshatra ${badge('DERIVED')}</h4>
    <div class="explain">${p.nak.explain.map((x) => `<div>${esc(x)}</div>`).join('')}</div>`;
  if (key !== 'As') {
    html += `<h4>Dignity ${badge('CLASSICAL')}</h4><p class="small">${esc(p.dignity.label)}${p.dignity.note ? ` — ${esc(p.dignity.note)}` : ''} (BPHS 3.49–54).</p>
      <h4>Natural nature ${badge('CLASSICAL')}</h4><p class="small">${esc(p.natural.nature)} — ${esc(p.natural.why)}</p>
      <h4>Functional nature for ${SIGNS[c.lagnaSign]} Lagna ${badge('CLASSICAL')}</h4>
      <ol class="chain">${p.functional.chain.map((x) => `<li>${esc(x)}</li>`).join('')}</ol>
      <p class="small">BPHS 34 list for this Lagna: <b>${p.functional.list}</b> (${esc(p.functional.listSource)}).</p>`;
  }
  html += `<h4>D${vN} ${VARGA_NAMES[vN]} → ${SIGNS[v.sign]} ${badge('CLASSICAL')}</h4>
    <div class="explain">${v.explain.map((x) => `<div>${esc(x)}</div>`).join('')}</div>
    <p class="note">${esc(v.source)}. ${vN === 9 ? (p.vargottama ? 'Vargottama: same sign in D1 and D9 (Brihat Jataka 1.14; Saravali 3.13; Phaladeepika 3.1).' : 'Not vargottama.') : ''}</p>
    <label class="small">Show another divisional chart:
      <select id="drawerVarga">${VARGA_LIST.map((n) => `<option value="${n}" ${n === vN ? 'selected' : ''}>D${n} ${VARGA_NAMES[n]}</option>`).join('')}</select></label>`;
  $('#drawerBody').innerHTML = html;
  $('#drawer').hidden = false;
  $('#drawerVarga').addEventListener('change', (e) => openPoint(key, +e.target.value));
}
$('#drawerClose').addEventListener('click', () => { $('#drawer').hidden = true; });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') $('#drawer').hidden = true; });

// ---------- start ----------
renderSaved();
form.place.value = 'Ujjain, India';
form.place.dispatchEvent(new Event('change'));
