// Life areas: career, study, travel/foreign residence, marriage.
// Each area is a sequence of checks taken from the classics (research report "Life area timing and
// famous charts", specification S0–S5). Every check returns what it computed, the rule, its source,
// its label and its weight class — never a verdict. The ORDER of the steps is DERIVED: no classical
// text numbers them; inside each step the rules are cited verse by verse.
//
// Weight classes (spec S0): G gate (headline, never summed); W1 D1 factor = 1; W½ D9 = 0.5
// (Phaladeepika 3.3); W¼ D10/D16/D60 = 0.25 (Phal. 3.3); W¼d D24/D4 dignity = 0.25 (DERIVED);
// J1 Jaimini, summed only in its own column; M0 modern, own column, never added to the classical
// tally; T text only (shown, never weighed); info = data only.

import { SIGNS, SIGN_LORDS, PLANET_NAMES, PLANETS, SIGN_QUALITY } from './constants.js';
import { lordships } from './jyotish.js';
import { aspectFraction, exaltSign, debilSign, ownSigns, NATURAL_REL, relationship, combustion, houseFrom } from './relations.js';
import { DASHA_ORDER } from './constants.js';
import { pratyantars, transitPath } from './timing.js';

export const SEVEN7 = ['Su', 'Mo', 'Ma', 'Me', 'Ju', 'Ve', 'Sa'];
export const WEIGHT = { G: null, W1: 1, 'W½': 0.5, 'W¼': 0.25, 'W¼d': 0.25, J1: 1, M0: 0, T: null, info: null };
export const WEIGHT_LABEL = {
  G: 'Gate: a master condition, shown as a headline, never summed',
  W1: 'D1 factor, weight 1 (Phaladeepika 3.3: the rasi gives full results)',
  'W½': 'Navamsa factor, weight ½ (Phaladeepika 3.3; Phal. 3.2 notes some give it full weight)',
  'W¼': 'D10/D16/D60 factor, weight ¼ (Phaladeepika 3.3)',
  'W¼d': 'D24/D4 dignity, weight ¼ (DERIVED: these vargas are not named in Phal. 3.3)',
  J1: 'Jaimini factor, counted only in the Jaimini column (DERIVED policy)',
  M0: 'Modern method, its own column, never added to the classical tally (DERIVED policy)',
  T: 'Text only: shown for study, never weighed',
  info: 'Data for reading, no polarity',
};

const KENDRA = [1, 4, 7, 10]; const TRIKONA = [1, 5, 9]; const DUSTHANA = [6, 8, 12];
const MOVABLE = (s) => s % 3 === 0; const FIXED = (s) => s % 3 === 1; const DUAL = (s) => s % 3 === 2;
const ord = (n) => `${n}${n === 1 ? 'st' : n === 2 ? 'nd' : n === 3 ? 'rd' : 'th'}`;
const N = (p) => PLANET_NAMES[p];
const list = (ps) => (ps.length ? ps.map(N).join(', ') : 'none');

// ---------- chart helpers ----------
export function signOfHouse(ref, h) { return (ref + h - 1) % 12; }
export function lordOf(sign) { return SIGN_LORDS[sign]; }
export function occupants(c, sign, set = PLANETS) { return set.filter((p) => c.points[p].sign === sign); }
/** Planets casting a full aspect on a sign (BPHS 26: the 7th, and the special aspects of Mars, Jupiter, Saturn). */
export function fullAspecters(c, sign, nodeMode = 'seventh') {
  return PLANETS.filter((p) => c.points[p].sign !== sign && aspectFraction(p, c.points[p].sign, sign, nodeMode) === 1);
}
export const isBenefic = (c, p) => c.points[p].natural?.nature === 'benefic';
export const isMalefic = (c, p) => c.points[p].natural?.nature === 'malefic';

/** Sign-level dignity (for vargas, where degrees inside the varga sign are not used). */
export function signDignity(p, sign) {
  if (!NATURAL_REL[p] || p === 'Ra' || p === 'Ke') return { key: 'na', text: 'node: dignity not assigned (texts differ)' };
  if (exaltSign(p) === sign) return { key: 'exalted', text: 'exalted', score: 1 };
  if (debilSign(p) === sign) return { key: 'debilitated', text: 'debilitated', score: -1 };
  if (ownSigns(p).includes(sign)) return { key: 'own', text: 'own sign', score: 1 };
  const rel = NATURAL_REL[p][SIGN_LORDS[sign]];
  if (rel === 1) return { key: 'friend', text: `friend's sign (${N(SIGN_LORDS[sign])})`, score: 0.5 };
  if (rel === -1) return { key: 'enemy', text: `enemy's sign (${N(SIGN_LORDS[sign])})`, score: -0.5 };
  return { key: 'neutral', text: `neutral sign (${N(SIGN_LORDS[sign])})`, score: 0 };
}

/** Shadbala ratio and the full/half/quarter band (BPHS 24.145–148; cut-offs DERIVED). */
export function strengthBand(strength, p) {
  const r = strength?.planets?.[p]?.ratio;
  if (r === undefined) return { ratio: null, band: null, text: 'no Shadbala (node)' };
  const band = r >= 1 ? 1 : r >= 0.75 ? 0.5 : 0.25;
  return { ratio: r, band, text: `Shadbala ${(r * 100).toFixed(0)}% of required → ${band === 1 ? 'full' : band === 0.5 ? 'half' : 'quarter'} results` };
}

/**
 * Chara karakas (BPHS 32.13–17; Jaimini 1.1.11): the planet with the most degrees in its sign is the
 * Atmakaraka, and so on down. With 8 karakas Rahu joins, its degrees counted backwards (30 − d).
 */
export function charaKarakas(c, scheme = 8) {
  const set = scheme === 8 ? [...SEVEN7, 'Ra'] : SEVEN7;
  const deg = (p) => (p === 'Ra' ? 30 - c.points.Ra.deg : c.points[p].deg);
  const sorted = [...set].sort((a, b) => deg(b) - deg(a));
  const names = scheme === 8 ? ['AK', 'AmK', 'BK', 'MK', 'PiK', 'PK', 'GK', 'DK'] : ['AK', 'AmK', 'BK', 'MK', 'PK', 'GK', 'DK'];
  const out = {};
  names.forEach((n, i) => { out[n] = sorted[i]; });
  return { roles: out, order: sorted.map((p, i) => ({ p, role: names[i], deg: deg(p) })), scheme };
}

/**
 * Arudha of a house (BPHS 29): count from the house to its lord, and as many again from the lord.
 * Exception (on by default): if that falls in the house itself or the 7th from it, take the 10th from it.
 * Scorpio and Aquarius are taken with their classical lords (Mars, Saturn); the co-lord rule is not applied.
 */
