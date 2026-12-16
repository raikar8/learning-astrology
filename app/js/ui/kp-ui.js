// KP tab: Krishnamurti Paddhati, kept apart from the Parashari tabs. Placidus cusps, star and
// sub lords, the four-level significators, the Readers' house groups, timing and ruling planets.

import { PLANET_NAMES, PLANETS, SIGN_SHORT } from '../core/constants.js';
import { kpChart, kpArea, kpTimingAt, kpWindows, rulingPlanets, housesOf, KP_AREAS, KP_REF, KP_LABEL, KP_SOURCE } from '../core/kp.js';
import { eventArea, eventSpan } from '../core/cases.js';

const N = (p) => PLANET_NAMES[p];
const pos = (lon) => { const s = Math.floor(lon / 30), d = lon - 30 * s; let m = Math.round((d % 1) * 60), g = Math.floor(d); if (m === 60) { g++; m = 0; } return `${SIGN_SHORT[s]} ${g}°${String(m).padStart(2, '0')}′`; };
const day = (ms) => new Date(ms).toISOString().slice(0, 10);
const LEVEL = ['', 'in the star of an occupant', 'occupant', 'in the star of the lord', 'lord'];
const LV_FILL = ['', 'var(--kp-1)', 'var(--kp-2)', 'var(--kp-3)', 'var(--kp-4)'];

let cache = { utcMs: null, k: null };

