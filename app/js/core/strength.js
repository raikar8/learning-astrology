// Shadbala (six-fold strength), Bhava bala and Vimshopaka, following BPHS (Santhanam)
// chapters 27 and 7. Each component keeps its formula, inputs and verse so the UI can show
// the working. Nodes are excluded, as BPHS 27 says.
//
// Text read: the English BPHS e-text used throughout the research notes (Santhanam's
// translation with his notes). Verse numbers come from unproofread OCR — check against print.
// Implementation choices the verses do not settle are labelled DERIVED in `notes`.

import * as Astronomy from '../lib/astronomy.js';
import { PLANET_NAMES, SIGNS, SIGN_LORDS, DIGNITY_ZONES, DEEP_EXALTATION } from './constants.js';
import { norm360 } from './math.js';
import { precessionArcsec } from './ayanamsa.js';
import { aspectVirupa, relationship, planetaryWars, KENDRA } from './relations.js';

export const SEVEN = ['Su', 'Mo', 'Ma', 'Me', 'Ju', 'Ve', 'Sa'];
const N = (p) => PLANET_NAMES[p];
const fold = (x) => { const d = norm360(x); return d > 180 ? 360 - d : d; };
const r2 = (x) => Math.round(x * 100) / 100;
const DEG = Math.PI / 180;

// BPHS 27.32–33: required Shadbala (virupas) for a planet to count as strong.
export const REQUIRED = { Su: 390, Mo: 360, Ma: 300, Me: 420, Ju: 390, Ve: 330, Sa: 300 };
// BPHS 27.34–36: component minimums [Sthana, Dig, Kala, Cheshta, Ayana].
export const COMPONENT_MIN = {
  Ju: [165, 35, 50, 112, 30], Me: [165, 35, 50, 112, 30], Su: [165, 35, 50, 112, 30],
  Mo: [133, 50, 30, 100, 40], Ve: [133, 50, 30, 100, 40],
  Ma: [96, 30, 40, 67, 20], Sa: [96, 30, 40, 67, 20],
};
// BPHS 27.14: Naisargika = 60/7 × 1…7 for Saturn, Mars, Mercury, Jupiter, Venus, Moon, Sun.
const NAISARGIKA_RANK = { Sa: 1, Ma: 2, Me: 3, Ju: 4, Ve: 5, Mo: 6, Su: 7 };
const WEEKDAY_LORD = ['Sa', 'Su', 'Mo', 'Ma', 'Me', 'Ju', 'Ve']; // remainder 0..6 (1 = Sunday)
const HORA_ORDER = ['Su', 'Ve', 'Me', 'Mo', 'Sa', 'Ju', 'Ma'];  // next hora lord = 6th weekday from the last
const SAPTAVARGA = [1, 2, 3, 7, 9, 12, 30];
const SAPTA_PTS = { mt: 45, own: 30, 2: 20, 1: 15, 0: 10, '-1': 4, '-2': 2 };
const SAPTA_NAME = { mt: 'moolatrikona', own: 'own sign', 2: 'great friend', 1: 'friend', 0: 'neutral', '-1': 'enemy', '-2': 'great enemy' };

// Vimshopaka (BPHS 7.17–27).
export const VIMSHOPAKA_SCHEMES = {
  shadvarga: { name: 'Shadvarga', w: { 1: 6, 2: 2, 3: 4, 9: 5, 12: 2, 30: 1 } },
  dasavarga: { name: 'Dasavarga', w: { 1: 3, 2: 1.5, 3: 1.5, 7: 1.5, 9: 1.5, 10: 1.5, 12: 1.5, 16: 1.5, 30: 1.5, 60: 5 } },
  shodasavarga: { name: 'Shodashavarga', w: { 1: 3.5, 2: 1, 3: 1, 4: 0.5, 7: 0.5, 9: 3, 10: 0.5, 12: 0.5, 16: 2, 20: 0.5, 24: 0.5, 27: 0.5, 30: 1, 40: 0.5, 45: 0.5, 60: 4 } },
};
const VISHWA = { own: 20, 2: 18, 1: 15, 0: 10, '-1': 7, '-2': 5 };

function inMoolatrikona(p, lon) {
  const s = Math.floor(norm360(lon) / 30); const d = norm360(lon) - s * 30;
  return (DIGNITY_ZONES[p] || []).some(([zs, a, b, label]) => label === 'Moolatrikona' && zs === s && d >= a && d < b);
}