export function arudha(c, houseSign, exception = true) {
  const L = lordOf(houseSign); const ls = c.points[L].sign;
  const n = houseFrom(houseSign, ls);
  let a = (ls + n - 1) % 12; let note = `lord ${N(L)} is ${ord(n)} from ${SIGNS[houseSign]}; ${ord(n)} from ${SIGNS[ls]} is ${SIGNS[a]}`;
  if (exception && (a === houseSign || a === (houseSign + 6) % 12)) { const b = (a + 9) % 12; note += ` — falls in the house or the 7th from it, so the 10th from there: ${SIGNS[b]}`; a = b; }
  return { sign: a, note };
}

// ---------- check builder ----------
function check(o) { return { polarity: 0, met: null, weight: 'info', label: 'CLASSICAL', ...o }; }
const sideText = (pol, area) => (pol > 0 ? AREA_META[area].plus : pol < 0 ? AREA_META[area].minus : 'information');

export const AREA_META = {
  career: { name: 'Career and status', house: 10, plus: 'support the career', minus: 'obstruct the career', varga: 10 },
  study: { name: 'Study and learning', house: 5, plus: 'support learning', minus: 'obstruct learning', varga: 24 },
  travel: { name: 'Travel and foreign residence', house: 12, plus: 'point to travel or living abroad', minus: 'point to staying at the birthplace', varga: 4 },
  marriage: { name: 'Marriage and spouse', house: 7, plus: 'support the marriage', minus: 'afflict the marriage', varga: 9 },
};

/** Common pre-checks run before any area (spec COM-02, 03, 08, 09). */
function commonChecks(c, strength) {
  const L1 = lordOf(c.lagnaSign); const p1 = c.points[L1];
  return [
    check({ id: 'COM-02', step: 0, title: `Lagna lord ${N(L1)} in the ${ord(p1.house)} house, ${p1.dignity.label}`,
      rule: 'The Lagna lord produces the results of the bhava it joins.', source: 'Phaladeepika 15.27', weight: 'info',
      detail: `${N(L1)} in ${SIGNS[p1.sign]}; ${strengthBand(strength, L1).text}.` }),
    check({ id: 'COM-03', step: 0, title: `Three reference points: Lagna ${SIGNS[c.lagnaSign]}, Moon ${SIGNS[c.points.Mo.sign]}, Sun ${SIGNS[c.points.Su.sign]}`,
      rule: 'Houses counted from the Moon and the Sun deal with the same subjects as those from the Lagna; judge from all three.', source: 'BPHS (Santhanam) 74.4–9', weight: 'info',
      detail: 'Each area below is read from the Lagna first, then repeated from the Moon where the texts do so.' }),
  ];
}

