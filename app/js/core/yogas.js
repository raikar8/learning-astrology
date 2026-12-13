// Yoga detection. Every yoga is shown as the rule(s) the texts give, each checked against the
// chart, with the source, the cancellation rules, and what the student must still judge.
// Detection never says what a yoga "will give": it only says whether the stated condition is met.
//
// Sources: research notes yogas_laghu_parashari_texts.md (Q2, Q4) and
// weighing_conflicting_factors.md. Verse numbers come from unproofread OCR — check against print.
//
// Implementation policies (labelled DERIVED in the UI, because the texts do not settle them):
//  - "Conjunction" = same sign. "Aspected" = a full graha drishti (BPHS 26.2–5) by sign.
//  - Rahu and Ketu are left out of the Moon/Sun flanking yogas (Sunapha … Ubhayachari,
//    Kemadruma): the fetched verses say "planets" and do not say whether nodes count.
//  - Benefic / malefic = natural nature for this chart (BPHS 3.11: waning Moon and Mercury
//    with a malefic are malefic).

import { PLANETS, PLANET_NAMES, SIGNS, SIGN_LORDS } from './constants.js';
import { lordships } from './jyotish.js';
import {
  houseFrom, KENDRA, TRIKONA, DUSTHANA, UPACHAYA, exaltSign, debilSign, ownSigns,
  aspectFraction, combustion, planetaryWars, NATURAL_REL, ordinal,
} from './relations.js';

const N = (p) => PLANET_NAMES[p];
const names = (arr) => (arr.length ? arr.map(N).join(', ') : 'none');
const FIVE = ['Ma', 'Me', 'Ju', 'Ve', 'Sa'];
const SEVEN = ['Su', 'Mo', 'Ma', 'Me', 'Ju', 'Ve', 'Sa'];

function variant(source, label, rule, checks) {
  return { source, label, rule, met: checks.every(([, ok]) => ok), checks: checks.map(([t, ok]) => ({ t, ok })) };
}
function cancel(source, label, rule, met, detail) { return { source, label, rule, met, detail }; }

function makeCtx(c, nodeMode) {
  const P = c.points;
  const L = c.lagnaSign;
  const own = lordships(L);
  const ctx = {
    c, P, L, own, nodeMode,
    lordOf: (h) => SIGN_LORDS[(L + h - 1) % 12],
    sign: (p) => P[p].sign,
    house: (p) => P[p].house,
    from: (refSign, p) => houseFrom(refSign, P[p].sign),
    signAt: (refSign, n) => (refSign + n - 1) % 12,
    occ: (s, pool = PLANETS) => pool.filter((p) => P[p].sign === s),
    benefic: (p) => P[p].natural?.nature === 'benefic',
    fullAspect: (p, s) => aspectFraction(p, P[p].sign, s, nodeMode) === 1,
    isOwn: (p) => ownSigns(p).includes(P[p].sign),
    isExalted: (p) => exaltSign(p) === P[p].sign,
    isDebil: (p) => debilSign(p) === P[p].sign,
    combust: (p) => combustion(p, P)?.combust || false,
    wars: planetaryWars(P),
  };
  ctx.inWar = (p) => ctx.wars.some((w) => w.a === p || w.b === p);
  ctx.ownsH = (p, list) => (own[p] || []).some((h) => list.includes(h));
  return ctx;
}

/** Facts the classics say decide whether a present yoga delivers — computed where possible. */
function delivery(ctx, participants) {
  const { P, c, S } = ctx;
  const out = [];
  for (const p of participants) {
    const flags = [];
    if (ctx.combust(p)) flags.push('combust');
    if (ctx.isDebil(p)) flags.push('debilitated');
    if (ctx.inWar(p)) flags.push('in planetary war (within 1°)');
    const w = P[p].chalit.weight;
    out.push({
      p,
      text: `${N(p)}: ${flags.length ? flags.join(', ') : 'not combust, debilitated or in war'}; Sripati bhava strength ${Math.round(w * 100)}%${w < 0.1 ? ' (near a bhava sandhi)' : ''}.`,
      warn: flags.length > 0 || w < 0.1,
    });
    if (S && S.planets[p]) {
      const sp = S.planets[p]; const v = S.vimshopaka[p].shodasavarga;
      out.push({ p, text: `${N(p)}: Shadbala ${(sp.rupas).toFixed(2)} rupas = ${Math.round(sp.ratio * 100)}% of the ${sp.required} virupas BPHS 27.32–33 requires (${sp.strong ? 'meets it' : 'below it'}); Shodashavarga Vimshopaka ${v.score.toFixed(1)}/20 (${v.band}).`, warn: !sp.strong || v.score < 5 });
    }
  }
  const lords = new Set(participants);
  const periods = c.dasha.periods.filter((d) => lords.has(d.lord)).map((d) => ({ lord: d.lord, start: d.start, end: d.end }));
  return { planets: out, periods };
}

