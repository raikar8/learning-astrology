# Learning Astrology

A learning tool for Vedic (Jyotish) astrology, built from the classical texts.

It reads a birth chart (North or South Indian style), finds the yogas and planetary combinations present, and shows **what to check and why**: the calculations and the classical reasoning behind each rule.

> **This app does not predict.** It gives the student tools and reasoning. The conclusion is always the student's own.

## Principles

1. **Classical sources only.** Every rule cites its text and chapter/verse: BPHS, Brihat Jataka, Saravali, Phaladeepika, Jataka Parijata, Laghu Parashari, Uttara Kalamrita, Jaimini Upadesa Sutras, and the KP Readers for KP.
2. **Labelled provenance.** Methods from modern teachers are marked *modern/secondary* with the author's name. Anything without a traceable source is marked *unverified*.
3. **Disagreements shown.** Where texts or translations differ, both versions are given rather than merged.
4. **Show the math.** Every derived value (D-charts, dasha balance, KP sub-lords, Ashtakoota points) can be expanded step by step.

## Syllabus scope

| Area | Topics |
|---|---|
| Foundations | Sidereal zodiac, ayanamsa, grahas, rashis, bhavas, nakshatras, chart formats |
| Relationships | Dignity, friendships, drishti (aspects), lordship, karakas, natural vs functional benefics/malefics per Lagna |
| Divisional charts | Shodashavarga derivation rules, vargottama |
| Strength | Shadbala, Ashtakavarga |
| Classical rules | Laghu Parashari, Phaladeepika, Saravali, yogas with cancellations |
| Timing | Vimshottari, Yogini, Ashtottari, Chara and Narayana dashas, gochara (transits) |
| Other systems | Jaimini, KP, Nadi, Prashna, Varshaphala (Tajika), Lal Kitab |
| Applied | Muhurta, Ashtakoota matching, delineation checklist |
| Practice | Example charts from published books, with sources and Rodden ratings |

## Using the app