// ---------- the four areas ----------
function careerChecks(c, strength, ctx) {
  const out = []; const area = 'career';
  const refs = [['Lagna', c.lagnaSign], ['Moon', c.points.Mo.sign], ['Sun', c.points.Su.sign]];
  // Step 1: the 10th lord's strength (gate)
  for (const [rn, ref] of refs.slice(0, 2)) {
    const L = lordOf(signOfHouse(ref, 10)); const sb = strengthBand(strength, L);
    out.push(check({ id: 'CAR-01', step: 1, title: `10th lord from the ${rn}: ${N(L)} — ${sb.text}`, rule: 'A strong 10th lord: karma prospers; a weak one: obstruction and fickleness.', source: 'Saravali 33.2; BPHS (Santhanam) 21.1–3; Jataka Parijata 15.2', weight: 'G', met: sb.ratio >= 1, polarity: sb.ratio >= 1 ? 1 : -1, detail: 'Strong = Shadbala at or above the BPHS 27 minimum (DERIVED reading of "strong").' }));
  }
  // Step 2: the 10th house itself
  for (const [rn, ref] of refs.slice(0, 2)) {
    const s10 = signOfHouse(ref, 10); const occ = occupants(c, s10);
    const ben = occ.filter((p) => isBenefic(c, p)); const mal = occ.filter((p) => isMalefic(c, p));
    out.push(check({ id: 'CAR-03', step: 2, title: `Planets in the 10th from the ${rn} (${SIGNS[s10]}): ${list(occ)}`, rule: 'The planet in the 10th is the source of income; benefics there make the native beneficent, malefics lead to evil deeds.', source: 'Phaladeepika 5.1; Saravali 33.8–13, 33.81; Jataka Parijata 15.53, 15.55–56', weight: 'W1', met: occ.length > 0, polarity: Math.sign(ben.length - mal.length), detail: `benefic: ${list(ben)}; malefic: ${list(mal)}. Saravali 33.66–80 gives a calling for each sign on the 10th (${SIGNS[s10]}).` }));
  }
  const s10 = signOfHouse(c.lagnaSign, 10); const s11 = signOfHouse(c.lagnaSign, 11);
  const malBoth = occupants(c, s10).some((p) => isMalefic(c, p)) && occupants(c, s11).some((p) => isMalefic(c, p));
  out.push(check({ id: 'CAR-04', step: 2, title: `Malefics in both the 10th and the 11th: ${malBoth ? 'yes' : 'no'}`, rule: 'Malefics in both the 10th and 11th: bad deeds.', source: 'BPHS (Santhanam) 21.5', weight: 'W1', met: malBoth, polarity: malBoth ? -1 : 0 }));
  const s10m = signOfHouse(c.points.Mo.sign, 10); const asp = fullAspecters(c, s10m, ctx.nodeMode);
  const benA = asp.filter((p) => isBenefic(c, p));
  out.push(check({ id: 'CAR-05', step: 2, title: `Benefic aspect on the 10th from the Moon: ${list(benA)}`, rule: 'All the good results of the chapter depend on benefic aspect: without it they may not come.', source: 'Saravali 33.63', weight: 'G', met: benA.length > 0, polarity: benA.length ? 1 : -1, detail: `All full aspects on ${SIGNS[s10m]}: ${list(asp)}.` }));
  // Step 3: the 10th lord
  const L10 = lordOf(s10); const p10 = c.points[L10];
  const with10 = occupants(c, p10.sign).filter((p) => p !== L10);
  const benLord = isBenefic(c, L10) || with10.some((p) => isBenefic(c, p));
  out.push(check({ id: 'CAR-06', step: 3, title: `10th lord ${N(L10)} is ${isBenefic(c, L10) ? 'a benefic' : 'a malefic'}; with ${list(with10)}`, rule: 'A benefic 10th lord, or one joined by benefics, gives authority; malefic occupation and aspect with a weak lord, ill repute.', source: 'Jataka Parijata 15.60–61; BPHS (Santhanam) 21.4', weight: 'W1', met: true, polarity: benLord ? 1 : -1 }));
  out.push(check({ id: 'CAR-07', step: 3, title: `10th lord ${N(L10)} in the ${ord(p10.house)} house (${SIGNS[p10.sign]}), ${p10.dignity.label}`, rule: `Read the 10th-lord-in-house verse for the ${ord(p10.house)} house.`, source: `BPHS (Santhanam) 24.${108 + p10.house}`, weight: 'info', detail: `${strengthBand(strength, L10).text}. The verse's result is scaled by strength: full, half or quarter (BPHS 24.145–148).` }));
  const L1 = lordOf(c.lagnaSign); const rel = L1 === L10 ? null : relationship(L1, L10, Object.fromEntries(PLANETS.map((p) => [p, c.points[p].sign])));
  out.push(check({ id: 'CAR-09', step: 3, title: L1 === L10 ? `The Lagna lord also rules the 10th (${N(L1)})` : `Lagna lord ${N(L1)} and 10th lord ${N(L10)}: ${rel.name}`, rule: 'Judge the profession finally from the relation between the Lagna lord and the 10th lord.', source: 'BPHS (Santhanam) 21.22', weight: 'W1', met: true, polarity: L1 === L10 ? 1 : Math.sign(rel.compound), detail: rel ? `${rel.why} Polarity from the compound relation is a DERIVED reading of the verse.` : '' }));
  // Step 4: karakas
  out.push(check({ id: 'CAR-14', step: 4, title: 'Karakas of the 10th', rule: 'Mercury (BPHS) — or the Sun, Mercury, Jupiter and Saturn (Phaladeepika, Jataka Parijata). Both lists are shown.', source: 'BPHS (Santhanam) 32.34; Phaladeepika 15.17; Jataka Parijata 15.1', weight: 'info', detail: ['Su', 'Me', 'Ju', 'Sa'].map((p) => `${N(p)}: ${c.points[p].dignity.label}, ${strengthBand(strength, p).text}`).join('; ') }));
  // Step 5: navamsa — the profession planet (three references)
  const prof = refs.map(([rn, ref]) => {
    const L = lordOf(signOfHouse(ref, 10)); const nav = c.points[L].vargas[9].sign; const P = lordOf(nav);
    return { rn, L, nav, P, sb: strengthBand(strength, P) };
  });
  ctx.professionPlanets = [...new Set(prof.map((x) => x.P))];
  out.push(check({ id: 'CAR-10', step: 5, title: `Profession planet (lord of the 10th lord's navamsa sign): ${prof.map((x) => `${x.rn} → ${N(x.P)}`).join(' · ')}`, rule: 'The nature of the profession is that of the lord of the navamsa occupied by the 10th lord, reckoned from the Lagna, the Moon and the Sun; the strongest of the three prevails.', source: 'Phaladeepika 5.1–8; BPHS (Santhanam) 21.1–2; Jataka Parijata 15 (≈43–46)', weight: 'W½', met: true, polarity: 0, detail: prof.map((x) => `From the ${x.rn}: 10th lord ${N(x.L)} is in ${SIGNS[x.nav]} navamsa → ${N(x.P)} (${x.sb.text})`).join('. ') + '. Phaladeepika 5.2–8 lists the callings of each planet.' }));
  const best = [...prof].sort((a, b) => (b.sb.ratio ?? 0) - (a.sb.ratio ?? 0))[0];
  out.push(check({ id: 'CAR-11', step: 5, title: `Strength of the profession planet ${N(best.P)}: ${best.sb.text}`, rule: 'A strong profession planet: income without much exertion; a weak one: little.', source: 'Phaladeepika 5.9', weight: 'G', met: best.sb.ratio >= 1, polarity: best.sb.ratio >= 1 ? 1 : -1 }));
  // Step 6: other vargas
  const d10 = signDignity(L10, p10.vargas[10].sign);
  out.push(check({ id: 'CAR-15', step: 6, title: `10th lord ${N(L10)} in D10: ${SIGNS[p10.vargas[10].sign]}, ${d10.text}`, rule: 'Power and position are seen from the Dasamsa.', source: 'BPHS (Santhanam) 7.1–8', weight: 'W¼', met: true, polarity: Math.sign(d10.score || 0) }));
  // Step 7: Jaimini
  const ck = ctx.karakas; const AmK = ck.roles.AmK; const AK = ck.roles.AK;
  const amkLinked = c.points[AmK].sign === p10.sign || aspectFraction(AmK, c.points[AmK].sign, p10.sign) === 1 || AmK === L10;
  out.push(check({ id: 'CAR-18', step: 7, title: `Amatyakaraka ${N(AmK)}${amkLinked ? ' joins or aspects the 10th lord' : ' is not linked with the 10th lord'}`, rule: 'The Amatyakaraka joined with or aspecting the 10th lord (or its dispositor) gives royal association or office.', source: 'BPHS (Santhanam) 40.1–5', weight: 'J1', met: amkLinked, polarity: amkLinked ? 1 : 0, detail: `Chara karakas (${ck.scheme}-karaka scheme): ${ck.order.map((x) => `${x.role} ${N(x.p)}`).join(', ')}.` }));
  const KK = c.points[AK].vargas[9].sign; const s10kk = (KK + 9) % 12; const occKK = occupants(c, s10kk);
  out.push(check({ id: 'CAR-20', step: 7, title: `10th from the Karakamsa (${SIGNS[KK]} → ${SIGNS[s10kk]}): ${list(occKK)}`, rule: 'Benefics in the 10th from the Karakamsa: steady riches; malefics: harm to the profession.', source: 'Jaimini Sutras 1.2.39–41 (B. Suryanarain Rao); BPHS (Santhanam) 33.57–60', weight: 'J1', met: occKK.length > 0, polarity: Math.sign(occKK.filter((p) => isBenefic(c, p)).length - occKK.filter((p) => isMalefic(c, p)).length), detail: `Karakamsa = navamsa sign of the Atmakaraka ${N(AK)}. Houses from it are counted in the rasi chart here (the usual reading; DERIVED).` }));
  // Modern
  const d10L = c.points.As.vargas[10].sign; const L10d = lordOf((d10L + 9) % 12); const dd = signDignity(L10d, c.points[L10d].vargas[10].sign);
  out.push(check({ id: 'CAR-M1', step: 8, title: `D10 read as its own chart: D10 Lagna ${SIGNS[d10L]}, its 10th lord ${N(L10d)} is ${dd.text}`, rule: 'D10 as the career chart.', source: 'P.V.R. Narasimha Rao, Vedic Astrology: An Integrated Approach §6.5, §9.3', label: 'MODERN: PVR', weight: 'M0', met: true, polarity: Math.sign(dd.score || 0), detail: 'No classical verse lets a varga override the D1 judgement.' }));
  return out;
}

