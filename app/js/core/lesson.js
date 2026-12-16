// Guided readings: a teacher's walk through one chart and one dated event, layer by layer.
// Every step says WHOSE method it is (the text or the modern author), WHAT that method looks at,
// WHAT this chart has (computed by the same code as the other tabs, verse by verse), and a short
// teacher's note. The order of the steps is DERIVED: the classics give a reference frame and a few
// "first" rules, not a numbered procedure (research report, "Every area runs on one skeleton").
// Looking back at an event shows which factors were active; it never shows that they caused it, and
// the last steps measure how often the same factors were active anyway.

import { SIGNS, PLANET_NAMES } from './constants.js';
import { lifeArea, STEPS, AREA_META, signOfHouse, lordOf, jupiterSaturnPath, doubleTransit } from './lifeareas.js';
import { aspectFraction, houseFrom } from './relations.js';
import { eventSpan, eventArea } from './cases.js';
import { dashaAt, siderealAt, transitHouse, pratyantars } from './timing.js';
import { gocharaAt, starTiming } from './gochara.js';
import { gradeDashas } from './dashagrade.js';
import { partBounds } from './vargas.js';
import { recordRange, YEAR } from './backtest.js';

const N = (p) => PLANET_NAMES[p] || p;
const ord = (n) => { const v = n % 100; return n + (v >= 11 && v <= 13 ? 'th' : ({ 1: 'st', 2: 'nd', 3: 'rd' }[n % 10] || 'th')); };
const list = (a) => (a.length ? a.map(N).join(', ') : 'none');
const fmt = (ms) => new Date(ms).toISOString().slice(0, 10);
const pct = (x) => `${Math.round(x * 100)}%`;
const houseOfSign = (c, s) => houseFrom(c.lagnaSign, s);

// ---------- the schools: whose method each step follows ----------
export const SCHOOLS = {
  parashara: { name: 'Parashara', work: 'Brihat Parashara Hora Shastra (BPHS, Santhanam translation)', label: 'CLASSICAL',
    gives: 'Houses, lords and their placements; the three reference points (Lagna, Moon, Sun; 74.4–9); the majority rule for weighing (74.11–13); the Vimshottari dasha down to pratyantardashas (46, 51, 61); divisional charts and their subjects (6–7); Jaimini-style karakas and the Upapada (30, 32–33, 40).' },
  mantreswara: { name: 'Mantreswara', work: 'Phaladeepika (V. Subrahmanya Sastri, 1950)', label: 'CLASSICAL',
    gives: 'Bhava-sandhi first (15.13); the profession planet from the 10th lord\'s navamsa (5.1–9); marriage and its timing (10); dasha results (19–21); Ashtakavarga thresholds (23–24); a complete transit engine from the Moon (26); the weights of the divisional charts (3.3).' },
  vaidyanatha: { name: 'Vaidyanatha Dikshita', work: 'Jataka Parijata (V. Subrahmanya Sastri)', label: 'CLASSICAL',
    gives: 'Foreign residence counted from the Lagna lord (11.22–25); schooling from the 4th (12.59–61); career (15); marriage timing (14.27–30); when in a dasha its result shows, by the lord\'s star (18.23–25).' },
  kalyanavarma: { name: 'Kalyanavarma', work: 'Saravali', label: 'CLASSICAL',
    gives: 'The strength of the 10th lord as the first career test (33.2); benefic aspect as the condition for good results (33.63); a calling for each sign on the 10th (33.66–80).' },
  jaimini: { name: 'Jaimini', work: 'Jaimini Sutras (B. Suryanarain Rao)', label: 'CLASSICAL',
    gives: 'Chara karakas ranked by degree, the Karakamsa (the Atmakaraka\'s navamsa sign) and houses from it, and arudhas such as the Upapada for marriage.' },
  uttarakalamrita: { name: 'Kalidasa (attributed)', work: 'Uttara Kalamrita', label: 'CLASSICAL',
    gives: 'Lists of significations, including Rahu for going abroad (5), and variants of the antardasha-from-mahadasha count (6).' },
  raman: { name: 'B.V. Raman', work: 'How to Judge a Horoscope', label: 'MODERN',
    gives: 'An eight-factor checklist for a house, and the practical dasha test: mahadasha and antardasha lords both connected with the house give its results "par excellence".' },
  knrao: { name: 'K.N. Rao', work: 'Ups and Downs in Career; Astrology and Timing of Marriage', label: 'MODERN',
    gives: 'Promise first, then dasha, then transit; and the Jupiter–Saturn double transit over the house or its lord (the formulation used here is the popular one, from a student\'s summary).' },
  pvr: { name: 'P.V.R. Narasimha Rao', work: 'Vedic Astrology: An Integrated Approach', label: 'MODERN',
    gives: 'Each matter read in its own divisional chart as a full chart (D10 career, D24 learning, D9 marriage); kakshya transits only together with dashas.' },
  rath: { name: 'Sanjay Rath', work: 'his books and lectures', label: 'MODERN', gives: 'Jaimini and divisional-chart methods, such as D4 for residence.' },
  standard: { name: 'Astro-Databank', work: 'the Rodden rating', label: 'STANDARD', gives: 'How reliable a published birth time is: AA from a birth record, A from the person or family, B from a biography, C without a source, DD conflicting.' },
};