The app is a static web page: no build step and no server-side code. Birth data stays in your browser. For the birthplace, type a town or city: about 70,000 places of 5,000+ people from [GeoNames](https://www.geonames.org/) (CC BY 4.0) are searched offline, including older names such as Bombay or Madras, and choosing one fills in the latitude, longitude and time zone. For a smaller place, press **Find on Google Maps**, right-click the place on the map, click the coordinates at the top of the menu, and paste them (or the Maps link) into the box below; only then is the place name sent, to Google.

```
npm install          # once: fetches astronomy-engine for the tests
npm run serve        # serves app/ at http://localhost:8080
npm test             # checks the calculations against Swiss Ephemeris reference values
```

Or open it with any static file server pointed at `app/` (GitHub Pages works too).

What it does today:

- **Custom charts.** Date, time, place (offline city list or your own latitude/longitude), and a historical time zone (IANA database, so India's 1942–45 war time is applied) or a manual offset. Charts can be saved in the browser.
- **North and South Indian charts** for D1 and any of the 16 divisional charts.
- **How it's calculated.** All eight steps from clock time to houses, with the formula and this chart's actual numbers: UT, Julian Day, obliquity and nutation, tropical positions, ayanamsa, sidereal positions, sidereal time and Lagna, whole-sign and Sripati houses.
- **Planets.** Sign, nakshatra and pada, whole-sign house, bhava chalit with strength, dignity (BPHS 3.49–54), speed and retrogression. Click any planet for its full working.
- **Benefic / malefic.** Natural nature (BPHS 3.11) beside functional nature for the chart's Lagna (BPHS 34), as a step-by-step reasoning chain.
- **Divisional charts.** All 16 vargas drawn as charts in the chosen style, each with its BPHS 7.1–8 use; click a planet for the arithmetic and the BPHS 6 rule. A table view is kept under a fold.
- **Life areas.** Career, study, travel/foreign residence and marriage, each as a reading sequence of cited checks: before any area, the anchor, the house, its lord, karakas, navamsa, other vargas, Jaimini (chara karakas, Karakamsa, Upapada, Darakaraka), and modern methods in their own column. Every check shows what was computed, the rule, its verse, its label and its weight class (D1 = 1, navamsa = ½, D10/D16/D60 = ¼ per Phaladeepika 3.3; Jaimini and modern columns never added to the classical tally). A balance-of-indications chart and gate badges summarise the evidence without a verdict. A timing chart shows, for all four areas across the life, the dasha sub-periods whose lords time the area (graded per B.V. Raman, labelled modern), the Jupiter–Saturn double transit (K.N. Rao, modern), and where both coincide. The order of the steps is labelled DERIVED: no classical text numbers them.
- **Transits.** Every planet's transit on any date (or on a case study's event date), judged from the natal Moon through Phaladeepika 26 verse by verse: good houses (26.2), vedha with its exemptions (26.3–8), dignity and combustion (26.31–32), contrary aspects (26.30). Beside each: the planet's own Ashtakavarga bindus on the 1–8 scale of Phaladeepika 23.11, the sign total on both classical scales, the kakshya and whether its lord gave a bindu (23.16–19), and the part of the sign in which the planet acts (26.25). A two-year grid shows the result week by week. A star-level card shows each planet's Latta (Phaladeepika 26.42–47: the counted star, whether it falls on the birth star, the effect named, and the 26.47 rule when several coincide) and the planets in the stars of 26.28. It also applies the seven-line star vedha of 26.26–27 (the Sun or another planet in the star that pierces the birth, 10th or 19th star), with the 14 lines read from the printed diagram (Sastri 1950, p. 297). The dasha table gives each mahadasha lord's star from the birth star (Jataka Parijata 18.23), its sign's rising mode (Phaladeepika 20.33; JP 18.24), and each antardasha lord's tara in both readings (JP 18.25; Phal. 20.23). Under Life areas → Marriage, the classical timing verses (Phal. 10.12–14; JP 14.27–30, with JP 14.27's "figures" read as longitudes after Sastri's notes to JP 13.48–49) are drawn one row per verse, not merged.
- **Rule tests.** Every timing rule the app draws (the four life-area dasha and transit rules, three KP period rules per area at increasing strictness, and the eight classical marriage-timing verses: 36 in all) is tested against the dated events of the AA/A case charts: how much of a life its window is open, how many events fall inside it, and how many would by chance. Chance is age-matched (the same event ages on the other charts), the p-value comes from a seeded shuffle, and a Bonferroni correction allows for the number of rules tested. Built by `tools/build_backtest.mjs` into `app/data/backtest.json`. With the default settings no rule beats chance after the correction; the tab shows every number and every event. A second panel tests the chart **promise**: each Life-areas check is scored on every chart, and charts with an event of the area recorded are compared with charts without (permutation test, Bonferroni). Built by `tools/build_promise.mjs` into `app/data/promise.json`. Marriage is also split into "divorce or a second marriage recorded" against "one marriage, no divorce". No check survives the correction.
- **Guided readings.** A teacher for one chart and one dated event: eight lessons, one per category (Vivekananda, Marie Curie, Obama, Elvis Presley, Tom Hanks, Frida Kahlo, Nixon, Steve Jobs), or any event of any case chart. It walks through the reading in order: is the birth time trustworthy, the frame (Lagna, its lord, Moon, Sun), the promise layer by layer (house, lord, karakas, navamsa, other vargas, Jaimini, modern methods), the weighing (BPHS 74.11–13 majority), the dasha and the transits on the event date, then how often the same factors were present anyway, and a second event of the same life for comparison. Every step names whose method it is (Parashara, Mantreswara, Vaidyanatha, Kalyanavarma, Jaimini; Raman, K.N. Rao, P.V.R. Narasimha Rao as modern), what that method looks at, and what the chart shows, with the verse, and highlights the houses on the chart. The order of the steps is DERIVED; the engine is `app/js/core/lesson.js`.
- **KP.** Krishnamurti Paddhati, kept in its own tab because it is a different (modern) method: Placidus cusps with each cusp as the start of its house, the Krishnamurti ayanamsa, the 249-sub table, sign/star/sub/sub-sub lords of every cusp and planet, the four-level significators (in the star of an occupant, occupant, in the star of the lord, lord; Rahu and Ketu also as agents), a significator matrix, the Readers' house groups (job 2-6-10, marriage 2-7-11, foreign 3-9-12, study 4-9-11 with the break houses 3-5-8) and cuspal sub-lord tests, dasha/bhukti/antara timing with a life-long window chart, and ruling planets for any moment. Every rule cites K.S. Krishnamurti's own KP Readers I–VI (volume and printed page); where the Readers are unclear (the marriage-denial houses print as 4, 6, 10 but are reasoned as the 12th from 2, 7, 11) both readings are shown. Placidus is tested against the Raphael table rows worked in Reader I. The engine is `app/js/core/kp.js`.
- **Dasha readings.** Each mahadasha and antardasha in the Vimshottari table carries a good / bad / mixed reading per classical method (BPHS 34 functional nature, BPHS 47.5–6 placement, Phal. 20.30 dignity scale, Phal. 20.56–57 dasha type, Phal. 20.22 vargottama, BPHS 48.9–17 kendra–trikona relation, Phal. 20.39 for the nodes; for antardashas also Phal. 20.29, the tara of JP 18.25 / Phal. 20.23, and Phal. 20.28), combined only by the majority rule of BPHS 74.11–13. Open a reading to see each method, its verse and why.
- **Case studies.** 86 famous charts (spiritual teachers, politicians, singers, actors, painters, scientists, people who rose then fell or fell then rose) with Rodden ratings, sources and dated events; AA/A charts shown first, flagged ones marked. Loading one shows its life timeline (dashas, Jupiter and Saturn from the Moon, events), the running mahadasha–antardasha–pratyantardasha at each event with what those lords rule and occupy, and its events on the Life areas timing chart. Deaths are not shown.
- **Aspects and relations.** Graha drishti on every house (BPHS 26.2–5) and between planets, with exact degree-based strength in virupas (BPHS 26.6–8). Rashi drishti (BPHS 8.1–3), kept separate. Five-fold friendship (BPHS 3.55–58). Combustion (Surya Siddhanta 9.6–8 and Santhanam's table) and planetary war (Surya Siddhanta 7). Rahu/Ketu aspects: BPHS lists none, so the modern 5th/9th convention is an optional setting.
- **Yogas.** About 30 yoga checks: Pancha Mahapurusha, Gajakesari, Sunapha/Anapha/Durudhara/Kemadruma, Vesi/Vasi/Ubhayachari, Adhi, Amala, Vasumati, Shakata, Kartari, kendra–trikona Raja yogas and yogakaraka, Dharma-Karmadhipati, Parivartana (Maha/Khala/Dainya), Neecha Bhanga, Harsha/Sarala/Vimala, Lakshmi, Saraswati, Chamara, Sankhya Nabhasa, plus Budhaditya and Kala Sarpa (labelled modern). Each yoga shows every text's version of the rule, checked condition by condition, with cancellation rules, notes, what the student must still judge, and computed delivery checks (combustion, debilitation, war, bhava sandhi, and the dasha dates of the planets involved, plus each planet's Shadbala and Vimshopaka). Where a text says "strong", the app reads it as meeting the BPHS 27.32–33 Shadbala requirement and labels that reading.
- **Strength.** Shadbala per BPHS 27: Sthana (uchcha, saptavargaja, ojayugma, kendradi, drekkana), Dig, Kala (natonnata, paksha, tribhaga, year/month/day/hour lords via the ahargana, ayana, planetary war), Cheshta, Naisargika and Drik, every part with its working and verse; required totals (27.32–33) and component minimums (27.34–36); Vimshopaka in three schemes (BPHS 7); Bhava bala (27.26–30). Implementation choices the verses leave open are listed and labelled.
- **Ashtakavarga.** BAV and SAV per BPHS 66 (Parashara's table, totals 337), click any cell to see which references gave its points, SAV readings from BPHS 72 and Phaladeepika 23.20, and trikona shodhana (BPHS 67).
- **Vimshottari.** Balance at birth worked out from the Moon's position, then mahadashas and antardashas (pratyantardashas in the case studies and timing). Dates only: no interpretation.
- **Birth-time sensitivity.** How many minutes of birth-time error each divisional Lagna can take before it changes sign.
- **Settings.** Ayanamsa (Lahiri, True Chitra, KP, Raman), mean or true node, D60 method, and dasha year length. Each setting where the texts disagree is shown as a choice, not hidden.

Accuracy: positions come from [astronomy-engine](https://github.com/cosinekitty/astronomy) (MIT). The test suite compares 7 charts from 1920 to 2026, on both hemispheres, across all four ayanamsas, with Swiss Ephemeris. Planets agree within about 6″, the Lagna and MC within 1″, and the nodes within 11″. The varga, nakshatra, dasha, Julian Day and time-zone worked examples from the research notes also pass, as do the aspect, friendship, yoga, Shadbala and Ashtakavarga checks, including Santhanam's uchcha bala example and a 150-chart stress test (300 checks in all, including the place search, case library, life-area and transit checks). The whole pipeline is also cross-checked against PyJHora 5.0.6 on eight charts: all 16 vargas, nakshatras and padas, Ashtakavarga, Vimshopaka, sunrise and Vimshottari dates agree, and Shadbala is compared part by part. See [research/shadbala-crosscheck.md](research/shadbala-crosscheck.md) for what agrees, what differs, and why.

## Repository layout

```
app/
  index.html, css/, js/ui/           Interface: form, charts, tabs
  js/core/                           Calculations (each step documented in code)
  js/lib/astronomy.js                astronomy-engine 2.1.19 (MIT), vendored
tests/
  make_reference.py                  Builds reference.json with pyswisseph (test-only, not shipped)
  run-tests.js                       npm test
research/
  report.md                          Combined syllabus, concept map, math reference and app spec
  bhava-lords-rashis-nakshatras.md   Companion: 144 lord-in-house placements, rashis and Lagnas,
                                     Lagna vs Moon, 27 nakshatras, house systems, karakas
  life-areas-dasha-analysis.md       Life-area "what to check" cards; 10-step mahadasha /
                                     antardasha examination with worked calculations
  dusthanas-dual-lordship.md         What makes the 6th/8th/12th strong or weak and what "strong"
                                     means; dual lordship in dashas; natural vs functional
                                     benefics/malefics for all 12 Lagnas
  placements-vargas-weighing.md      Each graha in each house and sign, text by text; aspects on
                                     planets in signs; how to read divisional charts (classical
                                     vs modern); rulebook for weighing conflicting factors
  life-area-timing-famous-charts.md  Reading sequence for career, study, travel and marriage;
                                     timing (dasha, nakshatra, transits, Ashtakavarga); weighing;
                                     which famous charts are safe for timing work; app spec
  shadbala-crosscheck.md             The app vs PyJHora and Swiss Ephemeris: vargas, nakshatras,
                                     Ashtakavarga, Vimshopaka, sunrise, dashas, and Shadbala part
                                     by part (agreements, departures from BPHS, other readings)
  notes/     Research notes per topic, with sources
```

Start with [research/report.md](research/report.md): the three direct answers (D1 vs vargas, Lagna/Moon/Sun, bhavat bhavam), the concept map, the four-level syllabus, the mathematics reference, the 81-item "where the texts disagree" table, and the app spec.

## Status

Research: main syllabus, companion study, life-areas and dasha study, dusthana / dual-lordship study, and placements / vargas / weighing study complete.
App: calculation engine, charts, vargas, natural/functional nature, aspects and relationships, yoga detection, Shadbala, Vimshopaka, Bhava bala, Ashtakavarga, Vimshottari, birth-time sensitivity.
App also: life areas (career, study, travel, marriage) with timing windows, and a case-study library.
Next: settings for the disputed readings (Upapada base, karaka scheme, D24 construction), Ishta/Kashta (BPHS 28), ekadhipatya shodhana. Before relying on any verse number, check it against print: the sources were read as OCR.

## Credits

- Planetary positions: [astronomy-engine](https://github.com/cosinekitty/astronomy), MIT licence.
- Case-study birth data: [Astro-Databank](https://www.astro.com/astro-databank/) (Rodden ratings and source notes) and, where stated per chart, Astrotheme; event dates from encyclopaedias, each with its link.
- Places and time zones: [GeoNames](https://www.geonames.org/) `cities5000`, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). `app/data/cities.tsv` is a trimmed copy (name, country, coordinates, time zone, population, a few older names) built by `tools/build_cities.py`.
- Fonts: [Source Serif 4](https://github.com/adobe-fonts/source-serif) 4.005 (Adobe), [Inter](https://github.com/rsms/inter) 4.1 and [JetBrains Mono](https://github.com/JetBrains/JetBrainsMono) 2.304, all under the SIL Open Font License 1.1. The unmodified web font files and their licences are in `app/fonts/`, so the app makes no font requests to the web.
