// Transits tab: Phaladeepika 26 and 23 applied to any date, verse by verse, plus a two-year grid.

import { PLANET_NAMES, SIGNS, PLANETS } from '../core/constants.js';
import { gocharaAt, KAKSHYA, THIRD, starTransits, STAR_NAME, SAPTASHALAKA } from '../core/gochara.js';
import { dashaAt } from '../core/timing.js';
import { eventArea } from '../core/cases.js';

const STATUS = {
  good: ['good', '#2f855a'], 'full good': ['full good', '#1c6b3e'], 'no harm': ['no harm', '#8fb39a'],
  cancelled: ['cancelled by vedha', '#b7a77a'], void: ['void', '#b0b7c0'], bad: ['unfavourable', '#d08a7d'], aggravated: ['aggravated', '#b33b2e'],
};
const N = (p) => PLANET_NAMES[p];
const ord = (n) => `${n}${n % 100 >= 11 && n % 100 <= 13 ? 'th' : n % 10 === 1 ? 'st' : n % 10 === 2 ? 'nd' : n % 10 === 3 ? 'rd' : 'th'}`;
const iso = (ms) => new Date(ms).toISOString().slice(0, 10);

function grid(c, av, centerMs) {
  const from = centerMs - 365 * 864e5; const to = centerMs + 365 * 864e5; const step = 7 * 864e5;
  const ps = PLANETS.filter((p) => p !== 'Mo');
  const cols = []; for (let t = from; t <= to; t += step) cols.push({ t, g: Object.fromEntries(gocharaAt(c, t, av).map((r) => [r.p, r])) });
  const W = 1000; const L = 70; const cw = (W - L - 10) / cols.length; const rh = 16;
  let svg = '';
  ps.forEach((p, i) => {
    const y = 14 + i * (rh + 3);
    svg += `<text x="4" y="${y + 12}" class="tl-lab">${N(p)}</text>`;
    cols.forEach((col, j) => {
      const r = col.g[p]; const [lab, colr] = STATUS[r.status];
      svg += `<rect x="${L + j * cw}" y="${y}" width="${cw + 0.3}" height="${rh}" fill="${colr}"><title>${iso(col.t)}: ${N(p)} ${ord(r.house)} from the Moon (${SIGNS[r.sign]}) — ${lab}${r.av ? `; ${r.av.bindus} bindus` : ''}</title></rect>`;
    });
  });
  const y = 14 + ps.length * (rh + 3);
  cols.forEach((col, j) => { const d = new Date(col.t); if (d.getUTCDate() <= 7 && d.getUTCMonth() % 3 === 0) svg += `<text x="${L + j * cw}" y="${y + 10}" class="tl-yr" text-anchor="start">${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}</text>`; });
  const xc = L + ((centerMs - from) / (to - from)) * (W - L - 10);
  svg += `<line x1="${xc}" x2="${xc}" y1="8" y2="${y}" class="tl-mark" stroke-width="1.5"/>`;
  return `<div class="tlwrap"><svg viewBox="0 0 ${W} ${y + 16}" class="timeline" role="img" aria-label="Transit grid">${svg}</svg></div>`;
}

