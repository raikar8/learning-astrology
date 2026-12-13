# Shadbala cross-check: this app vs PyJHora 5.0.6

PyJHora is an independent open-source Jyotish library in Python. It cites B.V. Raman's *Graha and Bhava Balas* tables. Both programs were run on the same eight charts:

- the Mumbai 1990 test chart, born before sunrise;
- seven other charts from 1950 to 2023, in both hemispheres and at day and night.

PyJHora was used only for checking. It is not shipped with the app. To regenerate the reference values, run `tests/make_shadbala_reference.py`; the values are saved in `tests/shadbala_reference.json`. The comparisons run in `npm test` (section 12).

Rule text was checked in the BPHS e-text (Santhanam), ch. 27–28. Verse numbers come from unproofread OCR.

## Parts that agree

| Part | Largest difference (virupas) | Notes |
|---|---|---|
| Uchcha (27.1) | 0.007 | Santhanam's worked example (Sun Pi 12°15′ → 50.75) also passes |
| Ojayugma (27.4½) | 0 | |
| Kendradi (27.5) | 0 | whole-sign houses in both |
| Tribhaga (27.12) | 0 | |
| Naisargika (27.14) | 0 | |
| Year lord, weekday lord (27.13) | identical on all 8 charts | the app counts days since creation from Burgess's Surya Siddhanta figure; PyJHora uses Raman's tables |
| Month lord (27.13) | identical on all 7 charts born after sunrise | see the hour/month lord row below for the pre-sunrise chart |
| Ayana (27.15–17) | 0.075 | after the fix below |
| Dig (27.7) | 0.007 | once PyJHora's value is folded at 180°, as the verse says (see below) |
| Cheshta, Mars/Jupiter/Saturn/Venus (27.24–25) | 1.2 | different mean-motion tables: PyJHora uses Ujjain-epoch tables, the app modern mean elements |
| Drik, quarter-only reading (27.19) | 0.022 | once Saturn's aspect is allowed past 60, as PyJHora does (see below) |

## A fix made in the app

**Ayana bala.** The app first took each planet's true declination, which includes its latitude. The verse's khanda method works from the sayana longitude alone. It looks up the kranti (declination) of the planet's degree on the ecliptic, sin δ = sin ε · sin λ. PyJHora does the same.

The app now uses the ecliptic-degree kranti. This changed the Moon, Mars, Mercury and Venus by up to 3 virupas. Santhanam's simplified formula, (23°27′ ± kranti) × 60 ÷ 46°54′, is still used in place of the khanda table.

## Where PyJHora departs from the BPHS text

The app follows the verse in each of these cases.

| Part | PyJHora 5.0.6 | BPHS (Santhanam) | Effect on the Mumbai chart |
|---|---|---|---|
| Dig (27.7) | uses the raw difference and never folds it | "If the sum is above 180 degrees, deduct the sum from 360" | Venus 95.3 (above the maximum of 60) vs 24.7 |
| Paksha (27.10–11) | does not fold the Moon–Sun distance | "If the sum exceeds 6 Rasis, deduct the same from 12" | Jupiter and Venus 85.0, malefics −25.0, vs 35.0 / 25.0 |
| Cheshta (27.24–25; 28.3–4) | does not fold the cheshta kendra; gives the Sun and Moon 0 | kendra folded at 6 signs (28.3–4); the Sun's Cheshta = its Ayana bala, the Moon's = its Paksha bala (27.18) | Venus 97.4 vs 23.7 |
| Planetary war (27.20; Surya Siddhanta 7) | always pairs the two closest planets, even 16° apart, and divides by disc diameters | war only within 1°; the difference in Shadbala passes from loser to victor | a false Mercury–Venus "war" (±7.4) |
| Hora lord (27.13 note) | formula `(hours + weekday + 1) mod 7` gives Jupiter for the first hora of a Sunday (checked by running it) | "The first Hora of the day is ruled by the Lord of the week day" | Saturn vs Sun |
| Month lord (27.13 note) | does not step a pre-sunrise birth back to the previous day (it does this for the weekday lord) | the day runs from sunrise | Saturn vs Jupiter; once the day is corrected, PyJHora's own count gives Jupiter |
| Natonnata (27.8–9) | measures from a midnight it derives in clock time | from "the apparent birth time" | up to 1.8 virupas; the app's value matches a hand calculation for Kolkata 1950 (52.15) |
| Saturn's aspect, 60–90° (26.6–8) | not capped, so up to 90 virupas | 60 virupas is a full aspect (PyJHora's own code has a TODO asking why it exceeds 60) | the app caps at 60 (DERIVED) |

## Real differences in reading

These are not errors on either side. Both are shown in the app.

| Part | PyJHora (Raman) | BPHS e-text |
|---|---|---|
| Saptavargaja points (27.2–4) | great friend 22.5, friend 15, neutral 7.5, enemy 3.75, great enemy 1.875 | 20, 15, 10, 4, 2 |
| Drekkana bala (27.6) | male 1st, neuter 2nd, female 3rd | male, female, neuter in the 1st, 2nd, 3rd |
| Drik bala (27.19) | ¼ of all aspects, Jupiter and Mercury included, with no full addition | ¼ of benefic aspects added and ¼ of malefic aspects taken away, then "super add the entire Drishti of Budh and Guru". The app counts Jupiter and Mercury in full; the quarter-only value is shown in each Drik row |
| Moon's Paksha bala | doubled, and computed as a malefic when the Moon wanes | the text read here does not double it; the app uses the Moon's brightness (the benefic value) whatever the phase (DERIVED) |

## Not resolved

- **Mercury's Cheshta** differs by a steady 4.4 virupas, about 13° of cheshta kendra, on every chart from 1950 to 2023. That pattern points to a different epoch value for Mercury in PyJHora's Ujjain table compared with the modern mean elements. Neither side can be called right without the Surya Siddhanta tables themselves.
- **Totals** cannot be compared directly, because of the departures and readings above. On the Mumbai chart, after the Ayana fix, the app gives:
  - Sun 555.7 (142% of required)
  - Moon 482.6 (134%)
  - Mars 501.7 (167%)
  - Mercury 456.7 (109%)
  - Jupiter 516.2 (132%)
  - Venus 383.2 (116%)
  - Saturn 519.8 (173%)
- A third implementation, or Raman's printed worked example, would settle the Sun's high total. The Sun gets its Ayana bala doubled and also, under 27.18, an undoubled Cheshta.
