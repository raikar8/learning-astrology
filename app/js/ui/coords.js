// Reads a latitude/longitude pair from what a user copies out of Google Maps (or most map apps):
//   "19.0760, 72.8777"                         (right-click a pin → the top line copies this)
//   "19°04'33.6"N 72°52'39.7"E"               (the place panel's coordinate line)
//   https://www.google.com/maps/place/...!3d19.0760!4d72.8777   (a place link: pin position)
//   https://www.google.com/maps/@19.0760,72.8777,12z            (a map view: its centre)
//   ...?q=19.0760,72.8777 or ?query=...
// Returns { lat, lon, how } or null. Short links (maps.app.goo.gl/...) hold no coordinates.

const inRange = (lat, lon) => Number.isFinite(lat) && Number.isFinite(lon) && Math.abs(lat) <= 90 && Math.abs(lon) <= 180;

export function parseCoordinates(text) {
  const s = String(text || '').trim();
  if (!s) return null;
  let m;
  // Place links: !3d<lat>!4d<lon> is the pin itself, so it wins over the @ map centre.
  if ((m = s.match(/!3d(-?\d+(?:\.\d+)?)!4d(-?\d+(?:\.\d+)?)/))) {
    const lat = +m[1]; const lon = +m[2];
    if (inRange(lat, lon)) return { lat, lon, how: 'pin position in a Google Maps place link' };
  }
  if ((m = s.match(/[?&](?:q|query|ll|destination)=(-?\d+(?:\.\d+)?)(?:,|%2C)\s*(-?\d+(?:\.\d+)?)/i))) {
    const lat = +m[1]; const lon = +m[2];
    if (inRange(lat, lon)) return { lat, lon, how: 'coordinates in the link' };
  }
  if ((m = s.match(/@(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/))) {
    const lat = +m[1]; const lon = +m[2];
    if (inRange(lat, lon)) return { lat, lon, how: 'centre of the map view in the link — check it is on the birthplace' };
  }
  // Degrees-minutes-seconds with hemisphere letters.
  const dms = /(\d{1,3})\s*[°º:\s]\s*(\d{1,2})?\s*['′:\s]?\s*(\d{1,2}(?:\.\d+)?)?\s*["″]?\s*([NSEW])/gi;
  const parts = [...s.matchAll(dms)];
  if (parts.length >= 2) {
    const val = (p) => (+p[1] + (+p[2] || 0) / 60 + (+p[3] || 0) / 3600) * (/[SW]/i.test(p[4]) ? -1 : 1);
    const a = parts[0]; const b = parts[1];
    const latP = /[NS]/i.test(a[4]) ? a : b; const lonP = latP === a ? b : a;
    if (/[NS]/i.test(latP[4]) && /[EW]/i.test(lonP[4])) {
      const lat = val(latP); const lon = val(lonP);
      if (inRange(lat, lon)) return { lat, lon, how: 'degrees, minutes, seconds' };
    }
  }
  // Plain decimal pair, optionally with N/S/E/W letters.
  if ((m = s.match(/^\(?\s*(-?\d+(?:\.\d+)?)\s*°?\s*([NS])?\s*[,;\s]\s*(-?\d+(?:\.\d+)?)\s*°?\s*([EW])?\s*\)?$/i))) {
    let lat = +m[1]; let lon = +m[3];
    if (m[2] && /S/i.test(m[2])) lat = -Math.abs(lat);
    if (m[4] && /W/i.test(m[4])) lon = -Math.abs(lon);
    if (inRange(lat, lon)) return { lat, lon, how: 'decimal degrees' };
  }
  return null;
}

/** Google Maps search URL for a place name, or a map pin at the given coordinates. */
export function mapsUrl(place, lat, lon) {
  if (place && place.trim()) return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.trim())}`;
  if (inRange(lat, lon)) return `https://www.google.com/maps/search/?api=1&query=${lat},${lon}`;
  return 'https://www.google.com/maps';
}
