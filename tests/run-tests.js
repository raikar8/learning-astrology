// Test suite: checks the app's calculations against Swiss Ephemeris reference values and
// against the worked examples in the research notes. Run: npm test
import { readFileSync } from 'node:fs';
import { computeChart, DEFAULT_SETTINGS } from '../app/js/core/chart.js';
import { caseInput, eventContext, eventSpan, offsetText } from '../app/js/core/cases.js';
import { pratyantars, siderealAt } from '../app/js/core/timing.js';
import { lifeArea, charaKarakas, arudha, WEIGHT } from '../app/js/core/lifeareas.js';
import { NAKSHATRAS } from '../app/js/core/constants.js';
import { gradeDashas, majority } from '../app/js/core/dashagrade.js';
import { scoreRules, RULES as BT_RULES } from '../app/js/core/backtest.js';
import { marriageTiming, gocharaAt, starTransits, SAPTASHALAKA, vedhaStar, starTiming, taraOf, GOOD_HOUSES as GOCHARA_GOOD, VEDHA as GOCHARA_VEDHA } from '../app/js/core/gochara.js';
import { SIGN_LORDS, PLANET_NAMES } from '../app/js/core/constants.js';
import { varga } from '../app/js/core/vargas.js';
import { nakshatraOf, vimshottari, lordships } from '../app/js/core/jyotish.js';
import { julianDay, localToUtc } from '../app/js/core/time.js';
import { aspectFraction, aspectVirupa,  rashiAspects, relationship, NATURAL_REL } from '../app/js/core/relations.js';
import { detectYogas } from '../app/js/core/yogas.js';
import { computeStrength, uchchaBala, SEVEN } from '../app/js/core/strength.js';
import { computeAshtakavarga, trikonaShodhana, AV_PLANETS } from '../app/js/core/ashtakavarga.js';
import { parseCoordinates } from '../app/js/ui/coords.js';
import { parseCities, searchCities, cityLabel } from '../app/js/ui/cities.js';
import { LESSONS, buildLesson, schoolsIn } from '../app/js/core/lesson.js';
import { groupOf, chartScores, comparePromise } from '../app/js/core/promise.js';
import { subTable, kpLords, placidus, kpChart, kpArea, rulingPlanets, kpSeries, kpWindows } from '../app/js/core/kp.js';

