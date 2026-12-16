// Dasha readings: is a mahadasha or antardasha described as good, bad or mixed — method by method?
// Each method is one classical rule applied to the birth chart, with its verse. The overall reading uses the only
// combining rule the texts state, the majority rule of BPHS (Santhanam) 74.11–13: more good than bad → good,
// more bad → bad, equal → "the stronger", then mixed (the app shows "mixed" on a tie; the strength tie-break is
// not applied because the verse does not say whose strength). Its scope (it sits in the Sudarshana chapter) is an
// open reading: labelled.
// Readings describe what the verses say about the period's quality. They are not predictions of events.

import { PLANET_NAMES, SIGN_LORDS, SIGNS, DEEP_EXALTATION } from './constants.js';
import { NATURAL_REL, COMBUST_ORB, houseFrom, exaltSign, debilSign } from './relations.js';
import { taraOf } from './gochara.js';

const N = (p) => PLANET_NAMES[p];
const ord = (n) => `${n}${n % 100 >= 11 && n % 100 <= 13 ? 'th' : n % 10 === 1 ? 'st' : n % 10 === 2 ? 'nd' : n % 10 === 3 ? 'rd' : 'th'}`;
const KENDRA = [1, 4, 7, 10]; const TRIKONA = [1, 5, 9]; const DUSTHANA = [6, 8, 12];

/** Houses a planet rules, counted from the Lagna. */
export function housesRuled(c, p) { const out = []; for (let h = 1; h <= 12; h++) if (SIGN_LORDS[(c.lagnaSign + h - 1) % 12] === p) out.push(h); return out; }
function rel(a, b) { return NATURAL_REL[a]?.[b] ?? 0; }
function combust(c, p) {
  const o = COMBUST_ORB[p]; if (!o || p === 'Su') return false;
  const sep = Math.abs(((c.points[p].lon - c.points.Su.lon + 540) % 360) - 180);
  return sep < (c.points[p].retro ? o.retro : o.direct);
}
function dignityKey(c, p, sign = c.points[p].sign) {
  if (p === 'Ra' || p === 'Ke') return 'node';
  const lab = sign === c.points[p].sign ? c.points[p].dignity?.label : null;
  if (lab === 'Exalted' || exaltSign(p) === sign) return 'exalted';
  if (lab === 'Debilitated' || debilSign(p) === sign) return 'debilitated';
  if (lab === 'Moolatrikona') return 'moolatrikona';
  if (SIGN_LORDS[sign] === p) return 'own';
  const r = rel(p, SIGN_LORDS[sign]);
  return r === 1 ? 'friend' : r === -1 ? 'enemy' : 'neutral';
}
const DIG_TEXT = { exalted: 'exalted', debilitated: 'debilitated', moolatrikona: 'in moolatrikona', own: 'in its own sign', friend: "in a friend's sign", enemy: "in an enemy's sign", neutral: 'in a neutral sign', node: 'a node (no dignity assigned)' };
const m = (id, name, verse, grade, why, label = 'CLASSICAL') => ({ id, name, verse, grade, why, label });