/** Sunrise/sunset around the birth moment, using astronomy-engine. Returns null near the poles. */
function solarDay(c) {
  // 'hindu': centre of the Sun on the true horizon, no refraction (the traditional rising; also
  // Swiss Ephemeris SE_BIT_HINDU_RISING and PyJHora's default). 'limb': top edge, with refraction.
  const hindu = (c.settings?.sunrise || 'hindu') === 'hindu';
  const obs = new Astronomy.Observer(c.input.latitude, c.input.longitude, 0);
  const t = Astronomy.MakeTime(c.utDays);
  const events = (dir) => {
    const out = [];
    let start = t.AddDays(-1.5);
    for (let i = 0; i < 4; i++) {
      const lim = 3.0 - (start.ut - t.ut + 1.5);
      const e = hindu ? Astronomy.SearchAltitude(Astronomy.Body.Sun, obs, dir, start, lim, 0)
        : Astronomy.SearchRiseSet(Astronomy.Body.Sun, obs, dir, start, lim);
      if (!e) break;
      out.push(e);
      start = e.AddDays(0.01);
      if (e.ut > t.ut + 1.5) break;
    }
    return out;
  };
  try {
    const rises = events(+1); const sets = events(-1);
    const lastRise = [...rises].reverse().find((e) => e.ut <= t.ut);
    const nextRise = rises.find((e) => e.ut > t.ut);
    const lastSet = [...sets].reverse().find((e) => e.ut <= t.ut);
    const nextSet = sets.find((e) => e.ut > t.ut);
    if (!lastRise || !nextRise || !lastSet || !nextSet) return null;
    const isDay = lastRise.ut > lastSet.ut;
    return { hindu, t: t.ut, lastRise: lastRise.ut, nextRise: nextRise.ut, lastSet: lastSet.ut, nextSet: nextSet.ut, isDay };
  } catch (e) {
    return null;
  }
}

/** JPL approximate mean longitudes (J2000 ecliptic), shifted to the equinox of date. */
function meanLongitudes(c) {
  const T = (c.time.tt) / 36525;
  const prec = precessionArcsec(T) / 3600;
  const L = {
    Me: 252.25032350 + 149472.67411175 * T,
    Ve: 181.97909950 + 58517.81538729 * T,
    Em: 100.46457166 + 35999.37244981 * T,
    Ma: -4.55343205 + 19140.30268499 * T,
    Ju: 34.39644051 + 3034.74612775 * T,
    Sa: 49.95424423 + 1222.49362201 * T,
  };
  const out = {};
  for (const k of Object.keys(L)) out[k] = norm360(L[k] + prec);
  out.Sun = norm360(out.Em + 180);
  return out;
}

/** BPHS 27.1: (longitude − deep debilitation point, folded to ≤ 180°) ÷ 3. */
export function uchchaBala(p, lon) {
  const [es, ed] = DEEP_EXALTATION[p];
  const deb = norm360(es * 30 + ed + 180);
  return { deb, value: fold(lon - deb) / 3 };
}