function studyChecks(c, strength, ctx) {
  const out = []; const ref = c.lagnaSign; const H = (h) => signOfHouse(ref, h);
  const L1 = lordOf(ref); const L2 = lordOf(H(2)); const L4 = lordOf(H(4)); const L5 = lordOf(H(5));
  // Step 1: which houses (texts disagree)
  out.push(check({ id: 'EDU-00', step: 1, title: 'Houses of learning: the 2nd, 4th and 5th (and the 9th)', rule: 'The 2nd is "Vidya" by name (Phal. 1.10, JP 11.49); the 4th is "acquisition of learning" (JP 12.59, Uttara Kalamrita 5) but not in BPHS 11.5; the 5th is intelligence in every text (BPHS 11.6, Phal. 1.12, JP 13.1); the 9th only through its lord\'s dasha. No text ranks them.', source: 'Phaladeepika 1.10–12; Jataka Parijata 11.49, 12.59, 13.1; BPHS (Santhanam) 11.5–6', weight: 'info' }));
  const e1 = c.points.Me.house === 1 || c.points[L2].house === 1 || c.points[L1].house === 2;
  out.push(check({ id: 'EDU-01', step: 2, title: `Mercury or the 2nd lord in the Lagna, or the Lagna lord in the 2nd: ${e1 ? 'yes' : 'no'}`, rule: 'Famous for learning (if the bhava is strong and free of malefic aspect).', source: 'Jataka Parijata 11.21; BPHS 11.2', weight: 'W1', met: e1, polarity: e1 ? 1 : 0 }));
  const o2 = occupants(c, H(2));
  out.push(check({ id: 'EDU-02', step: 2, title: `Planets in the 2nd (${SIGNS[H(2)]}): ${list(o2)}`, rule: 'The planet joining the 2nd lord shows the type of learning (Jupiter scripture, Mercury politics …); malefics in the 2nd make one unlearned.', source: 'Phaladeepika 1.10, 16.5–6; Jataka Parijata 11.49', weight: 'W1', met: o2.length > 0, polarity: Math.sign(o2.filter((p) => isBenefic(c, p)).length - o2.filter((p) => isMalefic(c, p)).length), detail: `The 2nd lord ${N(L2)} is joined by ${list(occupants(c, c.points[L2].sign).filter((p) => p !== L2))}.` }));
  const b4 = c.points[L4].sign === H(4) || fullAspecters(c, H(4), ctx.nodeMode).some((p) => isBenefic(c, p));
  const w4 = DUSTHANA.includes(c.points[L4].house) || occupants(c, c.points[L4].sign).some((p) => p !== L4 && isMalefic(c, p));
  out.push(check({ id: 'EDU-03', step: 2, title: `4th house: ${b4 ? 'occupied by its lord or aspected by a benefic' : 'not occupied by its lord nor aspected by a benefic'}; 4th lord ${N(L4)} ${w4 ? 'in a dusthana or with a malefic' : 'free of dusthana and malefic company'}`, rule: 'The 4th occupied by its lord or aspected by benefics: amiable for learning; the 4th lord in a dusthana or with a malefic: devoid of learning.', source: 'Jataka Parijata 12.59–60', weight: 'W1', met: b4 || w4, polarity: (b4 ? 1 : 0) - (w4 ? 1 : 0) }));
  const o5 = occupants(c, H(5)); const a5 = fullAspecters(c, H(5), ctx.nodeMode);
  const good5 = [...o5, ...a5].some((p) => ['Ju', 'Me', 'Ve'].includes(p)) && strengthBand(strength, L5).ratio >= 1;
  const bad5 = o5.some((p) => isMalefic(c, p)) && strengthBand(strength, L5).ratio < 1;
  out.push(check({ id: 'EDU-05', step: 2, title: `5th house (${SIGNS[H(5)]}): in it ${list(o5)}; aspected by ${list(a5)}; 5th lord ${N(L5)} ${strengthBand(strength, L5).text}`, rule: 'Jupiter, Mercury or Venus in or aspecting the 5th with a strong 5th lord: learning and favour; a malefic there with a weak lord: void of learning.', source: 'Jataka Parijata 13.3; Phaladeepika 16.15', weight: 'W1', met: good5 || bad5, polarity: good5 ? 1 : bad5 ? -1 : 0 }));
  // Step 3: lords
  const h4 = c.points[L4].house;
  out.push(check({ id: 'EDU-04', step: 3, title: `4th lord ${N(L4)} in the ${ord(h4)} house`, rule: 'The 4th lord in the 1st, 4th or 7th: learned.', source: 'BPHS (Santhanam) 24.37, 24.40, 24.43', weight: 'W1', met: [1, 4, 7].includes(h4), polarity: [1, 4, 7].includes(h4) ? 1 : 0, detail: strengthBand(strength, L4).text }));
  out.push(check({ id: 'EDU-06', step: 3, title: `5th lord ${N(L5)} in the ${ord(c.points[L5].house)} house, ${c.points[L5].dignity.label}`, rule: `Read the 5th-lord-in-house verse for the ${ord(c.points[L5].house)} house.`, source: `BPHS (Santhanam) 24.${48 + c.points[L5].house}`, weight: 'info', detail: strengthBand(strength, L5).text }));
  // Step 4: karakas — two counts, never blended (JP 12.60–61)
  const trio = [L4, 'Ju', 'Me'];
  const bad = trio.filter((p) => [3, 6, 8, 12].includes(c.points[p].house) || /Debilitated/.test(c.points[p].dignity.label) || signDignity(p, c.points[p].sign).key === 'enemy');
  const good = trio.filter((p) => /Exalted|Own|Moolatrikona/.test(c.points[p].dignity.label) || KENDRA.includes(c.points[p].house) || TRIKONA.includes(c.points[p].house));
  out.push(check({ id: 'EDU-07', step: 4, title: `4th lord, Jupiter, Mercury: ${good.length} well placed, ${bad.length} afflicted`, rule: 'Count them in 3/6/8/12, debilitated or in an enemy sign, against exalted, own, kendra or trikona — two counts, never blended.', source: 'Jataka Parijata 12.60–61', weight: 'W1', met: true, polarity: Math.sign(good.length - bad.length), detail: `well placed: ${list(good)}; afflicted: ${list(bad)}. Mercury and Jupiter are the karakas of learning (BPHS 3.12–13; Saravali 4.1–2).` }));
  // The yoga list holds every yoga with its test result: only a formed (present) one counts.
  const sarY = (ctx.yogas || []).find((y) => y.id === 'saraswati'); const sar = !!sarY?.present; const sarX = !!sarY?.cancelled;
  out.push(check({ id: 'EDU-08', step: 4, title: `Saraswati yoga: ${sar ? (sarX ? 'formed, but a cancelling condition is met' : 'present') : 'not formed'} (see the Yogas tab for its conditions)`, rule: 'Venus, Jupiter and Mercury in kendras, trikonas or the 2nd, Jupiter strong.', source: 'Phaladeepika 6.26–27', weight: 'W1', met: sar && !sarX, polarity: sar && !sarX ? 1 : 0 }));
  // Step 6: D24
  const d24 = [L4, L5, 'Me', 'Ju'].map((p) => ({ p, d: signDignity(p, c.points[p].vargas[24].sign) }));
  out.push(check({ id: 'EDU-10', step: 6, title: `D24 dignity: ${d24.map((x) => `${N(x.p)} ${x.d.text}`).join('; ')}`, rule: 'Learning is seen from the Chaturvimshamsa.', source: 'BPHS (Santhanam) 6.22–23, 7.1–8', weight: 'W¼d', met: true, polarity: Math.sign(d24.reduce((s, x) => s + (x.d.score || 0), 0)), detail: 'D24 built the conventional way; PVR (2012) argues even signs should count backwards from Cancer — not yet offered here.' }));
  // Step 7: Jaimini
  const AK = ctx.karakas.roles.AK; const KK = c.points[AK].vargas[9].sign;
  out.push(check({ id: 'EDU-11', step: 7, title: `Karakamsa ${SIGNS[KK]}: planets in it ${list(occupants(c, KK))}; in the 5th from it ${list(occupants(c, (KK + 4) % 12))}`, rule: 'Planets in the Karakamsa and the 5th (also 2nd, 3rd) from it name the subject of learning; Jupiter\'s involvement adds traditional grounding.', source: 'BPHS (Santhanam) 33.85–92; Jaimini Sutras 1.2.102–117', weight: 'J1', met: true, polarity: 0 }));
  out.push(check({ id: 'EDU-M2', step: 8, title: 'D24 read as its own chart (houses 4, 5, 9; A4, A5)', rule: 'D24 as the education chart; occupant > aspect > lord.', source: 'P.V.R. Narasimha Rao', label: 'MODERN: PVR', weight: 'M0', met: null, polarity: 0, detail: 'Open the Divisional charts tab, D24.' }));
  return out;
}