/** Methods that judge one planet as a period lord. */
export function lordMethods(c, p) {
  const pt = c.points[p]; const h = pt.house; const dk = dignityKey(c, p); const comb = combust(c, p);
  const ruled = housesRuled(c, p); const out = [];

  // 1. Functional nature for this Lagna (BPHS 34.2–17; parallel Phal. 20.41)
  const f = pt.functional;
  if (f && f.list !== '—') out.push(m('func', 'Functional nature for this Lagna', f.listSource || 'BPHS 34', f.list === 'auspicious' ? 'good' : f.list === 'malefic' ? 'bad' : 'na',
    `BPHS 34 lists ${N(p)} as ${f.list === 'not named' ? 'neither auspicious nor malefic' : f.list} for a ${SIGNS[c.lagnaSign]} Lagna`));
  else out.push(m('func', 'Functional nature for this Lagna', 'BPHS 34.16–17', 'na', 'a node: judged by its house and the lord it joins'));

  // 2. Placement (BPHS 47.5–6)
  const good2 = []; const bad2 = [];
  if (h === 1) good2.push('in the Lagna'); if (['exalted', 'own', 'moolatrikona'].includes(dk)) good2.push(DIG_TEXT[dk]); if (dk === 'friend') good2.push(DIG_TEXT[dk]);
  if (DUSTHANA.includes(h)) bad2.push(`in the ${ord(h)} house`); if (dk === 'debilitated' || dk === 'enemy') bad2.push(DIG_TEXT[dk]);
  out.push(m('place', 'Placement at birth', 'BPHS 47.5–6', good2.length && bad2.length ? 'mixed' : good2.length ? 'good' : bad2.length ? 'bad' : 'na',
    [...good2.map((x) => `favourable: ${x}`), ...bad2.map((x) => `unfavourable: ${x}`)].join('; ') || 'none of the listed conditions'));

  // 3. Dignity scale (Phal. 20.30)
  if (dk !== 'node' && dk !== 'neutral') {
    const frac = comb ? 0 : { exalted: 1, moolatrikona: 0.75, own: 0.5, friend: 0.25, enemy: 0.1, debilitated: 0 }[dk];
    const malNat = pt.natural?.nature === 'malefic';
    const malHouse = ruled.length && ruled.every((x) => [3, 6, 8, 11, 12].includes(x)) && !ruled.includes(1);
    const benHouse = ruled.length && ruled.every((x) => ![3, 6, 8, 11, 12].includes(x) || x === 1);
    const scaleTxt = `${comb ? 'combust, which counts as debilitation' : DIG_TEXT[dk]}: good influence ${['nil', 'minimum', 'a quarter', 'a half', 'three quarters', 'maximum'][[0, 0.1, 0.25, 0.5, 0.75, 1].indexOf(frac)]}`;
    let grade; let why;
    if (!malNat && benHouse) { grade = frac >= 0.75 ? 'good' : frac <= 0.25 ? 'bad' : 'mixed'; why = `${scaleTxt} (a benefic ruling good houses)`; }
    else if (malNat && malHouse) { const r = 1 - frac; grade = r >= 0.75 ? 'good' : r <= 0.25 ? 'bad' : 'mixed'; why = `${scaleTxt}, reversed for a malefic ruling malefic houses`; }
    else { grade = 'mixed'; why = `${scaleTxt}; the verse does not say which scale applies to a ${malNat ? 'malefic' : 'benefic'} ruling ${ruled.map(ord).join(' and ') || 'no'} house${ruled.length > 1 ? 's' : ''}`; }
    out.push(m('scale', 'Dignity scale', 'Phal. 20.30', grade, why));
  } else out.push(m('scale', 'Dignity scale', 'Phal. 20.30', 'na', dk === 'node' ? 'a node: not on the scale' : 'a neutral sign is not on the scale'));

  // 4. Dasha type (Phal. 20.56–57)
  if (dk !== 'node') {
    const navSign = pt.vargas[9].sign; const nk = dignityKey(c, p, navSign);
    let type; let grade;
    if (dk === 'debilitated' || dk === 'enemy' || nk === 'debilitated' || nk === 'enemy') { type = 'Adhama (worst): in depression or an enemy\'s sign or navamsa'; grade = 'bad'; }
    else if (dk === 'friend' || dk === 'exalted') { type = 'Madhya (middling): in a friend\'s or exaltation sign'; grade = 'mixed'; }
    else {
      const debLon = (DEEP_EXALTATION[p][0] * 30 + DEEP_EXALTATION[p][1] + 180) % 360; // deep debilitation point
      const fromDeb = ((pt.lon - debLon) % 360 + 360) % 360;
      type = fromDeb < 180 ? 'Arohini (rising): moving from depression toward exaltation' : 'Avarohini (descending): fallen from exaltation';
      grade = fromDeb < 180 ? 'good' : 'bad';
    }
    if (grade === 'bad' && (dk === 'debilitated' || comb) && ['exalted', 'own', 'moolatrikona', 'friend'].includes(nk)) { type += '; but in an auspicious navamsa: mixed, good in the latter half (Phal. 20.57)'; grade = 'mixed'; }
    out.push(m('type', 'Dasha type', 'Phal. 20.56–57', grade, `${type}${type.startsWith('Arohini') || type.startsWith('Avarohini') ? ' (good/bad read from the names: DERIVED)' : ''}`));
  } else out.push(m('type', 'Dasha type', 'Phal. 20.56', 'na', 'a node: no exaltation arc'));

  // 5. Vargottama (Phal. 20.22)
  if (pt.vargas[9].sign === pt.sign) out.push(m('vargo', 'Vargottama', 'Phal. 20.22', comb || dk === 'debilitated' ? 'mixed' : 'good', `same sign in D1 and D9 (${SIGNS[pt.sign]})${comb || dk === 'debilitated' ? ', but combust or debilitated: mixed' : ''}`));
  else out.push(m('vargo', 'Vargottama', 'Phal. 20.22', 'na', 'not vargottama'));

  // 6. Kendra–trikona relation (BPHS 48.9–17; Phal. 20.42)
  const ownsK = ruled.some((x) => KENDRA.includes(x)); const ownsT = ruled.some((x) => TRIKONA.includes(x));
  const kt = (ownsK && TRIKONA.includes(h)) || (ownsT && KENDRA.includes(h));
  const trikLords = [...new Set([5, 9].map((x) => SIGN_LORDS[(c.lagnaSign + x - 1) % 12]))].filter((q) => q !== p);
  const dusLord = ruled.some((x) => DUSTHANA.includes(x));
  const withTrik = trikLords.filter((q) => c.points[q].sign === pt.sign);
  if (kt) out.push(m('kt', 'Kendra–trikona relation', 'BPHS 48.9–17; Phal. 20.42', 'good', `${ownsK ? 'a kendra lord in a trikona' : 'a trikona lord in a kendra'} (${ord(h)} house): "extremely favourable"`));
  else if (dusLord && withTrik.length) out.push(m('kt', 'Kendra–trikona relation', 'BPHS 48.9–17', 'good', `a dusthana lord joined by the trikona lord ${withTrik.map(N).join(', ')}: becomes favourable`));
  else out.push(m('kt', 'Kendra–trikona relation', 'BPHS 48.9–17', 'na', 'no kendra–trikona placement or trikona-lord association'));
  // 7. Nodes: the nature of the planet joined (Phal. 20.39; BPHS 34.16)
  if (p === 'Ra' || p === 'Ke') {
    const joined = Object.keys(c.points).filter((q) => q !== p && q !== 'As' && q !== 'Ra' && q !== 'Ke' && c.points[q].sign === pt.sign);
    if (joined.length) {
      const sub = joined.map((q) => ({ q, ...majority(lordMethods(c, q)) }));
      const g = sub.every((x) => x.overall === sub[0].overall) ? sub[0].overall : 'mixed';
      out.push(m('node', 'Planet the node joins', 'Phal. 20.39; BPHS 34.16', g === 'na' ? 'na' : g, `joined by ${sub.map((x) => `${N(x.q)} (read ${x.overall})`).join(', ')}: a node gives "according to the nature of the planet he associates with"`));
    } else out.push(m('node', 'Planet the node joins', 'Phal. 20.39; BPHS 34.16', 'na', `no planet with ${N(p)}; the popular "dispositor" rule has no classical verse found (UNVERIFIED), so it is not used`));
  }
  return out;
}

