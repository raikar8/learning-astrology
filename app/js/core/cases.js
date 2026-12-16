// Case studies: famous charts with dated life events (data/cases.json, built by tools/build_cases.mjs).
// This module only lines facts up — which dasha periods ran, where the slow planets were by transit,
// and which houses the period lords rule and occupy. It never says why an event happened.

import { dashaAt, siderealAt, transitHouse } from './timing.js';
import { lordships } from './jyotish.js';
import { signOf } from './jyotish.js';

export const TRUST_TEXT = {
  timing: 'AA/A — recorded time (birth record, or quoted from memory). Suitable for dasha and house work.',
  caution: 'B — time from a biography or autobiography. Lagna-level conclusions need caution.',
  unsafe: 'C/DD — rectified, approximate or conflicting times. Do not use for houses, Lagna or dasha timing.',
  untimed: 'X/unrated — no reliable birth time. Only sign positions of slow planets are meaningful.',
};

/** Signed offset text with seconds when needed, e.g. +05:21:10. */
export function offsetText(hours) {
  const sgn = hours < 0 ? '-' : '+';
  let s = Math.round(Math.abs(hours) * 3600);
  const h = Math.floor(s / 3600); s -= h * 3600;
  const m = Math.floor(s / 60); s -= m * 60;
  const p = (n) => String(n).padStart(2, '0');
  return `${sgn}${p(h)}:${p(m)}${s ? `:${p(s)}` : ''}`;
}

/** Chart input for a case: the clock time as recorded, with the offset the research notes give (LMT or zone). */
export function caseInput(rec) {
  const [year, month, day] = rec.date.split('-').map(Number);
  const [hour = 12, minute = 0, second = 0] = (rec.time && /^\d/.test(rec.time) ? rec.time : '12:00').split(':').map(Number);
  return {
    name: rec.name, place: rec.place, year, month, day, hour, minute, second,
    latitude: rec.lat, longitude: rec.lon, tzMode: 'offset',
    offsetMinutes: rec.utcOffset * 60, offsetText: offsetText(rec.utcOffset), timeZone: rec.tzName || 'UTC',
  };
}

/**
 * An event date may be a year, a month or a day. Returns the span it covers (UT ms) and its midpoint.
 */
export function eventSpan(dateStr) {
  const m = String(dateStr).match(/^(\d{4})(?:-(\d{2}))?(?:-(\d{2}))?/);
  if (!m) return null;
  const y = +m[1]; const mo = m[2] ? +m[2] : null; const d = m[3] ? +m[3] : null;
  let from; let to; let precision;
  if (d) { from = Date.UTC(y, mo - 1, d); to = from + 86400000; precision = 'day'; }
  else if (mo) { from = Date.UTC(y, mo - 1, 1); to = Date.UTC(y, mo, 1); precision = 'month'; }
  else { from = Date.UTC(y, 0, 1); to = Date.UTC(y + 1, 0, 1); precision = 'year'; }
  return { from, to, mid: (from + to) / 2, precision };
}

/** Life-area tag from the event wording (keyword match — DERIVED, for filtering only). 'death' events are not
 * shown: longevity is outside this app's scope. */
export function eventArea(text) {
  const t = text.toLowerCase();
  if (/\bdeath\b|\bdies\b|\bdied\b|assassinat|killed|suicide|funeral|murder/.test(t)) return 'death';
  if (/marri|wedding|weds|divorc|spouse|wife|husband|engaged/.test(t)) return 'marriage';
  if (/graduat|degree|school|college|universit|studies|studied|student|doctorate|phd|exam|enrol|educat/.test(t)) return 'study';
  if (/emigrat|voyage|sails|arriv|travel|tour|moves to|moved to|exile|leaves for|left for|abroad|journey/.test(t)) return 'travel';
  return 'career';
}

/** Houses a planet rules and occupies, counted from the Lagna (whole signs). */
export function lordRole(c, p) {
  const own = lordships(c.lagnaSign)[p] || [];
  return { rules: own, sits: c.points[p].house };
}

/**
 * Everything the app can line up for one event: the three dasha levels at the event's midpoint
 * (or every antardasha that overlaps a year-only date), and Jupiter, Saturn and Rahu by transit,
 * counted from the natal Lagna and Moon.
 */
export function eventContext(c, ev) {
  const span = eventSpan(ev.date);
  if (!span) return null;
  const at = dashaAt(c.dasha, span.mid);
  const overlapping = [];
  for (const md of c.dasha.periods) for (const ad of md.antar) {
    if (ad.end > span.from && ad.start < span.to) overlapping.push({ md: md.lord, ad: ad.lord, start: ad.start, end: ad.end });
  }
  const pos = siderealAt(span.mid, c.settings);
  const moonSign = c.points.Mo.sign;
  const transit = {};
  for (const k of ['Ju', 'Sa', 'Ra']) {
    transit[k] = { sign: signOf(pos[k].lon), fromLagna: transitHouse(pos[k].lon, c.lagnaSign), fromMoon: transitHouse(pos[k].lon, moonSign) };
  }
  return { span, at, overlapping, transit, area: eventArea(ev.event) };
}