/** Which schools a source string cites. */
export function schoolsIn(src = '') {
  const s = String(src); const out = [];
  if (/BPHS|Parashara/.test(s)) out.push('parashara');
  if (/Phal/.test(s)) out.push('mantreswara');
  if (/Jataka Parijata|\bJP\b/.test(s)) out.push('vaidyanatha');
  if (/Saravali|\bSAR\b/.test(s)) out.push('kalyanavarma');
  if (/Jaimini/.test(s)) out.push('jaimini');
  if (/Uttara Kalamrita|\bUK\b/.test(s)) out.push('uttarakalamrita');
  if (/Raman/.test(s)) out.push('raman');
  if (/K\.N\. Rao/.test(s)) out.push('knrao');
  if (/PVR|Narasimha/.test(s)) out.push('pvr');
  if (/Rath/.test(s)) out.push('rath');
  return out;
}

// ---------- the lessons: one chart per category (AA-rated birth times, exactly dated events) ----------
export const LESSONS = [
  { id: 'vivekananda', category: 'spiritual', caseId: 'swami-vivekananda', area: 'travel', date: '1893-05-31', contrast: '1897-01-15', why: 'A monk who left India for Chicago, and came back four years later world-famous: a travel reading.' },
  { id: 'curie', category: 'scientist', caseId: 'marie-curie', area: 'study', date: '1903-06', contrast: '1891', why: 'Her doctorate, against her enrolment at the Sorbonne twelve years earlier: a study reading.' },
  { id: 'obama', category: 'politician', caseId: 'barack-obama', area: 'career', date: '2008-11-04', contrast: '2000-03-21', why: 'Elected President, against a lost congressional primary eight years before: a career reading.' },
  { id: 'elvis', category: 'singer', caseId: 'elvis-presley', area: 'marriage', date: '1967-05-01', contrast: '1973-10-11', why: 'Marriage, against divorce six years later: a marriage reading.' },
  { id: 'hanks', category: 'actor', caseId: 'tom-hanks', area: 'career', date: '1994-03-21', contrast: '1995-03-27', why: 'Two Best Actor Oscars in successive years: does the same window stay open?' },
  { id: 'kahlo', category: 'painter', caseId: 'frida-kahlo', area: 'marriage', date: '1929-08-21', contrast: '1939-11', why: 'Marriage to Diego Rivera, against their divorce ten years later.' },
  { id: 'nixon', category: 'rose-fall', caseId: 'richard-nixon', area: 'career', date: '1974-08-09', contrast: '1968-11-05', why: 'Resignation, against his election six years earlier: a fall read beside a rise.' },
  { id: 'jobs', category: 'fall-rise', caseId: 'steve-jobs', area: 'career', date: '1997-09-16', contrast: '1985-09-17', why: 'Return to Apple, against being pushed out twelve years earlier: a rise read beside a fall.' },
];

const AREA_HOUSES = { career: [10], study: [2, 4, 5, 9], travel: [12], marriage: [7] };
const AREA_KARAKAS = { career: ['Su', 'Me', 'Ju', 'Sa'], study: ['Me', 'Ju'], travel: ['Ra', 'Ke'], marriage: ['Ve'] };