function travelChecks(c, strength, ctx) {
  const out = []; const ref = c.lagnaSign; const H = (h) => signOfHouse(ref, h);
  const L1 = lordOf(ref); const s1 = c.points[L1].sign;
  // Step 1: the Lagna lord
  const q = SIGN_QUALITY[s1 % 3]; const own = ownSigns(L1).includes(s1);
  out.push(check({ id: 'TRV-01', step: 1, title: `Lagna lord ${N(L1)} in ${SIGNS[s1]} (${q.toLowerCase()}${own ? ', own sign' : ''})`, rule: 'Lagna lord in its own sign: at the native place; in a movable sign: always on his legs; in a fixed sign: stationary.', source: 'Phaladeepika 16.3', weight: 'W1', met: true, polarity: own ? -1 : MOVABLE(s1) ? 1 : FIXED(s1) ? -1 : 0 }));
  const s12 = (s1 + 11) % 12; const V = lordOf(s12); const rel = NATURAL_REL[L1]?.[V];
  const vWeak = rel === -1 || /Debilitated/.test(c.points[V].dignity.label) || (strengthBand(strength, V).ratio ?? 1) < 1;
  const veAsp = c.points.Ve.sign !== s12 && aspectFraction('Ve', c.points.Ve.sign, s12) === 1;
  const dignOcc = occupants(c, s12).filter((p) => /Exalted|Own|Moolatrikona/.test(c.points[p].dignity.label));
  out.push(check({ id: 'TRV-02', step: 1, title: `12th from the Lagna lord's sign: ${SIGNS[s12]}, its lord ${N(V)} (${rel === 1 ? 'friend' : rel === -1 ? 'enemy' : 'neutral'} of ${N(L1)}, ${strengthBand(strength, V).text})`, rule: 'If the lord of the 12th from the Lagna lord\'s sign is its enemy, debilitated or weak, the native goes abroad; Venus aspecting that 12th makes the stay permanent; a dignified planet in it keeps him at the birthplace.', source: 'Jataka Parijata 11.22–24', weight: 'W1', met: vWeak || dignOcc.length > 0, polarity: dignOcc.length ? -1 : vWeak ? 1 : 0, detail: `Venus aspects it: ${veAsp ? 'yes' : 'no'}; dignified occupants: ${list(dignOcc)}. Friendship is the natural table (setting: natural; UNVERIFIED which one the verse means).` }));
  const movL = MOVABLE(ref) && MOVABLE(s1); const fixL = FIXED(ref) && FIXED(s1);
  out.push(check({ id: 'TRV-03', step: 1, title: `Lagna ${SIGNS[ref]} and its lord's sign ${SIGNS[s1]}: ${movL ? 'both movable' : fixL ? 'both fixed' : 'mixed'}`, rule: 'A movable Lagna whose lord is in a movable sign (aspected from movable signs): fortune in foreign lands; fixed signs: in one\'s own country.', source: 'Jataka Parijata 11.25', weight: 'W1', met: movL || fixL, polarity: movL ? 1 : fixL ? -1 : 0, detail: 'The aspect from movable signs is not yet tested here.' }));
  const rajju = SEVEN7.every((p) => MOVABLE(c.points[p].sign));
  out.push(check({ id: 'TRV-04', step: 1, title: `Rajju yoga (all seven planets in movable signs): ${rajju ? 'formed' : 'not formed'}`, rule: 'Rajju: fond of travel, earns in foreign countries.', source: 'BPHS (Santhanam) 35.7, 35.18; Saravali 21.18, 21.43', weight: 'W1', met: rajju, polarity: rajju ? 1 : 0 }));
  // Step 2: the 12th and the travel houses
  const L12 = lordOf(H(12)); const with12 = [...occupants(c, H(12)), ...occupants(c, c.points[L12].sign).filter((p) => p !== L12)];
  const m12 = with12.filter((p) => isMalefic(c, p)).length; const b12 = with12.filter((p) => isBenefic(c, p)).length;
  out.push(check({ id: 'TRV-05', step: 2, title: `12th (${SIGNS[H(12)]}) and its lord ${N(L12)}: with malefics ${m12}, with benefics ${b12}`, rule: 'The 12th and its lord with malefics: wanders from country to country; with benefics: stays in his own country.', source: 'BPHS (Santhanam) 23.11–12', weight: 'W1', met: m12 + b12 > 0, polarity: Math.sign(m12 - b12), detail: `planets: ${list(with12)}` }));
  out.push(check({ id: 'TRV-06', step: 2, title: `3rd ${list(occupants(c, H(3)))} · 7th ${list(occupants(c, H(7)))} · 9th ${list(occupants(c, H(9)))} · 12th ${list(occupants(c, H(12)))}`, rule: 'The texts give travel to different houses: BPHS journeys 3rd, travel 7th, shrines 9th; Jataka Parijata any journey 7th, far-off wandering 12th; Uttara Kalamrita spreads it over 3, 4, 7, 9, 12.', source: 'BPHS 11.4, 11.8, 11.10; Jataka Parijata 13.1, 14.1; Uttara Kalamrita 5', weight: 'info' }));
  // Step 3: other lords
  const L10 = lordOf(H(10)); const dury = DUSTHANA.includes(c.points[L10].house);
  out.push(check({ id: 'TRV-08', step: 3, title: `10th lord ${N(L10)} in the ${ord(c.points[L10].house)}${dury ? ' — Duryoga' : ''}`, rule: 'The 10th lord in the 6th, 8th or 12th (Duryoga): constantly absent from home, living abroad.', source: 'Phaladeepika 6.57, 6.67', weight: 'W1', met: dury, polarity: dury ? 1 : 0 }));
  const L6 = lordOf(H(6)); const L11 = lordOf(H(11));
  const t10 = [2, 10].includes(c.points[L6].house) || [6, 12].includes(c.points[L11].house);
  out.push(check({ id: 'TRV-10', step: 3, title: `6th lord ${N(L6)} in the ${ord(c.points[L6].house)}; 11th lord ${N(L11)} in the ${ord(c.points[L11].house)}`, rule: 'The 6th lord in the 2nd or 10th, or the 11th lord in the 6th or 12th: dealings in alien countries or with foreigners.', source: 'BPHS (Santhanam) 24.62, 24.70, 24.126, 24.132', weight: 'W1', met: t10, polarity: t10 ? 1 : 0 }));
  const ke4 = c.points.Ke.house === 4; const sa2 = c.points.Sa.house === 2;
  out.push(check({ id: 'TRV-11', step: 4, title: `Ketu in the 4th: ${ke4 ? 'yes' : 'no'}; Saturn in the 2nd: ${sa2 ? 'yes' : 'no'}`, rule: 'Ketu in the 4th: leaves the native country; Saturn in the 2nd: later lives abroad.', source: 'Phaladeepika 8.29, 8.21', weight: 'W1', met: ke4 || sa2, polarity: ke4 || sa2 ? 1 : 0 }));
  out.push(check({ id: 'TRV-12', step: 4, title: `Karakas: Rahu ${c.points.Ra.house}th house, Mars ${c.points.Ma.dignity.label}, Moon ${c.points.Mo.dignity.label}`, rule: 'Rahu: going abroad, staying outside; Mars: going to a foreign country; Moon: going to distant places.', source: 'Uttara Kalamrita 5', weight: 'info' }));
  // Jaimini (display only)
  const AK = ctx.karakas.roles.AK; const KK = c.points[AK].vargas[9].sign;
  out.push(check({ id: 'TRV-13', step: 7, title: `12th from the Karakamsa: ${SIGNS[(KK + 11) % 12]}, planets ${list(occupants(c, (KK + 11) % 12))}`, rule: 'BPHS reads the 12th from the Karakamsa for expenses, moksha and worship — not travel. "12th from Karakamsa = foreign" is modern.', source: 'BPHS (Santhanam) 33.63–74', weight: 'info' }));
  // Modern
  const d4L = c.points.As.vargas[4].sign; const raD4 = houseFrom(d4L, c.points.Ra.vargas[4].sign);
  out.push(check({ id: 'TRV-M1', step: 8, title: `D4: Rahu in the ${ord(raD4)} from the D4 Lagna`, rule: 'Rahu in the 9th or 12th of D4, and 12th-lord links: residence abroad.', source: 'P.V.R. Narasimha Rao; Sanjay Rath', label: 'MODERN: PVR / Rath', weight: 'M0', met: [9, 12].includes(raD4), polarity: [9, 12].includes(raD4) ? 1 : 0 }));
  const water = [3, 7, 11]; const w = [H(9), H(12)].filter((s) => water.includes(s));
  out.push(check({ id: 'TRV-M4', step: 8, title: `Water sign on the 9th or 12th: ${w.length ? w.map((s) => SIGNS[s]).join(', ') : 'no'}`, rule: 'Water signs on the 9th or 12th: overseas travel.', source: 'B.V. Raman (no classical verse found)', label: 'MODERN: Raman / UNVERIFIED', weight: 'M0', met: w.length > 0, polarity: w.length ? 1 : 0 }));
  return out;
}

