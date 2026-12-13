// North Indian and South Indian chart drawings (SVG strings).
// North Indian: houses are fixed (house 1 is always the top diamond); sign numbers move.
// South Indian: signs are fixed (Pisces top-left, clockwise); the Lagna sign is marked.

import { SIGN_SHORT } from '../core/constants.js';
import { dm } from '../core/math.js';

const S = 360;          // drawing size
const H = S / 2;
const Q = S / 4;

// Polygons for houses 1–12 (counter-clockwise from the top), North Indian layout.
const NORTH_POLYS = {
  1: [[H, 0], [3 * Q, Q], [H, H], [Q, Q]],
  2: [[0, 0], [H, 0], [Q, Q]],
  3: [[0, 0], [Q, Q], [0, H]],
  4: [[0, H], [Q, Q], [H, H], [Q, 3 * Q]],
  5: [[0, H], [Q, 3 * Q], [0, S]],
  6: [[0, S], [Q, 3 * Q], [H, S]],
  7: [[H, S], [Q, 3 * Q], [H, H], [3 * Q, 3 * Q]],
  8: [[H, S], [3 * Q, 3 * Q], [S, S]],
  9: [[S, S], [3 * Q, 3 * Q], [S, H]],
  10: [[S, H], [3 * Q, 3 * Q], [H, H], [3 * Q, Q]],
  11: [[S, H], [3 * Q, Q], [S, 0]],
  12: [[S, 0], [3 * Q, Q], [H, 0]],
};
// Where to print the sign number inside each house (near the centre-facing corner).
const NORTH_NUM = {
  1: [H, H - 16], 2: [Q, Q - 12], 3: [Q - 12, Q], 4: [H - 16, H], 5: [Q - 12, 3 * Q], 6: [Q, 3 * Q + 12],
  7: [H, H + 16], 8: [3 * Q, 3 * Q + 12], 9: [3 * Q + 12, 3 * Q], 10: [H + 16, H], 11: [3 * Q + 12, Q], 12: [3 * Q, Q - 12],
};

function centroid(poly) {
  const n = poly.length;
  return [poly.reduce((s, p) => s + p[0], 0) / n, poly.reduce((s, p) => s + p[1], 0) / n];
}

function labelFor(p, showDeg) {
  const r = p.retro ? '℞' : '';
  const v = p.vargottama && p.key !== 'As' ? '•' : '';
  const deg = showDeg ? ` ${dm(p.deg)}` : '';
  return `${p.key}${r}${v}${deg}`;
}

/**
 * points: array of { key, sign, deg, retro, vargottama } for the chart being drawn.
 * lagnaSign: sign index of house 1 in this chart.
 */
export function northChart(points, lagnaSign, { title = '', showDeg = true } = {}) {
  const byHouse = {};
  for (const p of points) {
    const h = ((p.sign - lagnaSign + 12) % 12) + 1;
    (byHouse[h] ||= []).push(p);
  }
  let svg = `<svg viewBox="-2 -2 ${S + 4} ${S + 4}" class="chart" role="img" aria-label="North Indian chart ${title}">`;
  svg += `<rect x="0" y="0" width="${S}" height="${S}" class="frame"/>`;
  for (let h = 1; h <= 12; h++) {
    const poly = NORTH_POLYS[h];
    svg += `<polygon points="${poly.map((p) => p.join(',')).join(' ')}" class="house h${h}" data-house="${h}"><title>House ${h}</title></polygon>`;
    const [nx, ny] = NORTH_NUM[h];
    svg += `<text x="${nx}" y="${ny}" class="signnum">${((lagnaSign + h - 1) % 12) + 1}</text>`;
    const list = byHouse[h] || [];
    const [cx, cy] = centroid(poly);
    // Small corner triangles hold fewer lines comfortably: tighten spacing when crowded.
    const lineH = list.length > 3 && ![1, 4, 7, 10].includes(h) ? 11 : 14;
    const y0 = cy - ((list.length - 1) * lineH) / 2;
    list.forEach((p, i) => {
      svg += `<text x="${cx}" y="${y0 + i * lineH}" class="pl ${p.key === 'As' ? 'asc' : ''} ${list.length > 3 ? 'tight' : ''}" data-point="${p.key}">${labelFor(p, showDeg)}</text>`;
    });
  }
  svg += '</svg>';
  return svg;
}

// South Indian grid: [row, col] for each sign index.
const SOUTH_CELLS = [[0, 1], [0, 2], [0, 3], [1, 3], [2, 3], [3, 3], [3, 2], [3, 1], [3, 0], [2, 0], [1, 0], [0, 0]];

export function southChart(points, lagnaSign, { title = '', showDeg = true } = {}) {
  const cell = S / 4;
  const bySign = {};
  for (const p of points) (bySign[p.sign] ||= []).push(p);
  let svg = `<svg viewBox="-2 -2 ${S + 4} ${S + 4}" class="chart" role="img" aria-label="South Indian chart ${title}">`;
  svg += `<rect x="0" y="0" width="${S}" height="${S}" class="frame"/>`;
  for (let s = 0; s < 12; s++) {
    const [r, c] = SOUTH_CELLS[s];
    const x = c * cell;
    const y = r * cell;
    const house = ((s - lagnaSign + 12) % 12) + 1;
    svg += `<rect x="${x}" y="${y}" width="${cell}" height="${cell}" class="house" data-house="${house}"><title>${SIGN_SHORT[s]} — house ${house}</title></rect>`;
    svg += `<text x="${x + 5}" y="${y + 13}" class="signname">${SIGN_SHORT[s]}</text>`;
    if (s === lagnaSign) {
      svg += `<line x1="${x}" y1="${y + 22}" x2="${x + 22}" y2="${y}" class="lagnamark"/>`;
    }
    const list = bySign[s] || [];
    const lineH = 13;
    const y0 = y + cell / 2 - ((list.length - 1) * lineH) / 2 + 6;
    list.forEach((p, i) => {
      svg += `<text x="${x + cell / 2}" y="${y0 + i * lineH}" class="pl ${p.key === 'As' ? 'asc' : ''}" data-point="${p.key}">${labelFor(p, showDeg)}</text>`;
    });
  }
  svg += `<rect x="${cell}" y="${cell}" width="${2 * cell}" height="${2 * cell}" class="centre"/>`;
  svg += `<text x="${H}" y="${H - 4}" class="ctitle-big">${title}</text>`;
  svg += `<text x="${H}" y="${H + 14}" class="ctitle-sub">Lagna ${SIGN_SHORT[lagnaSign]}</text>`;
  svg += '</svg>';
  return svg;
}