export function renderKP(el, c, ui, { esc, badge }) {
  if (cache.utcMs !== c.utcMs || cache.lat !== c.input.latitude) cache = { utcMs: c.utcMs, lat: c.input.latitude, k: kpChart(c) };
  const k = cache.k;
  const area = ui.area || 'career';
  const A = kpArea(k, area);
  const ref = (key) => `<details class="src"><summary>Source</summary><p>${esc(KP_REF[key])}</p></details>`;
  const tag = badge(KP_LABEL);

  // ---- cusps and planets ----
  const cuspRows = Array.from({ length: 12 }, (_, i) => i + 1).map((h) => {
    const L = k.cuspLords[h];
    return `<tr><td>${h}</td><td>${pos(k.cusps[h])}</td><td>${N(L.signLord)}</td><td>${esc(L.starName)} · ${N(L.starLord)}</td><td><b>${N(L.subLord)}</b></td><td>${N(L.subSub)}</td></tr>`;
  }).join('');
  const sigCell = (p) => {
    const b = k.sig.byPlanet[p];
    const parts = [1, 2, 3, 4].map((n) => (b['L' + n].length ? `<span title="${LEVEL[n]}">L${n}: ${b['L' + n].join(', ')}</span>` : '')).filter(Boolean);
    if (b.agentOf) parts.push(`<span title="as agent of its star lord and sign lord">agent (${N(b.agentOf.starLord)}, ${N(b.agentOf.signLord)}): ${b.agentOf.houses.join(', ') || '—'}</span>`);
    return parts.join('<br>') || '—';
  };
  const planetRows = PLANETS.map((p) => {
    const x = k.planets[p];
    return `<tr><td>${N(p)}${x.retro ? ' (R)' : ''}</td><td>${pos(x.lon)}</td><td>${x.house}</td><td>${N(x.signLord)}</td><td>${esc(x.starName)} · ${N(x.starLord)}</td><td><b>${N(x.subLord)}</b></td><td class="small">${sigCell(p)}</td></tr>`;
  }).join('');

  // ---- significator matrix ----
  const cw = 34, ch = 24, L0 = 70, T0 = 22;
  let svg = `<svg class="kpgrid" viewBox="0 0 ${L0 + 12 * cw + 4} ${T0 + 9 * ch + 4}" role="img" aria-label="Significator matrix: planets by houses">`;
  for (let h = 1; h <= 12; h++) svg += `<text x="${L0 + (h - 0.5) * cw}" y="${T0 - 7}" text-anchor="middle" class="ax${KP_AREAS[area].houses.includes(h) ? ' on' : ''}">${h}</text>`;
  PLANETS.forEach((p, i) => {
    svg += `<text x="${L0 - 8}" y="${T0 + (i + 0.68) * ch}" text-anchor="end" class="ax">${N(p)}</text>`;
    const b = k.sig.byPlanet[p];
    for (let h = 1; h <= 12; h++) {
      const lv = [1, 2, 3, 4].find((n) => b['L' + n].includes(h));
      const ag = !lv && b.agentOf?.houses.includes(h);
      const x = L0 + (h - 1) * cw, y = T0 + i * ch;
      const tip = lv ? `${N(p)} signifies house ${h} as ${LEVEL[lv]} (level ${lv})` : ag ? `${N(p)} signifies house ${h} as agent of its star or sign lord` : `${N(p)}: not a significator of house ${h}`;
      svg += `<g><title>${esc(tip)}</title><rect x="${x + 1}" y="${y + 1}" width="${cw - 2}" height="${ch - 2}" rx="3" fill="${lv ? LV_FILL[lv] : ag ? 'var(--kp-agent)' : 'var(--kp-0)'}"/>`;
      if (lv || ag) svg += `<text x="${x + cw / 2}" y="${y + ch * 0.68}" text-anchor="middle" class="cv${lv && lv <= 2 ? ' inv' : ''}">${lv || 'a'}</text>`;
      svg += '</g>';
    }
  });
  svg += `<rect x="${L0}" y="${T0}" width="${12 * cw}" height="${9 * ch}" fill="none" class="frame"/></svg>`;
  const legend = [1, 2, 3, 4].map((n) => `<span><i style="background:${LV_FILL[n]}"></i>${n} = ${LEVEL[n]}</span>`).join('') + '<span><i style="background:var(--kp-agent)"></i>a = node as agent</span>';

  // ---- area ----
  const chips = Object.entries(KP_AREAS).map(([key, a]) => `<button class="chip${key === area ? ' on' : ''}" data-kparea="${key}">${esc(a.name)}</button>`).join('');
  const houseSig = A.houses.map((h) => {
    const s = A.sigs[h];
    const f = (arr) => (arr.length ? arr.map(N).join(', ') : '—');
    return `<tr><td>${h}</td><td>${f(s.L1)}</td><td>${f(s.L2)}</td><td>${f(s.L3)}</td><td>${f(s.L4)}</td></tr>`;
  }).join('');
  const ranked = A.strength.map((r) => `<li><b>${N(r.p)}</b>: house${r.any.length > 1 ? 's' : ''} ${r.any.join(', ')}${r.best < 5 ? ` — strongest link at level ${r.best} (${LEVEL[r.best]})` : ' — as agent only'}</li>`).join('') || '<li>No planet signifies these houses.</li>';
  const tests = A.tests.map((t) => `<tr${t.met && t.against && !t.info ? ' class="hit"' : ''}><td>${t.info ? '·' : t.met ? '✓' : '✗'}</td><td><b>${esc(t.title)}</b><br><span class="small">${esc(t.detail)}</span></td><td>${t.label ? badge(t.label) : tag}${ref(t.ref)}</td></tr>`).join('');

  // ---- timing ----
  const dateMs = ui.dateMs ?? Date.now();
  const tm = kpTimingAt(k, area, dateMs);
  const tmRows = tm ? tm.map((r) => `<tr><td>${r.level}</td><td><b>${N(r.lord)}</b></td><td>${day(r.start)} → ${day(r.end)}</td><td>${r.any.length ? `signifies ${r.any.join(', ')}` : 'no link to these houses'}${r.L1.length || r.L2.length ? ' (occupant level)' : ''}</td></tr>`).join('') : '<tr><td colspan="4">Date outside the dasha table.</td></tr>';
  const birth = c.utcMs;
  const span = 90 * 365.25 * 864e5;
  const wins = kpWindows(k, area, birth, birth + span);
  const W = 760, H = 64, x = (ms) => 10 + (W - 20) * (ms - birth) / span;
  let tl = `<svg class="kptl" viewBox="0 0 ${W} ${H}" role="img" aria-label="Periods when dasha and bhukti lords both signify the area's houses">`;
  tl += `<line x1="10" y1="34" x2="${W - 10}" y2="34" class="base"/>`;
  for (let yr = 0; yr <= 90; yr += 10) tl += `<line x1="${x(birth + yr * 365.25 * 864e5)}" y1="30" x2="${x(birth + yr * 365.25 * 864e5)}" y2="38" class="base"/><text x="${x(birth + yr * 365.25 * 864e5)}" y="52" text-anchor="middle" class="ax">${yr}</text>`;
  for (const w of wins) tl += `<rect x="${x(w.start)}" y="18" width="${Math.max(1.5, x(w.end) - x(w.start))}" height="14" rx="2" fill="var(--violet)" opacity=".75"><title>${N(w.md)} dasha, ${N(w.ad)} bhukti: ${day(w.start)} → ${day(w.end)}</title></rect>`;
  const evs = (ui.caseRec?.events || []).filter((e) => eventArea(e.event) === area);
  for (const e of evs) { const s = eventSpan(e.date); if (!s) continue; tl += `<g><title>${esc(e.date + ': ' + e.event)}</title><path d="M${x(s.mid)} 6 l4 7 h-8 z" class="tl-mark"/><line x1="${x(s.mid)}" y1="13" x2="${x(s.mid)}" y2="34" class="tl-mark" stroke-width="1"/></g>`; }
  tl += `<line x1="${x(dateMs)}" y1="10" x2="${x(dateMs)}" y2="40" class="now"/></svg>`;
  const open = wins.reduce((s, w) => s + (w.end - w.start), 0) / span;
  const inside = evs.filter((e) => { const s = eventSpan(e.date); return s && wins.some((w) => s.mid >= w.start && s.mid < w.end); }).length;
  const evOpts = (ui.caseRec?.events || []).filter((e) => eventArea(e.event) !== 'death').map((e) => `<option value="${esc(e.date)}">${esc(e.date + ' — ' + e.event)}</option>`).join('');

  // ---- ruling planets ----
  const rpMs = ui.rpMs ?? Date.now();
  const rp = rulingPlanets(rpMs, c.input.latitude, c.input.longitude, c.offsetMinutes ?? 0, c.settings.node);
  const areaSigs = PLANETS.filter((p) => housesOf(k, p).some((h) => A.houses.includes(h)));
  const rpRows = rp.list.map((r) => `<tr><td>${esc(r.what)}</td><td><b>${N(r.p)}</b></td><td>${areaSigs.includes(r.p) ? `✓ signifies ${housesOf(k, r.p).filter((h) => A.houses.includes(h)).join(', ')}` : '—'}</td></tr>`).join('');

  el.innerHTML = `
  <div class="card"><h3>Krishnamurti Paddhati (KP) ${tag}</h3>
    <p>KP is a 20th-century stellar system by Prof. K.S. Krishnamurti. It is <b>a different method from Parashara</b>, so it lives only in this tab: its houses start at Placidus cusps rather than whole signs, and every judgement runs through the <b>star lord</b> (which matter) and the <b>sub lord</b> (favourable or not). Its house numbers do not mean the same as the Parashari tabs' houses.</p>
    <p class="small">Source: ${esc(KP_SOURCE)}. Page numbers are the printed page markers in that text; check them against a printed copy. Krishnamurti ayanamsa here: ${pos(k.ayanamsa).replace(/^Ar /, '')} (the Parashari tabs keep your chosen ayanamsa). RAMC ${k.ramc.toFixed(4)}°, obliquity ${k.eps.toFixed(4)}°.</p>
    ${k.highLat ? '<p class="warn">Above about 60° latitude Placidus cusps become unstable, and above about 66° some cannot be computed.</p>' : ''}
  </div>

  <div class="card"><h3>1. Cusps (Placidus) — each cusp begins its house</h3>${ref('placidus')}
    <div class="tablewrap"><table><thead><tr><th>House</th><th>Cusp</th><th>Sign lord</th><th>Star · lord</th><th>Sub lord</th><th>Sub-sub</th></tr></thead><tbody>${cuspRows}</tbody></table></div>
    <p class="small">Each star (13°20′) is cut into nine subs in proportion to the Vimshottari years, starting with the star's own lord. 27 × 9 = 243, but subs that cross a sign boundary count twice, giving 249.</p>${ref('subs')}
  </div>

  <div class="card"><h3>2. Planets: house, star lord, sub lord, and the houses each signifies</h3>${ref('starSub')}
    <div class="tablewrap"><table><thead><tr><th>Planet</th><th>Position</th><th>House</th><th>Sign lord</th><th>Star · lord</th><th>Sub lord</th><th>Signifies (L1 strongest)</th></tr></thead><tbody>${planetRows}</tbody></table></div>
    <p class="small">L1 = in the star of an occupant of the house; L2 = occupant; L3 = in the star of the house lord; L4 = house lord (the lord of the sign holding the cusp). Rahu and Ketu also carry the houses of their star lord and sign lord, as agents.</p>${ref('sigOrder')}${ref('nodes')}${ref('sig5')}
  </div>

  <div class="card"><h3>3. Significator matrix</h3>
    <p class="small">Each cell shows the strongest way a planet signifies a house. Deeper colour = stronger. The area's houses are highlighted in the header.</p>
    <div class="kpwrap">${svg}</div><div class="kplegend">${legend}</div>
  </div>

  <div class="card"><h3>4. Life area, as the Readers judge it</h3>
    <div class="chips">${chips}</div>
    <p>Houses: <b>${A.houses.join(', ')}</b>. Cusp judged: <b>${A.cusp.h}</b>.${area === 'study' ? ` ${badge('DERIVED')} <span class="small">Reader III names the 4th (whether one studies), the lords of 4 and 9, and the 11th (success); grouping them as houses 4, 9, 11 is the app's.</span>` : ''}</p>${ref(A.ref)}
    <h4>Significators of each house</h4>
    <div class="tablewrap"><table><thead><tr><th>House</th><th>L1 in star of occupant</th><th>L2 occupant</th><th>L3 in star of lord</th><th>L4 lord</th></tr></thead><tbody>${houseSig}</tbody></table></div>
    <h4>The ${A.cusp.h}th cusp</h4>
    <p>Star lord <b>${N(A.cusp.starLord)}</b> (signifies ${housesOf(k, A.cusp.starLord).join(', ') || 'none'}), sub lord <b>${N(A.cusp.subLord)}</b> (signifies ${A.cusp.subSig.join(', ') || 'none'}; its own star lord ${N(A.cusp.subStar)} signifies ${A.cusp.subStarSig.join(', ') || 'none'}).</p>
    <h4>Tests the Readers give</h4>
    <table class="checks"><tbody>${tests}</tbody></table>
    <h4>Planets that signify these houses (strongest first)</h4><ul class="kplist">${ranked}</ul>
    <p class="small">The Readers rank significators but do not add them into a score, so the app does not either.</p>
  </div>

  <div class="card"><h3>5. Timing: dasha, bhukti and antara of significators</h3>${ref('timing')}
    <p class="small">KP uses Vimshottari from the Moon's position with the KP ayanamsa, so these dates can differ by days or weeks from the Vimshottari tab.</p>
    <div class="row"><label>Date <input type="date" id="kpDate" value="${day(dateMs)}"></label>
    ${evOpts ? `<label>or a case event <select id="kpEvent"><option value="">—</option>${evOpts}</select></label>` : ''}</div>
    <table><thead><tr><th>Level</th><th>Lord</th><th>Runs</th><th>Link to houses ${A.houses.join(', ')}</th></tr></thead><tbody>${tmRows}</tbody></table>
    <h4>Across the life (ages 0–90)</h4>
    <div class="kpwrap">${tl}</div>
    <p class="small">Violet bars: dasha lord and bhukti lord <b>both</b> signify one of houses ${A.houses.join(', ')}. That "both" condition is the app's summary of the Readers' worked examples ${badge('DERIVED')}. Open ${Math.round(open * 100)}% of the 90 years${evs.length ? `; ${inside} of ${evs.length} recorded ${esc(KP_AREAS[area].name.toLowerCase())} events fall inside a bar (amber markers)` : ''}. A window that is open most of the time says little.</p>
  </div>

  <div class="card"><h3>6. Ruling planets at a moment of judgement</h3>${ref('ruling')}
    <div class="row"><label>Moment <input type="datetime-local" id="kpRp" value="${new Date(rpMs + (c.offsetMinutes ?? 0) * 60000).toISOString().slice(0, 16)}"></label><span class="small">at the birth place, in its birth-time offset</span></div>
    <table><thead><tr><th>Ruler</th><th>Planet</th><th>Significator of ${A.houses.join(', ')}?</th></tr></thead><tbody>${rpRows}</tbody></table>
    <p class="small">The Readers use ruling planets to choose, among the significators, those that act first (Reader VI, p. 276). The weekday here is the civil weekday; the Reader's example does not say whether the day starts at sunrise ${badge('DERIVED')}.</p>
  </div>`;

  el.querySelectorAll('[data-kparea]').forEach((b) => b.addEventListener('click', () => ui.onArea(b.dataset.kparea)));
  el.querySelector('#kpDate')?.addEventListener('change', (e) => { const t = Date.parse(e.target.value + 'T12:00:00Z'); if (!Number.isNaN(t)) ui.onDate(t); });
  el.querySelector('#kpEvent')?.addEventListener('change', (e) => { const s = eventSpan(e.target.value); if (s) ui.onDate(s.mid); });
  el.querySelector('#kpRp')?.addEventListener('change', (e) => { const t = Date.parse(e.target.value + ':00Z'); if (!Number.isNaN(t)) ui.onRp(t - (c.offsetMinutes ?? 0) * 60000); });
}