function marriageChecks(c, strength, ctx) {
  const out = []; const ref = c.lagnaSign; const H = (h) => signOfHouse(ref, h);
  const s7 = H(7); const L7 = lordOf(s7); const p7 = c.points[L7];
  // Step 2: the 7th house
  const o7 = occupants(c, s7); const a7 = fullAspecters(c, s7, ctx.nodeMode);
  out.push(check({ id: 'MAR-03', step: 2, title: `Planets in the 7th (${SIGNS[s7]}): ${list(o7)}`, rule: 'Each planet in the 7th describes the partner (verse by verse); a malefic owning the 7th does good there.', source: 'BPHS (Santhanam) 18.3, 18.7–13; Jataka Parijata 14.1, 14.11–15; Phaladeepika 10.3, 10.6', weight: 'W1', met: o7.length > 0, polarity: Math.sign(o7.filter((p) => isBenefic(c, p) || lordOf(s7) === p).length - o7.filter((p) => isMalefic(c, p) && lordOf(s7) !== p).length) }));
  for (const [h, nm] of [[7, '7th'], [2, '2nd']]) {
    const s = H(h); const malA = fullAspecters(c, s, ctx.nodeMode).filter((p) => isMalefic(c, p)); const benA = fullAspecters(c, s, ctx.nodeMode).filter((p) => isBenefic(c, p));
    out.push(check({ id: 'MAR-04', step: 2, title: `Aspects on the ${nm} (${SIGNS[s]}): malefic ${list(malA)}; benefic ${list(benA)}`, rule: 'A malefic aspect on the 7th (and the 2nd, the 8th from the 7th) is worse than occupation — "invariably".', source: 'Phaladeepika 10.1, 10.4, 10.7', weight: 'W1', met: malA.length + benA.length > 0, polarity: Math.sign(benA.length - malA.length) }));
  }
  // Step 3: the 7th lord
  const dg = signDignity(L7, p7.sign);
  out.push(check({ id: 'MAR-02', step: 3, title: `7th lord ${N(L7)} in the ${ord(p7.house)} (${SIGNS[p7.sign]}), ${p7.dignity.label}`, rule: 'The 7th lord exalted, in its own or a friend\'s sign, in a kendra or trikona: happiness from the spouse; in the 6th, 8th or 12th, debilitated or combust: affliction.', source: 'BPHS (Santhanam) 18.1–6, 18.14–15; Jataka Parijata 14.2, 14.21–24; Phaladeepika 10.4, 10.15', weight: 'W1', met: true, polarity: Math.sign((dg.score || 0) + (KENDRA.includes(p7.house) || TRIKONA.includes(p7.house) ? 1 : 0) - (DUSTHANA.includes(p7.house) ? 1 : 0) - (combustion(L7, c.points)?.combust ? 1 : 0)), detail: `${strengthBand(strength, L7).text}. ${combustion(L7, c.points)?.why || ''} Scaled by strength (BPHS 24.145–148).` }));
  const from7 = [2, 7, 11].map((n) => (p7.sign + n - 1) % 12); const ben7 = from7.flatMap((s) => occupants(c, s)).filter((p) => isBenefic(c, p));
  out.push(check({ id: 'MAR-07', step: 3, title: `Benefics in the 2nd, 7th, 11th from the 7th lord: ${list(ben7)}`, rule: 'Benefics in the 2nd, 7th and 11th from the 7th lord: the spouse is happy, with children.', source: 'Phaladeepika 10.10', weight: 'W1', met: ben7.length > 0, polarity: ben7.length ? 1 : 0 }));
  // Step 4: Venus
  const ve = c.points.Ve; const veWith = occupants(c, ve.sign).filter((p) => p !== 'Ve' && isMalefic(c, p));
  const kart = occupants(c, (ve.sign + 11) % 12).some((p) => isMalefic(c, p)) && occupants(c, (ve.sign + 1) % 12).some((p) => isMalefic(c, p));
  const m4812 = [4, 8, 12].flatMap((n) => occupants(c, (ve.sign + n - 1) % 12)).filter((p) => isMalefic(c, p));
  out.push(check({ id: 'MAR-06', step: 4, title: `Venus in ${SIGNS[ve.sign]} (${ve.dignity.label}); with malefics: ${list(veWith)}; hemmed: ${kart ? 'yes' : 'no'}; malefics 4/8/12 from Venus: ${list(m4812)}`, rule: 'Venus is the karaka of marriage: read it as a Lagna. Malefic company, hemming between malefics, or malefics in the 4th, 8th or 12th from it afflict the marriage.', source: 'BPHS (Santhanam) 18.3, 18.10–13, 32.22; Phaladeepika 10.1, 10.4', weight: 'W1', met: true, polarity: Math.sign((signDignity('Ve', ve.sign).score || 0) - veWith.length - (kart ? 1 : 0) - (m4812.length ? 1 : 0)), detail: strengthBand(strength, 'Ve').text }));
  // Step 5: navamsa qualifiers
  const n7 = signDignity(L7, p7.vargas[9].sign); const nVe = signDignity('Ve', ve.vargas[9].sign);
  out.push(check({ id: 'MAR-08', step: 5, title: `Navamsa: 7th lord ${N(L7)} ${n7.text}${p7.vargottama ? ' (vargottama)' : ''}; Venus ${nVe.text}${ve.vargottama ? ' (vargottama)' : ''}`, rule: 'The navamsa qualifies the D1 marriage rules — D1 and D9 are mixed "by strength"; no verse lets D9 override D1.', source: 'BPHS (Santhanam) 18.19–21, 18.31–32, 80.22–25; Jataka Parijata 14.7–8, 14.24', weight: 'W½', met: true, polarity: Math.sign((n7.score || 0) + (nVe.score || 0) + (p7.vargottama ? 0.5 : 0) + (ve.vargottama ? 0.5 : 0)) }));
  // Step 7: Jaimini
  const ul = arudha(c, H(12), true); const onUL = occupants(c, ul.sign);
  const malUL = onUL.filter((p) => (p === 'Su' ? /Debilitated/.test(c.points.Su.dignity.label) || signDignity('Su', ul.sign).key === 'enemy' : isMalefic(c, p)));
  const benUL = onUL.filter((p) => isBenefic(c, p));
  out.push(check({ id: 'MAR-10', step: 7, title: `Upapada (arudha of the 12th): ${SIGNS[ul.sign]}; planets on it: ${list(onUL)}`, rule: 'Benefics on the Upapada: happiness in marriage; malefics: renunciation (the Sun counts as malefic only if debilitated or in an enemy\'s sign).', source: 'BPHS (Santhanam) 30.1–6; Jaimini Sutras 1.4.1–4', weight: 'J1', met: onUL.length > 0, polarity: Math.sign(benUL.length - malUL.length), detail: `${ul.note}. Base house: the 12th (other readings use the 2nd for even Lagnas, or the 7th — not yet offered).` }));
  const ul2 = (ul.sign + 1) % 12; const o2 = occupants(c, ul2);
  out.push(check({ id: 'MAR-11', step: 7, title: `2nd from the Upapada (${SIGNS[ul2]}): ${list(o2)}`, rule: 'Benefics in the 2nd from the Upapada: continuance of the marriage; malefics: its break (BPHS and the Jaimini Sutras differ when the 2nd holds its own lord).', source: 'BPHS (Santhanam) 30.7–16; Jaimini Sutras 1.4.2–12', weight: 'J1', met: o2.length > 0, polarity: Math.sign(o2.filter((p) => isBenefic(c, p)).length - o2.filter((p) => isMalefic(c, p)).length) }));
  const DK = ctx.karakas.roles.DK;
  out.push(check({ id: 'MAR-13', step: 7, title: `Darakaraka: ${N(DK)} in ${SIGNS[c.points[DK].sign]} (${c.points[DK].dignity.label})`, rule: 'The Darakaraka (lowest degrees) signifies the spouse. Seven or eight karakas changes which planet it is.', source: 'BPHS (Santhanam) 32.13–17; Jaimini Sutras 1.1.11', weight: 'J1', met: true, polarity: 0, detail: `${ctx.karakas.scheme}-karaka scheme.` }));
  // Text only
  const ma = c.points.Ma.house; const kuja = [12, 4, 7, 8].includes(ma);
  const benOnMa = [...occupants(c, c.points.Ma.sign).filter((p) => p !== 'Ma'), ...fullAspecters(c, c.points.Ma.sign)].filter((p) => isBenefic(c, p));
  out.push(check({ id: 'MAR-14', step: 7, title: `Mars in the ${ord(ma)} from the Lagna${kuja ? `; benefic aspect or company: ${list(benOnMa)}` : ''}`, rule: 'Mars in the 12th, 4th, 7th or 8th without benefic aspect or conjunction is an affliction to marriage; if both partners have it, it ceases. The 1st and 2nd houses, counting from the Moon and Venus, and most "cancellations" are later additions with no traced verse.', source: 'BPHS (Santhanam) 80.47–49', weight: 'T', met: kuja && !benOnMa.length, polarity: 0 }));
  const d9L = c.points.As.vargas[9].sign; const L7d = lordOf((d9L + 6) % 12); const dd = signDignity(L7d, c.points[L7d].vargas[9].sign);
  out.push(check({ id: 'MAR-M1', step: 8, title: `D9 read as its own chart: D9 Lagna ${SIGNS[d9L]}, its 7th lord ${N(L7d)} is ${dd.text}`, rule: 'The navamsa as the "chart of marriage".', source: 'P.V.R. Narasimha Rao', label: 'MODERN: PVR', weight: 'M0', met: true, polarity: Math.sign(dd.score || 0) }));
  return out;
}