export function computeStrength(c) {
  const P = c.points;
  const signs = Object.fromEntries(SEVEN.map((p) => [p, P[p].sign]));
  const res = {};
  for (const p of SEVEN) res[p] = { components: {}, rows: [] };
  const add = (p, group, key, value, formula, source) => {
    res[p].rows.push({ group, key, value, formula, source });
    res[p].components[group] = (res[p].components[group] || 0) + value;
  };
  const notes = [];
  let solar = null;

  // ---------- Sthana bala ----------
  for (const p of SEVEN) {
    const lon = P[p].lon;
    const { deb, value: u } = uchchaBala(p, lon);
    add(p, 'Sthana', 'Uchcha', u, `distance from deep debilitation (${SIGNS[Math.floor(deb / 30)]} ${r2(deb % 30)}°) = ${r2(fold(lon - deb))}° ÷ 3`, 'BPHS 27.1');

    let sv = 0; const parts = [];
    for (const V of SAPTAVARGA) {
      const vs = P[p].vargas[V].sign; const lord = SIGN_LORDS[vs];
      let k;
      if (V === 1 && inMoolatrikona(p, lon)) k = 'mt';
      else if (lord === p) k = 'own';
      else k = String(relationship(p, lord, signs).compound);
      sv += SAPTA_PTS[k];
      parts.push(`D${V} ${SIGNS[vs].slice(0, 3)} (${SAPTA_NAME[k]}) ${SAPTA_PTS[k]}`);
    }
    add(p, 'Sthana', 'Saptavargaja', sv, parts.join(' + '), 'BPHS 27.2–4');

    const femme = p === 'Mo' || p === 'Ve';
    const oddR = P[p].sign % 2 === 0; const oddN = P[p].vargas[9].sign % 2 === 0;
    const oj = ((femme ? !oddR : oddR) ? 15 : 0) + ((femme ? !oddN : oddN) ? 15 : 0);
    add(p, 'Sthana', 'Ojayugma', oj, `${femme ? 'Moon/Venus gain in even' : 'others gain in odd'} signs: rasi ${SIGNS[P[p].sign]} (${oddR ? 'odd' : 'even'}), navamsa ${SIGNS[P[p].vargas[9].sign]} (${oddN ? 'odd' : 'even'}) → 15 each`, 'BPHS 27.4½');

    const h = P[p].house;
    const kd = KENDRA.includes(h) ? 60 : [2, 5, 8, 11].includes(h) ? 30 : 15;
    add(p, 'Sthana', 'Kendradi', kd, `house ${h} (whole sign): kendra 60, panaphara 30, apoklima 15`, 'BPHS 27.5');

    const dk = Math.floor(P[p].deg / 10) + 1;
    const want = { Su: 1, Ma: 1, Ju: 1, Mo: 2, Ve: 2, Me: 3, Sa: 3 }[p];
    add(p, 'Sthana', 'Drekkana', dk === want ? 15 : 0, `${N(p)} is ${want === 1 ? 'male' : want === 2 ? 'female' : 'neuter'} → strong in drekkana ${want}; it is in drekkana ${dk}`, 'BPHS 27.6');
  }
  notes.push(['Saptavargaja, other reading: PyJHora 5.0.6 (citing B.V. Raman) scores great friend 22.5, friend 15, neutral 7.5, enemy 3.75, great enemy 1.875; the BPHS e-text gives 20, 15, 10, 4, 2. Drekkana bala: PyJHora gives the 2nd drekkana to neuter planets and the 3rd to female ones; BPHS 27.6 as translated says male, female, neuter in the 1st, 2nd, 3rd.', 'MODERN: PyJHora']);
  notes.push(['Saptavargaja: moolatrikona (45) is applied only in the rasi chart, where degrees exist; in the other six vargas the planet is scored by own sign or its compound relationship with the sign lord, taken from the rasi chart (Santhanam\'s note). Kendradi uses whole-sign houses.', 'DERIVED']);

  // ---------- Dig bala ----------
  const asc = c.ascSid; const mc = c.mcSid;
  const ref = { Su: [norm360(mc + 180), 'the 4th cusp (nadir)'], Ma: [norm360(mc + 180), 'the 4th cusp (nadir)'], Ju: [norm360(asc + 180), 'the 7th cusp'], Me: [norm360(asc + 180), 'the 7th cusp'], Ve: [mc, 'the 10th cusp (MC)'], Mo: [mc, 'the 10th cusp (MC)'], Sa: [asc, 'the Lagna'] };
  for (const p of SEVEN) {
    const [r, nm] = ref[p];
    add(p, 'Dig', 'Dig', fold(P[p].lon - r) / 3, `distance from ${nm} = ${r2(fold(P[p].lon - r))}° ÷ 3 (full strength opposite that point)`, 'BPHS 27.7');
  }

  // ---------- Kala bala ----------
  // Natonnata: from the Sun's hour angle (apparent solar time).
  const lam = P.Su.tropical * DEG; const bet = (P.Su.lat || 0) * DEG; const eps = c.angles.eps * DEG;
  const ra = norm360(Math.atan2(Math.sin(lam) * Math.cos(eps) - Math.tan(bet) * Math.sin(eps), Math.cos(lam)) / DEG);
  let ha = norm360(c.angles.ramc - ra); if (ha > 180) ha -= 360;
  const hoursFromMidnight = (180 - Math.abs(ha)) / 15;
  const unnata = hoursFromMidnight * 2.5; const nata = 30 - unnata;
  const nataBal = 2 * nata; const unnataBal = 60 - nataBal;
  const nnText = `Sun's hour angle ${r2(ha)}° → ${r2(hoursFromMidnight)} h from apparent midnight; Unnata = ${r2(unnata)} ghatis, Nata = 30 − Unnata = ${r2(nata)}`;
  for (const p of SEVEN) {
    const v = p === 'Me' ? 60 : ['Mo', 'Ma', 'Sa'].includes(p) ? nataBal : unnataBal;
    add(p, 'Kala', 'Natonnata', v, p === 'Me' ? 'Mercury always gets 60' : `${nnText}; ${['Mo', 'Ma', 'Sa'].includes(p) ? 'Nata bala = 2 × Nata' : 'Unnata bala = 60 − Nata bala'}`, 'BPHS 27.8–9');
  }

  // Paksha.
  const el = fold(P.Mo.lon - P.Su.lon);
  for (const p of SEVEN) {
    const ben = p === 'Mo' ? true : P[p].natural.nature === 'benefic';
    const v = ben ? el / 3 : 60 - el / 3;
    add(p, 'Kala', 'Paksha', v, `Moon–Sun distance ${r2(el)}° ÷ 3 = ${r2(el / 3)}${ben ? (p === 'Mo' ? ' (Moon: its own brightness)' : ' (benefic)') : ' → malefic gets 60 − that'}`, 'BPHS 27.10–11');
  }
  notes.push(['Paksha: for the Moon the app uses the benefic value (its brightness) whatever its phase; some readings also double the Moon\'s Paksha bala — the e-text read here does not, so it is not doubled.', 'DERIVED']);

  // Tribhaga, Hora, Dina, Masa, Varsha.
  const sd = solarDay(c);
  if (sd) {
    const start = sd.isDay ? sd.lastRise : sd.lastSet; const end = sd.isDay ? sd.nextSet : sd.nextRise;
    const third = Math.min(2, Math.floor(((sd.t - start) / (end - start)) * 3));
    const owner = (sd.isDay ? ['Me', 'Su', 'Sa'] : ['Mo', 'Ve', 'Ma'])[third];
    for (const p of SEVEN) {
      const v = p === 'Ju' || p === owner ? 60 : 0;
      add(p, 'Kala', 'Tribhaga', v, `${sd.isDay ? 'day' : 'night'} birth, ${['first', 'second', 'last'][third]} third → ${N(owner)}; Jupiter always 60`, 'BPHS 27.12');
    }
    // Vedic day runs sunrise to sunrise. Civil date of that sunrise in local mean time.
    const jdn = Math.floor(sd.lastRise + 2451545 + 0.5 + c.input.longitude / 360);
    const jdn1860 = Math.round((Date.UTC(1860, 0, 1) - Date.UTC(2000, 0, 1, 12)) / 86400000 + 2451545 + 0.5);
    const A = 714404108573 + (jdn - jdn1860);
    const dinaR = A % 7; const varshaR = (Math.floor(A / 360) * 3 + 1) % 7; const masaR = (Math.floor(A / 30) * 2 + 1) % 7;
    const dina = WEEKDAY_LORD[dinaR]; const varsha = WEEKDAY_LORD[varshaR]; const masa = WEEKDAY_LORD[masaR];
    const horaIdx = Math.floor(((sd.t - sd.lastRise) / (sd.nextRise - sd.lastRise)) * 24);
    const hora = HORA_ORDER[(HORA_ORDER.indexOf(dina) + horaIdx) % 7];
    const civilCheck = WEEKDAY_LORD[((jdn + 1) % 7 + 1) % 7];
    for (const p of SEVEN) {
      add(p, 'Kala', 'Varsha (year lord)', p === varsha ? 15 : 0, `Ahargana A = ${A.toLocaleString('en-US')}; (⌊A ÷ 360⌋ × 3 + 1) mod 7 = ${varshaR} → ${N(varsha)}`, 'BPHS 27.13 with Santhanam\'s note');
      add(p, 'Kala', 'Masa (month lord)', p === masa ? 30 : 0, `(⌊A ÷ 30⌋ × 2 + 1) mod 7 = ${masaR} → ${N(masa)}`, 'BPHS 27.13 with Santhanam\'s note');
      add(p, 'Kala', 'Dina (weekday lord)', p === dina ? 45 : 0, `A mod 7 = ${dinaR} → ${N(dina)} (birth day counted from sunrise)`, 'BPHS 27.13');
      add(p, 'Kala', 'Hora (hour lord)', p === hora ? 60 : 0, `hora ${horaIdx + 1} of 24 from sunrise, starting from the day lord → ${N(hora)}`, 'BPHS 27.13');
    }
    if (civilCheck !== dina) notes.push([`Check failed: the ahargana weekday (${N(dina)}) differs from the calendar weekday (${N(civilCheck)}).`, 'DERIVED']);
    notes.push(['Year and month lords use the ahargana (days since creation) from Burgess\'s Surya Siddhanta value for 1 Jan 1860 = 714,404,108,573, as Santhanam\'s note explains. The OCR says "divide by 60"; the verse\'s own month example only works for a 360-day year, so 360 is used. The day count starts at sunrise, local mean time.', 'DERIVED']);
    solar = sd;
  } else {
    notes.push(['Sunrise or sunset could not be found (polar latitude): Tribhaga, Hora, Dina, Masa and Varsha bala are not computed.', 'DERIVED']);
  }

  // Ayana: Santhanam's simplified formula, (23°27′ ± declination) × 60 / 46°54′.
  const decl = {};
  for (const p of SEVEN) {
    // Kranti of the planet's ecliptic degree (sayana longitude only, no latitude), which is what the
    // verse's khanda method computes: sin δ = sin ε · sin λ.
    const l = P[p].tropical * DEG;
    const d = Math.asin(Math.sin(eps) * Math.sin(l)) / DEG;
    decl[p] = d;
    let k; let why;
    if (p === 'Me') { k = 23.45 + Math.abs(d); why = 'Mercury: always plus'; } else if (p === 'Mo' || p === 'Sa') { k = 23.45 - d; why = 'Moon/Saturn: plus when south'; } else { k = 23.45 + d; why = 'Sun/Mars/Jupiter/Venus: plus when north'; }
    let v = (k * 60) / 46.9;
    const base = v;
    if (p === 'Su') v *= 2;
    res[p].ayanaBase = base;
    add(p, 'Kala', 'Ayana', v, `kranti of sayana ${r2(P[p].tropical)}° = ${r2(d)}° (${d >= 0 ? 'N' : 'S'}); ${why}: (23.45 ${p === 'Me' ? '+ |δ|' : (p === 'Mo' || p === 'Sa') ? '− δ' : '+ δ'}) × 60 ÷ 46.9 = ${r2(base)}${p === 'Su' ? ' × 2 (Sun doubled)' : ''}`, 'BPHS 27.15–17 with Santhanam\'s note');
  }

  // ---------- Cheshta ----------
  const ml = meanLongitudes(c);
  for (const p of SEVEN) {
    if (p === 'Su') { add(p, 'Cheshta', 'Cheshta', res.Su.ayanaBase, `the Sun's Cheshta bala is its Ayana bala (undoubled) = ${r2(res.Su.ayanaBase)}`, 'BPHS 27.18'); continue; }
    if (p === 'Mo') { add(p, 'Cheshta', 'Cheshta', el / 3, `the Moon's Cheshta bala is its Paksha bala = ${r2(el / 3)}`, 'BPHS 27.18'); continue; }
    const superior = ['Ma', 'Ju', 'Sa'].includes(p);
    const mean = superior ? ml[p] : ml.Sun; const sighra = superior ? ml.Sun : ml[p];
    const tr = P[p].tropical;
    const dlt = ((tr - mean + 540) % 360) - 180;
    const avg = norm360(mean + dlt / 2);
    const ck = fold(sighra - avg);
    add(p, 'Cheshta', 'Cheshta', ck / 3, `sighrocca ${r2(sighra)}° − (mean ${r2(mean)}° + true ${r2(tr)}°) ÷ 2 = cheshta kendra ${r2(ck)}° ÷ 3${P[p].retro ? ' (retrograde)' : ''}`, 'BPHS 27.24–25');
  }
  notes.push(['Cheshta kendra: modern mean elements (JPL approximate mean longitudes, precessed to date) stand in for the Surya Siddhanta mean motions. For Mars, Jupiter and Saturn the sighrocca is the mean Sun; for Mercury and Venus the mean planet is the mean Sun and the sighrocca is the planet\'s own mean heliocentric longitude. The Sun\'s Cheshta uses its undoubled Ayana bala.', 'DERIVED']);

  // ---------- Naisargika ----------
  for (const p of SEVEN) add(p, 'Naisargika', 'Naisargika', (60 / 7) * NAISARGIKA_RANK[p], `60 ÷ 7 × ${NAISARGIKA_RANK[p]}`, 'BPHS 27.14');

  // ---------- Drik ----------
  for (const p of SEVEN) {
    let sum = 0; let quarter = 0; const parts = [];
    for (const q of SEVEN) {
      if (q === p) continue;
      const v = aspectVirupa(q, P[p].lon - P[q].lon);
      if (!v) continue;
      quarter += (P[q].natural.nature === 'benefic' ? v : -v) / 4;
      let x;
      if (q === 'Ju' || q === 'Me') { x = v; parts.push(`${q} +${r2(v)} (full)`); } else if (P[q].natural.nature === 'benefic') { x = v / 4; parts.push(`${q} +${r2(v)}/4`); } else { x = -v / 4; parts.push(`${q} −${r2(v)}/4`); }
      sum += x;
    }
    add(p, 'Drik', 'Drik', sum, `${parts.join(', ') || 'no aspects'}  [quarter-only reading, without the full Jupiter/Mercury addition, as in PyJHora: ${r2(quarter)}]`, 'BPHS 27.19');
    res[p].drikQuarter = quarter;
  }
  notes.push(['Drik bala, other reading: PyJHora 5.0.6 (which cites B.V. Raman) takes ¼ of all aspects, Jupiter and Mercury included as benefics, and leaves out the full Jupiter/Mercury addition. That value is shown in brackets in each Drik row.', 'MODERN: PyJHora']);
  notes.push(['Drik bala: ¼ of each benefic aspect added and ¼ of each malefic aspect subtracted (degree-based virupas, BPHS 26), with the whole aspect of Jupiter and Mercury added. Benefic/malefic is the chart\'s natural nature (BPHS 3.11). Drik bala can be negative.', 'DERIVED']);

  // ---------- Totals ----------
  for (const p of SEVEN) {
    const cmp = res[p].components;
    res[p].total = ['Sthana', 'Dig', 'Kala', 'Cheshta', 'Naisargika', 'Drik'].reduce((s, g) => s + (cmp[g] || 0), 0);
  }
  // Planetary war: BPHS 27.20 — the difference of Shadbalas goes to the victor from the vanquished.
  for (const w of planetaryWars(P)) {
    const victor = (P[w.a].lat || 0) >= (P[w.b].lat || 0) ? w.a : w.b; const loser = victor === w.a ? w.b : w.a;
    const diff = Math.abs(res[w.a].total - res[w.b].total);
    res[victor].total += diff; res[loser].total -= diff;
    res[victor].rows.push({ group: 'Kala', key: 'Yuddha', value: diff, formula: `won the planetary war with ${N(loser)} (more northern latitude)`, source: 'BPHS 27.20; Surya Siddhanta 7.20–21' });
    res[loser].rows.push({ group: 'Kala', key: 'Yuddha', value: -diff, formula: `lost the planetary war with ${N(victor)}`, source: 'BPHS 27.20' });
    res[victor].components.Kala += diff; res[loser].components.Kala -= diff;
    notes.push([`Planetary war between ${N(w.a)} and ${N(w.b)}: the victor is taken as the planet with the more northern ecliptic latitude (Surya Siddhanta 7.20–21 names north, bright and large).`, 'DERIVED']);
  }
  for (const p of SEVEN) {
    const cmp = res[p].components;
    const ayana = res[p].rows.find((r) => r.key === 'Ayana').value;
    const mins = COMPONENT_MIN[p];
    const have = [cmp.Sthana, cmp.Dig, cmp.Kala, cmp.Cheshta, ayana];
    res[p].componentChecks = ['Sthana', 'Dig', 'Kala', 'Cheshta', 'Ayana'].map((k, i) => ({ k, have: have[i], need: mins[i], ok: have[i] >= mins[i] }));
    res[p].required = REQUIRED[p];
    res[p].ratio = res[p].total / REQUIRED[p];
    res[p].strong = res[p].total >= REQUIRED[p];
    res[p].rupas = res[p].total / 60;
  }
  const ranking = [...SEVEN].sort((a, b) => res[b].ratio - res[a].ratio);

  // ---------- Vimshopaka ----------
  const vim = {};
  for (const p of SEVEN) {
    vim[p] = {};
    for (const [key, sch] of Object.entries(VIMSHOPAKA_SCHEMES)) {
      let s = 0; const parts = [];
      for (const [V, w] of Object.entries(sch.w)) {
        const vs = P[p].vargas[V].sign; const lord = SIGN_LORDS[vs];
        const k = lord === p ? 'own' : String(relationship(p, lord, signs).compound);
        s += (w * VISHWA[k]) / 20;
        parts.push(`D${V}: ${w} × ${VISHWA[k]}/20`);
      }
      vim[p][key] = { score: s, parts, band: s < 5 ? 'below 5: cannot give good results' : s < 10 ? '5–10: some good' : s < 15 ? '10–15: middling' : 'above 15: fully favourable' };
    }
  }

  // ---------- Bhava bala ----------
  const bhava = [];
  for (let h = 1; h <= 12; h++) {
    const m = c.sripati.madhya[h];
    const s = Math.floor(norm360(m) / 30); const d = norm360(m) - s * 30;
    let refLon; let refName;
    if ([2, 5, 6, 10].includes(s) || (s === 8 && d < 15)) { refLon = norm360(asc + 180); refName = 'the 7th cusp'; } else if ([0, 1, 4].includes(s) || (s === 9 && d < 15) || (s === 8 && d >= 15)) { refLon = norm360(mc + 180); refName = 'the 4th cusp'; } else if (s === 3 || s === 7) { refLon = asc; refName = 'the Lagna'; } else { refLon = mc; refName = 'the 10th cusp'; }
    const dig = fold(m - refLon) / 3;
    let asp = 0; const ap = [];
    for (const q of SEVEN) {
      const v = aspectVirupa(q, m - P[q].lon);
      if (!v) continue;
      if (q === 'Ju' || q === 'Me') { asp += v; ap.push(`${q} +${r2(v)}`); } else if (P[q].natural.nature === 'benefic') { asp += v / 4; ap.push(`${q} +${r2(v)}/4`); } else { asp -= v / 4; ap.push(`${q} −${r2(v)}/4`); }
    }
    const lord = SIGN_LORDS[s];
    const lordBal = res[lord].total;
    const occ = SEVEN.filter((q) => P[q].chalit.house === h);
    let occAdj = 0;
    for (const q of occ) { if (q === 'Ju' || q === 'Me') occAdj += 60; if (q === 'Sa' || q === 'Ma' || q === 'Su') occAdj -= 60; }
    const total = dig + asp + lordBal + occAdj;
    bhava.push({
      h, sign: s, total, rupas: total / 60,
      rows: [
        ['Bhava dig bala', dig, `bhava madhya ${SIGNS[s]} ${r2(d)}°; distance from ${refName} ${r2(fold(m - refLon))}° ÷ 3`, 'BPHS 27.26–29'],
        ['Aspects', asp, ap.join(', ') || 'none', 'BPHS 27.26–29'],
        [`Lord's Shadbala (${N(lord)})`, lordBal, `${r2(lordBal)} virupas`, 'BPHS 27.29'],
        ['Occupants (bhava chalit)', occAdj, occ.length ? occ.map(N).join(', ') + ': Jupiter/Mercury +60, Saturn/Mars/Sun −60' : 'none', 'BPHS 27.30'],
      ],
    });
  }
  const bhavaNotes = [['BPHS 27.29 says to add the "Drik Bal" of Jupiter or Mercury when they aspect a bhava. The app adds the virupas of their aspect on the bhava; the words could also mean the planet\'s own Drik bala total.', 'DERIVED'],
    ['Occupants (27.30) are counted by bhava chalit (Sripati), not by sign.', 'DERIVED'],
    ['The +15 virupas for head-, back- and both-rising signs by day, night and twilight (BPHS 27.30–31) is not applied yet: the sign classes in BPHS 4 are incomplete in the e-text (Scorpio is not stated).', 'DERIVED'],
    ['No classical minimum for Bhava bala was found; compare houses with each other rather than with a fixed threshold. (Software such as PyJHora uses 7 rupas — a modern figure.)', 'MODERN']];

  return { planets: res, ranking, vimshopaka: vim, bhava, bhavaNotes, notes, declinations: decl, solar };
}
