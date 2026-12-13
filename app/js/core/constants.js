// Core Jyotish reference data. Every table carries its source so the UI can show provenance.
// Labels: CLASSICAL (text + verse), DERIVED (arithmetic), MODERN (author).

export const SIGNS = [
  'Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo',
  'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces',
];
export const SIGN_SHORT = ['Ar', 'Ta', 'Ge', 'Cn', 'Le', 'Vi', 'Li', 'Sc', 'Sg', 'Cp', 'Aq', 'Pi'];
export const SIGN_SANSKRIT = [
  'Mesha', 'Vrishabha', 'Mithuna', 'Karka', 'Simha', 'Kanya',
  'Tula', 'Vrischika', 'Dhanu', 'Makara', 'Kumbha', 'Meena',
];

// Planet keys used throughout the app.
export const PLANETS = ['Su', 'Mo', 'Ma', 'Me', 'Ju', 'Ve', 'Sa', 'Ra', 'Ke'];
export const PLANET_NAMES = {
  Su: 'Sun', Mo: 'Moon', Ma: 'Mars', Me: 'Mercury', Ju: 'Jupiter',
  Ve: 'Venus', Sa: 'Saturn', Ra: 'Rahu', Ke: 'Ketu', As: 'Lagna',
};

// Sign lords. Saravali 3.11: "Mars, Venus, Mercury, Moon, Sun, Mercury, Venus, Mars,
// Jupiter, Saturn, Saturn and Jupiter are the Lords, respectively, of Aries to Pisces".
export const SIGN_LORDS = ['Ma', 'Ve', 'Me', 'Mo', 'Su', 'Me', 'Ve', 'Ma', 'Ju', 'Sa', 'Sa', 'Ju'];
export const SIGN_LORDS_SOURCE = 'CLASSICAL · Saravali 3.11';

// Movable / fixed / dual (chara / sthira / dwiswabhava): index mod 3.
export const SIGN_QUALITY = ['Movable', 'Fixed', 'Dual'];
// Element by index mod 4.
export const SIGN_ELEMENT = ['Fire', 'Earth', 'Air', 'Water'];

export const NAKSHATRAS = [
  'Ashwini', 'Bharani', 'Krittika', 'Rohini', 'Mrigashira', 'Ardra', 'Punarvasu',
  'Pushya', 'Ashlesha', 'Magha', 'Purva Phalguni', 'Uttara Phalguni', 'Hasta',
  'Chitra', 'Swati', 'Vishakha', 'Anuradha', 'Jyeshtha', 'Mula', 'Purva Ashadha',
  'Uttara Ashadha', 'Shravana', 'Dhanishtha', 'Shatabhisha', 'Purva Bhadrapada',
  'Uttara Bhadrapada', 'Revati',
];

// Vimshottari order and years. BPHS (Santhanam) 46.12–15: "Beginning from Krittika the
// lords of Dasas are the Sun, the Moon, Mars, Rahu, Jupiter, Saturn, Mercury, Ketu and Venus".
// Counting from Ashwini instead (DERIVED) gives Ketu first; the lord of any nakshatra is the same.
export const DASHA_ORDER = ['Ke', 'Ve', 'Su', 'Mo', 'Ma', 'Ra', 'Ju', 'Sa', 'Me'];
export const DASHA_YEARS = { Ke: 7, Ve: 20, Su: 6, Mo: 10, Ma: 7, Ra: 18, Ju: 16, Sa: 19, Me: 17 };
export const DASHA_SOURCE = 'CLASSICAL · BPHS (Santhanam) 46.12–15';

export const NAK_SPAN = 360 / 27;   // 13°20′
export const PADA_SPAN = 360 / 108; // 3°20′

// Dignity zones. BPHS (Santhanam) 3.49–54. Deep exaltation degree is shown as information.
// Each entry: sign index, from°, to°, label. Checked in order; first match wins.
export const DIGNITY_ZONES = {
  Su: [[4, 0, 20, 'Moolatrikona'], [4, 20, 30, 'Own sign'], [0, 0, 30, 'Exalted'], [6, 0, 30, 'Debilitated']],
  Mo: [[1, 0, 3, 'Exalted'], [1, 3, 30, 'Moolatrikona'], [3, 0, 30, 'Own sign'], [7, 0, 30, 'Debilitated']],
  Ma: [[0, 0, 12, 'Moolatrikona'], [0, 12, 30, 'Own sign'], [7, 0, 30, 'Own sign'], [9, 0, 30, 'Exalted'], [3, 0, 30, 'Debilitated']],
  Me: [[5, 0, 15, 'Exalted'], [5, 15, 20, 'Moolatrikona'], [5, 20, 30, 'Own sign'], [2, 0, 30, 'Own sign'], [11, 0, 30, 'Debilitated']],
  Ju: [[8, 0, 10, 'Moolatrikona'], [8, 10, 30, 'Own sign'], [11, 0, 30, 'Own sign'], [3, 0, 30, 'Exalted'], [9, 0, 30, 'Debilitated']],
  Ve: [[6, 0, 15, 'Moolatrikona'], [6, 15, 30, 'Own sign'], [1, 0, 30, 'Own sign'], [11, 0, 30, 'Exalted'], [5, 0, 30, 'Debilitated']],
  Sa: [[10, 0, 20, 'Moolatrikona'], [10, 20, 30, 'Own sign'], [9, 0, 30, 'Own sign'], [6, 0, 30, 'Exalted'], [0, 0, 30, 'Debilitated']],
};
export const DEEP_EXALTATION = { Su: [0, 10], Mo: [1, 3], Ma: [9, 28], Me: [5, 15], Ju: [3, 5], Ve: [11, 27], Sa: [6, 20] };
export const DIGNITY_SOURCE = 'CLASSICAL · BPHS (Santhanam) 3.49–54';

// Natural benefic / malefic. BPHS (Santhanam) 3.11: "the Sun, Saturn, Mars, decreasing Moon,
// Rahu and Ketu are malefics while the rest are benefics. Mercury, however, is a malefic if he
// joins a malefic."
export const NATURAL_NATURE_SOURCE = 'CLASSICAL · BPHS (Santhanam) 3.11';
