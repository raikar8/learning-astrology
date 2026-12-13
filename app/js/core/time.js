// Step 1 and 2 of the pipeline: local civil time → Universal Time → Julian Day.

/**
 * Offset of an IANA time zone from UTC, in minutes, at a given UTC instant.
 * Uses the browser's built-in time-zone database (the IANA tz database), which records
 * historical changes such as India's wartime +6:30 (1942–45).
 */
export function zoneOffsetMinutes(timeZone, utcMs) {
  const fmt = new Intl.DateTimeFormat('en-US', {
    timeZone, hourCycle: 'h23',
    year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit',
  });
  const p = Object.fromEntries(fmt.formatToParts(new Date(utcMs)).map((x) => [x.type, x.value]));
  const asUtc = makeUtcMs(+p.year, +p.month, +p.day, +p.hour, +p.minute, +p.second);
  return Math.round((asUtc - utcMs) / 60000);
}

/** Date.UTC that also works for years 0–99 (Date.UTC maps those to 1900–1999). */
export function makeUtcMs(y, mo, d, h = 0, mi = 0, s = 0) {
  const t = new Date(Date.UTC(2000, mo - 1, d, h, mi, s));
  t.setUTCFullYear(y);
  return t.getTime();
}

/**
 * Convert a local wall-clock time to UTC.
 * input: { year, month, day, hour, minute, second, tzMode: 'zone'|'offset', timeZone, offsetMinutes }
 * Returns { utcMs, offsetMinutes, explanation }.
 */
export function localToUtc(input) {
  const wall = makeUtcMs(input.year, input.month, input.day, input.hour, input.minute, input.second || 0);
  if (input.tzMode === 'offset') {
    const off = input.offsetMinutes;
    return { utcMs: wall - off * 60000, offsetMinutes: off, source: 'manual offset' };
  }
  // Iterate: the offset depends on the instant, which depends on the offset.
  let guess = wall;
  let off = 0;
  for (let i = 0; i < 3; i++) {
    off = zoneOffsetMinutes(input.timeZone, guess);
    guess = wall - off * 60000;
  }
  return { utcMs: guess, offsetMinutes: off, source: `IANA tz database: ${input.timeZone}` };
}

export function formatOffset(min) {
  const sign = min < 0 ? '−' : '+';
  const a = Math.abs(min);
  return `${sign}${String(Math.floor(a / 60)).padStart(2, '0')}:${String(a % 60).padStart(2, '0')}`;
}

/**
 * Julian Day from a Gregorian/Julian calendar date (Meeus, Astronomical Algorithms, ch. 7).
 * Returns the number and the intermediate values so the UI can show the working.
 */
export function julianDay(y, m, dayFraction) {
  let Y = y;
  let M = m;
  if (M <= 2) { Y -= 1; M += 12; }
  const gregorian = (y > 1582) || (y === 1582 && (m > 10 || (m === 10 && dayFraction >= 15)));
  const A = Math.floor(Y / 100);
  const B = gregorian ? 2 - A + Math.floor(A / 4) : 0;
  const jd = Math.floor(365.25 * (Y + 4716)) + Math.floor(30.6001 * (M + 1)) + dayFraction + B - 1524.5;
  return { jd, Y, M, A, B, gregorian };
}

/** UTC parts from a millisecond timestamp. */
export function utcParts(ms) {
  const d = new Date(ms);
  return {
    year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, day: d.getUTCDate(),
    hour: d.getUTCHours(), minute: d.getUTCMinutes(), second: d.getUTCSeconds() + d.getUTCMilliseconds() / 1000,
  };
}