function starCard(c, ms, esc, badge) {
  const r = starTransits(c, ms);
  const lat = r.lattas.map((l) => `<tr${l.hit ? ' class="hit"' : ''}><td><b>${N(l.p)}</b></td><td>${STAR_NAME(l.from)}</td><td>${l.dir === 'forward' ? 'forward' : 'rear (counted backward)'}, ${ord(l.n)}</td><td>${STAR_NAME(l.star)}</td><td>${l.hit ? '<b>falls on the birth star</b>' : '—'}</td><td class="small">${esc(l.effect)}</td></tr>`).join('');
  const st = r.stars.filter((x) => x.listed).map((x) => `<li>${N(x.p)} in ${STAR_NAME(x.star)}, the ${ord(x.n)} star from the birth star: ${esc(x.text)}</li>`).join('');
  return `<div class="card small">
      <h3>Star-level transits ${badge('CLASSICAL')}</h3>
      <p><b>Lattas</b> (Phaladeepika 26.42–44). From the star each planet is transiting, count the Sun's 12th, Mars's 3rd, Jupiter's 6th and Saturn's 8th forward, and Venus's 5th, Mercury's 7th, Rahu's 9th and the Moon's 22nd backward. If that star is the birth star (${STAR_NAME(r.janma)}), the planet's Latta is on it. The verse also names "sickness and anguish" when that happens (medical matters are out of scope). Effects per planet: 26.45–46. Two or more together: 26.47.</p>
      <div class="tablewrap"><table class="checks"><thead><tr><th>Planet</th><th>Transit star</th><th>Count</th><th>Latta star</th><th>On the birth star?</th><th>Effect named (26.45–46)</th></tr></thead><tbody>${lat}</tbody></table></div>
      ${r.combined ? `<p><b>${esc(r.combined)}</b></p>` : `<p>${r.hits.length ? 'One Latta on the birth star.' : 'No Latta falls on the birth star on this date.'}</p>`}
      <p><b>Stars hurt by transits</b> (Phaladeepika 26.28): the 19th, 10th, 3rd, 1st, 23rd, 5th and 7th stars from the birth star.</p>
      ${st ? `<ul>${st}</ul>` : '<p>No planet is in one of these stars on this date.</p>'}
      <p><b>Star vedha</b> (Phaladeepika 26.26–27, seven-line diagram). Seven horizontal and seven vertical lines; the 28 line-ends, counted from the north-east and starting with Krittika, carry the 28 stars with Abhijit. Two stars at the two ends of one line pierce each other. 26.26: the Sun in the star that pierces the birth star, the 19th (Adhana) or the 10th (Karma) star. 26.27: other malefics there "judged similarly"; benefics there, no danger.</p>
      <div class="tablewrap"><table class="checks"><thead><tr><th>Star</th><th>Its vedha star (other end of the line)</th><th>Planets there now</th></tr></thead><tbody>${r.vedhas.map((v) => `<tr${v.planets.length ? ' class="hit"' : ''}><td>${esc(v.name)}: ${esc(v.target)}</td><td>${esc(v.vedha)}${v.abhijit ? ' — <span class="muted">not computed: Phaladeepika does not define Abhijit\'s span</span>' : ''}</td><td class="small">${v.planets.length ? v.planets.map((x) => `${N(x.p)}: ${esc(x.text)}`).join('<br>') : '—'}</td></tr>`).join('')}</tbody></table></div>
      <details class="small"><summary>The diagram's 14 lines, as printed (p. 297)</summary><p>${SAPTASHALAKA.map(([a, b]) => `${a} — ${b}`).join(' · ')}</p><p class="muted">Source: Phaladeepika 26.26, V. Subrahmanya Sastri translation, 2nd ed. 1950, p. 297 (diagram read from the page image). The first seven are the horizontal lines (east end — west end), the last seven the vertical lines (north end — south end). A transiting planet's star is taken in the 27-star division, so a planet is never placed in Abhijit.</p></details>
      <p class="muted">Not computed: 26.29 (birth stars on a day of a sign ingress or eclipse; longevity), and the Sarvatobhadra chakra of 26.48, which the translator quotes from other works. Notes: Ketu has no Latta count in 26.42–44 although 26.45 names "the Latta of Rahu and Ketu", so only Rahu's is computed; 26.45–46 give no effect for Mars or Saturn; Lattas count 27 stars.</p>
    </div>`;
}

