// Offline birthplace search over GeoNames cities5000 (CC BY 4.0, https://www.geonames.org/):
// about 70,000 places of 5,000+ people, each with coordinates and its IANA time zone.
// The file (data/cities.tsv, built by tools/build_cities.py) is fetched only when the user
// starts typing a place. Nothing typed is sent anywhere.

export const CITY_ATTRIBUTION = 'Places: GeoNames (geonames.org), CC BY 4.0';

/** Lower-case, strip accents and punctuation, so "Aurangābād" matches "aurangabad". */
export function fold(s) {
  return String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();
}

/** Parse the TSV text into { zones, places }. Each place: { name, cc, lat, lon, tz, pop, alts, keys }. */
export function parseCities(text) {
  const lines = text.split(/\r?\n/);
  const zones = lines[1].split('|');
  const places = [];
  for (let i = 2; i < lines.length; i++) {
    const l = lines[i];
    if (!l) continue;
    const f = l.split('\t');
    const alts = f[6] ? f[6].split('|') : [];
    places.push({ name: f[0], cc: f[1], lat: +f[2], lon: +f[3], tz: zones[+f[4]], pop: +f[5], alts, keys: [fold(f[0]), ...alts.map(fold)] });
  }
  return { zones, places };
}

/**
 * Places whose name (or an older/alternate name) starts with the query, then those containing
 * it; larger places first. An optional ", country" part narrows by country name or code.
 */
export function searchCities(db, query, limit = 12, countryName = (cc) => cc) {
  const [rawPlace, rawCountry] = String(query).split(',');
  const q = fold(rawPlace || '');
  const c = fold(rawCountry || '');
  if (q.length < 2) return [];
  const prefix = []; const inner = [];
  for (const p of db.places) {
    if (c && !(fold(p.cc) === c || fold(countryName(p.cc)).startsWith(c))) continue;
    // 2 = the whole name (current or older) equals the query, 1 = a name starts with it, 0 = a later word does.
    let best = -1;
    for (const key of p.keys) {
      if (key === q) { best = 2; break; }
      if (key.startsWith(q)) best = Math.max(best, 1);
      else if (best < 0 && key.includes(` ${q}`)) best = 0;
    }
    if (best >= 1) prefix.push([best, p]); else if (best === 0) inner.push(p);
    if (prefix.length > 4000) break;
  }
  prefix.sort((a, b) => b[0] - a[0] || b[1].pop - a[1].pop);
  inner.sort((a, b) => b.pop - a.pop);
  return [...prefix.map((x) => x[1]), ...inner].slice(0, limit);
}

/** Label shown in the suggestion list; coordinates added so same-named places can be told apart. */
export function cityLabel(p, countryName = (cc) => cc) {
  return `${p.name}, ${countryName(p.cc)} (${p.lat.toFixed(2)}, ${p.lon.toFixed(2)})`;
}