// What the astrologer looks at, per step (the method, not this chart). Sources are cited inline.
const ANCHOR_METHOD = {
  career: 'Kalyanavarma (Saravali 33.2), Parashara (BPHS 21.1–3) and Vaidyanatha (JP 15.2) agree on the first career test: how strong is the 10th lord? A strong one makes the work prosper; a weak one brings obstruction. No text defines "strong", so the app measures it by Shadbala against the BPHS 27 minimum (a DERIVED choice). The 10th is read from the Lagna and again from the Moon.',
  study: 'Learning has several houses, and no single text owns it: the 2nd is "vidya" (Phal. 1.10; JP 11.49), the 4th is schooling (JP 12.59–61), the 5th intelligence (BPHS 11.5–6), the 9th higher learning. An astrologer looks at all of them, not one.',
  travel: 'Vaidyanatha (JP 11.22–25) starts from the Lagna lord, not from the 12th house: look at the 12th sign counted from the Lagna lord. If its lord is weak or hostile to the Lagna lord, the person lives abroad. Mantreswara (Phal. 16.3) adds that a Lagna lord in a movable sign keeps a person on the move.',
  marriage: 'The 7th house, its lord and Venus are read together (BPHS 18; JP 14; Phal. 10). For marriage the 2nd house is read too, as the 8th from the 7th.',
};
const STEP_METHOD = {
  2: 'Look inside the house: who occupies it and who aspects it. Benefics there support the matter and malefics damage it (Phal. 5.1 for the 10th; for the 7th, Phal. 10.7 says a malefic aspect is "invariably" worse than occupation).',
  3: 'Follow the lord wherever it goes: which house it occupies, its dignity, its company, and how it relates to the Lagna lord. For career, Parashara makes that last relation the final judge of the profession (BPHS 21.22).',
  4: 'Every matter has natural significators, the karakas: the Sun, Mercury, Jupiter and Saturn for the 10th (BPHS 32.34; Phal. 15.17), Mercury and Jupiter for learning, Venus for marriage. Mantreswara says house, lord and karaka strong together give the full result (Phal. 15.25).',
  5: 'The navamsa (D9) refines the D1 reading. Mantreswara gives it half the rasi\'s weight (Phal. 3.3), and no classical verse lets it overrule D1. For career he also reads the profession through it: the lord of the navamsa sign holding the 10th lord is the "profession planet" (Phal. 5.1–8).',
  6: 'Other divisional charts are confirmations. Parashara names a subject for each (BPHS 7: D10 "power and position", D24 learning); Mantreswara gives D10 a quarter of the rasi\'s weight (Phal. 3.3). Modern teachers such as P.V.R. Narasimha Rao read each as a full chart; the app keeps that in its own column.',
  7: 'Jaimini works differently. Planets are ranked by degree to find the chara karakas (Atmakaraka, Amatyakaraka, Darakaraka…); the Atmakaraka\'s navamsa sign, the Karakamsa, becomes a second Lagna; arudhas such as the Upapada speak for marriage (BPHS 30, 32–33, 40; Jaimini Sutras).',
  8: 'Modern astrologers add methods of their own. They are worth knowing, but they are not in the classical texts, so the app never adds them to the classical count.',
};

function chartWhere(c, la, area, step) {
  const L1 = lordOf(c.lagnaSign);
  const anchors = area === 'travel' ? [12, houseOfSign(c, (c.points[L1].sign + 11) % 12)] : AREA_HOUSES[area];
  if (step === 1 || step === 2) return { varga: 1, houses: anchors };
  if (step === 3) {
    const lords = area === 'travel' ? [L1, lordOf(signOfHouse(c.lagnaSign, 12))] : (area === 'study' ? [4, 5] : AREA_HOUSES[area]).map((h) => lordOf(signOfHouse(c.lagnaSign, h)));
    return { varga: 1, houses: [...new Set(lords.map((p) => c.points[p].house))], planets: lords };
  }
  if (step === 4) { const k = AREA_KARAKAS[area]; return { varga: 1, houses: [...new Set(k.map((p) => c.points[p].house))], planets: k }; }
  if (step === 5) return { varga: 9, houses: [] };
  if (step === 6) return { varga: AREA_META[area].varga, houses: [] };
  if (step === 7) { const AK = la.karakas.roles.AK; return { varga: 1, houses: [houseOfSign(c, c.points[AK].vargas[9].sign)] }; }
  return { varga: 1, houses: anchors };
}

function findingsOf(checks) {
  return checks.map((k) => ({ text: k.title, rule: k.rule, source: k.source, label: k.label || 'CLASSICAL', pol: k.weight === 'info' || k.weight === 'T' ? null : (k.polarity || 0), weight: k.weight, detail: k.detail || '' }));
}
function countNote(fs) {
  const p = fs.filter((f) => f.pol > 0).length; const m = fs.filter((f) => f.pol < 0).length; const z = fs.filter((f) => f.pol === 0).length;
  if (!p && !m) return z ? 'Nothing at this step tips either way: the factors are present but neutral, or not formed.' : 'This step is data only: it frames what comes next.';
  return `At this step: ${p} factor${p === 1 ? '' : 's'} for, ${m} against${z ? `, ${z} neutral` : ''}. Keep the count, but do not decide yet: a teacher reads every layer before weighing.`;
}

