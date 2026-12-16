// UI controller: form → computeChart → render tabs. All computation happens in core/.
import { computeChart } from '../core/chart.js';
import { VARGA_LIST, VARGA_NAMES, VARGA_USES, partBounds } from '../core/vargas.js';
import { PLANETS, PLANET_NAMES, SIGNS, SIGN_LORDS, DASHA_YEARS } from '../core/constants.js';
import { lordships, BPHS34 } from '../core/jyotish.js';
import { dms, dm } from '../core/math.js';
import { northChart, southChart } from './charts.js';
import { PLACES, TIME_ZONES } from '../data/places.js';
import { parseCoordinates, mapsUrl } from './coords.js';
import { parseCities, searchCities, cityLabel } from './cities.js';
import { loadCases, renderLibrary, renderCaseStudy, caseInput } from './cases-ui.js';
import { renderLifeAreas } from './lifeareas-ui.js';
import { renderTransits } from './transits-ui.js';
import { loadBacktest, renderBacktest } from './backtest-ui.js';
import { starTiming, taraOf, risingPhase } from '../core/gochara.js';
import { gradeDashas } from '../core/dashagrade.js';
import { renderKP } from './kp-ui.js';
import { renderTeacher } from './teacher-ui.js';
import { loadPromise, renderPromise } from './backtest-ui.js';
import { eventSpan } from '../core/cases.js';
import { chartRelations, ASPECT_SOURCE, RASHI_ASPECT_SOURCE, COMBUST_SOURCE, rashiAspects, ordinal } from '../core/relations.js';
import { detectYogas, DELIVERY_RULES } from '../core/yogas.js';
import { computeStrength, SEVEN, VIMSHOPAKA_SCHEMES } from '../core/strength.js';
import { computeAshtakavarga, explainCell, AV_PLANETS, BAV_SOURCE, AV_VARIANTS } from '../core/ashtakavarga.js';

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const badgeClass = (l) => (l.startsWith('CLASSICAL') ? 'CLASSICAL' : l.startsWith('MODERN') || l.startsWith('TR-NOTE') ? 'MODERN' : l.startsWith('DERIVED') ? 'DERIVED' : l.startsWith('UNVERIFIED') ? 'UNVERIFIED' : l.startsWith('STANDARD') ? 'STANDARD' : 'DERIVED');
const badge = (l) => `<span class="badge ${badgeClass(l)}">${esc(l)}</span>`;

const state = { chart: null, varga: 9, style: localStorage.getItem('jll.style') || 'north', caseRec: null, caseFilter: { cat: 'all', trust: 'timing' }, lifeArea: 'career', laDone: null, trDate: null, trDone: false, bt: null, btArea: 'marriage', pr: null, prComp: 'marriage-quality', teach: { lesson: null, step: 0 }, kpArea: 'career', kpDate: null, kpRp: null, kpDone: false };
const form = $('#birthForm');

// ---------- form setup ----------
$('#placeList').innerHTML = PLACES.map((p) => `<option value="${esc(p[0])}">`).join('');
$('#tzSelect').innerHTML = TIME_ZONES.map((z) => `<option>${z}</option>`).join('');
$('#style').value = state.style;

// Birthplace search: built-in list at first, then GeoNames (about 70,000 places), loaded on first keystroke.
const regionNames = (() => { try { const d = new Intl.DisplayNames(['en'], { type: 'region' }); return (cc) => { try { return d.of(cc) || cc; } catch { return cc; } }; } catch { return (cc) => cc; } })();
let cityDb = null; let cityLoading = null; let suggested = new Map();
function ensureZone(tz) {
  if (![...form.timeZone.options].some((o) => o.value === tz)) form.timeZone.add(new Option(tz, tz));
  form.timeZone.value = tz;
}
function usePlace(lat, lon, tz, text) {
  form.lat.value = lat; form.lon.value = lon;
  if (tz) { ensureZone(tz); form.tzMode.value = 'zone'; form.timeZone.hidden = false; form.offset.hidden = true; form.offset.required = false; }
  const msg = $('#coordsMsg'); msg.textContent = text; msg.className = 'small good';
}
function loadCities() {
  if (!cityLoading) {
    cityLoading = fetch('data/cities.tsv').then((r) => { if (!r.ok) throw new Error(r.status); return r.text(); })
      .then((t) => { cityDb = parseCities(t); })
      .catch(() => { cityDb = null; $('#coordsMsg').textContent = 'The place list could not be loaded; use Google Maps or type the coordinates.'; });
  }
  return cityLoading;
}
async function suggestPlaces() {
  const v = form.place.value;
  if (suggested.has(v)) return;
  await loadCities();
  if (!cityDb || form.place.value !== v) return;
  const hits = searchCities(cityDb, v, 12, regionNames);
  suggested = new Map(hits.map((p) => [cityLabel(p, regionNames), p]));
  $('#placeList').innerHTML = [...suggested.keys()].map((l) => `<option value="${esc(l)}">`).join('');
}
function pickPlace() {
  const v = form.place.value;
  const p = suggested.get(v);
  if (p) { usePlace(p.lat.toFixed(4), p.lon.toFixed(4), p.tz, `✓ ${p.name}, ${regionNames(p.cc)}: latitude ${p.lat.toFixed(4)}, longitude ${p.lon.toFixed(4)}, time zone ${p.tz} (GeoNames). Check it is the right place.`); return true; }
  const b = PLACES.find((x) => x[0] === v);
  if (b) { usePlace(b[1], b[2], b[3], `✓ ${b[0]}: latitude ${b[1]}, longitude ${b[2]}, time zone ${b[3]}.`); return true; }
  return false;
}
form.place.addEventListener('input', () => { if (!pickPlace()) suggestPlaces(); });
form.place.addEventListener('change', pickPlace);
$('#mapsBtn').addEventListener('click', () => {
  window.open(mapsUrl(form.place.value, parseFloat(form.lat.value), parseFloat(form.lon.value)), '_blank', 'noopener');
});
form.coords.addEventListener('input', () => {
  const msg = $('#coordsMsg');
  if (!form.coords.value.trim()) return;
  const r = parseCoordinates(form.coords.value);
  if (!r) {
    msg.textContent = /goo\.gl|maps\.app/.test(form.coords.value)
      ? 'Short links hold no coordinates. On the map, right-click the birthplace and click the numbers at the top of the menu, then paste them here.'
      : 'Could not read coordinates. Paste them like 19.0760, 72.8777.';
    msg.className = 'small bad';
    return;
  }
  form.lat.value = r.lat.toFixed(4);
  form.lon.value = r.lon.toFixed(4);
  msg.textContent = `✓ Latitude ${r.lat.toFixed(4)}, longitude ${r.lon.toFixed(4)} (${r.how}). Now choose the time zone of the birthplace below.`;
  msg.className = 'small good';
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
  if (state.chart) { renderChartTab(); renderVargas(); }
});