export const STEPS = ['Before any area', 'The area\'s anchor', 'The house itself', 'Its lord', 'Karakas', 'Navamsa', 'Other vargas', 'Jaimini supports', 'Modern methods (own column)'];

/** Tally by column: classical (Parashari) weights, Jaimini, modern. Never a verdict: the sums are shown with their formula. */
export function tally(checks) {
  const cols = { classical: { plus: 0, minus: 0, items: [] }, jaimini: { plus: 0, minus: 0, items: [] }, modern: { plus: 0, minus: 0, items: [] } };
  const gates = [];
  for (const k of checks) {
    if (k.weight === 'G') { gates.push(k); continue; }
    const w = WEIGHT[k.weight]; if (!w || !k.polarity) continue;
    const col = k.weight === 'J1' ? cols.jaimini : k.weight === 'M0' ? cols.modern : cols.classical;
    const v = k.weight === 'M0' ? 1 : w;
    if (k.polarity > 0) col.plus += v; else col.minus += v;
    col.items.push(`${k.polarity > 0 ? '+' : '−'}${v} ${k.id}`);
  }
  return { cols, gates };
}

/** Planets whose periods time each area (spec TIM-04, 05, 07; travel uses period flags, TIM-06). */
export function periodPlanets(c, area, ctx) {
  const ref = c.lagnaSign; const L = (h) => lordOf(signOfHouse(ref, h));
  const add = (m, p, why) => { if (!m.has(p)) m.set(p, []); m.get(p).push(why); };
  const m = new Map();
  if (area === 'career') {
    add(m, L(10), '10th lord (Phal. 20.11, 20.19; BPHS 48)');
    occupants(c, signOfHouse(ref, 10)).forEach((p) => add(m, p, 'in the 10th (Phal. 5.1 with 20.21; DERIVED)'));
    (ctx.professionPlanets || []).forEach((p) => add(m, p, 'profession planet (Phal. 5.1 with 20.21; DERIVED)'));
    add(m, ctx.karakas.roles.AmK, 'Amatyakaraka (BPHS 40, Jaimini)');
  } else if (area === 'study') {
    add(m, L(5), '5th lord (BPHS 48.2–8)'); add(m, L(9), '9th lord (BPHS 48.2–8)');
    add(m, 'Me', 'Mercury: learning at the start of its dasha (BPHS 47)'); add(m, 'Ju', 'Jupiter: with Mercury, learning (Uttara Kalamrita)');
  } else if (area === 'travel') {
    add(m, L(12), '12th lord (house of foreign residence, JP 11.22; period use DERIVED)');
    add(m, 'Ra', 'Rahu: going abroad (Uttara Kalamrita 5); dignified Rahu periods, foreign gain (BPHS 47)');
    add(m, 'Ke', 'Ketu: absence from one\'s country (Phal. 19.17)');
    if (DUSTHANA.includes(c.points[L(10)].house) || (ctx.strength && strengthBand(ctx.strength, L(10)).ratio < 1)) add(m, L(10), 'weak 10th lord: absence from home (Phal. 20.19)');
  } else if (area === 'marriage') {
    const L7 = L(7); add(m, L7, '7th lord (Phal. 10.13; JP 14.28)'); add(m, 'Ve', 'Venus (Phal. 10.13; JP 14.28)');
    add(m, lordOf(c.points[L7].sign), 'lord of the sign holding the 7th lord (Phal. 10.13)');
    add(m, lordOf(c.points[L7].vargas[9].sign), 'lord of the 7th lord\'s navamsa sign (Phal. 10.13)');
    occupants(c, signOfHouse(ref, 7)).forEach((p) => add(m, p, 'in the 7th (Raman\'s planet set; MODERN)'));
  }
  return [...m.entries()].map(([p, why]) => ({ p, why }));
}