// ---------- dasha and transit at one moment ----------
function dashaFacts(c, la, ms, area) {
  const at = dashaAt(c.dasha, ms); if (!at) return null;
  const S = new Map(la.periodPlanets.map((x) => [x.p, x.why]));
  const g = gradeDashas(c);
  const md = at.md.lord; const ad = at.ad.lord; const pd = at.pd?.lord;
  const grade = (S.has(md) ? 1 : 0) + (S.has(ad) ? 2 : 0);
  const r = md === ad ? 1 : houseFrom(c.points[md].sign, c.points[ad].sign);
  const st = starTiming(c, md);
  const into = (ms - at.md.start) / (at.md.end - at.md.start);
  return { at, md, ad, pd, inMd: S.get(md), inAd: S.get(ad), inPd: pd ? S.get(pd) : null, grade, gradeText: ['neither lord is connected with this area', 'only the mahadasha lord is connected: results "to a very small extent"', 'the antardasha lord is connected: results "only to a limited extent"', 'both lords are connected: results "par excellence"'][grade], r, rGood: ![6, 8, 12].includes(r), mdRead: g.md(md), adRead: g.ad(md, ad), st, into };
}
function dtAt(c, area, ref, ms) {
  const pos = siderealAt(ms, c.settings); const ju = Math.floor(pos.Ju.lon / 30); const sa = Math.floor(pos.Sa.lon / 30);
  const target = signOfHouse(ref, AREA_META[area].house); const lordSign = c.points[lordOf(target)].sign;
  const hits = (p, from, to) => from === to || aspectFraction(p, from, to) === 1;
  const bad = [8, 12].includes(houseFrom(sa, ju));
  return { onHouse: !bad && hits('Ju', ju, target) && hits('Sa', sa, target), onLord: !bad && hits('Ju', ju, lordSign) && hits('Sa', sa, lordSign), bad, target, lordSign, ju, sa };
}
function transitFacts(c, av, ms, area) {
  const go = gocharaAt(c, ms, av); const pos = siderealAt(ms, c.settings);
  const pick = (p) => go.find((x) => x.p === p);
  return {
    ju: pick('Ju'), sa: pick('Sa'), all: go,
    fromLagna: { Ju: transitHouse(pos.Ju.lon, c.lagnaSign), Sa: transitHouse(pos.Sa.lon, c.lagnaSign) },
    dtLagna: dtAt(c, area, c.lagnaSign, ms), dtMoon: dtAt(c, area, c.points.Mo.sign, ms),
    pos,
  };
}
const GOOD_STATUS = new Set(['good', 'full good', 'no harm']);

/** One moment summarised for the contrast table. */
export function momentSummary(c, la, av, area, ev) {
  const sp = eventSpan(ev.date); const ms = sp.mid;
  const d = dashaFacts(c, la, ms, area); const t = transitFacts(c, av, ms, area);
  return { ev, sp, d, t };
}

// ---------- base rates over the person's whole record ----------
function baseRates(c, la, area, rec, eventMs) {
  const { from, to } = recordRange(c, rec);
  let total = 0; let ad = 0;
  for (const s of la.support) { const a = Math.max(from, s.start); const b = Math.min(to, s.end); if (b > a) { total += b - a; if (s.grade >= 2) ad += b - a; } }
  const tp = jupiterSaturnPath(c, from, to, 30); const dt = doubleTransit(c, area, tp);
  let on = 0; let both = 0;
  dt.forEach((x) => { if (x.on) { on++; const s = la.support.find((y) => x.t >= y.start && x.t < y.end); if (s && s.grade >= 2) both++; } });
  const evIn = la.support.find((y) => eventMs >= y.start && eventMs < y.end);
  return { from, to, years: (to - from) / YEAR, adOpen: total ? ad / total : 0, dtOpen: dt.length ? on / dt.length : 0, bothOpen: dt.length ? both / dt.length : 0, eventAdGrade: evIn ? evIn.grade : 0 };
}

/**
 * Build the lesson. lesson: { caseId, area, date, contrast? } (one of LESSONS, or any case event).
 * extras: { promise (promise.json), backtest (backtest.json) } — optional.
 */
