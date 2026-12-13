// Test suite: checks the app's calculations against Swiss Ephemeris reference values and
// against the worked examples in the research notes. Run: npm test
import { readFileSync } from 'node:fs';
import { computeChart } from '../app/js/core/chart.js';
import { varga } from '../app/js/core/vargas.js';
import { nakshatraOf, vimshottari, lordships } from '../app/js/core/jyotish.js';
import { julianDay, localToUtc } from '../app/js/core/time.js';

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

console.log(results.join('\n'));
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