export function renderTransits(el, c, av, ui, { esc, badge }) {
  const ms = ui.dateMs;
  const rows = gocharaAt(c, ms, av);
  const d = dashaAt(c.dasha, ms);
  const evOpts = ui.caseRec ? ui.caseRec.events.filter((e) => /^\d{4}-\d{2}-\d{2}/.test(e.date) && eventArea(e.event) !== 'death').map((e) => `<option value="${esc(e.date)}">${esc(e.date)} — ${esc(e.event.slice(0, 60))}</option>`).join('') : '';
  const tr = rows.map((r) => {
    const [lab, col] = STATUS[r.status];
    const third = THIRD[r.p] === undefined ? '—' : THIRD[r.p] === 'all' ? 'whole sign' : `${['first', 'middle', 'last'][THIRD[r.p]]} 10° — ${r.inThird ? '<b>now in it</b>' : 'not now'}`;
    return `<tr>
      <td><b>${N(r.p)}</b>${r.retro && r.p !== 'Ra' && r.p !== 'Ke' ? ' ℞' : ''}<br><span class="small muted">${SIGNS[r.sign]} ${r.deg.toFixed(1)}°</span></td>
      <td class="num">${ord(r.house)}</td>
      <td class="small">${r.chain.map((x) => `<div>${esc(x.step)}: ${esc(x.text)} <span class="muted">(${esc(x.verse)})</span></div>`).join('')}</td>
      <td><span class="stat" style="background:${col}">${lab}</span></td>
      <td class="small">${r.av ? `${r.av.bindus} bindus: ${esc(r.av.binduText)}${r.av.tension ? '<br><b>6/8/12 with 5+ bindus:</b> Phal. 26.41 says good, 24.40 excludes 6/8/12' : ''}<br>SAV ${r.av.sav}: ${esc(r.av.savPD)}; ${esc(r.av.savBPHS)}<br>Kakshya ${r.av.kakshya.n} (${r.av.kakshya.lord === 'As' ? 'Lagna' : N(r.av.kakshya.lord)}) — ${r.av.kakshya.gave ? 'this contributor gave a bindu: it fructifies now' : 'no bindu from this contributor'}` : '<span class="muted">nodes have no Ashtakavarga</span>'}</td>
      <td class="small">${third}</td></tr>`;
  }).join('');
  el.innerHTML = `
    <div class="card small">
      <h3>Transits (gochara) on a date ${badge('CLASSICAL')}</h3>
      <p>Each planet's transit is judged from the natal Moon (Phaladeepika 26.1: "only the Moon's Lagna" for transits), then passed through the verses in turn: good houses (26.2) → vedha, a planet in the obstructing place cancels a good result (26.3–8) → dignity: own or exalted means no harm or full good, debilitated, enemy's sign or combust voids the good or aggravates the bad (26.31–32) → aspect: a contrary aspect voids the result (26.30). The order of the steps is DERIVED; each step's verse is shown. Ashtakavarga: the planet's own bindus in the sign on the 1–8 scale of Phal. 23.11 (5 is the first favourable count), the sign's total on both scales (Phal. 23.20; 24.37 and BPHS 72), and the kakshya — the eighth of the sign the planet is in, and whether its lord gave a bindu there (Phal. 23.16–19). Last column: the part of the sign in which the planet gives its result (Phal. 26.25; Saravali 53.10 agrees except that it omits Rahu).</p>
      <p class="muted">Simplifications, labelled: Rahu and Ketu use the Sun's vedha row ("similar to the Sun", 26.2 — DERIVED); in transit, Jupiter, Venus and Mercury count as benefic, the Moon by its phase, the rest malefic (Mercury's association rule is not applied — DERIVED). Transit house from the Moon is by whole signs.</p>
      <div class="trbar">
        <label>Date <input type="date" id="trDate" value="${iso(ms)}"></label>
        <button type="button" id="trToday">Today</button>
        ${evOpts ? `<label>Event <select id="trEvent"><option value="">— ${esc(ui.caseRec.name)}'s events —</option>${evOpts}</select></label>` : ''}
        <span class="small">Running: <b>${d ? `${N(d.md.lord)}–${N(d.ad.lord)}–${N(d.pd.lord)}` : 'outside the 120-year Vimshottari span'}</b> · natal Moon in ${SIGNS[c.points.Mo.sign]}</span>
      </div>
    </div>
    <div class="tablewrap"><table class="checks transits"><thead><tr><th>Planet</th><th>From Moon</th><th>Verse chain</th><th>Result</th><th>Ashtakavarga</th><th>Sign part (26.25)</th></tr></thead><tbody>${tr}</tbody></table></div>
    ${starCard(c, ms, esc, badge)}
    <div class="card">
      <h3>Two years around this date</h3>
      ${grid(c, av, ms)}
      <p class="small muted">One column per week; colour = the result after the verse chain: ${Object.values(STATUS).map(([l, col]) => `<span style="color:${col}">■</span> ${l}`).join(' · ')}. The Moon is left out (it changes sign every 2½ days). The amber line is the chosen date. Transits act within the running dasha: BPHS 70.12–14 lets a favourable dasha soften an adverse transit, so read this grid with the dasha, not alone.</p>
    </div>`;
  const go = (v) => { const t = Date.parse(`${v}T12:00:00Z`); if (!Number.isNaN(t)) ui.onDate(t); };
  el.querySelector('#trDate').addEventListener('change', (e) => go(e.target.value));
  el.querySelector('#trToday').addEventListener('click', () => ui.onDate(Date.now()));
  el.querySelector('#trEvent')?.addEventListener('change', (e) => e.target.value && go(e.target.value.slice(0, 10)));
}

export { KAKSHYA };