export function buildLesson(c, strength, yogas, av, rec, lesson, extras = {}) {
  const area = lesson.area; const meta = AREA_META[area];
  const ev = rec.events.find((e) => e.date === lesson.date) || { date: lesson.date, event: '(event)' };
  const span = eventSpan(ev.date); const ms = span.mid;
  const la = lifeArea(c, strength, area, { yogas });
  const steps = [];

  // 1. Birth time
  {
    const v = c.ascSpeedPerMin; const b = partBounds(1, c.ascSid); const b9 = partBounds(9, c.ascSid);
    const fs = [
      { text: `Rodden rating ${rec.rodden}: ${SCHOOLS.standard.gives.split(': ')[1].split(', ').find((x) => x.startsWith(rec.rodden + ' ')) || rec.rodden}`, source: String(rec.source || '').slice(0, 160), label: 'STANDARD', pol: null },
      { text: `Lagna ${SIGNS[c.lagnaSign]} ${c.points.As.deg.toFixed(2)}°: the D1 Lagna changes sign if the birth was ${(b.back / v).toFixed(0)} min earlier or ${(b.fwd / v).toFixed(0)} min later`, source: 'this chart\'s rising speed', label: 'STANDARD', pol: null },
      { text: `Navamsa Lagna changes in ${(b9.back / v).toFixed(1)} min earlier or ${(b9.fwd / v).toFixed(1)} min later`, source: 'this chart\'s rising speed', label: 'STANDARD', pol: null },
    ];
    const edge = Math.min(c.points.As.deg, 30 - c.points.As.deg);
    steps.push({ key: 'time', title: 'Can we trust the birth time?', schools: ['mantreswara', 'standard'],
      method: 'A reading is only as good as its birth time. Mantreswara tells the astrologer to note bhava-sandhi first, because even a strong planet at the junction of two houses is ineffective (Phal. 15.13). Today an astrologer also checks where the time comes from: Astro-Databank\'s Rodden rating grades it.',
      findings: fs,
      note: `${rec.rodden === 'AA' || rec.rodden === 'A' ? 'A recorded time, good enough for house work.' : 'Not a recorded time: read houses with caution.'} ${edge < 2 ? `The Lagna is only ${edge.toFixed(1)}° from a sign edge, so a small error would change the whole reading.` : `The Lagna sits ${edge.toFixed(1)}° from the nearest sign edge, a safe margin for D1.`} ${Math.min(b9.back, b9.fwd) / v < 5 ? 'The navamsa Lagna, though, would change within 5 minutes: treat navamsa house positions carefully.' : ''}`,
      chart: { varga: 1, houses: [1] } });
  }
  // 2. The frame
  {
    const com = la.checks.filter((k) => k.step === 0);
    steps.push({ key: 'frame', title: 'Set up the frame: Lagna, its lord, Moon and Sun', schools: ['parashara', 'mantreswara'],
      method: 'Parashara reads every house three times: counted from the Lagna, from the Moon and from the Sun, which "deal with the same subject" (BPHS 74.4–9). Mantreswara makes the Moon the reference for transits (Phal. 26.1), and says the Lagna lord gives the results of the house it occupies (Phal. 15.27), so its placement colours everything after.',
      findings: [...findingsOf(com), { text: `Moon in ${c.points.Mo.nak.name} nakshatra, pada ${c.points.Mo.nak.pada}: the birth star, which fixes the Vimshottari dasha`, source: 'BPHS 46', label: 'CLASSICAL', pol: null }],
      note: `This person is read from ${SIGNS[c.lagnaSign]} rising, the Moon in ${SIGNS[c.points.Mo.sign]} and the Sun in ${SIGNS[c.points.Su.sign]}. Everything that follows is counted from these.`,
      chart: { varga: 1, houses: [1, c.points.Mo.house, c.points.Su.house] } });
  }
  // 3–10. The promise, step by step
  for (let s = 1; s <= 8; s++) {
    const ks = la.checks.filter((k) => k.step === s);
    if (!ks.length) {
      if (s === 1) steps.push({ key: 'p1', title: `${STEPS[1]}: ${meta.name.toLowerCase()}`, schools: ['parashara', 'vaidyanatha', 'mantreswara'], method: ANCHOR_METHOD[area], findings: [], note: 'The app has no separate test at this step for this area: its checks start with the house itself, next.', chart: chartWhere(c, la, area, 1) });
      continue;
    }
    const fs = findingsOf(ks);
    const sch = [...new Set(ks.flatMap((k) => schoolsIn(k.source + ' ' + (k.label || ''))))];
    steps.push({ key: `p${s}`, title: `${STEPS[s]}${s === 1 ? `: ${meta.name.toLowerCase()}` : ''}`, schools: sch.length ? sch : ['parashara'],
      method: s === 1 ? ANCHOR_METHOD[area] : STEP_METHOD[s], findings: fs, note: countNote(fs), chart: chartWhere(c, la, area, s) });
  }
  // 11. Weigh
  {
    const t = la.tally; const col = (k) => t.cols[k];
    const fs = [
      ...t.gates.map((g) => ({ text: `Gate: ${g.title}`, source: g.source, label: g.label, pol: g.polarity })),
      { text: `Classical column: +${col('classical').plus} for, −${col('classical').minus} against`, source: 'weights: D1 1, D9 ½, D10 ¼ (Phal. 3.3)', label: 'CLASSICAL', pol: Math.sign(col('classical').plus - col('classical').minus) },
      { text: `Jaimini column: +${col('jaimini').plus}, −${col('jaimini').minus}`, source: 'Jaimini Sutras; BPHS 30–40', label: 'CLASSICAL', pol: Math.sign(col('jaimini').plus - col('jaimini').minus) },
      { text: `Modern column: +${col('modern').plus}, −${col('modern').minus} (never added to the classical count)`, source: 'PVR, Raman, Rath', label: 'MODERN', pol: Math.sign(col('modern').plus - col('modern').minus) },
    ];
    const net = col('classical').plus - col('classical').minus;
    let rank = '';
    const tot = extras.promise?.totals;
    if (tot?.length) {
      const vals = tot.map((x) => x[area]?.classical ?? 0).sort((a, b) => a - b);
      const below = vals.filter((v) => v < net).length; const same = vals.filter((v) => v === net).length;
      rank = ` Among the ${vals.length} well-timed case charts, ${below} score lower on this area and ${same - 1} the same, so this chart sits around the ${ord(Math.max(1, Math.round(((below + same / 2) / vals.length) * 100)))} percentile.`;
    }
    steps.push({ key: 'weigh', title: 'Weigh the evidence', schools: ['parashara', 'raman'],
      method: 'Now weigh. The classics give no weighted formula. They give a majority rule: results "depend on the majority"; if the sides are equal the stronger prevails, otherwise the result is mixed (BPHS 74.11–13). Parashara adds that results should be declared only after assessing all the houses (BPHS 74.17), and Raman warns that all factors "must be properly weighed". So a teacher shows the columns side by side and does not add them up into one number.',
      findings: fs,
      note: `By majority the classical evidence ${net > 0 ? `leans to the factors that ${meta.plus}` : net < 0 ? `leans to the factors that ${meta.minus}` : 'is evenly split, so it reads mixed'} (net ${net > 0 ? '+' : ''}${net}).${rank} This is the promise: what the chart allows. It does not say when.`,
      chart: { varga: 1, houses: chartWhere(c, la, area, 1).houses } });
  }
  // 12. Dasha at the event
  const d = dashaFacts(c, la, ms, area);
  if (d) {
    const fs = [
      { text: `${fmt(ms)} (${ev.event}): ${N(d.md)} mahadasha (${fmt(d.at.md.start)} to ${fmt(d.at.md.end)}), ${N(d.ad)} antardasha (${fmt(d.at.ad.start)} to ${fmt(d.at.ad.end)})${d.pd ? `, ${N(d.pd)} pratyantardasha` : ''}`, source: 'BPHS 46, 51, 61', label: 'CLASSICAL', pol: null },
      { text: `Planets that time ${meta.name.toLowerCase()} in this chart: ${la.periodPlanets.map((x) => `${N(x.p)} (${[...new Set(x.why.map((w) => w.replace(/\s*\(.*$/, '')))].join(', ')})`).join('; ')}`, source: [...new Set(la.periodPlanets.flatMap((x) => x.why.map((w) => (w.match(/\(([^)]*)\)/) || [])[1]).filter(Boolean)))].join('; '), label: 'CLASSICAL', pol: null },
      { text: `Mahadasha lord ${N(d.md)}: ${d.inMd ? `connected (${d.inMd.join('; ')})` : 'not connected with this area'}`, source: 'Raman\'s test', label: 'MODERN', pol: d.inMd ? 1 : 0 },
      { text: `Antardasha lord ${N(d.ad)}: ${d.inAd ? `connected (${d.inAd.join('; ')})` : 'not connected with this area'}`, source: 'Raman\'s test', label: 'MODERN', pol: d.inAd ? 1 : 0 },
      ...(d.pd ? [{ text: `Pratyantardasha lord ${N(d.pd)}: ${d.inPd ? 'connected' : 'not connected'}`, source: 'BPHS 61', label: 'CLASSICAL', pol: d.inPd ? 1 : 0 }] : []),
      { text: `Raman's grade: ${d.gradeText}`, source: 'B.V. Raman, How to Judge a Horoscope', label: 'MODERN', pol: d.grade >= 2 ? 1 : 0 },
      { text: `Antardasha lord is ${ord(d.r)} from the mahadasha lord: ${d.rGood ? 'not 6/8/12, so favourable' : '6th, 8th or 12th, "unhappy"'}`, source: 'Phal. 20.29 (UK 6 gives variants)', label: 'CLASSICAL', pol: d.rGood ? 1 : -1 },
      { text: `Reading of the ${N(d.md)} mahadasha: ${d.mdRead.text}`, source: 'see the Vimshottari tab for each method', label: 'CLASSICAL', pol: d.mdRead.overall === 'good' ? 1 : d.mdRead.overall === 'bad' ? -1 : 0 },
      { text: `Reading of the ${N(d.ad)} antardasha: ${d.adRead.text}`, source: 'Phal. 20.28–29, JP 18.25 and others', label: 'CLASSICAL', pol: d.adRead.overall === 'good' ? 1 : d.adRead.overall === 'bad' ? -1 : 0 },
      { text: `${N(d.md)}'s star is ${ord(d.st.n)} from the birth star (${d.st.group}): its result ${d.st.text}. The event fell ${pct(d.into)} of the way into the mahadasha.`, source: 'JP 18.23', label: 'CLASSICAL', pol: null },
    ];
    if (span.precision !== 'day') fs.unshift({ text: `The event is dated only to the ${span.precision}, so the antardasha at its midpoint is shown; more than one may overlap it.`, source: 'event date', label: 'DERIVED', pol: null });
    steps.push({ key: 'dasha', title: 'When? The dasha running at the event', schools: ['parashara', 'vaidyanatha', 'raman', 'knrao'],
      method: 'A promise needs a period to deliver it. Parashara\'s Vimshottari divides the life into mahadashas, antardashas and pratyantardashas (BPHS 46, 51, 61). Raman\'s practical test asks whether the period lords are connected with the area: both lords give its results "par excellence", the antardasha lord alone "only to a limited extent", the mahadasha lord alone "to a very small extent". Vaidyanatha adds when inside the dasha the result shows, from the dasha lord\'s star (JP 18.23). K.N. Rao\'s order is the same: promise first, then dasha, then transit.',
      findings: fs,
      note: `${d.grade >= 2 ? `The dasha fits: ${d.gradeText}.` : `The dasha does not fit well: ${d.gradeText}.`} ${d.rGood ? '' : 'The 6/8/12 relation between the lords is a classical warning sign. '}The antardasha reads ${d.adRead.overall === 'na' ? 'nothing (no method applies)' : d.adRead.overall} by majority; set that beside the nature of the event (${ev.event}).`,
      chart: { varga: 1, houses: [...new Set([d.md, d.ad].map((p) => c.points[p].house))], planets: [d.md, d.ad] } });
  }
  // 13. Transits at the event
  const t = transitFacts(c, av, ms, area);
  {
    const row = (x) => ({ text: `${N(x.p)} transits the ${ord(x.house)} from the Moon (${SIGNS[x.sign]}): ${x.status}. ${x.chain.slice(1).map((y) => y.text).join('; ')}`, source: x.chain.map((y) => y.verse).join(', '), label: 'CLASSICAL', pol: GOOD_STATUS.has(x.status) ? 1 : x.status === 'cancelled' || x.status === 'void' ? 0 : -1 });
    const fs = [
      row(t.ju), row(t.sa),
      ...(t.ju.av ? [{ text: `Ashtakavarga: Jupiter has ${t.ju.av.bindus} of its own bindus in ${SIGNS[t.ju.sign]} ("${t.ju.av.binduText}"); Saturn ${t.sa.av.bindus} in ${SIGNS[t.sa.sign]} ("${t.sa.av.binduText}")`, source: 'Phal. 23.11 (5 is the first favourable count)', label: 'CLASSICAL', pol: Math.sign((t.ju.av.bindus >= 5 ? 1 : -1) + (t.sa.av.bindus >= 5 ? 1 : -1)) }] : []),
      { text: `From the Lagna: Jupiter in the ${ord(t.fromLagna.Ju)}, Saturn in the ${ord(t.fromLagna.Sa)}`, source: 'counted for the double transit', label: 'MODERN', pol: null },
      { text: `Double transit from the Lagna: ${t.dtLagna.onHouse ? `on the ${meta.house}th house` : t.dtLagna.onLord ? `on the sign of the ${meta.house}th lord` : 'not on the house or its lord'}${t.dtLagna.bad ? ' (Jupiter 8th or 12th from Saturn: not counted)' : ''}`, source: 'K.N. Rao (popular formulation)', label: 'MODERN', pol: t.dtLagna.onHouse || t.dtLagna.onLord ? 1 : 0 },
      { text: `Double transit from the Moon: ${t.dtMoon.onHouse ? `on the ${meta.house}th from the Moon` : t.dtMoon.onLord ? 'on the sign of that house\'s lord' : 'not on the house or its lord'}`, source: 'K.N. Rao (as his publisher describes it)', label: 'MODERN', pol: t.dtMoon.onHouse || t.dtMoon.onLord ? 1 : 0 },
    ];
    const tPts = ['Su', 'Mo', 'Ma', 'Me', 'Ju', 'Ve', 'Sa', 'Ra', 'Ke'].map((k) => ({ key: k, sign: Math.floor(t.pos[k].lon / 30), deg: t.pos[k].lon % 30 }));
    steps.push({ key: 'transit', title: 'When? The transits at the event', schools: ['mantreswara', 'parashara', 'knrao', 'pvr'],
      method: 'Transits narrow the window inside the period. Mantreswara judges each planet from the natal Moon: is it in a favourable house, is it obstructed (vedha), what is its dignity, who aspects it (Phal. 26); and he adds the Ashtakavarga bindus (Phal. 23). Parashara lets the running dasha soften or sharpen a transit (BPHS 70.12–14), which is why the dasha comes first. K.N. Rao\'s modern double transit asks whether Jupiter and Saturn both touch the house or its lord. The chart shows the sky on the event date around the birth Lagna.',
      findings: fs,
      note: `${GOOD_STATUS.has(t.ju.status) ? 'Jupiter\'s transit is favourable' : 'Jupiter\'s transit is not favourable'} and ${GOOD_STATUS.has(t.sa.status) ? 'Saturn\'s is favourable' : 'Saturn\'s is not'}; the double transit is ${t.dtLagna.onHouse || t.dtLagna.onLord || t.dtMoon.onHouse || t.dtMoon.onLord ? 'present' : 'absent'}. Transits alone never decide: they matter where the dasha already supports the area.`,
      chart: { varga: 1, transit: tPts, houses: [meta.house] } });
  }
  // 14. Honest check
  {
    const br = baseRates(c, la, area, rec, ms);
    const bt = (extras.backtest?.rules || []).filter((r) => r.area === area && ['dasha2', 'dt', 'win'].includes(r.key));
    const pc = extras.promise?.comps?.[area];
    const fs = [
      { text: `Over this person's record (age 14 to ${fmt(br.to).slice(0, 4)}, ${br.years.toFixed(0)} years), an antardasha connected with ${meta.name.toLowerCase()} was running ${pct(br.adOpen)} of the time`, source: 'Life areas dasha support', label: 'DERIVED', pol: null },
      { text: `The Jupiter–Saturn double transit on the ${meta.house}th or its lord was present ${pct(br.dtOpen)} of the time; both together ${pct(br.bothOpen)}`, source: 'K.N. Rao (popular formulation)', label: 'DERIVED', pol: null },
      ...bt.map((r) => ({ text: `Across all ${r.nPeople} timed case charts, "${r.name}": open ${pct(r.coverage)} of the time, ${r.observed.toFixed(1)} of ${r.nEvents} ${area} events inside, ${r.expected.toFixed(1)} expected by chance (lift ${r.lift?.toFixed(2) ?? '—'}, p ${r.p?.toFixed(3) ?? '—'})`, source: 'Rule tests tab', label: 'DERIVED', pol: null })),
      ...(pc ? [{ text: `Chart promise: charts with a ${area} event recorded average ${pc.checks.find((x) => x.id === '_classical').meanYes.toFixed(2)} on the classical column, charts without ${pc.checks.find((x) => x.id === '_classical').meanNo.toFixed(2)} (p ${pc.checks.find((x) => x.id === '_classical').p?.toFixed(3)})`, source: 'Rule tests tab, chart promise', label: 'DERIVED', pol: null }] : []),
    ];
    steps.push({ key: 'honest', title: 'Be honest: how much does this prove?', schools: [],
      method: 'A careful astrologer, looking back, also asks how often the same signs were present when nothing happened. If a window is open for half a life, an event falling inside it is weak evidence. This step is not from the texts: it is how any claim is tested (DERIVED).',
      findings: fs,
      note: br.adOpen > 0.5 ? `With the dasha window open ${pct(br.adOpen)} of the time, an event inside it was more likely than not anyway: the fit above is weak evidence on its own.` : `The dasha window was open ${pct(br.adOpen)} of the time, so an event inside it is ${br.adOpen < 0.3 ? 'a fairly narrow' : 'a moderate'} coincidence by chance alone. One chart cannot test a rule; the Rule tests tab counts all of them.`,
      chart: null });
  }
  // 15. Contrast
  if (lesson.contrast) {
    const ev2 = rec.events.find((e) => e.date === lesson.contrast);
    if (ev2) {
      const a = momentSummary(c, la, av, area, ev); const b = momentSummary(c, la, av, area, ev2);
      steps.push({ key: 'contrast', title: 'Compare: another event in the same life', schools: [],
        method: 'Read a second event the same way. If the same factors appear before a rise and before a fall, they cannot by themselves tell the two apart; if they differ, note exactly where.',
        findings: [], contrast: [a, b],
        note: contrastNote(a, b),
        chart: null });
    }
  }
  return { area, meta, ev, span, la, steps };
}