function readForm() {
  const [year, month, day] = form.date.value.split('-').map(Number);
  const [hour, minute, second = 0] = form.time.value.split(':').map(Number);
  let offsetMinutes = 0;
  if (form.tzMode.value === 'offset') {
    const m = form.offset.value.trim().match(/^([+-])?(\d{1,2}):(\d{2})(?::(\d{2}))?$/);
    if (!m) throw new Error('Offset must look like +05:30, -04:00 or +05:21:10');
    offsetMinutes = (m[1] === '-' ? -1 : 1) * (+m[2] * 60 + +m[3] + (+m[4] || 0) / 60);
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
      nodeAspects: form.nodeAspects.value,
      sunrise: form.sunrise.value,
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
  ensureZone(input.timeZone || 'Asia/Kolkata');
  form.offset.value = input.offsetText || '';
  if (settings) {
    form.ayanamsa.value = settings.ayanamsa; form.node.value = settings.node;
    form.d60.value = settings.d60; form.yearDays.value = String(settings.yearDays);
    form.nodeAspects.value = settings.nodeAspects || 'seventh';
    form.sunrise.value = settings.sunrise || 'hindu';
  }
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  state.caseRec = null;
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
    state.rel = chartRelations(state.chart, settings.nodeAspects);
    state.strength = computeStrength(state.chart);
    state.av = computeAshtakavarga(state.chart);
    state.yogas = detectYogas(state.chart, settings.nodeAspects, state.strength);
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
// ---------- theme (dark sky / light) ----------
function syncThemeBtn() {
  const light = document.documentElement.classList.contains('light');
  const b = $('#themeBtn'); b.textContent = light ? '☾' : '☀'; b.setAttribute('aria-label', light ? 'Switch to dark theme' : 'Switch to light theme');
}
$('#themeBtn').addEventListener('click', () => {
  const light = document.documentElement.classList.toggle('light');
  try { localStorage.setItem('jll-theme', light ? 'light' : 'dark'); } catch (e) { /* storage off: the theme lasts this visit */ }
  syncThemeBtn();
});
syncThemeBtn();

$$('.tabs button').forEach((b) => b.addEventListener('click', () => {
  $$('.tabs button').forEach((x) => x.classList.toggle('active', x === b));
  $$('.tabpanel').forEach((p) => p.classList.toggle('active', p.dataset.panel === b.dataset.tab));
  $('#empty').hidden = !!state.chart || ['cases', 'ruletests', 'teacher'].includes(b.dataset.tab); // these need no chart
  if (b.dataset.tab === 'cases' && !$('#caseLib .casegrid')) renderCaseLibrary();
  if (b.dataset.tab === 'lifeareas') renderLifeTab();
  if (b.dataset.tab === 'transits') renderTransitTab();
  if (b.dataset.tab === 'kp') renderKPTab();
  if (b.dataset.tab === 'ruletests') renderBacktestTab();
  if (b.dataset.tab === 'teacher') renderTeacherTab();
}));

function renderAll() {
  renderChartTab();
  renderPlanets();
  renderNature();
  renderVargas();
  renderDasha();
  renderSteps();
  renderAccuracy();
  renderAspects();
  renderYogas();
  renderStrength();
  renderAshtakavarga();
  renderCases();
  state.laDone = null;
  if ($('[data-panel=lifeareas]').classList.contains('active')) renderLifeTab();
  state.trDone = false;
  state.kpDone = false;
  if ($('[data-panel=transits]').classList.contains('active')) renderTransitTab();
  if ($('[data-panel=kp]').classList.contains('active')) renderKPTab();
}

// ---------- rule tests (independent of the chart) ----------
async function renderBacktestTab() {
  const el = $('[data-panel=ruletests]');
  try { if (!state.bt) { el.innerHTML = '<p class="small">Loading the test results…</p>'; state.bt = await loadBacktest(); } }
  catch (e) { el.innerHTML = `<p class="small">Could not load the test results: ${esc(e.message)}</p>`; return; }
  renderBacktest(el, state.bt, { area: state.btArea, onArea: (a) => { state.btArea = a; renderBacktestTab(); } }, { esc, badge });
  const pe = document.createElement('div'); pe.id = 'promiseTest'; el.append(pe);
  try { if (!state.pr) state.pr = await loadPromise(); } catch (e) { pe.innerHTML = `<p class="small">Could not load the chart-promise results: ${esc(e.message)}</p>`; return; }
  const drawPromise = () => renderPromise(pe, state.pr, { comp: state.prComp, onComp: (k) => { state.prComp = k; drawPromise(); } }, { esc, badge });
  drawPromise();
}

// ---------- guided readings (the teacher) ----------
async function renderTeacherTab() {
  const el = $('[data-panel=teacher]');
  const db = await loadCases();
  try { if (!state.bt) state.bt = await loadBacktest(); if (!state.pr) state.pr = await loadPromise(); } catch (e) { /* lessons still work without the cross-chart numbers */ }
  const L = state.teach.lesson;
  if (L && state.caseRec?.id !== L.caseId) {
    const rec = db.cases.find((r) => r.id === L.caseId);
    fillForm(caseInput(rec));
    $('#coordsMsg').textContent = `Case study: ${rec.name}, ${rec.place} — birth time ${rec.time || '(none)'} at UTC${caseInput(rec).offsetText} as the source records it.`;
    state.caseRec = rec;
    build();
  }
  renderTeacher(el, {
    lesson: L && state.caseRec?.id === L.caseId ? L : null, step: state.teach.step, db, rec: state.caseRec,
    chart: state.chart, strength: state.strength, yogas: state.yogas, av: state.av, style: state.style,
    extras: { promise: state.pr, backtest: state.bt },
    onLesson: (lesson) => { state.teach = { lesson, step: 0 }; renderTeacherTab(); },
    onStep: (i) => { state.teach.step = i; renderTeacherTab(); el.scrollIntoView({ behavior: 'smooth', block: 'start' }); },
    onOpen: (tab) => {
      if (tab === 'transits' && L) { state.trDate = eventSpan(L.date).mid; state.trDone = false; }
      if (tab === 'lifeareas' && L) { state.lifeArea = L.area; state.laDone = null; }
      $(`.tabs button[data-tab=${tab}]`).click();
    },
  }, { esc, badge });
}

// ---------- transits ----------
function renderTransitTab() {
  if (!state.chart || state.trDone) return;
  renderTransits($('[data-panel=transits]'), state.chart, state.av, {
    dateMs: state.trDate ?? Date.now(), caseRec: state.caseRec,
    onDate: (t) => { state.trDate = t; state.trDone = false; renderTransitTab(); },
  }, { esc, badge });
  state.trDone = true;
}

// ---------- KP (its own method; rendered when its tab is open) ----------
function renderKPTab() {
  if (!state.chart || state.kpDone) return;
  const again = () => { state.kpDone = false; renderKPTab(); };
  renderKP($('[data-panel=kp]'), state.chart, {
    area: state.kpArea, dateMs: state.kpDate ?? Date.now(), rpMs: state.kpRp ?? Date.now(), caseRec: state.caseRec,
    onArea: (a) => { state.kpArea = a; again(); },
    onDate: (t) => { state.kpDate = t; again(); },
    onRp: (t) => { state.kpRp = t; again(); },
  }, { esc, badge });
  state.kpDone = true;
}

// ---------- life areas (rendered when its tab is open: the transit path takes a moment) ----------
function renderLifeTab() {
  if (!state.chart || state.laDone === state.lifeArea) return;
  renderLifeAreas($('[data-panel=lifeareas]'), state.chart, state.strength, state.yogas, {
    area: state.lifeArea, caseRec: state.caseRec,
    onArea: (a) => { state.lifeArea = a; state.laDone = null; renderLifeTab(); },
  }, { esc, badge });
  state.laDone = state.lifeArea;
}

// ---------- case studies ----------
$('[data-panel=cases]').innerHTML = '<div id="caseStudy"></div><div id="caseLib"><p class="muted">Loading the case library…</p></div>';
function renderCases() {
  const el = $('#caseStudy');
  if (state.caseRec && state.chart) renderCaseStudy(el, state.chart, state.caseRec, { esc, badge }); else el.innerHTML = '';
}
async function renderCaseLibrary() {
  const db = await loadCases();
  renderLibrary($('#caseLib'), db, {
    esc, filter: state.caseFilter,
    onFilter: (f) => { state.caseFilter = f; renderCaseLibrary(); },
    onPick: (rec) => {
      fillForm(caseInput(rec));
      $('#coordsMsg').textContent = `Case study: ${rec.name}, ${rec.place} — birth time ${rec.time || '(none)'} at UTC${caseInput(rec).offsetText} as the source records it.`;
      state.caseRec = rec;
      build();
      $('[data-panel=cases]').scrollIntoView({ behavior: 'smooth' });
    },
  });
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
      <td>${combustCell(k)}</td>
    </tr>`;
  }).join('');
  $('[data-panel=planets]').innerHTML = `
    <div class="tablewrap"><table>
      <thead><tr><th>Graha</th><th class="num">Sidereal longitude</th><th>Sign</th><th>Nakshatra, pada</th><th>Nakshatra lord</th>
      <th class="num">House (whole sign)</th><th class="num">Bhava chalit (strength)</th><th>Dignity</th><th class="num">Speed/day</th><th>Combust</th></tr></thead>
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
  const grid = VARGA_LIST.map((n) => `<div class="chartbox vchart" data-n="${n}">
      <header><span>D${n} ${esc(VARGA_NAMES[n])}</span></header>
      ${drawChart(n, `D${n}`)}
      <div class="legend">${esc(VARGA_USES[n])} <span class="muted">(BPHS 7.1–8)</span></div></div>`).join('');
  $('[data-panel=vargas]').innerHTML = `
    <div class="card small">All sixteen divisional charts of BPHS (Santhanam) 6, drawn in the ${state.style === 'north' ? 'North' : 'South'} Indian style (switch at the top right). Each chart's Lagna is the sign the Lagna falls in for that division. Under each chart: what BPHS 7.1–8 says to consult it for ${badge('CLASSICAL')}. Click a planet for the arithmetic: the part number, the start-sign rule from BPHS 6.5–41, and the result.
    Rule summary: with s = sign, d = degrees in sign and i = floor(d × N ÷ 30), every varga except D2 and D30 is (start + i) mod 12 — only the start-sign rule changes ${badge('DERIVED')}. Higher vargas (D16 and above) change every few minutes of birth time: check the Birth-time sensitivity tab before relying on them.</div>
    <div class="vgrid">${grid}</div>
    <details class="absent-list"><summary><b>Table view</b> — every point's sign in every varga (D9 vargottama highlighted)</summary>
      <div class="tablewrap"><table><thead><tr><th>Point</th>${head}</tr></thead><tbody>${rows}</tbody></table></div>
    </details>`;
  $$('[data-panel=vargas] td.cell').forEach((td) => td.addEventListener('click', () => openPoint(td.dataset.point, +td.dataset.n)));
  $$('[data-panel=vargas] .vchart .pl').forEach((t) => t.addEventListener('click', () => openPoint(t.dataset.point, +t.closest('.vchart').dataset.n)));
}

// ---------- dasha ----------
function fmtDate(ms) {
  const d = new Date(ms);
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}-${String(d.getUTCDate()).padStart(2, '0')}`;
}
const GRADE_UI = { good: ['● Good', 'g-good'], bad: ['▼ Bad', 'g-bad'], mixed: ['◆ Mixed', 'g-mixed'], na: ['— No reading', 'g-na'] };
let gradeSeq = 0;
/** The reading pill (a button) and, separately, the full-width breakdown row it opens. */
function gradeCell(r) {
  const id = `gd${gradeSeq++}`; const [lab, cls] = GRADE_UI[r.overall];
  const rows = r.methods.map((x) => `<tr><td>${esc(x.name)}<br><span class="muted">${esc(x.verse)}</span></td><td><span class="gpill ${GRADE_UI[x.grade][1]}">${GRADE_UI[x.grade][0].replace('— No reading', 'n/a')}</span></td><td>${esc(x.why)}</td></tr>`).join('');
  return {
    cell: `<button type="button" class="gbtn" data-gd="${id}" aria-expanded="false" title="Show the methods"><span class="gpill ${cls}">${lab}</span> <span class="small muted">${r.good}–${r.bad}–${r.mixed}</span></button>`,
    row: (hidden) => `<tr class="grade-detail" id="${id}" hidden data-keep="${hidden ? 1 : 0}"><td colspan="6"><p class="small"><b>${esc(r.text)}</b></p><table class="checks small gtable"><thead><tr><th>Method</th><th>Reading</th><th>Why</th></tr></thead><tbody>${rows}</tbody></table></td></tr>`,
  };
}

function renderDasha() {
  const c = state.chart;
  const d = c.dasha;
  const now = Date.now();
  const G = gradeDashas(c); gradeSeq = 0;
  const rows = d.periods.map((p, i) => {
    const cur = now >= p.start && now < p.end;
    const gm = gradeCell(G.md(p.lord));
    const ad = p.antar.map((a) => { const ga = gradeCell(G.ad(p.lord, a.lord)); return `<tr class="dasha-ad${now >= a.start && now < a.end ? ' current' : ''}" data-md="${i}" hidden>
        <td>${PLANET_NAMES[p.lord]} – ${PLANET_NAMES[a.lord]}</td><td class="num">${fmtDate(a.start)}</td><td class="num">${fmtDate(a.end)}</td>
        <td class="num">${a.years.toFixed(4)} y</td><td>${ga.cell}</td><td class="small muted">${DASHA_YEARS[p.lord]} × ${DASHA_YEARS[a.lord]} ÷ 120<br>Tara of ${PLANET_NAMES[a.lord]}: ${esc(taraOf(c, a.lord).text)}</td></tr>${ga.row(true).replace('class="grade-detail"', `class="grade-detail ad-detail" data-md="${i}"`)}`; }).join('');
    return `<tr class="dasha-md ${cur ? 'current' : ''}" data-md="${i}"><td>${PLANET_NAMES[p.lord]} mahadasha${i === 0 ? ' (balance at birth shown from its true start)' : ''}</td>
      <td class="num">${fmtDate(p.start)}</td><td class="num">${fmtDate(p.end)}</td><td class="num">${p.years} y</td><td>${gm.cell}</td><td class="small muted">Star ${starTiming(c, p.lord).n} from the birth star (${starTiming(c, p.lord).group}): ${esc(starTiming(c, p.lord).text)} (JP 18.23). ${esc(risingPhase(c, p.lord).text)}.</td></tr>${gm.row(false)}${ad}`;
  }).join('');
  $('[data-panel=dasha]').innerHTML = `
    <div class="card">
      <h3>Vimshottari dasha: how the dates are worked out ${badge('CLASSICAL')}</h3>
      <div class="explain">${d.explain.map((x) => `<div>${esc(x)}</div>`).join('')}</div>
      <p class="note">Order and years: BPHS (Santhanam) 46.12–15. Antardasha formula: BPHS 51.1. The balance here uses the Moon's arc remaining in its nakshatra, as most software does; BPHS 46 strictly uses the time the Moon takes to cross the nakshatra, which can shift dates slightly. The year length is a setting (Phaladeepika 19.4 defines the dasha year as the Sun's return to its birth position). Click a mahadasha to see its antardashas.</p>
      <p class="note"><b>Reading</b> ${badge('CLASSICAL')}: each period lord is judged by up to seven classical methods (functional nature for the Lagna, BPHS 34; placement, BPHS 47.5–6; the dignity scale, Phal. 20.30; the dasha type, Phal. 20.56–57; vargottama, Phal. 20.22; kendra–trikona relation, BPHS 48.9–17; for Rahu and Ketu, the planet joined, Phal. 20.39). An antardasha also gets three: its lord counted from the mahadasha lord (Phal. 20.29), its tara (JP 18.25; Phal. 20.23) and enmity (Phal. 20.28). The overall reading is the majority of good against bad, the one combining rule the texts give (BPHS 74.11–13, stated in the Sudarshana chapter; whether it applies beyond it is an open reading). A tie shows as mixed. Open a reading to see every method, its verse and why. The numbers beside it are good–bad–mixed. These describe how the verses characterise the period; they do not say what events it will bring, and they ignore the matter asked about (see Life areas for that).</p>
    </div>
    <div class="tablewrap"><table><thead><tr><th>Period</th><th class="num">Start</th><th class="num">End</th><th class="num">Length</th><th>Reading</th><th>Working</th></tr></thead><tbody>${rows}</tbody></table></div>`;
  $$('[data-panel=dasha] .gbtn').forEach((b) => b.addEventListener('click', (e) => {
    e.stopPropagation();
    const row = document.getElementById(b.dataset.gd); row.hidden = !row.hidden; b.setAttribute('aria-expanded', String(!row.hidden));
  }));
  $$('[data-panel=dasha] tr.dasha-md').forEach((tr) => tr.addEventListener('click', () => {
    tr.classList.toggle('open');
    $$(`[data-panel=dasha] tr.dasha-ad[data-md="${tr.dataset.md}"]`).forEach((r) => { r.hidden = !tr.classList.contains('open'); });
    // closing a mahadasha also closes any antardasha breakdowns under it
    if (!tr.classList.contains('open')) $$(`[data-panel=dasha] tr.ad-detail[data-md="${tr.dataset.md}"]`).forEach((r) => { r.hidden = true; });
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

// ---------- combustion cell ----------
function combustCell(k) {
  const cb = state.rel?.combust[k];
  if (!cb) return k === 'Ra' || k === 'Ke' ? '<span class="muted small">never</span>' : '';
  return `<span class="${cb.combust ? 'bad' : 'muted'}" title="${esc(cb.why)}">${cb.combust ? 'yes' : 'no'} <span class="small">(${cb.sep.toFixed(1)}° / ${cb.orb}°)</span></span>`;
}

// ---------- aspects & relations ----------
const FRAC = { 0.25: '¼', 0.5: '½', 0.75: '¾', 1: '1' };
const REL_SHORT = { 2: 'AM', 1: 'M', 0: 'S', '-1': 'Sh', '-2': 'AS' };
function renderAspects() {
  const c = state.chart; const r = state.rel;
  const houseHead = Array.from({ length: 12 }, (_, i) => `<th class="num">${i + 1}<div class="small muted">${SIGNS[(c.lagnaSign + i) % 12].slice(0, 3)}</div></th>`).join('');
  const aspRows = PLANETS.map((p) => `<tr><td><b>${PLANET_NAMES[p]}</b> <span class="muted small">in ${c.points[p].house}</span></td>${Array.from({ length: 12 }, (_, i) => {
    const f = r.aspectsOnHouse[p][i + 1];
    return `<td class="num ${f === 1 ? 'full' : ''}">${f ? FRAC[f] : ''}</td>`;
  }).join('')}</tr>`).join('');
  const paRows = r.planetAspects.filter((a) => a.fraction === 1).map((a) => `<tr>
      <td>${PLANET_NAMES[a.from]} → ${PLANET_NAMES[a.to]}</td>
      <td class="num">${a.virupa === null ? '—' : a.virupa.toFixed(1)}</td>
      <td class="small">${esc(a.why)}</td></tr>`).join('');
  const relHead = PLANETS.map((q) => `<th class="num">${q}</th>`).join('');
  const relRows = PLANETS.map((p) => `<tr><td><b>${PLANET_NAMES[p]}</b></td>${PLANETS.map((q) => {
    if (p === q) return '<td class="num muted">—</td>';
    const x = r.rel[p][q];
    if (!x) return '<td class="num muted">·</td>';
    return `<td class="num rel${x.compound}" title="${esc(x.why)}">${REL_SHORT[x.compound]}</td>`;
  }).join('')}</tr>`).join('');
  const rashiRows = PLANETS.map((p) => {
    const s = c.points[p].sign;
    const targets = Array.from({ length: 12 }, (_, t) => t).filter((t) => rashiAspects(s, t));
    return `<tr><td><b>${PLANET_NAMES[p]}</b> (${SIGNS[s]})</td><td>${targets.map((t) => SIGNS[t]).join(', ')}</td></tr>`;
  }).join('');
  const comb = PLANETS.map((p) => r.combust[p]).filter(Boolean).filter((x) => x.combust);
  $('[data-panel=aspects]').innerHTML = `
    <div class="card small">
      <h3>Graha drishti (planetary aspects) ${badge('CLASSICAL')}</h3>
      Counting houses from the aspecting planet (its own house is the 1st): every planet aspects the 7th fully; the 3rd/10th, 5th/9th and 4th/8th get ¼, ½ and ¾; Mars has full aspects on the 4th and 8th, Jupiter on the 5th and 9th, Saturn on the 3rd and 10th (${ASPECT_SOURCE}).
      Rahu and Ketu: BPHS lists no node aspects. The setting is <b>${r.nodeMode === '579' ? '5th, 7th and 9th — a modern convention' : '7th only'}</b> ${badge(r.nodeMode === '579' ? 'MODERN' : 'DERIVED')}.
    </div>
    <h3>Aspects on each house (fraction of a full aspect)</h3>
    <div class="tablewrap"><table class="grid"><thead><tr><th>Planet</th>${houseHead}</tr></thead><tbody>${aspRows}</tbody></table></div>
    <h3>Full aspects between planets, with exact strength</h3>
    <p class="small muted">Virupas (60 = full) come from the degree-based curve in BPHS (Santhanam) 26.6–8 with Santhanam's simplified rules: the sign-based aspect can be full while the degree-based strength is lower.</p>
    <div class="tablewrap"><table><thead><tr><th>Aspect</th><th class="num">Virupas</th><th>Why</th></tr></thead><tbody>${paRows || '<tr><td colspan="3" class="muted">No full aspects between planets.</td></tr>'}</tbody></table></div>
    <h3>Rashi drishti (sign aspects) ${badge('CLASSICAL')}</h3>
    <p class="small muted">${RASHI_ASPECT_SOURCE}: movable signs aspect the fixed signs except the adjacent one, fixed signs aspect the movable signs except the adjacent one, dual signs aspect the other dual signs. A planet aspects as its sign does. Used mainly in the Jaimini system — kept separate from graha drishti.</p>
    <div class="tablewrap"><table><thead><tr><th>Planet (sign)</th><th>Signs aspected</th></tr></thead><tbody>${rashiRows}</tbody></table></div>
    <h3>Friendship (panchadha maitri) ${badge('CLASSICAL')}</h3>
    <p class="small muted">Row planet's view of the column planet. AM great friend · M friend · S neutral · Sh enemy · AS great enemy. Natural friendship from Santhanam's table under BPHS 3.55; temporal from BPHS 3.56 (2nd, 3rd, 4th, 10th, 11th, 12th from each other are friends); compound from BPHS 3.57–58. Natural friendship is one-directional (the Moon counts Mercury a friend; Mercury counts the Moon an enemy). Rahu and Ketu rows are Santhanam's commentary only. Hover a cell for the working.</p>
    <div class="tablewrap"><table class="grid"><thead><tr><th>Planet</th>${relHead}</tr></thead><tbody>${relRows}</tbody></table></div>
    <h3>Combustion and planetary war</h3>
    <div class="card small">
      ${comb.length ? comb.map((x) => `<div class="bad">${esc(x.why)}</div>`).join('') : 'No planet is combust.'}
      <p class="note">Orbs: ${COMBUST_SOURCE}. Saturn's orb is 15° in Surya Siddhanta and 16° in Santhanam's table (the app uses 15° direct, 16° retrograde as in that table). Santhanam's note scales the effect by distance from the Sun (none at 0°, full at 180°). Rahu and Ketu are never combust.</p>
      ${r.wars.length ? r.wars.map((w) => `<div class="bad">Planetary war: ${PLANET_NAMES[w.a]} and ${PLANET_NAMES[w.b]} are ${w.sep.toFixed(2)}° apart.</div>`).join('') : '<div>No planetary war (Mars, Mercury, Jupiter, Venus or Saturn within 1° of each other).</div>'}
      <p class="note">Planetary war: Surya Siddhanta ch. 7 (only the five star-planets, within 1°). In Shadbala the app takes the planet with the more northern latitude as the winner (see the Strength tab).</p>
    </div>`;
}

// ---------- yogas ----------
function yogaCard(y) {
  const status = y.present ? (y.cancelled ? '<span class="status warn">Condition met — a cancellation rule also applies</span>' : '<span class="status ok">Condition met</span>') : '<span class="status no">Not met</span>';
  const v = y.variants.map((x) => `<div class="variant ${x.met ? 'met' : ''}">
      <div>${badge(x.label)} <b>${esc(x.source)}</b> — ${x.met ? '<span class="good">met</span>' : '<span class="muted">not met</span>'}</div>
      <div class="small">${esc(x.rule)}</div>
      <ul class="checks">${x.checks.map((k) => `<li class="${k.ok ? 'ok' : 'fail'}">${k.ok ? '✓' : '✗'} ${esc(k.t)}</li>`).join('')}</ul></div>`).join('');
  const canc = (y.cancellations || []).length ? `<h4>Cancellation rules</h4><ul class="checks">${y.cancellations.map((k) => `<li class="${k.met ? 'warnc' : 'fail'}">${k.met ? '⚑ applies' : '— does not apply'}: ${esc(k.rule)} ${badge(k.label)} <span class="muted">${esc(k.source)}</span><div class="small muted">${esc(k.detail)}</div></li>`).join('')}</ul>` : '';
  const notes = (y.notes || []).length ? `<h4>Notes</h4><ul class="small">${y.notes.map(([t, s]) => `<li>${esc(t)} <span class="muted">(${esc(s)})</span></li>`).join('')}</ul>` : '';
  const toCheck = (y.toCheck || []).length ? `<h4>Still for you to judge</h4><ul class="small">${y.toCheck.map(([t, s]) => `<li>${esc(t)} <span class="muted">(${esc(s)})</span></li>`).join('')}</ul>` : '';
  let del = '';
  if (y.delivery && (y.delivery.planets.length || y.delivery.periods.length)) {
    del = `<h4>Delivery checks (computed)</h4><ul class="small">${y.delivery.planets.map((d) => `<li class="${d.warn ? 'bad' : ''}">${esc(d.text)}</li>`).join('')}</ul>
      ${y.delivery.periods.length ? `<div class="small">Mahadashas of the planets involved: ${y.delivery.periods.map((d) => `${PLANET_NAMES[d.lord]} ${fmtDate(d.start)} → ${fmtDate(d.end)}`).join('; ')}</div>` : ''}`;
  }
  return `<details class="yoga ${y.present ? 'present' : ''}" ${y.present ? 'open' : ''}><summary><span>${esc(y.name)} <span class="muted small">· ${esc(y.family)}</span></span>${status}</summary>
    <div class="body">${v}${canc}${notes}${toCheck}${del}</div></details>`;
}
function renderYogas() {
  const ys = state.yogas;
  const present = ys.filter((y) => y.present);
  const absent = ys.filter((y) => !y.present);
  $('[data-panel=yogas]').innerHTML = `
    <div class="card small">
      <h3>Yogas: which classical conditions this chart meets</h3>
      Each yoga shows every version of its rule that the texts give, checked one condition at a time against this chart. A met condition is not a prediction: the classics themselves say a yoga's results depend on strength, cancellations and timing. Those rules are listed here, and the computable ones are checked under each yoga.
      <ul>${DELIVERY_RULES.map(([t, s, l]) => `<li>${esc(t)} — <span class="muted">${esc(s)}</span> ${badge(l)}</li>`).join('')}</ul>
      <p class="note">App policies ${badge('DERIVED')}: conjunction = same sign; "aspected" = a full graha drishti by sign; Rahu and Ketu are left out of the Moon/Sun flanking yogas; benefic/malefic is the chart's natural nature (BPHS 3.11). Not yet detected: the other 25 Nabhasa yogas, Dhana yogas, Parvata/Kahala (definitions differ between texts), arishta yogas. Verse numbers come from unproofread OCR.</p>
    </div>
    <h3>Conditions met (${present.length})</h3>
    ${present.map(yogaCard).join('') || '<p class="muted">None of the detected yogas is present.</p>'}
    <details class="absent-list"><summary><b>Checked and not met (${absent.length})</b> — open to see which condition failed</summary>
      ${absent.map(yogaCard).join('')}
    </details>`;
}

// ---------- strength (Shadbala, Vimshopaka, Bhava bala) ----------
const GROUPS = ['Sthana', 'Dig', 'Kala', 'Cheshta', 'Naisargika', 'Drik'];
function renderStrength() {
  const S = state.strength; const c = state.chart;
  const f1 = (x) => (Math.round(x * 10) / 10).toFixed(1);
  const sumRows = SEVEN.map((p) => {
    const x = S.planets[p];
    return `<tr><td><b>${PLANET_NAMES[p]}</b></td>${GROUPS.map((g) => `<td class="num">${f1(x.components[g] || 0)}</td>`).join('')}
      <td class="num"><b>${f1(x.total)}</b></td><td class="num">${(x.rupas).toFixed(2)}</td><td class="num">${x.required}</td>
      <td class="num ${x.strong ? 'good' : 'bad'}">${Math.round(x.ratio * 100)}%</td><td class="num">${S.ranking.indexOf(p) + 1}</td></tr>`;
  }).join('');
  const detail = SEVEN.map((p) => {
    const x = S.planets[p];
    const rows = x.rows.map((r) => `<tr><td>${esc(r.group)}</td><td>${esc(r.key)}</td><td class="num">${f1(r.value)}</td><td class="small">${esc(r.formula)}</td><td class="small muted">${esc(r.source)}</td></tr>`).join('');
    const mins = x.componentChecks.map((k) => `<li class="${k.ok ? 'ok' : 'fail'}">${k.ok ? '✓' : '✗'} ${k.k}: ${f1(k.have)} (needs ${k.need})</li>`).join('');
    return `<details class="yoga"><summary><span><b>${PLANET_NAMES[p]}</b> — ${f1(x.total)} virupas (${x.rupas.toFixed(2)} rupas)</span><span class="status ${x.strong ? 'ok' : 'no'}">${x.strong ? 'meets' : 'below'} ${x.required}</span></summary>
      <div class="body"><div class="tablewrap"><table><thead><tr><th>Group</th><th>Part</th><th class="num">Virupas</th><th>Working</th><th>Source</th></tr></thead><tbody>${rows}</tbody></table></div>
      <h4>Component minimums (BPHS 27.34–36)</h4><ul class="checks">${mins}</ul></div></details>`;
  }).join('');
  const vimRows = SEVEN.map((p) => `<tr><td><b>${PLANET_NAMES[p]}</b></td>${Object.keys(VIMSHOPAKA_SCHEMES).map((k) => {
    const v = S.vimshopaka[p][k];
    return `<td class="num" title="${esc(v.parts.join(' + '))}">${v.score.toFixed(2)}<div class="small muted">${esc(v.band.split(':')[0])}</div></td>`;
  }).join('')}</tr>`).join('');
  const bhRows = S.bhava.map((b) => `<tr><td><b>${b.h}</b> <span class="muted small">${SIGNS[b.sign]}</span></td>${b.rows.map((r) => `<td class="num" title="${esc(r[2])}">${f1(r[1])}</td>`).join('')}<td class="num"><b>${f1(b.total)}</b></td><td class="num">${b.rupas.toFixed(2)}</td></tr>`).join('');
  const sd = S.solar;
  $('[data-panel=strength]').innerHTML = `
    <div class="card small">
      <h3>Shadbala: six sources of strength ${badge('CLASSICAL')}</h3>
      BPHS (Santhanam) ch. 27. Strength is counted in <b>virupas</b>; 60 virupas = 1 rupa. Positional (Sthana), directional (Dig), temporal (Kala, which includes Ayana and war), motional (Cheshta), natural (Naisargika) and aspectual (Drik). Rahu and Ketu are not given Shadbala. A planet is "strong" when its total reaches the figure in BPHS 27.32–33. This tells you how much a planet can give, not what it will give.
      ${sd ? `<p class="note">Birth was in the <b>${sd.isDay ? 'day' : 'night'}</b>. Sunrise ${localHm(sd.lastRise, c)}, sunset ${localHm(sd.isDay ? sd.nextSet : sd.lastSet, c)} (local clock time; ${sd.hindu ? 'centre of the Sun on the true horizon, the traditional Hindu rising' : 'top edge of the Sun with refraction, as in modern almanacs'} — change it under Calculation settings). Tribhaga, Hora and the weekday lord use these; a birth within a few minutes of sunrise or sunset can change with the definition.</p>` : ''}
    </div>
    <div class="tablewrap"><table><thead><tr><th>Planet</th>${GROUPS.map((g) => `<th class="num">${g}</th>`).join('')}<th class="num">Total</th><th class="num">Rupas</th><th class="num">Required</th><th class="num">% of required</th><th class="num">Rank</th></tr></thead><tbody>${sumRows}</tbody></table></div>
    <p class="small muted">Rank is by % of required, the usual way to compare planets whose requirements differ. Open a planet below for every part of the arithmetic.</p>
    ${detail}
    <h3>Implementation choices</h3>
    <ul class="small">${S.notes.map(([t, l]) => `<li>${badge(l)} ${esc(t)}</li>`).join('')}
      <li>${badge('UNVERIFIED')} Santhanam's simplified Ayana formula (23°27′ ± kranti) × 60 ÷ 46°54′ is used instead of the verse's khanda table, which the OCR does not give clearly. Kranti is taken, as the khanda method does, from the planet's sayana longitude alone (sin δ = sin ε · sin λ), not from its true declination.</li>
      <li>${badge('DERIVED')} Cross-checked against PyJHora 5.0.6, part by part: see <code>research/shadbala-crosscheck.md</code> in the repository for which parts agree and why the others differ.</li>
      <li>${badge('DERIVED')} Ishta and Kashta phala (BPHS 28) are not computed yet: they need the Surya Siddhanta cheshta kendra for every planet.</li></ul>
    <h3>Vimshopaka (20-point dignity across vargas) ${badge('CLASSICAL')}</h3>
    <p class="small muted">BPHS 7.17–27. In each varga the planet scores own sign 20, great friend 18, friend 15, neutral 10, enemy 7, great enemy 5 (compound relationship from the rasi chart); each varga's score is weighted and the total is out of 20. Bands (BPHS 7.26–27): below 5 cannot give good results, 5–10 some, 10–15 middling, above 15 full. Hover for the working. The Saptavarga weights are read two ways in the translations, so that scheme is left out.</p>
    <div class="tablewrap"><table><thead><tr><th>Planet</th>${Object.values(VIMSHOPAKA_SCHEMES).map((s) => `<th class="num">${s.name}</th>`).join('')}</tr></thead><tbody>${vimRows}</tbody></table></div>
    <h3>Bhava bala (house strength) ${badge('CLASSICAL')}</h3>
    <p class="small muted">BPHS 27.26–31, from the Sripati bhava madhya (mid-point). Hover a cell for its working.</p>
    <div class="tablewrap"><table><thead><tr><th>Bhava</th><th class="num">Dig</th><th class="num">Aspects</th><th class="num">Lord's Shadbala</th><th class="num">Occupants</th><th class="num">Total</th><th class="num">Rupas</th></tr></thead><tbody>${bhRows}</tbody></table></div>
    <ul class="small">${S.bhavaNotes.map(([t, l]) => `<li>${badge(l)} ${esc(t)}</li>`).join('')}</ul>`;
}

function localHm(ut, c) {
  const d = new Date(Date.UTC(2000, 0, 1, 12) + ut * 86400000 + c.offsetMinutes * 60000);
  return `${String(d.getUTCHours()).padStart(2, '0')}:${String(d.getUTCMinutes()).padStart(2, '0')}`;
}

// ---------- ashtakavarga ----------
function renderAshtakavarga() {
  const av = state.av; const c = state.chart;
  const order = Array.from({ length: 12 }, (_, i) => (c.lagnaSign + i) % 12);
  const head = order.map((s, i) => `<th class="num">${SIGNS[s].slice(0, 3)}<div class="small muted">H${i + 1}</div></th>`).join('');
  const cell = (n, p, s) => `<td class="num av${Math.min(n, 8)}" data-av="${p}:${s}">${n}</td>`;
  const bavRows = AV_PLANETS.map((p) => `<tr><td><b>${PLANET_NAMES[p]}</b></td>${order.map((s) => cell(av.bav[p][s], p, s)).join('')}<td class="num">${av.bav[p].reduce((a, b) => a + b, 0)}</td></tr>`).join('');
  const savRow = `<tr class="sav"><td><b>SAV</b></td>${order.map((s) => `<td class="num ${av.sav[s] > 30 ? 'good' : av.sav[s] < 25 ? 'bad' : ''}" title="BPHS 72: ${esc(av.savReading(av.sav[s]).bphs)}; PD 23.20: ${esc(av.savReading(av.sav[s]).pd)}">${av.sav[s]}</td>`).join('')}<td class="num"><b>${av.total}</b></td></tr>`;
  const triRows = AV_PLANETS.map((p) => `<tr><td><b>${PLANET_NAMES[p]}</b></td>${order.map((s) => `<td class="num">${av.trikona[p][s]}</td>`).join('')}<td class="num">${av.trikona[p].reduce((a, b) => a + b, 0)}</td></tr>`).join('');
  $('[data-panel=ashtakavarga]').innerHTML = `
    <div class="card small">
      <h3>Ashtakavarga ${badge('CLASSICAL')}</h3>
      ${esc(BAV_SOURCE)}. For each of the seven planets, eight references (the seven planets and the Lagna) each give one benefic point to fixed houses counted from where the reference sits. Adding them gives the planet's Bhinnashtakavarga (BAV); adding all seven BAVs gives the Sarvashtakavarga (SAV), which always totals 337.
      <p class="note">Naming: BPHS and Santhanam call the benefic points <i>rekhas</i> (lines) and the malefic ones <i>bindus</i> (dots); many modern books use "bindu" for the benefic point. The numbers below count benefic points.</p>
      <p class="note">Parashara vs Varahamihira ${badge('CLASSICAL')}: ${AV_VARIANTS.map(esc).join(' ')} The app follows Parashara.</p>
    </div>
    <h3>BAV and SAV (columns start from the Lagna)</h3>
    <p class="small muted">Click a cell to see which references gave its points.</p>
    <div class="tablewrap"><table class="grid"><thead><tr><th>BAV of</th>${head}<th class="num">Total</th></tr></thead><tbody>${bavRows}${savRow}</tbody></table></div>
    <div id="avExplain" class="card small muted">Click a BAV cell.</div>
    <div class="card small">
      <b>Reading SAV, as the texts state it:</b> BPHS 72: more than 30 points good, 25–30 middling, below 25 adverse. Phaladeepika 23.20: above 28 good. Green and red cells use the BPHS figures. These describe the sign's support for results, not an event.
    </div>
    <h3>After trikona shodhana (trine reduction) ${badge('CLASSICAL')}</h3>
    <p class="small muted">BPHS 67: in each trine group (Ar–Le–Sg, Ta–Vi–Cp, Ge–Li–Aq, Cn–Sc–Pi), subtract the smallest value from all three; if any sign of the group has 0, leave the group as it is; if all three are equal, all become 0. Ekadhipatya shodhana (BPHS 68) is not applied yet: parts of that chapter are truncated in the OCR read.</p>
    <div class="tablewrap"><table class="grid"><thead><tr><th>BAV of</th>${head}<th class="num">Total</th></tr></thead><tbody>${triRows}</tbody></table></div>`;
  for (const td of $$('[data-av]', $('[data-panel=ashtakavarga]'))) {
    td.addEventListener('click', () => {
      const [p, s] = td.dataset.av.split(':'); const e = explainCell(av, c, p, +s);
      $('#avExplain').innerHTML = `<b>${PLANET_NAMES[p]}'s BAV in ${SIGNS[+s]}: ${e.count} point${e.count === 1 ? '' : 's'}</b><ul>${e.parts.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>`;
      $('#avExplain').classList.remove('muted');
    });
  }
}
