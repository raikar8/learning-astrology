// Small angle helpers shared by every module.

export const DEG = Math.PI / 180;
export const norm360 = (x) => ((x % 360) + 360) % 360;
export const sind = (x) => Math.sin(x * DEG);
export const cosd = (x) => Math.cos(x * DEG);
export const tand = (x) => Math.tan(x * DEG);
export const atan2d = (y, x) => norm360(Math.atan2(y, x) / DEG);

/** 123.456 → "123°27′22″" */
export function dms(x, { signed = false } = {}) {
  const neg = x < 0;
  let v = Math.abs(x);
  let d = Math.floor(v);
  let m = Math.floor((v - d) * 60);
  let s = Math.round(((v - d) * 60 - m) * 60);
  if (s === 60) { s = 0; m += 1; }
  if (m === 60) { m = 0; d += 1; }
  const sign = neg ? '−' : (signed ? '+' : '');
  return `${sign}${d}°${String(m).padStart(2, '0')}′${String(s).padStart(2, '0')}″`;
}

/** Degrees within a sign as d°m′ (no seconds), for chart labels. */
export function dm(x) {
  const d = Math.floor(x);
  let m = Math.round((x - d) * 60);
  if (m === 60) return `${d + 1}°00′`;
  return `${d}°${String(m).padStart(2, '0')}′`;
}

export const fixed = (x, n = 6) => Number(x).toFixed(n);