/** Methods that judge an antardasha lord against its mahadasha lord. */
export function subMethods(c, md, ad) {
  const out = [];
  const n = houseFrom(c.points[md].sign, c.points[ad].sign);
  out.push(m('admd', 'Antardasha lord counted from the mahadasha lord', 'Phal. 20.29', DUSTHANA.includes(n) ? 'bad' : 'good', `${N(ad)} is ${ord(n)} from ${N(md)}: ${DUSTHANA.includes(n) ? '"the effect will be unhappy"' : '"at other houses, it will be good"'}`));
  const t = taraOf(c, ad); const malMD = c.points[md].natural?.nature === 'malefic';
  const g = (x) => ([2, 4, 6, 8, 9].includes(x) ? 'good' : [3, 5, 7].includes(x) && malMD ? 'bad' : 'na');
  const ga = g(t.occupied); const gb = g(t.ruled);
  out.push(m('tara', 'Tara of the antardasha lord', 'JP 18.25; Phal. 20.23', ga === gb ? ga : ga === 'na' ? gb : gb === 'na' ? ga : 'mixed', `${t.text}${ga !== gb && ga !== 'na' && gb !== 'na' ? ' — the two readings disagree' : ''}`));
  const L1 = SIGN_LORDS[c.lagnaSign];
  const enemyMD = rel(ad, md) === -1; const enemyL1 = rel(ad, L1) === -1; const in6 = c.points[ad].house === 6;
  out.push(m('enemy', 'Enmity with the mahadasha lord or Lagna lord', 'Phal. 20.28', enemyMD || enemyL1 || in6 ? 'bad' : 'na',
    [enemyMD && `${N(ad)} is an enemy of ${N(md)}`, enemyL1 && `${N(ad)} is an enemy of the Lagna lord ${N(L1)}`, in6 && `${N(ad)} occupies the 6th`].filter(Boolean).join('; ') || 'no enmity or 6th-house placement'));
  return out;
}

/** BPHS 74.11–13 majority over the methods that apply. */
export function majority(methods) {
  const k = { good: 0, bad: 0, mixed: 0, na: 0 }; for (const x of methods) k[x.grade]++;
  const overall = k.good > k.bad ? 'good' : k.bad > k.good ? 'bad' : (k.good + k.bad + k.mixed) ? 'mixed' : 'na';
  return { ...k, overall, text: `${k.good} good, ${k.bad} bad, ${k.mixed} mixed (${k.na} not applicable) → ${overall === 'na' ? 'no reading' : overall} by majority (BPHS 74.11–13)` };
}

export function gradeDashas(c) {
  const cacheMD = {};
  const md = (p) => (cacheMD[p] ||= (() => { const ms = lordMethods(c, p); return { methods: ms, ...majority(ms) }; })());
  return {
    md,
    ad: (mdLord, adLord) => { const own = lordMethods(c, adLord); const sub = mdLord === adLord ? [] : subMethods(c, mdLord, adLord); const all = [...own, ...sub]; return { methods: all, ...majority(all) }; },
  };
}