const DELIVERY_RULES = [
  ['Combust, debilitated or war-defeated planets turn malefic "in full"', 'Saravali 5.27', 'CLASSICAL'],
  ['In the renunciation yogas, combust or war-defeated yoga planets leave only the aspiration (the app applies this as a caution to all yogas)', 'Brihat Jataka 15.2', 'CLASSICAL'],
  ['A planet at a bhava sandhi gives no result even if exalted and strong', 'Phaladeepika 15.13', 'CLASSICAL'],
  ['When a yoga and an obstruction (Saravali 39) coexist, the stronger prevails', 'Saravali 39.23', 'CLASSICAL'],
  ['Results come in the dashas of the planets involved; Nabhasa yogas act in all dashas', 'Saravali 38.22; BPHS 35.50', 'CLASSICAL'],
  ['Strength (Shadbala, Vimshopaka bands: below 5 no good … above 15 full) decides how much is given', 'BPHS 7.26–27; BPHS 27', 'CLASSICAL'],
];
export { DELIVERY_RULES };

// --------------------------------------------------------------------------------------
export function detectYogas(c, nodeMode = 'seventh', strength = null) {
  const ctx = makeCtx(c, nodeMode);
  ctx.S = strength;
  // "Strong" read as meeting the BPHS 27.32–33 Shadbala requirement (the app's reading: DERIVED).
  const strongCheck = (p) => (strength && strength.planets[p]
    ? [[`${N(p)} strong: Shadbala ${strength.planets[p].total.toFixed(0)} of ${strength.planets[p].required} virupas required (BPHS 27.32–33; "strong" read this way by the app)`, strength.planets[p].strong]]
    : []);
  const out = [];
  const push = (y) => {
    y.present = y.variants.some((v) => v.met && v.label !== 'UNVERIFIED');
    y.cancelled = y.present && (y.cancellations || []).some((k) => k.met);
    y.delivery = y.present ? delivery(ctx, y.participants || []) : null;
    out.push(y);
  };
  const { P, L, sign, from, signAt, occ, benefic } = ctx;
  const moon = sign('Mo');
  const sun = sign('Su');

  // ---- Pancha Mahapurusha -------------------------------------------------------------
  const MP = { Ma: 'Ruchaka', Me: 'Bhadra', Ju: 'Hamsa', Ve: 'Malavya', Sa: 'Sasa' };
  for (const [p, nm] of Object.entries(MP)) {
    const dig = ctx.isOwn(p) ? 'own sign' : ctx.isExalted(p) ? 'exalted' : null;
    const digText = `${N(p)} in ${SIGNS[sign(p)]}: ${dig ? dig : 'neither own nor exaltation sign'}`;
    push({
      id: `mp_${p}`, name: `${nm} (Pancha Mahapurusha)`, family: 'Pancha Mahapurusha', participants: [p],
      variants: [
        variant('Phaladeepika 6.1–3; Saravali 37.2', 'CLASSICAL', `${N(p)} in its own or exaltation sign, in a kendra from the Lagna.`,
          [[digText, !!dig], [`${N(p)} is in house ${ctx.house(p)} from the Lagna (kendra = 1, 4, 7, 10)`, KENDRA.includes(ctx.house(p))]]),
        variant('Phaladeepika 6.4', 'CLASSICAL', `Also counted from the Moon's sign: ${N(p)} in own/exaltation sign in a kendra from the Moon.`,
          [[digText, !!dig], [`${N(p)} is ${ordinal(from(moon, p))} from the Moon`, KENDRA.includes(from(moon, p))]]),
      ],
      notes: [['P.V.R. Narasimha Rao applies it from the Lagna only, not from the Moon.', 'MODERN: PVR §11.4']],
      toCheck: [['If the Sun and Moon are weak, the texts give children and wealth in the yoga planet\'s period but not kingship.', 'Saravali 38.22'],
        ...(strength ? [[`Luminaries' Shadbala here: Sun ${strength.planets.Su.total.toFixed(0)}/${strength.planets.Su.required} (${strength.planets.Su.strong ? 'meets' : 'below'} requirement), Moon ${strength.planets.Mo.total.toFixed(0)}/${strength.planets.Mo.required} (${strength.planets.Mo.strong ? 'meets' : 'below'}).`, 'BPHS 27.32–33']] : [])],
    });
  }

  // ---- Gajakesari ----------------------------------------------------------------------
  {
    const jFromL = ctx.house('Ju'); const jFromM = from(moon, 'Ju');
    const bens = ['Mo', 'Me', 'Ve'].filter((p) => benefic(p));
    const helpers = bens.filter((p) => sign(p) === sign('Ju') || ctx.fullAspect(p, sign('Ju')));
    const enemySign = NATURAL_REL.Ju[SIGN_LORDS[sign('Ju')]] === -1;
    push({
      id: 'gajakesari', name: 'Gajakesari', family: 'Lunar', participants: ['Ju', 'Mo'],
      variants: [
        variant('BPHS (Santhanam) 36.3–4', 'CLASSICAL', 'Jupiter in a kendra from the Lagna or the Moon, joined or aspected by a benefic, and not debilitated, combust or in an enemy\'s sign.', [
          [`Jupiter is ${ordinal(jFromL)} from the Lagna and ${ordinal(jFromM)} from the Moon`, KENDRA.includes(jFromL) || KENDRA.includes(jFromM)],
          [`Benefics joining or fully aspecting Jupiter: ${names(helpers)}`, helpers.length > 0],
          [`Jupiter not debilitated`, !ctx.isDebil('Ju')],
          [`Jupiter not combust`, !ctx.combust('Ju')],
          [`Jupiter's sign lord ${N(SIGN_LORDS[sign('Ju')])} is ${enemySign ? '' : 'not '}its natural enemy`, !enemySign],
        ]),
        variant('Phaladeepika 6.14, 6.16', 'CLASSICAL', 'Simply the Moon in a kendra from Jupiter.', [
          [`The Moon is ${ordinal(houseFrom(sign('Ju'), moon))} from Jupiter`, KENDRA.includes(houseFrom(sign('Ju'), moon))],
        ]),
      ],
      notes: [['Santhanam doubts that this angularity alone can give supreme effects.', 'CLASSICAL-NOTE: Santhanam on BPHS 36.3–4']],
    });
  }

  // ---- Moon flanking yogas ---------------------------------------------------------------
  {
    const second = occ(signAt(moon, 2), FIVE); const twelfth = occ(signAt(moon, 12), FIVE);
    const src = 'BPHS 37.7–10; Phaladeepika 6.5; Saravali 13.1';
    const policy = 'Pool: Mars, Mercury, Jupiter, Venus, Saturn (the Sun is excluded by the texts; the nodes by app policy).';
    push({ id: 'sunapha', name: 'Sunapha', family: 'Lunar', participants: second, variants: [variant(src, 'CLASSICAL', `A planet other than the Sun in the 2nd from the Moon, none in the 12th. ${policy}`, [[`2nd from Moon (${SIGNS[signAt(moon, 2)]}): ${names(second)}`, second.length > 0], [`12th from Moon (${SIGNS[signAt(moon, 12)]}): ${names(twelfth)}`, twelfth.length === 0]])],
      toCheck: [['Results depend on which planet causes it (Saravali 13.10–29) and on the Moon\'s phase and strength (Saravali 13.8–9).', 'Saravali 13.8–29']] });
    push({ id: 'anapha', name: 'Anapha', family: 'Lunar', participants: twelfth, variants: [variant(src, 'CLASSICAL', `A planet other than the Sun in the 12th from the Moon, none in the 2nd. ${policy}`, [[`12th from Moon: ${names(twelfth)}`, twelfth.length > 0], [`2nd from Moon: ${names(second)}`, second.length === 0]])],
      toCheck: [['Results depend on which planet causes it and on the Moon\'s strength.', 'Saravali 13.8–29']] });
    push({ id: 'durudhara', name: 'Durudhara', family: 'Lunar', participants: [...second, ...twelfth], variants: [variant(src, 'CLASSICAL', `Planets other than the Sun in both the 2nd and 12th from the Moon. ${policy}`, [[`2nd from Moon: ${names(second)}`, second.length > 0], [`12th from Moon: ${names(twelfth)}`, twelfth.length > 0]])],
      toCheck: [['Results depend on the pair of planets and on the Moon\'s strength.', 'Saravali 13.8–29']] });

    const withMoon = occ(moon, FIVE);
    const kendraFromL = KENDRA.flatMap((h) => occ(signAt(L, h), PLANETS.filter((p) => p !== 'Mo')));
    const kendraFromM = [4, 7, 10].flatMap((h) => occ(signAt(moon, h), PLANETS));
    const moonAspected = PLANETS.filter((p) => p !== 'Mo' && aspectFraction(p, sign(p), moon, nodeMode) > 0);
    push({
      id: 'kemadruma', name: 'Kemadruma', family: 'Lunar', participants: ['Mo'],
      variants: [variant('BPHS 37.11–13', 'CLASSICAL', 'Leaving out the Sun, no planet with the Moon or in the 2nd or 12th from it.', [
        [`With the Moon: ${names(withMoon)}`, withMoon.length === 0], [`2nd from Moon: ${names(second)}`, second.length === 0], [`12th from Moon: ${names(twelfth)}`, twelfth.length === 0]])],
      cancellations: [
        cancel('Phaladeepika 6.5 ("some authorities")', 'CLASSICAL', 'A kendra (from the Lagna) is occupied', kendraFromL.length > 0, `planets in kendras from the Lagna: ${names([...new Set(kendraFromL)])}`),
        cancel('Phaladeepika 6.5 ("some authorities")', 'CLASSICAL', 'Planets in a kendra from the Moon', kendraFromM.length > 0, `planets in the 4th/7th/10th from the Moon: ${names([...new Set(kendraFromM)])}`),
        cancel('Brihat Jataka 13.3 (reading of the Sanskrit; translation unverified)', 'UNVERIFIED', 'The Moon itself in a kendra', KENDRA.includes(ctx.house('Mo')), `Moon in house ${ctx.house('Mo')}`),
      ],
      notes: [
        ['Saravali 13.2 adds empty kendras from the Moon or a Moon unaspected by all planets; the translation is unclear whether these are alternatives.', 'Saravali 13.2'],
        [`Planets aspecting the Moon: ${names(moonAspected)}. Saravali 39.19: Kemadruma with an unaspected Moon destroys Raja yogas.`, 'Saravali 39.19'],
      ],
    });
  }

  // ---- Sun flanking yogas ----------------------------------------------------------------
  {
    const second = occ(signAt(sun, 2), FIVE); const twelfth = occ(signAt(sun, 12), FIVE);
    const src = 'BPHS 38.1–4';
    const nat = (arr) => arr.map((p) => `${N(p)} (${P[p].natural.nature})`).join(', ') || 'none';
    const pd = ['Phaladeepika 6.8–10 splits each into a benefic (Subha) and malefic (Papa) form by the causing planet; BPHS 38 says malefics give the opposite results.', 'Phaladeepika 6.8–10; BPHS 38'];
    push({ id: 'vesi', name: 'Vesi', family: 'Solar', participants: second, variants: [variant(src, 'CLASSICAL', 'A planet other than the Moon in the 2nd from the Sun, none in the 12th (nodes excluded by app policy).', [[`2nd from Sun: ${nat(second)}`, second.length > 0], [`12th from Sun: ${nat(twelfth)}`, twelfth.length === 0]])], notes: [pd] });
    push({ id: 'vasi', name: 'Vasi', family: 'Solar', participants: twelfth, variants: [variant(src, 'CLASSICAL', 'A planet other than the Moon in the 12th from the Sun, none in the 2nd.', [[`12th from Sun: ${nat(twelfth)}`, twelfth.length > 0], [`2nd from Sun: ${nat(second)}`, second.length === 0]])], notes: [pd] });
    push({ id: 'ubhayachari', name: 'Ubhayachari', family: 'Solar', participants: [...second, ...twelfth], variants: [variant(src, 'CLASSICAL', 'Planets other than the Moon in both the 2nd and 12th from the Sun.', [[`2nd from Sun: ${nat(second)}`, second.length > 0], [`12th from Sun: ${nat(twelfth)}`, twelfth.length > 0]])], notes: [pd] });
  }

  // ---- Adhi, Amala, Vasumati, Shakata, Moon from Sun ------------------------------------
  {
    const bensM = ['Me', 'Ju', 'Ve'].filter((p) => benefic(p));
    const bensL = ['Mo', 'Me', 'Ju', 'Ve'].filter((p) => benefic(p));
    const adhiM = bensM.filter((p) => [6, 7, 8].includes(from(moon, p)));
    const adhiL = bensL.filter((p) => [6, 7, 8].includes(ctx.house(p)));
    push({
      id: 'adhi', name: 'Adhi', family: 'Lunar', participants: [...new Set([...adhiM, ...adhiL])],
      variants: [
        variant('BPHS 37.5; Brihat Jataka 13.2', 'CLASSICAL', 'Benefics in the 6th, 7th and 8th from the Moon.', [[`Benefics in 6/7/8 from the Moon: ${adhiM.map((p) => `${N(p)} (${ordinal(from(moon, p))})`).join(', ') || 'none'}`, adhiM.length > 0]]),
        variant('Phaladeepika 6.42–43', 'CLASSICAL', 'Benefics in the 6th, 7th and 8th from the Moon or from the Lagna.', [[`From the Moon: ${names(adhiM)}; from the Lagna: ${names(adhiL)}`, adhiM.length > 0 || adhiL.length > 0]]),
      ],
      notes: [['Whether one, two or all three houses must hold benefics is not explicit in the fetched text; the app marks the rule met with at least one, and shows the count.', 'DERIVED (app policy)']],
      toCheck: [['BPHS grades the result (king, minister, army chief) by the strength of the benefics.', 'BPHS 37.5']],
    });

    const tenthL = occ(signAt(L, 10)); const tenthM = occ(signAt(moon, 10));
    const allBen = (arr) => arr.length > 0 && arr.every((p) => benefic(p));
    push({
      id: 'amala', name: 'Amala', family: 'Named', participants: [...new Set([...tenthL, ...tenthM])],
      variants: [
        variant('BPHS 36.5–6', 'CLASSICAL', 'Exclusively benefics in the 10th from the Lagna or the Moon.', [[`10th from Lagna: ${names(tenthL)}; 10th from Moon: ${names(tenthM)}`, allBen(tenthL) || allBen(tenthM)]]),
        variant('Phaladeepika 6.19–20', 'CLASSICAL', 'Benefics in the 10th from the Lagna or the Moon.', [[`Benefics there: ${names([...tenthL, ...tenthM].filter(benefic))}`, [...tenthL, ...tenthM].some(benefic)]]),
      ],
    });

    const upM = bensM.filter((p) => UPACHAYA.includes(from(moon, p)));
    const upL = bensL.filter((p) => UPACHAYA.includes(ctx.house(p)));
    push({
      id: 'vasumati', name: 'Vasumati (benefics in upachayas)', family: 'Lunar', participants: [...new Set([...upM, ...upL])],
      variants: [
        variant('BPHS 37.6', 'CLASSICAL', 'Benefics in the 3rd, 6th, 10th and 11th from the Moon: all benefics there give great wealth, two moderate, one little.', [[`Benefics in upachayas from the Moon: ${names(upM)} (${upM.length} of ${bensM.length})`, upM.length > 0]]),
        variant('Phaladeepika 6.19', 'CLASSICAL', 'Named Vasumati; counted from the Lagna or the Moon.', [[`From the Lagna: ${names(upL)}; from the Moon: ${names(upM)}`, upL.length > 0 || upM.length > 0]]),
      ],
    });

    const mFromJ = houseFrom(sign('Ju'), moon);
    push({
      id: 'shakata', name: 'Shakata (Moon–Jupiter)', family: 'Lunar', participants: ['Mo', 'Ju'],
      variants: [variant('Phaladeepika 6.14, 6.17', 'CLASSICAL', 'The Moon in the 6th, 8th or 12th from Jupiter.', [[`The Moon is ${ordinal(mFromJ)} from Jupiter`, DUSTHANA.includes(mFromJ)]])],
      cancellations: [cancel('Phaladeepika 6.17', 'CLASSICAL', 'The Moon in a kendra from the Lagna', KENDRA.includes(ctx.house('Mo')), `Moon in house ${ctx.house('Mo')}`)],
      notes: [['Not the same as the Nabhasa Sakata (all planets in the 1st and 7th), which has a different rule.', 'Saravali 21.15']],
    });

    const mFromS = houseFrom(sun, moon);
    const cls = KENDRA.includes(mFromS) ? 'Adhama' : [2, 5, 8, 11].includes(mFromS) ? 'Sama' : 'Varishtha';
    push({
      id: 'moon_from_sun', name: `Moon from the Sun: ${cls}`, family: 'Lunar', participants: ['Mo', 'Su'],
      variants: [variant('Phaladeepika 6.14, 6.18; Saravali 13.30', 'CLASSICAL', 'The Moon in a kendra, panaphara or apoklima from the Sun: Adhama, Sama or Varishtha (low, middling, high) for wealth and fame.', [[`The Moon is ${ordinal(mFromS)} from the Sun → ${cls}`, true]])],
      notes: [['Every chart has exactly one of the three; it is a grading, not a rare yoga.', 'DERIVED']],
    });
  }

  // ---- Kartari on the Lagna ------------------------------------------------------------
  {
    const s2 = occ(signAt(L, 2)); const s12 = occ(signAt(L, 12));
    const allB = (a) => a.length > 0 && a.every(benefic); const allM = (a) => a.length > 0 && a.every((p) => !benefic(p));
    push({ id: 'shubha_kartari', name: 'Shubha Kartari (Lagna)', family: 'Named', participants: [...s2, ...s12],
      variants: [variant('Phaladeepika 6.8, 6.11; BPHS 36.1–2', 'CLASSICAL', 'Benefics in both the 2nd and 12th from the Lagna.', [[`2nd: ${names(s2)}`, allB(s2)], [`12th: ${names(s12)}`, allB(s12)]])],
      notes: [['P.V.R. Narasimha Rao applies kartari to any house or planet.', 'MODERN: PVR §11.6']] });
    push({ id: 'papa_kartari', name: 'Papa Kartari (Lagna)', family: 'Named', participants: [...s2, ...s12],
      variants: [variant('Phaladeepika 6.8, 6.11; BPHS 36.1–2', 'CLASSICAL', 'Malefics in both the 2nd and 12th from the Lagna.', [[`2nd: ${names(s2)}`, allM(s2)], [`12th: ${names(s12)}`, allM(s12)]])] });
  }

  // ---- Raja yogas: kendra lord + trikona lord ------------------------------------------
  {
    const kl = SEVEN.filter((p) => ctx.ownsH(p, KENDRA));
    const tl = SEVEN.filter((p) => ctx.ownsH(p, TRIKONA));
    const seen = new Set();
    for (const a of kl) {
      for (const b of tl) {
        if (a === b) continue;
        const key = [a, b].sort().join('-');
        if (seen.has(key)) continue;
        seen.add(key);
        const exch = ownSigns(b).includes(sign(a)) && ownSigns(a).includes(sign(b));
        const conj = sign(a) === sign(b);
        const mutual = ctx.fullAspect(a, sign(b)) && ctx.fullAspect(b, sign(a));
        if (!exch && !conj && !mutual) continue;
        const rel = exch ? 'exchange of signs' : conj ? `conjunction in ${SIGNS[sign(a)]} (house ${ctx.house(a)})` : 'mutual full aspect';
        const bad = [a, b].filter((p) => ctx.ownsH(p, [3, 6, 11]));
        push({
          id: `raja_${key}`, name: `Raja yoga: ${N(a)} + ${N(b)}`, family: 'Raja', participants: [a, b],
          variants: [variant('BPHS (Santhanam) 34.11–12, 39.28', 'CLASSICAL', 'A kendra lord related to a trikona lord (exchange, conjunction or mutual aspect are the strongest relations).', [
            [`${N(a)} owns ${ctx.own[a].join(', ')}; ${N(b)} owns ${ctx.own[b].join(', ')} (kendra 1/4/7/10, trikona 1/5/9)`, true],
            [`Relation: ${rel}`, true],
          ])],
          cancellations: [cancel('BPHS (Santhanam) 34.15', 'CLASSICAL', 'If the kendra or trikona lord also owns the 3rd, 6th or 11th, association alone does not give the yoga', bad.length > 0, bad.length ? `${names(bad)} also own(s) ${bad.map((p) => ctx.own[p].filter((h) => [3, 6, 11].includes(h)).join(', ')).join('; ')}` : 'neither owns 3, 6 or 11')],
          notes: [['Ranking of relations: Santhanam (note to BPHS 41.28) puts exchange, mutual aspect and conjunction first; O.P. Verma\'s Laghu Parashari puts exchange first and conjunction last.', 'TR-NOTE: Santhanam; MODERN: Verma']],
          toCheck: [['Saravali 39 lists about twenty obstructions to Raja yogas; the stronger of yoga and obstruction prevails (39.23).', 'Saravali 39']],
        });
      }
    }
    // Yogakaraka: one planet owning a kendra (other than the 1st) and a trikona (other than the 1st).
    for (const p of SEVEN) {
      const h = ctx.own[p] || [];
      const k = h.filter((x) => [4, 7, 10].includes(x)); const t = h.filter((x) => [5, 9].includes(x));
      if (!k.length || !t.length) continue;
      push({ id: `yogakaraka_${p}`, name: `Yogakaraka: ${N(p)}`, family: 'Raja', participants: [p],
        variants: [variant('BPHS (Santhanam) 34.13', 'CLASSICAL', 'A single planet owning both a kendra and a trikona.', [[`${N(p)} owns ${h.join(', ')} for ${SIGNS[L]} Lagna`, true]])],
        toCheck: [['A yogakaraka\'s results still depend on its placement, dignity and strength.', 'BPHS 34; Phaladeepika 15']] });
    }
  }

  // ---- Dharma-Karmadhipati (9th + 10th lords) -------------------------------------------
  {
    const a = ctx.lordOf(9); const b = ctx.lordOf(10);
    if (a !== b) {
      const conj = sign(a) === sign(b);
      const exch = ownSigns(b).includes(sign(a)) && ownSigns(a).includes(sign(b));
      const mutual = ctx.fullAspect(a, sign(b)) && ctx.fullAspect(b, sign(a));
      push({ id: 'dharma_karma', name: 'Dharma-Karmadhipati (9th and 10th lords)', family: 'Raja', participants: [a, b],
        variants: [
          variant('Phaladeepika 6.37–38', 'CLASSICAL', 'The 9th and 10th lords conjoined in an auspicious house.', [[`9th lord ${N(a)} and 10th lord ${N(b)} ${conj ? `together in house ${ctx.house(a)}` : 'not in the same sign'}`, conj]]),
          variant('P.V.R. Narasimha Rao §11.7.1 (the name is his)', 'MODERN: PVR', '9th and 10th lords in conjunction, mutual aspect or exchange.', [[`conjunction ${conj ? 'yes' : 'no'}, mutual full aspect ${mutual ? 'yes' : 'no'}, exchange ${exch ? 'yes' : 'no'}`, conj || mutual || exch]]),
        ] });
    }
  }

  // ---- Parivartana (exchange) ------------------------------------------------------------
  {
    for (let i = 0; i < SEVEN.length; i++) {
      for (let j = i + 1; j < SEVEN.length; j++) {
        const a = SEVEN[i]; const b = SEVEN[j];
        if (!(ownSigns(b).includes(sign(a)) && ownSigns(a).includes(sign(b)))) continue;
        const hA = ctx.house(a); const hB = ctx.house(b); // houses of the two exchanged signs
        const hs = [hA, hB];
        const kind = hs.some((h) => DUSTHANA.includes(h)) ? 'Dainya' : hs.includes(3) ? 'Khala' : 'Maha';
        push({ id: `parivartana_${a}${b}`, name: `${kind} Parivartana: ${N(a)} ⇄ ${N(b)}`, family: 'Exchange', participants: [a, b],
          variants: [variant('Phaladeepika 6.32–34', 'CLASSICAL', 'Two house lords in each other\'s signs. Dainya if one house is the 6th, 8th or 12th; Khala if one is the 3rd; Maha otherwise (66 pairs: 30 + 8 + 28).', [
            [`${N(a)} in ${SIGNS[sign(a)]} (house ${hA}, owned by ${N(b)}); ${N(b)} in ${SIGNS[sign(b)]} (house ${hB}, owned by ${N(a)})`, true],
            [`Houses exchanged: ${hA} and ${hB} → ${kind}`, true]])],
          notes: [['A planet owning two signs can be read for either house; the app classifies by the two signs actually exchanged.', 'DERIVED (app policy)']] });
      }
    }
  }

  // ---- Neecha Bhanga --------------------------------------------------------------------
  for (const d of SEVEN) {
    if (!ctx.isDebil(d)) continue;
    const debLord = SIGN_LORDS[debilSign(d)]; const exLord = SIGN_LORDS[exaltSign(d)];
    const kendraLM = (p) => KENDRA.includes(ctx.house(p)) || KENDRA.includes(from(moon, p));
    const mutualK = KENDRA.includes(houseFrom(sign(debLord), sign(exLord)));
    const exaltedHere = SEVEN.find((p) => exaltSign(p) === sign(d));
    push({
      id: `nb_${d}`, name: `Neecha Bhanga: ${N(d)}`, family: 'Debilitation', participants: [d, debLord, exLord],
      variants: [
        variant('Phaladeepika 7.26, 7.29', 'CLASSICAL', `The lord of ${N(d)}'s debilitation sign (${N(debLord)}) or of its exaltation sign (${N(exLord)}) in a kendra from the Lagna or the Moon.`, [
          [`${N(debLord)}: house ${ctx.house(debLord)} from Lagna, ${ordinal(from(moon, debLord))} from Moon; ${N(exLord)}: house ${ctx.house(exLord)}, ${ordinal(from(moon, exLord))} from Moon`, kendraLM(debLord) || kendraLM(exLord)]]),
        variant('Phaladeepika 7.27', 'CLASSICAL', 'The lords of the debilitation and exaltation signs in mutual kendras.', [[`${N(exLord)} is ${ordinal(houseFrom(sign(debLord), sign(exLord)))} from ${N(debLord)}`, mutualK && debLord !== exLord]]),
        variant('Phaladeepika 7.28', 'CLASSICAL', `${N(d)} aspected by the lord of its sign (${N(debLord)}); stronger if outside the 6th, 8th and 12th.`, [[`${N(debLord)} fully aspects ${N(d)}`, debLord !== d && ctx.fullAspect(debLord, sign(d))], [`${N(d)} in house ${ctx.house(d)}`, !DUSTHANA.includes(ctx.house(d))]]),
        variant('Phaladeepika 7.3', 'CLASSICAL', 'A debilitated planet that is retrograde, bright, and outside 6/8/12.', [[`${N(d)} retrograde`, !!P[d].retro], [`outside 6/8/12 (house ${ctx.house(d)})`, !DUSTHANA.includes(ctx.house(d))]]),
        variant('Commonly quoted; not found in the classics checked', 'UNVERIFIED', `The planet exalted in ${SIGNS[sign(d)]} joins ${N(d)}; or ${N(d)} is vargottama; or exalted in the navamsa.`, [
          [`${exaltedHere ? N(exaltedHere) : 'No planet'} is exalted in ${SIGNS[sign(d)]}${exaltedHere ? (sign(exaltedHere) === sign(d) ? ' and is with it' : ' but is elsewhere') : ''}; vargottama ${P[d].vargottama ? 'yes' : 'no'}; navamsa ${SIGNS[P[d].vargas[9].sign]}`,
            (exaltedHere && sign(exaltedHere) === sign(d)) || P[d].vargottama || P[d].vargas[9].sign === exaltSign(d)]]),
      ],
      notes: [['One weak cancellation is generally read as only removing the debilitation; the literal "king" results need strong cancellation.', 'MODERN (secondary summaries)']],
    });
  }

  // ---- Dusthana lords in dusthanas (Harsha, Sarala, Vimala) ------------------------------
  {
    const YN = { 6: 'Harsha', 8: 'Sarala', 12: 'Vimala' };
    for (const h of [6, 8, 12]) {
      const p = ctx.lordOf(h); const at = ctx.house(p);
      push({ id: `viparita_${h}`, name: `${YN[h]} (${ordinal(h)} lord in a dusthana)`, family: 'Dusthana lords', participants: [p],
        variants: [
          variant('Phaladeepika 6.57, 6.63/6.65/6.69', 'CLASSICAL', `The ${ordinal(h)} lord in the 6th, 8th or 12th.`, [[`${ordinal(h)} lord ${N(p)} is in house ${at}`, DUSTHANA.includes(at)]]),
          variant('Uttara Kalamrita (secondary report; verse not located)', 'UNVERIFIED', `The ${ordinal(h)} lord in a different dusthana, linked to the other dusthana lords and not to other lords.`, [[`${N(p)} in house ${at}`, DUSTHANA.includes(at) && at !== h]]),
        ],
        notes: [['The phrase "Viparita Raja Yoga" does not appear in Sastri\'s Phaladeepika 6.57–70; its source is unverified. PD 6.70 gives the "reverse" of Duryoga as fortunate.', 'UNVERIFIED (name)'],
          ['A dusthana lord that is also the Lagna lord or owns a trikona complicates this: see the dusthana report (Phaladeepika 15.10, 15.29).', 'Phaladeepika 15.10, 15.29']] });
    }
  }

  // ---- Lakshmi, Saraswati, Chamara, Budhaditya ------------------------------------------
  {
    const l9 = ctx.lordOf(9);
    const dig9 = ctx.isOwn(l9) || ctx.isExalted(l9);
    const venDig = ctx.isOwn('Ve') || ctx.isExalted('Ve');
    push({ id: 'lakshmi', name: 'Lakshmi', family: 'Named', participants: [l9, 'Ve', ctx.lordOf(1)],
      variants: [
        variant('BPHS 36.27–28', 'CLASSICAL', 'The 9th lord in a kendra in its own, moolatrikona or exaltation sign, and a strong Lagna lord.', [[`9th lord ${N(l9)} in house ${ctx.house(l9)}`, KENDRA.includes(ctx.house(l9))], [`${N(l9)} in own/exaltation sign`, dig9], ...strongCheck(ctx.lordOf(1))]),
        variant('Phaladeepika 6.21, 6.24', 'CLASSICAL', 'The 9th lord and Venus in own or exaltation signs in kendras or trikonas.', [[`9th lord ${N(l9)}: house ${ctx.house(l9)}, ${dig9 ? 'dignified' : 'not in own/exaltation sign'}`, dig9 && [...KENDRA, 5, 9].includes(ctx.house(l9))], [`Venus: house ${ctx.house('Ve')}, ${venDig ? 'dignified' : 'not in own/exaltation sign'}`, venDig && [...KENDRA, 5, 9].includes(ctx.house('Ve'))]]),
      ],
      toCheck: [[strength ? '"Strong Lagna lord" is read as meeting the Shadbala requirement; BPHS does not define "strong" here — check the Strength tab yourself.' : '"Strong Lagna lord" (BPHS) needs a strength measure (Shadbala).', 'BPHS 36.27–28']] });

    const goodH = [1, 2, 4, 5, 7, 9, 10];
    const jFriend = NATURAL_REL.Ju[SIGN_LORDS[sign('Ju')]] === 1;
    push({ id: 'saraswati', name: 'Saraswati', family: 'Named', participants: ['Ve', 'Ju', 'Me'],
      variants: [variant('Phaladeepika 6.26–27', 'CLASSICAL', 'Venus, Jupiter and Mercury in kendras, trikonas or the 2nd; Jupiter exalted, in own sign or a friend\'s sign; strong.', [
        ...['Ve', 'Ju', 'Me'].map((p) => [`${N(p)} in house ${ctx.house(p)}`, goodH.includes(ctx.house(p))]),
        [`Jupiter in ${SIGNS[sign('Ju')]}: ${ctx.isExalted('Ju') ? 'exalted' : ctx.isOwn('Ju') ? 'own sign' : jFriend ? "friend's sign" : 'none of these'}`, ctx.isExalted('Ju') || ctx.isOwn('Ju') || jFriend], ...['Ve', 'Ju', 'Me'].flatMap(strongCheck)])],
      toCheck: [[strength ? '"Strong" is read as each planet meeting its Shadbala requirement (DERIVED); the verse does not define it.' : '"Strong" needs a strength measure.', 'Phaladeepika 6.26–27']] });

    const l1 = ctx.lordOf(1);
    push({ id: 'chamara', name: 'Chamara', family: 'Named', participants: [l1, 'Ju'],
      variants: [variant('BPHS 36.11–12', 'CLASSICAL', 'The Lagna lord exalted in a kendra and aspected by Jupiter.', [[`Lagna lord ${N(l1)} exalted`, ctx.isExalted(l1)], [`in house ${ctx.house(l1)}`, KENDRA.includes(ctx.house(l1))], ['aspected (fully) by Jupiter', l1 !== 'Ju' && ctx.fullAspect('Ju', sign(l1))]])],
      notes: [['Phaladeepika 6.44 uses the name Chamara for a different rule (benefics on the Lagna with a strong Lagna lord).', 'Phaladeepika 6.44']] });

    push({ id: 'budhaditya', name: 'Budhaditya', family: 'Modern', participants: ['Su', 'Me'],
      variants: [variant('P.V.R. Narasimha Rao §11.2.4 (name not found in the classics)', 'MODERN: PVR', 'The Sun and Mercury in one sign; gives results if Mercury is not combust.', [[`Sun in ${SIGNS[sun]}, Mercury in ${SIGNS[sign('Me')]}`, sun === sign('Me')], [`Mercury not combust`, !ctx.combust('Me')]])],
      notes: [['The conjunction\'s results are classical (Saravali 15.4; Phaladeepika 18.1). Mercury is never far from the Sun, so the conjunction is very common.', 'Saravali 15.4; Phaladeepika 18.1']] });
  }

  // ---- Sankhya Nabhasa ------------------------------------------------------------------
  {
    const n = new Set(SEVEN.map(sign)).size;
    const SN = { 1: 'Gola', 2: 'Yuga', 3: 'Shula', 4: 'Kedara', 5: 'Pasha', 6: 'Dama', 7: 'Veena (Vallaki)' };
    push({ id: 'sankhya', name: `Sankhya Nabhasa: ${SN[n]}`, family: 'Nabhasa', participants: [],
      variants: [variant('BPHS 35; Phaladeepika 6.39–41', 'CLASSICAL', 'Named by how many signs the seven planets occupy (7 = Veena … 1 = Gola).', [[`The seven planets occupy ${n} sign${n > 1 ? 's' : ''}`, true]])],
      notes: [['Phaladeepika 6.41: reckon a Sankhya yoga only when the other Nabhasa yogas are absent. The other 25 Nabhasa yogas are not yet detected by this app, so treat this as provisional.', 'Phaladeepika 6.41'],
        ['Nabhasa yogas act throughout all dashas.', 'BPHS 35.50']] });
  }

  // ---- Kala Sarpa (modern) --------------------------------------------------------------
  {
    const side = SEVEN.map((p) => ((P[p].lon - P.Ra.lon + 360) % 360) < 180);
    const one = side.every(Boolean) || side.every((x) => !x);
    push({ id: 'kala_sarpa', name: 'Kala Sarpa', family: 'Modern', participants: ['Ra', 'Ke'],
      variants: [variant('Later tradition; absent from BPHS, Phaladeepika and Jataka Parijata', 'MODERN', 'All seven planets on one side of the Rahu–Ketu axis.', [[`Planets on Rahu→Ketu side: ${names(SEVEN.filter((_, i) => side[i]))}; other side: ${names(SEVEN.filter((_, i) => !side[i]))}`, one]])],
      notes: [['Shown so students can recognise the term; it has no classical source in the texts checked.', 'MODERN']] });
  }

  return out;
}