function contrastNote(a, b) {
  const diffs = [];
  if (a.d && b.d) {
    if (a.d.grade !== b.d.grade) diffs.push(`Raman's dasha grade (${a.d.grade} against ${b.d.grade})`);
    if (a.d.rGood !== b.d.rGood) diffs.push('the antardasha-from-mahadasha count (Phal. 20.29)');
    if (a.d.adRead.overall !== b.d.adRead.overall) diffs.push(`the antardasha reading (${a.d.adRead.overall} against ${b.d.adRead.overall})`);
  }
  if (a.t.ju.status !== b.t.ju.status) diffs.push(`Jupiter's transit from the Moon (${a.t.ju.status} against ${b.t.ju.status})`);
  if (a.t.sa.status !== b.t.sa.status) diffs.push(`Saturn's transit from the Moon (${a.t.sa.status} against ${b.t.sa.status})`);
  const dt = (x) => x.t.dtLagna.onHouse || x.t.dtLagna.onLord || x.t.dtMoon.onHouse || x.t.dtMoon.onLord;
  if (dt(a) !== dt(b)) diffs.push('the double transit');
  return diffs.length ? `The two moments differ in ${diffs.join(', ')}. Ask whether each difference points the way the events went, and remember that two events are far too few to prove it.` : 'The two moments look alike on every factor here, although the events differ. That is the point of the comparison: these factors alone could not have told them apart.';
}

/** Any case event as a lesson (area from the event wording, which the user can change). */
export function customLesson(rec, date, area) {
  const ev = rec.events.find((e) => e.date === date);
  const a = area || eventArea(ev?.event || '');
  return { id: 'custom', caseId: rec.id, area: a === 'death' ? 'career' : a, date, contrast: null };
}

export { pratyantars };