/**
 * Dasha support across the life for one area (Raman's grading, MODERN: B.V. Raman, How to Judge a
 * Horoscope): MD and AD lords both in the set → 3 "par excellence"; AD only → 2 "limited"; MD only → 1
 * "very small"; neither → 0. Travel adds the classical period flag: the AD lord in the 6th, 8th or
 * 12th from the MD lord (BPHS 52–60 list foreign journeys among those results).
 */
export function dashaSupport(c, area, set) {
  const S = new Set(set.map((x) => x.p)); const out = [];
  for (const md of c.dasha.periods) for (const ad of md.antar) {
    let g = (S.has(md.lord) ? 1 : 0) + (S.has(ad.lord) ? 2 : 0);
    let flag = '';
    if (area === 'travel' && md.lord !== ad.lord) {
      const n = houseFrom(c.points[md.lord].sign, c.points[ad.lord].sign);
      if ([6, 8, 12].includes(n)) { flag = `AD lord ${ord(n)} from MD lord (BPHS 52–60)`; g = Math.max(g, 2); }
    }
    out.push({ md: md.lord, ad: ad.lord, start: ad.start, end: ad.end, grade: g, flag });
  }
  return out;
}

/**
 * Double transit (MODERN: K.N. Rao, popular formulation): Jupiter and Saturn both occupy or aspect the
 * area's house (from the Lagna) or the sign holding its lord; not counted when Jupiter is 8th or 12th
 * from Saturn. Sampled every stepDays.
 */
export function jupiterSaturnPath(c, fromMs, toMs, stepDays = 30) { return transitPath(c.settings, fromMs, toMs, stepDays, ['Ju', 'Sa']); }
export function doubleTransit(c, area, tp) {
  const h = AREA_META[area].house; const target = signOfHouse(c.lagnaSign, h); const lordSign = c.points[lordOf(target)].sign;
  const hits = (p, from, to) => from === to || aspectFraction(p, from, to) === 1;
  return tp.t.map((t, i) => {
    const ju = Math.floor(tp.lon.Ju[i] / 30); const sa = Math.floor(tp.lon.Sa[i] / 30);
    const bad = [8, 12].includes(houseFrom(sa, ju));
    const on = !bad && ((hits('Ju', ju, target) && hits('Sa', sa, target)) || (hits('Ju', ju, lordSign) && hits('Sa', sa, lordSign)));
    return { t, on, ju, sa };
  });
}

/** Everything for one area. */
export function lifeArea(c, strength, area, opts = {}) {
  const ctx = { nodeMode: c.settings.nodeAspects || 'seventh', karakas: charaKarakas(c, opts.karakaScheme || 8), yogas: opts.yogas, strength };
  const fn = { career: careerChecks, study: studyChecks, travel: travelChecks, marriage: marriageChecks }[area];
  const checks = [...commonChecks(c, strength), ...fn(c, strength, ctx)];
  const set = periodPlanets(c, area, ctx);
  return { area, meta: AREA_META[area], checks, tally: tally(checks), periodPlanets: set, support: dashaSupport(c, area, set), karakas: ctx.karakas, side: (pol) => sideText(pol, area) };
}

export { pratyantars, DASHA_ORDER };