let pass = 0;
let fail = 0;
const results = [];
function check(name, ok, detail = '') {
  if (ok) pass++; else fail++;
  results.push(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? '  — ' + detail : ''}`);
}
const angDiff = (a, b) => { let d = ((a - b) % 360 + 540) % 360 - 180; return Math.abs(d); };

// 1. Swiss Ephemeris comparison
const ref = JSON.parse(readFileSync(new URL('./reference.json', import.meta.url)));
const TOL = { planet: 1 / 60, moon: 1 / 60, asc: 1 / 60, node: 1 / 60, ayan: 1 / 3600 };
for (const c of ref) {
  const [y, m, d, h] = c.ut;
  // Rebuild the local clock time from UT + offset, as a user would type it.
  const utMs = Date.UTC(y, m - 1, d) + h * 3600000;
  const local = new Date(utMs + c.offset * 60000);
  const input = {
    year: local.getUTCFullYear(), month: local.getUTCMonth() + 1, day: local.getUTCDate(),
    hour: local.getUTCHours(), minute: local.getUTCMinutes(), second: local.getUTCSeconds() + local.getUTCMilliseconds() / 1000,
    latitude: c.lat, longitude: c.lon, tzMode: 'offset', offsetMinutes: c.offset,
  };
  for (const [mode, r] of Object.entries(c.modes)) {
    for (const node of ['mean', 'true']) {
      if (node === 'true' && mode !== 'lahiri') continue;
      const chart = computeChart(input, { ayanamsa: mode, node, d60: 'sign', yearDays: 365.25 });
      const worst = { k: '', d: 0 };
      for (const k of ['Su', 'Mo', 'Ma', 'Me', 'Ju', 'Ve', 'Sa']) {
        const dd = angDiff(chart.points[k].lon, r[k]);
        if (dd > worst.d) { worst.k = k; worst.d = dd; }
      }
      check(`${c.name} [${mode}] planets within 1′`, worst.d < TOL.planet, `worst ${worst.k} ${(worst.d * 3600).toFixed(1)}″`);
      const dRa = angDiff(chart.points.Ra.lon, r[node === 'mean' ? 'Ra_mean' : 'Ra_true']);
      check(`${c.name} [${mode}] ${node} Rahu within 1′`, dRa < TOL.node, `${(dRa * 3600).toFixed(1)}″`);
      const dAs = angDiff(chart.ascSid, r.As);
      check(`${c.name} [${mode}] Lagna within 1′`, dAs < TOL.asc, `${(dAs * 3600).toFixed(1)}″`);
      if (node === 'mean') {
        const dMc = angDiff(chart.mcSid, r.MC);
        check(`${c.name} [${mode}] MC within 1′`, dMc < TOL.asc, `${(dMc * 3600).toFixed(1)}″`);
        // Swiss get_ayanamsa_ut returns the mean ayanamsa.
        const dAy = angDiff(chart.ayanamsa.mean, r.ayanamsa);
        check(`${c.name} [${mode}] mean ayanamsa within ${mode === 'truechitra' ? '10″' : '1″'}`, dAy < (mode === 'truechitra' ? 10 / 3600 : TOL.ayan), `${(dAy * 3600).toFixed(2)}″`);
      }
    }
  }
}

// 2. Worked varga example from research note foundations_vargas_strength.md §7:
//    planet at sidereal Taurus 17°40′ (λ = 47.6667°).
const lam = 30 + 17 + 40 / 60;
const expect = { 2: 'Leo', 3: 'Virgo', 4: 'Scorpio', 7: 'Pisces', 9: 'Gemini', 10: 'Gemini', 12: 'Sagittarius', 16: 'Taurus', 20: 'Scorpio', 24: 'Virgo', 27: 'Libra', 30: 'Pisces', 40: 'Virgo', 45: 'Libra', 60: 'Aries' };
const SIGNS = ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'];
for (const [N, sign] of Object.entries(expect)) {
  const got = SIGNS[varga(+N, lam).sign];
  check(`Varga worked example D${N} = ${sign}`, got === sign, `got ${got}`);
}
check('D60 from-Aries reading = Pisces', SIGNS[varga(60, lam, { d60: 'aries' }).sign] === 'Pisces');
check('Second check: 4°20′ Aries D9 = Taurus', SIGNS[varga(9, 4 + 20 / 60).sign] === 'Taurus');
// Santhanam's D60 example: Venus Capricorn 13°25′ → Pisces (from sign), Gemini (from Aries).
const ven = 270 + 13 + 25 / 60;
check('Santhanam D60 example (from sign) = Pisces', SIGNS[varga(60, ven).sign] === 'Pisces');
check('Santhanam D60 example (from Aries) = Gemini', SIGNS[varga(60, ven, { d60: 'aries' }).sign] === 'Gemini');
// Vargottama positions: 1st navamsa of movable, 5th of fixed, 9th of dual (Brihat Jataka 1.14).
check('Vargottama: Aries 1° → D9 Aries', varga(9, 1).sign === 0);
check('Vargottama: Taurus 15° → D9 Taurus', varga(9, 30 + 15).sign === 1);
check('Vargottama: Gemini 28° → D9 Gemini', varga(9, 60 + 28).sign === 2);

// 3. Nakshatra worked example (research note nakshatras.md): Moon at Leo 3°45′ = 123.75°.
const nk = nakshatraOf(123.75);
check('Leo 3°45′ = Magha pada 2', nk.name === 'Magha' && nk.pada === 2, `${nk.name} pada ${nk.pada}`);
check('Leo 3°45′ navamsa = Taurus', SIGNS[varga(9, 123.75).sign] === 'Taurus');
const vd = vimshottari(123.75, Date.UTC(2000, 0, 1), 365.25);
check('Leo 3°45′ Ketu dasha balance ≈ 5.03 years', vd.firstLord === 'Ke' && Math.abs(vd.balanceYears - 5.03) < 0.01, vd.balanceYears.toFixed(4));
const adSum = vd.periods[1].antar.reduce((s, a) => s + a.years, 0);
check('Antardashas of Venus MD sum to 20 years', Math.abs(adSum - 20) < 1e-9, adSum.toFixed(9));

// 4. Lordships: Saturn owns 9 and 10 for Taurus Lagna; Mars owns 5 and 10 for Cancer.
check('Taurus Lagna: Saturn owns 9, 10', lordships(1).Sa.join() === '9,10');
check('Cancer Lagna: Mars owns 5, 10', lordships(3).Ma.join() === '5,10');

// 5. Julian Day: Meeus example 7.a — 1957 Oct 4.81 = JD 2436116.31.
check('Meeus JD example 1957 Oct 4.81', Math.abs(julianDay(1957, 10, 4.81).jd - 2436116.31) < 1e-6);
check('Meeus JD example 333 Jan 27.5 (Julian) = 1842713.0', Math.abs(julianDay(333, 1, 27.5).jd - 1842713.0) < 1e-6);

// 6. Time zones: IST is +5:30; India's wartime 1943 offset was +6:30 (IANA tz database).
const ist = localToUtc({ year: 2020, month: 1, day: 1, hour: 5, minute: 30, second: 0, tzMode: 'zone', timeZone: 'Asia/Kolkata' });
check('Asia/Kolkata 2020 offset = +330 min', ist.offsetMinutes === 330, String(ist.offsetMinutes));
const war = localToUtc({ year: 1943, month: 6, day: 1, hour: 12, minute: 0, second: 0, tzMode: 'zone', timeZone: 'Asia/Kolkata' });
check('Asia/Kolkata 1943 offset = +390 min (war time)', war.offsetMinutes === 390, String(war.offsetMinutes));
const ny = localToUtc({ year: 2021, month: 7, day: 4, hour: 12, minute: 0, second: 0, tzMode: 'zone', timeZone: 'America/New_York' });
check('America/New_York July (DST) offset = −240 min', ny.offsetMinutes === -240, String(ny.offsetMinutes));

// 7. Aspects (BPHS 26.2–5) and the virupa curve checks from research note §5.
check('Every planet aspects the 7th fully', aspectFraction('Ve', 0, 6) === 1 && aspectFraction('Su', 3, 9) === 1);
check('Mars special 4th/8th, Jupiter 5th/9th, Saturn 3rd/10th are full',
  aspectFraction('Ma', 0, 3) === 1 && aspectFraction('Ma', 0, 7) === 1 && aspectFraction('Ju', 0, 4) === 1 && aspectFraction('Ju', 0, 8) === 1 && aspectFraction('Sa', 0, 2) === 1 && aspectFraction('Sa', 0, 9) === 1);
check('Ordinary planet: 4th = ¾, 5th = ½, 3rd = ¼, 2nd = 0', aspectFraction('Ve', 0, 3) === 0.75 && aspectFraction('Ve', 0, 4) === 0.5 && aspectFraction('Ve', 0, 2) === 0.25 && aspectFraction('Ve', 0, 1) === 0);
check('Nodes: 7th only by default; 5th/9th only in modern mode', aspectFraction('Ra', 0, 4) === 0 && aspectFraction('Ra', 0, 6) === 1 && aspectFraction('Ra', 0, 4, '579') === 1);
check('Virupa: 180° = 60; 90° = 45; 120° = 30; 60° = 15', aspectVirupa('Ve', 180) === 60 && aspectVirupa('Ve', 90) === 45 && aspectVirupa('Ve', 120) === 30 && aspectVirupa('Ve', 60) === 15);
check('Virupa specials: Mars 90°, Jupiter 120°, Saturn 60° and 270° = 60', aspectVirupa('Ma', 90) === 60 && aspectVirupa('Ju', 120) === 60 && aspectVirupa('Sa', 60) === 60 && aspectVirupa('Sa', 270) === 60);
// Rashi drishti (BPHS 8.1–3): Aries → Leo, Scorpio, Aquarius; Taurus → Cancer, Libra, Capricorn; Gemini → Virgo, Sagittarius, Pisces.
const rd = (a) => Array.from({ length: 12 }, (_, t) => t).filter((t) => rashiAspects(a, t)).join();
check('Rashi drishti Aries → Le, Sc, Aq', rd(0) === '4,7,10', rd(0));
check('Rashi drishti Taurus → Cn, Li, Cp', rd(1) === '3,6,9', rd(1));
check('Rashi drishti Gemini → Vi, Sg, Pi', rd(2) === '5,8,11', rd(2));
// Friendship (BPHS 3.55–58). Santhanam's example: Saturn is neutral to Mars by nature.
check('Natural: Saturn is neutral to Mars (Santhanam\'s example)', NATURAL_REL.Ma.Sa === 0);
const signs = { Su: 0, Mo: 1, Ve: 6 };
check('Compound: Moon 2nd from Sun → friend + temporal friend = Adhimitra', relationship('Su', 'Mo', signs).compound === 2);
check('Compound: Venus 7th from Sun → enemy + temporal enemy = Adhishatru', relationship('Su', 'Ve', signs).compound === -2);

// 8. Yogas on the Mumbai 1990 test chart (Taurus Lagna), each checked by hand.
const mumbai = computeChart({ year: 1990, month: 6, day: 15, hour: 5, minute: 30, second: 0, latitude: 19.076, longitude: 72.8777, tzMode: 'offset', offsetMinutes: 330 });
const ys = detectYogas(mumbai);
const presentIds = ys.filter((y) => y.present).map((y) => y.id).sort().join(',');
const expectIds = ['budhaditya', 'durudhara', 'moon_from_sun', 'raja_Me-Su', 'sankhya', 'shubha_kartari', 'ubhayachari', 'vasumati', 'viparita_6', 'yogakaraka_Sa'].sort().join(',');
check('Mumbai 1990: yoga set matches hand check', presentIds === expectIds, presentIds);
check('Mumbai 1990: no Gajakesari (Jupiter 2nd from Lagna, 5th from Moon)', !ys.find((y) => y.id === 'gajakesari').present);
check('Mumbai 1990: Sankhya = Dama (6 signs)', ys.find((y) => y.id === 'sankhya').name.includes('Dama'));

// 9. Shadbala (BPHS 27). Santhanam's worked example under 27.1: Sun at Pisces 12°15′ → 50.75 virupas.
check('Uchcha bala: Sun Pi 12°15′ = 50.75 (Santhanam\'s example)', Math.abs(uchchaBala('Su', 330 + 12.25).value - 50.75) < 1e-9, uchchaBala('Su', 342.25).value);
check('Uchcha bala: deep exaltation = 60, deep debilitation = 0', Math.abs(uchchaBala('Sa', 200).value - 60) < 1e-9 && uchchaBala('Sa', 20).value === 0);
const sb = computeStrength(mumbai);
const nais = SEVEN.map((p) => sb.planets[p].rows.find((r) => r.key === 'Naisargika').value.toFixed(2)).join(',');
check('Naisargika = 60/7 × rank (Su 60 … Sa 8.57)', nais === '60.00,51.43,17.14,25.71,34.29,42.86,8.57', nais);
check('Mumbai 1990: Mercury gets 60 Natonnata; Jupiter 60 Tribhaga', sb.planets.Me.rows.find((r) => r.key === 'Natonnata').value === 60 && sb.planets.Ju.rows.find((r) => r.key === 'Tribhaga').value === 60);
check('Mumbai 1990: birth before sunrise is a night birth, last third → Mars', sb.solar && !sb.solar.isDay && sb.planets.Ma.rows.find((r) => r.key === 'Tribhaga').value === 60);
check('Mumbai 1990: ahargana weekday = Thursday (Jupiter), as the calendar (15 Jun 1990 was a Friday, birth before sunrise)', sb.planets.Ju.rows.find((r) => r.key.startsWith('Dina')).value === 45);
const kalaLords = (p) => sb.planets[p].rows.filter((r) => /Varsha|Masa|Dina|Hora/.test(r.key)).reduce((a, r) => a + r.value, 0);
check('Year/month/day/hour lords hand out exactly 15+30+45+60 = 150', SEVEN.reduce((a, p) => a + kalaLords(p), 0) === 150);
// 10. Ashtakavarga (BPHS 66): totals are fixed whatever the chart.
const av = computeAshtakavarga(mumbai);
const bavTot = AV_PLANETS.map((p) => av.bav[p].reduce((a, b) => a + b, 0)).join(',');
check('BAV totals 48, 49, 39, 54, 56, 52, 39', bavTot === '48,49,39,54,56,52,39', bavTot);
check('SAV total = 337', av.total === 337);
check('Mumbai 1990 SAV from Aries', av.sav.join(',') === '29,26,22,28,24,26,31,25,29,28,30,39', av.sav.join(','));
check('Trikona shodhana: [3,5,2] → [1,3,0]; a group with 0 is untouched; equal → 0',
  trikonaShodhana([3, 4, 0, 6, 5, 4, 1, 6, 2, 4, 1, 6]).join(',') === '1,0,0,0,3,0,1,0,0,0,1,0');
// 11. Stress: Shadbala/Ashtakavarga on random charts never throw, stay finite, and the weekday check holds.
let sErr = 0; let sMsg = '';
let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
for (let i = 0; i < 150; i++) {
  const y = 1900 + Math.floor(rnd() * 130);
  const ch = computeChart({ year: y, month: 1 + Math.floor(rnd() * 12), day: 1 + Math.floor(rnd() * 28), hour: Math.floor(rnd() * 24), minute: Math.floor(rnd() * 60), second: 0, latitude: -50 + rnd() * 110, longitude: -180 + rnd() * 360, tzMode: 'offset', offsetMinutes: 0 });
  try {
    const s = computeStrength(ch); const a = computeAshtakavarga(ch);
    const bad = SEVEN.find((p) => !Number.isFinite(s.planets[p].total)) || (a.total !== 337 && 'sav') || s.notes.find((n) => n[0].startsWith('Check failed'));
    const lords = SEVEN.reduce((t, p) => t + s.planets[p].rows.filter((r) => /Varsha|Masa|Dina|Hora/.test(r.key)).reduce((x, r) => x + r.value, 0), 0);
    if (bad || (s.solar && lords !== 150)) { sErr++; sMsg = `${y}: ${bad || 'lords ' + lords}`; }
  } catch (e) { sErr++; sMsg = String(e); }
}
check('150 random charts: Shadbala and Ashtakavarga finite, SAV 337, weekday check passes', sErr === 0, sMsg);

// 12. Cross-check with PyJHora 5.0.6 (independent implementation; tests/make_shadbala_reference.py).
// Only the parts where both follow the same rule are compared; research/shadbala-crosscheck.md
// explains every part that differs and why.
const sref = JSON.parse(readFileSync(new URL('./shadbala_reference.json', import.meta.url), 'utf8'));
const fold3 = (v) => { const d = ((v * 3) % 360 + 360) % 360; return (d > 180 ? 360 - d : d) / 3; };
const part = (st, p, key) => st.planets[p].rows.filter((r) => r.key === key).reduce((a, r) => a + r.value, 0);
const lordOfPart = (st, key) => SEVEN.find((p) => part(st, p, key) > 0);
const xc = { uchcha: 0, ojayugma: 0, kendradi: 0, tribhaga: 0, naisargika: 0, ayana: 0, dig: 0, cheshta: 0, drik: 0 };
let lordFail = ''; let monthChecked = 0;
for (const ch of sref.charts) {
  const cc = computeChart(ch.input); const st = computeStrength(cc);
  SEVEN.forEach((p, i) => {
    xc.uchcha = Math.max(xc.uchcha, Math.abs(part(st, p, 'Uchcha') - ch.uchcha[i]));
    xc.ojayugma = Math.max(xc.ojayugma, Math.abs(part(st, p, 'Ojayugma') - ch.ojayugma[i]));
    xc.kendradi = Math.max(xc.kendradi, Math.abs(part(st, p, 'Kendradi') - ch.kendradi[i]));
    xc.tribhaga = Math.max(xc.tribhaga, Math.abs(part(st, p, 'Tribhaga') - ch.tribhaga[i]));
    xc.naisargika = Math.max(xc.naisargika, Math.abs(part(st, p, 'Naisargika') - ch.naisargika[i]));
    xc.ayana = Math.max(xc.ayana, Math.abs(part(st, p, 'Ayana') - ch.ayana[i]));
    xc.dig = Math.max(xc.dig, Math.abs(part(st, p, 'Dig') - fold3(ch.dig[i])));
    if (['Ma', 'Ju', 'Ve', 'Sa'].includes(p)) xc.cheshta = Math.max(xc.cheshta, Math.abs(part(st, p, 'Cheshta') - fold3(ch.cheshta[i])));
    // Quarter-only Drik with PyJHora's curve (Saturn's 60–90° aspect not capped at 60).
    const P = cc.points;
    const q = SEVEN.filter((o) => o !== p).reduce((acc, o) => {
      const t = (((P[p].lon - P[o].lon) % 360) + 360) % 360;
      const v = o === 'Sa' && t >= 60 && t < 90 ? t : aspectVirupa(o, t);
      return acc + (P[o].natural.nature === 'benefic' ? v : -v) / 4;
    }, 0);
    xc.drik = Math.max(xc.drik, Math.abs(q - ch.drik[i]));
  });
  if (lordOfPart(st, 'Varsha (year lord)') !== ch.yearLord) lordFail += ` ${ch.name} year`;
  if (lordOfPart(st, 'Dina (weekday lord)') !== ch.dayLord) lordFail += ` ${ch.name} day`;
  if (ch.afterSunrise) { monthChecked++; if (lordOfPart(st, 'Masa (month lord)') !== ch.monthLord) lordFail += ` ${ch.name} month`; }
}
const n = sref.charts.length;
check(`PyJHora (${n} charts): Uchcha within 0.05`, xc.uchcha < 0.05, xc.uchcha.toFixed(3));
check(`PyJHora (${n} charts): Ojayugma, Kendradi, Tribhaga, Naisargika identical`, xc.ojayugma + xc.kendradi + xc.tribhaga + xc.naisargika < 0.02);
check(`PyJHora (${n} charts): Ayana within 0.25 (kranti of the ecliptic degree)`, xc.ayana < 0.25, xc.ayana.toFixed(3));
check(`PyJHora (${n} charts): Dig within 0.05 once PyJHora's value is folded at 180° (BPHS 27.7)`, xc.dig < 0.05, xc.dig.toFixed(3));
check(`PyJHora (${n} charts): Cheshta of Mars, Jupiter, Venus, Saturn within 1.5 (different mean-motion tables)`, xc.cheshta < 1.5, xc.cheshta.toFixed(2));
check(`PyJHora (${n} charts): quarter-only Drik within 0.05 with Saturn's aspect uncapped`, xc.drik < 0.05, xc.drik.toFixed(3));
check(`PyJHora (${n} charts): year and weekday lords agree; month lord agrees on ${monthChecked} after-sunrise charts`, lordFail === '', lordFail);
// Natonnata by hand: Kolkata 26 Jan 1950 10:15 IST. Local mean time +23.46 min (88.364° E), equation of
// time about −12.6 min → apparent time ≈ 10:25.9 → 10.431 h from midnight → Unnata 26.08 ghatis,
// Nata 3.92 → Unnata bala = 60 − 2 × 3.92 = 52.15.
const kol = computeStrength(computeChart(sref.charts.find((x) => x.name.startsWith('Kolkata')).input));
check('Natonnata by hand (Kolkata 1950, apparent solar time): Sun ≈ 52.15', Math.abs(part(kol, 'Su', 'Natonnata') - 52.15) < 0.3, part(kol, 'Su', 'Natonnata').toFixed(2));
// 13. Whole-pipeline cross-check with PyJHora (same reference file; PyJHora set to Parashara's
// D2, BPHS sign lords, true node for Rahu/Ketu and the mean sidereal year — see the generator).
const KEYS10 = ['As', 'Su', 'Mo', 'Ma', 'Me', 'Ju', 'Ve', 'Sa', 'Ra', 'Ke'];
const DLORD = { 0: 'Su', 1: 'Mo', 2: 'Ma', 3: 'Me', 4: 'Ju', 5: 'Ve', 6: 'Sa', 7: 'Ra', 8: 'Ke' };
let vargaMiss = []; let nakMiss = []; let avMiss = 0; let vimMax = 0; let cuspMax = 0; let dashaMax = 0; let riseMax = 0;
for (const ch of sref.charts) {
  const ct = computeChart(ch.input, { ayanamsa: 'lahiri', node: 'true', d60: 'sign', yearDays: 365.256364, sunrise: 'hindu' });
  const st = computeStrength(ct); const avc = computeAshtakavarga(ct);
  for (const [f, signs] of Object.entries(ch.vargas)) {
    KEYS10.forEach((k, i) => {
      const mine = f === '1' ? (k === 'As' ? ct.lagnaSign : ct.points[k].sign) : ct.points[k].vargas[f].sign;
      if (mine !== signs[i]) vargaMiss.push(`${ch.name} ${k} D${f}`);
    });
  }
  KEYS10.forEach((k, i) => { const nk = ct.points[k].nak; if (`${nk.index + 1},${nk.pada}` !== ch.nakshatra[i].join()) nakMiss.push(`${ch.name} ${k}`); });
  SEVEN.forEach((p, i) => {
    if (avc.bav[p].join() !== ch.bav[i].join() || avc.trikona[p].join() !== ch.trikona[i].join()) avMiss++;
    for (const k of ['shadvarga', 'dasavarga', 'shodasavarga']) vimMax = Math.max(vimMax, Math.abs(st.vimshopaka[p][k].score - ch.vimshopaka[k][i]));
  });
  if (avc.sav.join() !== ch.sav.join()) avMiss++;
  for (let h = 1; h <= 12; h++) cuspMax = Math.max(cuspMax, Math.abs(((ct.sripati.madhya[h] - ch.porphyry[h - 1] + 540) % 360) - 180) * 3600);
  ch.dasha.slice(1, 9).forEach(([lord, [y, m, d, hrs]]) => {
    const pe = ct.dasha.periods.find((x) => x.lord === DLORD[lord] && x.start > ct.utcMs);
    const pj = Date.UTC(y, m - 1, d) + (hrs - ch.input.offsetMinutes / 60) * 3600e3;
    dashaMax = Math.max(dashaMax, pe ? Math.abs(pe.start - pj) / 36e5 : Infinity);
  });
  const tz = ch.input.offsetMinutes / 60;
  const loc = (u) => { const dd = new Date(Date.UTC(2000, 0, 1, 12) + u * 864e5 + tz * 36e5); return dd.getUTCHours() + dd.getUTCMinutes() / 60 + dd.getUTCSeconds() / 3600; };
  const sd = st.solar;
  riseMax = Math.max(riseMax, Math.min(...[sd.lastRise, sd.nextRise].map((u) => Math.abs(loc(u) - ch.sunrise))) * 60, Math.min(...[sd.lastSet, sd.nextSet].map((u) => Math.abs(loc(u) - ch.sunset))) * 60);
}
// One known boundary case: New York 1969 Saturn is 0.6″ from a D45 division (arcsecond-level ephemeris difference).
const knownBoundary = ['New York 1969 afternoon Sa D45'];
check(`PyJHora (${n} charts): all 16 vargas, Lagna + 9 grahas, identical (except a 0.6″ boundary case)`, vargaMiss.filter((x) => !knownBoundary.includes(x)).length === 0, vargaMiss.join('; '));
check(`PyJHora (${n} charts): nakshatra and pada identical for Lagna and 9 grahas`, nakMiss.length === 0, nakMiss.join('; '));
check(`PyJHora (${n} charts): Ashtakavarga BAV, SAV and trikona shodhana identical`, avMiss === 0, String(avMiss));
check(`PyJHora (${n} charts): Vimshopaka (3 schemes) identical`, vimMax < 0.001, vimMax.toFixed(4));
check(`Swiss Ephemeris (${n} charts): Sripati bhava madhyas = Porphyry cusps within 1″`, cuspMax < 1, `${cuspMax.toFixed(2)}″`);
check(`PyJHora (${n} charts): Vimshottari mahadasha starts within 3 hours`, dashaMax < 3, `${dashaMax.toFixed(2)} h`);
check(`PyJHora (${n} charts): Hindu sunrise and sunset within 0.1 minute`, riseMax < 0.1, `${riseMax.toFixed(3)} min`);
// Coordinates pasted from Google Maps.
const pc = (t) => { const r = parseCoordinates(t); return r ? `${r.lat.toFixed(4)},${r.lon.toFixed(4)}` : 'null'; };
check('Paste: decimal pair from a right-click', pc('19.07609, 72.877426') === '19.0761,72.8774', pc('19.07609, 72.877426'));
check('Paste: degrees-minutes-seconds line', pc('19°04\'33.9"N 72°52\'38.7"E') === '19.0761,72.8774', pc('19°04\'33.9"N 72°52\'38.7"E'));
check('Paste: southern/western hemispheres', pc('33°52\'07.7"S 151°12\'33.5"E') === '-33.8688,151.2093' && pc('40.7128, -74.0060') === '40.7128,-74.0060');
check('Paste: place link uses the pin (!3d/!4d), not the map centre', pc('https://www.google.com/maps/place/Mumbai/@19.08,72.74,11z/data=!4m6!3m5!1s0x0:0x0!8m2!3d19.0760!4d72.8777') === '19.0760,72.8777');
check('Paste: map view link (@lat,lon)', pc('https://www.google.com/maps/@12.9716,77.5946,12z') === '12.9716,77.5946');
check('Paste: short link and nonsense are rejected', pc('https://maps.app.goo.gl/abc123') === 'null' && pc('Mumbai') === 'null' && pc('95, 200') === 'null');
// 14. Offline birthplace search (GeoNames cities5000).
const cdb = parseCities(readFileSync(new URL('../app/data/cities.tsv', import.meta.url), 'utf8'));
const rn = new Intl.DisplayNames(['en'], { type: 'region' }); const cn = (cc) => rn.of(cc) || cc;
const top = (q) => { const h = searchCities(cdb, q, 12, cn)[0]; return h ? `${h.name}|${h.cc}|${h.tz}` : 'none'; };
check(`Place list: ${cdb.places.length} places, every time zone known to Intl`, cdb.places.length > 60000 && cdb.zones.every((t) => { try { new Intl.DateTimeFormat('en', { timeZone: t }); return true; } catch { return false; } }));
check('Place search: "mumbai" → Mumbai, IN, Asia/Kolkata', top('mumbai') === 'Mumbai|IN|Asia/Kolkata', top('mumbai'));
check('Place search: old names "Bombay", "Madras", "Calcutta", "Poona" find today\'s cities', top('bombay').startsWith('Mumbai|') && top('madras').startsWith('Chennai|') && top('calcutta').startsWith('Kolkata|') && top('poona').startsWith('Pune|'));
check('Place search: small towns (Ratnagiri, Udupi) and accents ("aurangabad" → both Aurangabads)', top('ratnagiri').startsWith('Ratnagiri|IN') && top('udupi').startsWith('Udupi|IN') && searchCities(cdb, 'aurangabad', 12, cn).filter((p) => p.cc === 'IN' && /^Aurang/.test(p.name)).length >= 2);
check('Place search: ", country" narrows ("london, canada" → London, CA, America/Toronto)', top('london, canada') === 'London|CA|America/Toronto', top('london, canada'));
check('Place search: label carries coordinates to tell same-named places apart', cityLabel(searchCities(cdb, 'mumbai', 1, cn)[0], cn) === 'Mumbai, India (19.07, 72.88)');
// 15. Case studies and timing helpers.
const cases = JSON.parse(readFileSync(new URL('../app/data/cases.json', import.meta.url), 'utf8')).cases;
let caseErr = 0;
for (const r of cases) { try { const cc = computeChart(caseInput(r), DEFAULT_SETTINGS); for (const ev of r.events) if (!eventContext(cc, ev)) caseErr++; } catch { caseErr++; } }
check(`Case library: all ${cases.length} charts compute and every event date parses`, cases.length >= 80 && caseErr === 0, `${caseErr} problems`);
check('Case library: every chart has a Rodden rating and a source', cases.every((r) => r.rodden && r.source));
const ein = computeChart(caseInput(cases.find((r) => r.id === 'albert-einstein')), DEFAULT_SETTINGS);
check('Einstein (AA, 11:30 LMT Ulm): Gemini Lagna, Moon in Jyeshtha', SIGNS[ein.lagnaSign] === 'Gemini' && ein.points.Mo.nak.name === 'Jyeshtha', `${SIGNS[ein.lagnaSign]}, ${ein.points.Mo.nak.name}`);
check('Offset text keeps seconds (Madras time +05:21:10)', offsetText(5 + 21 / 60 + 10 / 3600) === '+05:21:10' && offsetText(-4) === '-04:00');
check('Event dates: year, month and day precision', eventSpan('1933').precision === 'year' && eventSpan('1905-09').precision === 'month' && eventSpan('1905-09-26').precision === 'day');
{
  const md = ein.dasha.periods[2]; const ad = md.antar[4]; const pd = pratyantars(md.lord, ad);
  check('Pratyantardashas: nine, starting with the antardasha lord, filling the antardasha exactly', pd.length === 9 && pd[0].lord === ad.lord && Math.abs(pd[8].end - ad.end) < 1);
  const sAt = siderealAt(ein.utcMs, ein.settings);
  check('Transit positions at the birth moment equal the natal positions', ['Su', 'Mo', 'Ju', 'Sa', 'Ra'].every((p) => Math.abs(sAt[p].lon - ein.points[p].lon) < 1e-9));
}
// 16. Life areas.
{
  const st = computeStrength(ein);
  const res = ['career', 'study', 'travel', 'marriage'].map((a) => lifeArea(ein, st, a, {}));
  check('Life areas: every check carries a source, a label and a weight class', res.every((r) => r.checks.every((k) => k.source && k.label && k.weight in WEIGHT)));
  check('Life areas: modern checks never enter the classical tally; gates are never summed', res.every((r) => !r.tally.cols.classical.items.some((x) => /-M\d/.test(x)) && r.tally.gates.every((g) => g.weight === 'G')));
  const ck = charaKarakas(ein, 8);
  const degs = ck.order.map((x) => x.deg);
  check('Chara karakas (8): degrees in sign descending, Rahu counted as 30 − d', ck.order.length === 8 && degs.every((d, i) => i === 0 || d <= degs[i - 1]) && Math.abs(ck.order.find((x) => x.p === 'Ra').deg - (30 - ein.points.Ra.deg)) < 1e-9);
  // Einstein: 12th from Gemini = Taurus; Venus in Pisces is 11th from Taurus; 11th from Pisces = Capricorn.
  check('Upapada by hand: Einstein 12th Taurus, Venus in Pisces → Capricorn', SIGNS[arudha(ein, 1).sign] === 'Capricorn', SIGNS[arudha(ein, 1).sign]);
  const prof = res[0].checks.find((k) => k.id === 'CAR-10');
  // 10th from Gemini = Pisces, lord Jupiter; Jupiter's navamsa sign lord = profession planet from the Lagna.
  const navLord = SIGN_LORDS[ein.points.Ju.vargas[9].sign];
  check(`Profession planet (Phal. 5.1) from the Lagna = lord of the 10th lord's navamsa sign (${navLord})`, prof.title.includes(`Lagna → ${PLANET_NAMES[navLord]}`));
}
// 17. Gochara (Phaladeepika 26, 23) and nakshatra timing (JP 18.23–25).
{
  check('Phal. 26.2 good houses: Sun 3/6/10/11, Jupiter 2/5/7/9/11, Saturn 3/6/11, Venus all but 6/7/10', GOCHARA_GOOD.Su.join() === '3,6,10,11' && GOCHARA_GOOD.Ju.join() === '2,5,7,9,11' && GOCHARA_GOOD.Sa.join() === '3,6,11' && [6, 7, 10].every((h) => !GOCHARA_GOOD.Ve.includes(h)) && GOCHARA_GOOD.Ve.length === 9);
  check('Phal. 26.3–8 vedha: every vedha row starts from a good house of 26.2', Object.entries(GOCHARA_VEDHA).every(([p, row]) => Object.keys(row).every((h) => GOCHARA_GOOD[p].includes(+h))));
  check('Phal. 26.8 Venus row as read: 1–8, 2–7, 3–1, 4–10, 5–9, 8–5, 9–11, 12–6, 11–3', Object.entries(GOCHARA_VEDHA.Ve).map(([a, b]) => `${a}-${b}`).sort().join() === ['1-8', '2-7', '3-1', '4-10', '5-9', '8-5', '9-11', '12-6', '11-3'].sort().join());
  const av = computeAshtakavarga(ein);
  const g = gocharaAt(ein, Date.UTC(1905, 8, 26), av);
  const ra = g.find((r) => r.p === 'Ra'); const sa = g.find((r) => r.p === 'Sa');
  // Einstein's Moon: Scorpio. 1905-09-26: Rahu in Leo (10th from the Moon, good), Saturn in Aquarius (4th = the Sun-row vedha place for the 10th).
  check('Gochara: Einstein 1905-09-26 — Rahu 10th from the Moon is cancelled by Saturn in the 4th (vedha)', ra.house === 10 && sa.house === 4 && ra.status === 'cancelled', `${ra.house} ${ra.status}`);
  check('Kakshya: 8 parts of 3°45′, lords Saturn → Lagna (Phal. 23.16–19)', g.filter((r) => r.av).every((r) => r.av.kakshya.n === Math.min(8, Math.floor(r.deg / 3.75) + 1)));
  const st = starTiming(ein, 'Ju'); const nExp = ((ein.points.Ju.nak.index - ein.points.Mo.nak.index + 27) % 27) + 1;
  check('JP 18.23: star of the dasha lord counted from the birth star, in groups of nine', st.n === nExp && st.group.startsWith(nExp <= 9 ? 'Janma' : nExp <= 18 ? 'Karma' : 'Adhana'));
  check('Tara by ruled stars: the Moon\'s own star lord is always tara 1 (Janma)', taraOf(ein, ein.points.Mo.nak.lord).ruled === 1);
  // Lattas, Phal. 26.42–44. Einstein 1905-09-26: Sun in Uttara Phalguni → 12th forward = Dhanishtha; Moon in Ashlesha → 22nd backward = Swati.
  const lt = starTransits(ein, Date.UTC(1905, 8, 26));
  const L = (p) => lt.lattas.find((x) => x.p === p);
  check('Latta: Sun 12th forward (Uttara Phalguni → Dhanishtha)', NAKSHATRAS[L('Su').from] === 'Uttara Phalguni' && NAKSHATRAS[L('Su').star] === 'Dhanishtha');
  check('Latta: Moon 22nd backward (Ashlesha → Swati)', NAKSHATRAS[L('Mo').from] === 'Ashlesha' && NAKSHATRAS[L('Mo').star] === 'Swati');
  check('Latta: every count lands back on its own star after 27 (forward and rear are inverses)', Object.keys(lt.lattas).length === 8 && lt.lattas.every((x) => (x.dir === 'forward' ? (x.star - x.from + 27) % 27 + 1 : (x.from - x.star + 27) % 27 + 1) === x.n));
  check('Phal. 26.26 diagram (p. 297): 14 lines join all 28 stars (with Abhijit) once each', new Set(SAPTASHALAKA.flat()).size === 28 && SAPTASHALAKA.length === 14 && vedhaStar('Krittika') === 'Shravana' && vedhaStar('Magha') === 'Bharani' && vedhaStar('Rohini') === 'Abhijit');
  const v1905 = lt.vedhas.find((v) => v.n === 10);
  check('Star vedha: Einstein 1905-09-26 — Sun in Uttara Phalguni pierces Revati, his 10th star (26.26: loss of wealth)', v1905.target === 'Revati' && v1905.vedha === 'Uttara Phalguni' && v1905.planets.some((x) => x.p === 'Su'));
  const mt27 = marriageTiming(ein, computeStrength(ein), Date.UTC(1902, 0, 1), Date.UTC(1902, 0, 2), 1);
  const sumLon = (ein.points.Me.lon + ein.points.Ju.lon) % 360; // Gemini Lagna: Lagna lord Mercury, 7th lord Jupiter
  check('JP 14.27: Lagna lord + 7th lord longitudes, whole circles dropped (Einstein: Capricorn 16°16′)', Math.abs(mt27.sums.a.lon - sumLon) < 1e-9 && mt27.sums.a.sign === 9 && Math.floor(sumLon % 30) === 16);
  check('Phal. 26.28 stars: 19, 10, 3, 1, 23, 5, 7 from the birth star', lt.stars.every((x) => x.listed === [19, 10, 3, 1, 23, 5, 7].includes(x.n)));
}
// 18. Dasha readings (dashagrade.js) and the rule backtest (backtest.js).
{
  const G = gradeDashas(ein);
  const ve = G.md('Ve');
  check('Dasha reading: Einstein Venus MD — exalted (BPHS 47.5–6 good), trikona lord in a kendra (BPHS 48 good) → good by majority', ve.overall === 'good' && ve.methods.find((x) => x.id === 'place').grade === 'good' && ve.methods.find((x) => x.id === 'kt').grade === 'good', ve.text);
  const vr = G.ad('Ve', 'Ra');
  const n = ((ein.points.Ra.sign - ein.points.Ve.sign + 12) % 12) + 1;
  check(`Phal. 20.29: Rahu is ${n}th from Venus → ${[6, 8, 12].includes(n) ? 'bad' : 'good'}`, vr.methods.find((x) => x.id === 'admd').grade === ([6, 8, 12].includes(n) ? 'bad' : 'good'));
  check('Majority rule (BPHS 74.11–13): 2 good 1 bad → good; 1–1 → mixed; none → no reading', majority([{ grade: 'good' }, { grade: 'good' }, { grade: 'bad' }]).overall === 'good' && majority([{ grade: 'good' }, { grade: 'bad' }]).overall === 'mixed' && majority([{ grade: 'na' }]).overall === 'na');
  // Backtest statistics on synthetic data: 30 people, one event each at a different age.
  const Y = 365.25 * 864e5; const mk = (fn) => Array.from({ length: 30 }, (_, i) => {
    const birth = Date.UTC(1900 + i, 0, 1); const from = birth + 14 * Y; const nW = Math.floor(50 * Y / (7 * 864e5));
    const ev = from + (5 + (i % 20)) * Y; const arr = new Uint8Array(nW).map((_, k) => fn(from + k * 7 * 864e5, ev));
    const series = Object.fromEntries(BT_RULES.map((r) => [r.id, arr]));
    return { id: `p${i}`, name: `p${i}`, birth, s: { from, step: 7 * 864e5, n: nW, series }, events: [{ date: '', event: '', area: 'marriage', from: ev, to: ev + 864e5 }] };
  });
  const hit = scoreRules(mk((t, ev) => (Math.abs(t - ev) < 60 * 864e5 ? 1 : 0)), { draws: 2000 }).find((r) => r.id === 'marriage.R12');
  check('Backtest: a rule open only around each event scores far above age-matched chance (p < 0.01)', hit.observed === 30 && hit.lift > 5 && hit.p < 0.01, `lift ${hit.lift?.toFixed(1)} p ${hit.p}`);
  const always = scoreRules(mk(() => 1), { draws: 500 }).find((r) => r.id === 'marriage.R12');
  check('Backtest: a rule open all the time catches every event but has lift 1 and p = 1', always.observed === 30 && Math.abs(always.lift - 1) < 1e-9 && always.p > 0.99);
}
// 19. Guided readings (lesson.js) and the chart-promise comparison (promise.js).
{
  const st = computeStrength(ein); const yg = detectYogas(ein, 'seventh', st);
  const edu8 = lifeArea(ein, st, 'study', { yogas: yg }).checks.find((k) => k.id === 'EDU-08');
  const sar = yg.find((y) => y.id === 'saraswati');
  check(`EDU-08 counts Saraswati yoga only when formed (Einstein: ${sar.present ? 'formed' : 'not formed'})`, edu8.polarity === (sar.present && !sar.cancelled ? 1 : 0), edu8.title);
  check('schoolsIn: "BPHS 21; Phal. 5.1; JP 15.2" → Parashara, Mantreswara, Vaidyanatha', JSON.stringify(schoolsIn('BPHS 21; Phal. 5.1; JP 15.2')) === JSON.stringify(['parashara', 'mantreswara', 'vaidyanatha']));
  let allOk = true; const bad = [];
  for (const L of LESSONS) {
    const rec = cases.find((r) => r.id === L.caseId);
    const ok1 = rec && rec.trust === 'timing' && rec.events.some((e) => e.date === L.date) && (!L.contrast || rec.events.some((e) => e.date === L.contrast));
    if (!ok1) { allOk = false; bad.push(L.id); continue; }
    const c = computeChart(caseInput(rec), DEFAULT_SETTINGS); const s2 = computeStrength(c);
    const out = buildLesson(c, s2, detectYogas(c, 'seventh', s2), computeAshtakavarga(c), rec, L);
    const keys = out.steps.map((x) => x.key);
    if (keys[0] !== 'time' || keys[1] !== 'frame' || !['p1', 'weigh', 'dasha', 'transit', 'honest'].every((k) => keys.includes(k)) || (L.contrast && !keys.includes('contrast'))) { allOk = false; bad.push(L.id); }
  }
  check('Guided readings: all 8 lessons use AA/A charts with their dated events, and build every step in order', allOk && LESSONS.length === 8, bad.join(', '));
  const jobsRec = cases.find((r) => r.id === 'steve-jobs'); const jc = computeChart(caseInput(jobsRec), DEFAULT_SETTINGS); const js = computeStrength(jc);
  const jl = buildLesson(jc, js, detectYogas(jc, 'seventh', js), computeAshtakavarga(jc), jobsRec, LESSONS.find((L) => L.id === 'jobs'));
  const jd = jl.steps.find((x) => x.key === 'dasha').findings[0].text;
  check('Jobs 1997-09-16: Venus mahadasha, Saturn antardasha (same as the Vimshottari tab)', /Venus mahadasha/.test(jd) && /Saturn antardasha/.test(jd), jd);
  const ivRec = cases.find((r) => r.id === 'swami-vivekananda');
  check('Chart promise groups: Vivekananda has no marriage recorded → left out of the break/remarriage split', groupOf(ivRec, 'marriage-quality') === null && groupOf(ivRec, 'marriage') === false);
  const mm = cases.find((r) => r.id === 'marilyn-monroe');
  check('Chart promise groups: Monroe (three marriages, divorces) → in the break/remarriage group', groupOf(mm, 'marriage-quality') === true);
  // A planted difference must be found: give every "with" chart +1 on a fake check.
  const rows = cases.filter((r) => r.trust === 'timing').slice(0, 20).map((r) => ({ id: r.id, name: r.name, rec: r, scores: { study: { s: { _classical: 0, FAKE: groupOf(r, 'study') ? 1 : 0 }, title: {} }, travel: { s: { _classical: 0 }, title: {} }, marriage: { s: { _classical: 0 }, title: {} }, career: { s: {}, title: {} } } }));
  const pc = comparePromise(rows, { draws: 1000 }).study;
  const fake = pc.checks.find((x) => x.id === 'FAKE');
  check('Chart promise: a planted difference is found (p < 0.01) when both groups have 3+ charts', pc.nYes < 3 || pc.nNo < 3 || (fake.diff === 1 && fake.p < 0.01), `with ${pc.nYes}, without ${pc.nNo}, p ${fake?.p}`);
}
// ---------- 20. KP (Krishnamurti Paddhati) ----------
{
  const t = subTable();
  const contiguous = t.every((r, i) => i === 0 || Math.abs(r.start - t[i - 1].end) < 1e-9) && Math.abs(t.at(-1).end - 360) < 1e-9;
  const firstIsStarLord = Array.from({ length: 27 }, (_, s) => t.find((r) => r.star === s)).every((r) => r.subLord === r.starLord);
  check('KP subs: 249 divisions covering 0–360° without gaps, each star starting with its own lord (Reader VI p. 77)', t.length === 249 && contiguous && firstIsStarLord, `${t.length}`);
  const a = kpLords(0.5), b = kpLords(29.9), c2 = kpLords(30.1);
  check('KP lords: 0°30′ Aries → Mars sign, Ketu star, Ketu sub, Jupiter sub-sub', a.signLord === 'Ma' && a.starLord === 'Ke' && a.subLord === 'Ke' && a.subSub === 'Ju');
  check('KP lords: Krittika\'s Rahu sub straddles Aries/Taurus (one of the six extra subs)', b.subLord === 'Ra' && c2.subLord === 'Ra' && b.signLord === 'Ma' && c2.signLord === 'Ve');
  // Reader I pp. 128–129 (Guna example): Raphael's table for 24°27′ N, sidereal times 20:08:45 and 20:12:54; birth at 20:10:09.
  const eps = 23 + 27 / 60, lat = 24 + 27 / 60, T = (h, m, s) => (h + m / 60 + s / 3600) * 15;
  const r1 = placidus(T(20, 8, 45), eps, lat), r2 = placidus(T(20, 12, 54), eps, lat), rb = placidus(T(20, 10, 9), eps, lat);
  const near = (x, deg, tol) => Math.abs(x - deg) <= tol;
  check('Placidus = Reader I\'s table: Ascendant Taurus 11°49′ and 13°03′ on the two rows, 12°14′ at birth (±1′)', near(r1[1], 41 + 49 / 60, 1 / 60) && near(r2[1], 43 + 3 / 60, 1 / 60) && near(rb[1], 42 + 14 / 60, 1 / 60), `${r1[1].toFixed(3)} ${r2[1].toFixed(3)} ${rb[1].toFixed(3)}`);
  check('Placidus = Reader I\'s table (whole degrees): row 2 cusps 10 Aq 1°, 11 Aq 29°, 12 Ar 4°, 2 Ge 12°, 3 Cn 6°', near(r2[10], 301, 0.6) && near(r2[11], 329, 0.6) && near(r2[12], 4, 0.6) && near(r2[2], 72, 0.6) && near(r2[3], 96, 0.6), [10, 11, 12, 2, 3].map((h) => r2[h].toFixed(2)).join(' '));
  // Semi-arc identity: the 11th cusp's hour angle is one third of its diurnal semi-arc.
  const d2r = Math.PI / 180, ramc = 123.4, la = 51.5, ep = 23.44, c11 = placidus(ramc, ep, la)[11];
  const ra = Math.atan2(Math.sin(c11 * d2r) * Math.cos(ep * d2r), Math.cos(c11 * d2r)) / d2r, dec = Math.asin(Math.sin(ep * d2r) * Math.sin(c11 * d2r)) / d2r;
  const sa = 90 + Math.asin(Math.tan(la * d2r) * Math.tan(dec * d2r)) / d2r, ha = ((ra - ramc) % 360 + 540) % 360 - 180;
  check('Placidus: the 11th cusp sits one third of its own diurnal semi-arc from the meridian (London latitude)', Math.abs(ha - sa / 3) < 1e-6, `${ha.toFixed(6)} vs ${(sa / 3).toFixed(6)}`);
  const kE = kpChart(ein);
  check('KP: Krishnamurti ayanamsa is 5–7′ less than Lahiri for Einstein (Reader I)', (ein.ayanamsa.true - kE.ayanamsa) * 60 > 5 && (ein.ayanamsa.true - kE.ayanamsa) * 60 < 7, ((ein.ayanamsa.true - kE.ayanamsa) * 60).toFixed(2));
  check('KP Einstein: Moon in Jyeshtha (Mercury\'s star), Mercury in the 10th → Moon a level-1 significator of 10', kE.planets.Mo.starLord === 'Me' && kE.planets.Me.house === 10 && kE.sig.byHouse[10].L1.includes('Mo'));
  check('KP Einstein: house lord = lord of the sign on the cusp (Reader VI p. 276); 10th cusp in Aquarius → Saturn', kE.sig.byHouse[10].L4[0] === 'Sa' && Math.floor(kE.cusps[10] / 30) === 10);
  const rp = rulingPlanets(Date.UTC(2026, 11, 16, 6), 48.4, 10, 60);
  check('KP ruling planets: 16 Dec 2026 is a Wednesday → weekday lord Mercury; five rulers listed (Reader VI p. 125)', rp.list[0].p === 'Me' && rp.list.length === 5);
  {
    const from = ein.utcMs + 14 * 365.25 * 864e5, step = 7 * 864e5, n = 3000, ks = kpSeries(kE, 'marriage', from, step, n);
    const wins = kpWindows(kE, 'marriage', from, from + n * step);
    let agree = true; for (let i = 0; i < n; i++) { const t = from + i * step; const inW = wins.some((w) => t >= w.start && t < w.end); if (inW !== !!ks.both[i] || (ks.all3[i] && !ks.both[i])) { agree = false; break; } }
    check('KP Rule-tests series: "dasha and bhukti both" weeks match the KP tab\'s windows exactly; "all three" lies inside them (Einstein, marriage)', agree);
  }
  {
    const bt = JSON.parse(readFileSync(new URL('../app/data/backtest.json', import.meta.url), 'utf8'));
    const kpr = bt.rules.filter((r) => /\.kp/.test(r.id));
    check('Rule tests data: 12 KP rules (3 per area), each labelled MODERN: K.S. Krishnamurti, each with events', kpr.length === 12 && kpr.every((r) => r.label === 'MODERN: K.S. Krishnamurti' && r.nEvents > 0), String(kpr.length));
  }
  check('KP areas: each of the four builds with its house group and tests', ['career', 'study', 'travel', 'marriage'].every((x) => { const A = kpArea(kE, x); return A.houses.length === 3 && A.tests.length > 0; }));
}
// Hora: on a Sunday the first hora after sunrise is the Sun's (Santhanam's note to BPHS 27.13).
const sun1 = computeStrength(computeChart({ year: 2023, month: 9, day: 3, hour: 6, minute: 30, second: 0, latitude: 12.9716, longitude: 77.5946, tzMode: 'offset', offsetMinutes: 330 }));
check('Hora bala: Sunday 06:30 Bengaluru (first hora) → Sun', part(sun1, 'Su', 'Hora (hour lord)') === 60);

console.log(results.join('\n'));
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
