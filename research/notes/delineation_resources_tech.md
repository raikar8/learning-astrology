# Vedic Astrology: Delineation Workflow, Learning Resources, and Computational Stack for a Learning App

> **Sourcing rules for these notes, at the coordinator's and user's request:**
> - Astrological rules come only from classical texts (BPHS, Phaladeepika, etc.) or their standard translations, cited by chapter and verse where we found them.
> - Methods taught by modern teachers are labelled **[modern/secondary: Author]**.
> - Anything not confirmed from a fetched source this session is labelled **[unverified]**. Nothing was filled in from memory as fact.
> - Software facts cite official docs, repositories, or package registries.
> - Research was capped at about 18 tool calls, so several items remain gaps. They are listed explicitly.

## Delineation workflow: how classical texts and teachers structure chart reading

### Takeaway
Two classical chapters, both fetched and verified this session, give a citable verse-by-verse basis for "judging a bhava" (house):
- Phaladeepika ch. 15, "Method of studying the effects of the Bhavas" (V. Subrahmanya Sastri translation, 1950)
- BPHS ch. 11, "Judgement of Bhavas" (Santhanam-associated edition)

Their core is the three-fold check of bhava, bhavesha (house lord) and karaka (significator). Other checks:
- benefic and malefic occupation or aspect of the house
- placement of the lord in dusthanas (6/8/12)
- bhavat bhavam (taking the house as a new ascendant)
- counting from karakas such as the Sun
- bhava-sandhi (house-junction) nullification

Teacher-specific step sequences (K.N. Rao, B.V. Raman, PVR Narasimha Rao, Sanjay Rath, Komilla Sutton, de Fouw/Svoboda) could not be verified from primary text this session.

### Cited Findings

**Classical: Phaladeepika (Mantreswara), Adhyaya 15, tr. V. Subrahmanya Sastri (1950).** All from [Wisdomlib, Phaladeepika ch. 15](https://www.wisdomlib.org/hinduism/book/phaladeepika-by-mantreswara-text-and-translation/d/doc1621587.html). The OCR is not proofread, so verse numbers should be checked against print.
- **v.1:** A bhava gives full good results when benefics or its own lord occupy or aspect it and malefics do not. The planets involved must not be debilitated, combust or in enemy signs.
- **v.2:** Bhava strength is judged from planets in the trikonas and in the 2nd, 4th, 7th and 10th counted from the bhava. Benefics there strengthen it, malefics cause decay, and mixed influence gives mixed results.
- **v.3:** The bhava is destroyed when its lord is in the 8th, combust, debilitated or in an enemy sign, without benefic support.
- **v.4:** Malefics in the 6th, 8th or 12th from a bhava damage it.
- **v.5:** The bhava is ruined if its lord is in a dusthana, or if a dusthana lord occupies it. Benefic aspect restores it.
- **v.6:** The bhava is destroyed when the bhava, its lord and its karaka are all weak and hemmed in by malefics. Several such conditions together strengthen the verdict. This is the classical basis for the "three-fold" bhava/bhavesha/karaka judgment.
- **v.9:** A bhava occupied by its own lord prospers.
- **v.10:** The lagna lord promotes the bhava it occupies, even if it is a natural malefic. Lagna ownership outweighs any dusthana ownership it also holds.
- **v.11:** When one planet owns two signs, its moolatrikona house predominates.
- **v.12:** Destruction of a bhava is timed by the dasa of a planet hostile to the bhava lord, or of a planet in a house lacking benefic Ashtakavarga bindus.
- **vv.13–14:** A planet in bhava-sandhi (house junction) gives no effect, even if exalted. Check this before predicting dasa results. Planets at the exact bhava degree give full effect.
- **vv.15–17:** Lists natural karakas, for example:
  - Sun: self, father
  - Moon: mind, mother
  - Mars: siblings
  - Jupiter: wealth, children
  - Venus: spouse
  - Saturn: longevity
- **v.20 (bhavat bhavam):** To judge a bhava, treat it as the lagna and count the twelve houses from it.
- **v.21:** Use the same method for relatives by treating the sign of each karaka as the lagna.
- **vv.22–24:** Counting from the Sun gives the father's matters: the 2nd for his wealth, the 4th for his mother, the 8th for his longevity, the 10th for his occupation, and so on.
- **v.25:** If bhava, lord and karaka are all strong, good results follow.
- **v.27:** The lagna lord gives the effects of the bhava it occupies or is joined to.
- **v.29:** A dusthana lord in its own house gives only that house's effects.
- **v.30:** Five kinds of planetary connection (sambandha): exchange, conjunction, mutual aspect, kendra relation and trikona relation.

**Classical: BPHS ch. 11 "Judgement of Bhavas."** From the [archive.org BPHS full text](https://archive.org/stream/ParasharaHoraSastra/BrihatParasharaHoraSastraVedicAstrologyEbook_djvu.txt). This edition is marked "Addition from Santhanam" and has imperfect OCR.
- vv.1–13 list the significations of each house.
- vv.14–16: a house prospers when it is joined or aspected by a benefic, or when its lord is in a youthful or awake avastha (state) or in the 10th house.
- vv.14–16: a house is weakened when any of these hold:
  - its lord does not aspect it
  - its lord is joined with a malefic
  - its lord is in the 3rd, 6th, 8th, 11th or 12th
  - its lord loses a graha-yuddha (planetary war)
  - its lord is in an old, dead or sleeping avastha
- BPHS ch. 8 vv.39–43 pair houses with karakas: Jupiter for children, Venus for spouse, Saturn for death. Verse 43 says the house lord is equally important when judging a house.
- The table of contents of the same edition lists ch. 34 "Yoga Karakas" and ch. 39 on Raja Yoga. Their verse text was not read this session, so details are **[unverified]**.

**Chapter numbering differs between translations.** The Santhanam table of contents has ch. 11 "Judgement of Bhavas" followed by ch. 12 "Effects of Tanu Bhava". The G.C. Sharma edition has a "Chapter 27 – Effects of the Bhava Lords". Any app that cites BPHS chapters must name the edition. — [archive.org Santhanam vol.1 PDF](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam.pdf); [Wisdomlib BPHS listing](https://www.wisdomlib.org/shop/books/jyotisha/brihat-parashara-hora-shastra/doc234201.html)

**Classical: Laghu Parashari (Ududaya Pradeepa)**, the classical source for "functional nature" of planets by house ownership. Verse-level text was not retrieved.
- 42 verses in 5 chapters. "Udu" means nakshatra and "Daya" means dasha. It focuses on identifying functional benefics, functional malefics, yogakarakas and marakas. — [Exotic India, K.S. Charak edition description](https://www.exoticindiaart.com/book/details/laghu-parashari-exquisite-exploration-of-vimshottari-dasha-nax463)
- Commentary summaries say:
  - Natural malefics can give good results in their dasas if they own auspicious houses.
  - A kendra lord is not a benefic unless it also owns a trine.

  — [Exotic India listings](https://www.exoticindiaart.com/book/details/laghu-parashari-and-madhya-parashari-nam708/). These are secondary summaries, so exact verses are **[unverified]**.

**Modern/secondary: B.V. Raman, *How to Judge a Horoscope*.**
- Two volumes: Vol. 1 covers houses I–VI and Vol. 2 covers houses VII–XII. Each bhava is treated exhaustively with illustrative charts.
- Raman uses the karaka to reconcile apparent contradictions in how houses behave.

— [Exotic India jacket text](https://www.exoticindiaart.com/book/details/IDE925/); [MLBD](https://mlbd.in/products/how-to-judge-a-horoscope-vol-1-i-to-vi-houses-b-v-raman-9788120808447-8120808444-9788120808478-8120808479). Raman's own step order was not retrieved.

**Modern/secondary: Medium "Thoughts on Jyotish".** Says a karaka conjunct the bhavesha in a good house is a blessing, and a bhavesha in a dusthana from the karaka is a setback. — [Medium](https://medium.com/thoughts-on-jyotish/using-karakas-for-fine-tuning-the-judgement-of-a-horoscope-767e7d13239e). Anonymous secondary source, low weight.

### Inferences
- The app's "what to check before predicting a bhava" checklist can be built almost entirely from Phaladeepika ch. 15 and BPHS ch. 11, with verse citations attached to each rule:
  1. Bhava: occupants and aspects, benefic or malefic.
  2. Kendras and trikonas counted from the bhava (Phaladeepika 15.2).
  3. Bhavesha: dignity, combustion, dusthana placement, avastha, war, and whether it aspects its own house (Phaladeepika 15.3, 15.5; BPHS 11.14–16).
  4. Karaka strength (Phaladeepika 15.6, 15.25).
  5. Papakartari (hemming by malefics) (Phaladeepika 15.6).
  6. Bhava-sandhi (Phaladeepika 15.13–14).
  7. Bhavat bhavam (Phaladeepika 15.20).
  8. Counting from the karaka's sign (Phaladeepika 15.21–24).
  9. Timing by dasa of hostile lords or low-bindu houses (Phaladeepika 15.12).
- These rules are mechanical and can be encoded as yes/no flags, with each flag linked to its verse.
- Phaladeepika lists 6/8/12 as harmful lord placements. BPHS 11.14–16 adds the 3rd and 11th. The app should cite both rather than merge them.

### Gaps
- Primary-source step sequences from K.N. Rao, PVR Narasimha Rao, Sanjay Rath, Komilla Sutton, and de Fouw & Svoboda (*Light on Life*) were not retrieved. These topics are therefore **[unverified]**:
  - rectification
  - lagna and lagna-lord first
  - the D1 "promise" confirmed by vargas (divisional charts)
  - dasha then transit
  - ethics of non-fatalistic prediction
  - common beginner mistakes
- BPHS verses on yogakarakas (ch. 34), Raja Yogas (ch. 39), varga use, and dasha rules were not read.
- The Laghu Parashari verse text was not read.
- Uttara Kalamrita, Jataka Parijata, Saravali and Brihat Jataka bhava rules were not checked.
- Classical rules for Ashtakoota (36-point Guna Milan) and Kuja dosha were not checked. They come from muhurta texts and are **[unverified]** here.

## Chart formats: North, South and East Indian layout conventions

### Takeaway
The sources agree on one distinction:
- **North Indian (diamond):** the houses are fixed, and House 1 (the ascendant) is always the top-centre diamond.
- **South Indian (square grid):** the signs are fixed, and the ascendant's cell is marked.
- **East Indian (Bengal/Odisha):** the signs are also fixed, but its exact layout is poorly documented.

Notation for degrees, retrograde planets and the ascendant mark varies by software and is **[unverified]** against any classical standard. The classical texts we checked do not specify a drawing format.

### Cited Findings
- **North Indian:** house positions are fixed in a diamond, with the top diamond always House 1. Signs move from chart to chart. Used across North India, Nepal and Sri Lanka. — [Wikipedia, Kundali (astrology)](https://en.wikipedia.org/wiki/Kundali_(astrology)); [onlinejyotish chart style guide](https://www.onlinejyotish.com/horo/kundali-chart-styles-help.php) (secondary)
- **South Indian:** each cell permanently represents one sign. The ascendant cell is marked, and houses are counted from it. — same sources (secondary)
- **East Indian:** sources disagree. One describes fixed signs. Another calls it "rectangular" with the lagna position varying by rashi. A third says it is the least documented style. — [kundligpt comparison](https://kundligpt.com/blog/north-south-east-indian-chart-styles-compared/) (secondary, low weight)
- **Software precedent:** PyJHora renders North, South and East Indian chart styles. — [PyPI PyJHora](https://pypi.org/project/PyJHora/)

### Inferences
- The app should store chart data independently of layout and render it through interchangeable layout components. All three styles show the same data; only the drawing differs.
- North Indian rendering puts sign numbers (1–12) in each diamond. That convention is widely seen but **[unverified]** from a fetched source.

### Gaps
- These conventions are **[unverified]** from a fetched source:
  - the exact grid placement for the South Indian chart (Pisces in the top-left cell, signs running clockwise)
  - ascendant marks ("Asc", "La", or a diagonal line)
  - retrograde notation ("(R)" or "℞")
  - degree display
- These should be confirmed against Jagannatha Hora or PyJHora output before implementation.
- The East Indian layout needs a primary reference.

## Structured curricula and topic order (Bharatiya Vidya Bhavan and others)

### Takeaway
We could not find an official, current Bharatiya Vidya Bhavan (BVB) Delhi syllabus online. The unofficial material that exists names the courses Jyotish Alankar and Jyotish Acharya (one year each), not "Pragya/Visharad". The Pragya diploma title belongs to a different institution, SLBSRSV.

### Cited Findings
- **BVB New Delhi Institute of Astrology:** offers Jyotish Alankar and Jyotish Acharya, one year each. "Jyotish Visharad" appears only as a faculty qualification. This is an unofficial and possibly outdated Scribd document. — [Scribd, Institute of Astrology](https://es.scribd.com/document/243475821/Institute-Astrology)
- **BVB Delhi format:** each year has two terms, with six lectures a week (weekends). — [Scribd prospectus](https://www.scribd.com/document/425793237/astrology-prospectus-pdf) (unofficial)
- **BVB Bengaluru:** the "Jyothisha Bharathi" course runs three years. Year 1 (two semesters) is "Jyothisha Pravesha". — [Bhavan Karnataka](https://www.bhavankarnataka.com/jyothishya_bharathi)
- **SLBSRSV (Sri Lal Bahadur Shastri Rashtriya Sanskrit Vidyapeetha, not part of BVB):** lists a "One Year Jyotish Pragya Diploma Course" with a downloadable syllabus. — [SLBSRSV course list](https://slbsrsv.ac.in/node/101822)
- **University syllabi for comparison (not fetched in detail):**
  - [Jiwaji University PG Diploma in Astrology](https://jiwaji.edu/assets/images/NEP%20PG%20ARTS%20FACULTY%20all%20Subject%20Syllabus/Astrology_PG%20Diploma.pdf)
  - [KBVSASUN MA Jyotish Syllabus, Feb 2026](https://kbvsasun.ac.in/wp-content/uploads/2026/02/MA-Jyotish-Syllabus-Feb-2026.pdf)

### Inferences
- The syllabus doc should not claim to follow a "BVB Pragya/Visharad" structure without an official source.
- The fetched Phaladeepika structure supports this order: bhava judgment (ch. 15) → karakas → Ashtakavarga (referenced in 15.12 and 15.28) → dasa timing.

### Gaps
- No verified topic-by-topic BVB syllabus.
- No verified progression from other schools (Sanjay Rath's SJC, Komilla Sutton's courses).
- The placement of Prashna, Muhurta and compatibility in a curriculum is **[unverified]**.

## Reading list: translations and modern texts, with reliability notes

### Takeaway
Free or online sources verified this session:
- BPHS: Santhanam translation, vol. 1 PDF on archive.org
- Phaladeepika: V. Subrahmanya Sastri 1950 translation, full text on Wisdomlib (OCR, not proofread)
- PVR Narasimha Rao's textbook, hosted on his own site
- Laghu Parashari: commercial editions (K.S. Charak; Alpha's Anvay edition)

The other texts on the list (Saravali, Jataka Parijata, Uttara Kalamrita, Brihat Jataka, Jaimini Sutras, KP Readers) and their translators were not checked this session.

### Cited Findings
- **BPHS, R. Santhanam (1984):** described as the most popular translation, in 97 chapters. — [Wikipedia, BPHS](https://www.wikipedia.org/wiki/Brihat_Parashara_Hora_Shastra). Vol. 1 PDF: [archive.org](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam.pdf)
- **BPHS, G.C. (Girish Chand) Sharma edition:** uses different chapter numbering. — [Wisdomlib](https://www.wisdomlib.org/shop/books/jyotisha/brihat-parashara-hora-shastra/doc234201.html)
- **BPHS text caveat:** the archive.org full text includes passages marked "Addition from Santhanam", meaning editorial additions, and its OCR is imperfect. — [archive.org](https://archive.org/stream/ParasharaHoraSastra/BrihatParasharaHoraSastraVedicAstrologyEbook_djvu.txt)
- **Phaladeepika, tr. V. Subrahmanya Sastri (2nd ed., 1950):**
  - Wisdomlib text and translation: [Wisdomlib](https://www.wisdomlib.org/hinduism/book/phaladeepika-by-mantreswara-text-and-translation/d/doc1621587.html)
  - Raw OCR PDF: [Wisdomlib PDF](https://www.wisdomlib.org/uploads/ocr/essays/phaladeepika/phaladeepika-2nd-ed-1950-by-v-subrahmanya-sastri-text.pdf)
- **Laghu Parashari:**
  - K.S. Charak (Uma Publications): literal translation with commentary. — [Exotic India](https://www.exoticindiaart.com/book/details/laghu-parashari-exquisite-exploration-of-vimshottari-dasha-nax463)
  - Alpha Publications: "Anvay & Annotation". — [Exotic India](https://exoticindiaart.com/book/details/laghu-parashari-with-anvay-annotation-of-original-verses-essential-for-solid-base-of-predictive-astrology-uba697)
  - Laghu Parasari with Jataka Chandrika: [Wisdomlib](https://www.wisdomlib.org/shop/books/jyotisha/laghu-parasari-jataka-chandrika)
- **Modern/secondary: PVR Narasimha Rao, *Vedic Astrology: An Integrated Approach*:**
  - Sagar Publications, 437 pp., ISBN 9788170822080. — [Exotic India](https://exoticindiaart.com/book/details/vedic-astrology-integrated-approach-NAF183)
  - The author hosts a PDF on his own site, vedicastrologer.org, carrying his copyright notice. — [vedicastrologer.org PDF](https://www.vedicastrologer.org/articles/vedic_astro_textbook.pdf). Completeness was not verified.
  - Other online mirrors (pdfroom, infobooks) appear to be unauthorized and should not be linked.
- **Modern/secondary: B.V. Raman, *How to Judge a Horoscope*:** 2 volumes, Motilal Banarsidass. — [MLBD](https://mlbd.in/products/how-to-judge-a-horoscope-vol-1-i-to-vi-houses-b-v-raman-9788120808447-8120808444-9788120808478-8120808479)
- **PyJHora implements PVR Rao's book:** it claims to cover almost all features of PVR Rao's book and of Jagannatha Hora v8.0. That makes the book a de facto spec for computational features. — [PyPI PyJHora](https://pypi.org/project/PyJHora/)

### Inferences
- For an app that cites rules, the Wisdomlib Phaladeepika text is the most practical citable source: it is free, organised by chapter, and translated.
- BPHS citations must name the edition (Santhanam or Sharma) because chapter numbers differ.
- Santhanam's "additions" should be flagged as editorial content, not Parashara's text.

### Gaps
- Not verified this session:
  - translators and editions for Saravali (R. Santhanam?), Jataka Parijata (V. Subrahmanya Sastri?), Uttara Kalamrita, Brihat Jataka, Jaimini Upadesa Sutras, and the KP Readers (K.S. Krishnamurti)
  - comparative reliability of any of these editions
  - books by K.N. Rao, Komilla Sutton, James Braha, and *Light on Life*

  All of these are **[unverified]**.

## Computational stack for a browser app: ephemeris, ayanamsa, houses, open-source libraries

### Takeaway
Two ephemeris choices fit a browser app:
- **Swiss Ephemeris** is the gold standard, but it is dual-licensed: AGPL, or a CHF 700 Professional License. Any browser build that bundles it (all the WASM ports) inherits that obligation. A closed-source app needs the paid license.
- **astronomy-engine** (Don Cross) is MIT-licensed, about 116 KB minified, and accurate to ±1 arcminute against NOVAS and JPL Horizons. That is adequate for signs, nakshatras and most vargas. It may be marginal for high divisional charts (D60) and lacks a built-in lunar-node or ayanamsa function, so these must be implemented.

Sidereal longitude = tropical longitude − ayanamsa. Lahiri, the Government of India standard, was defined by the 1955 Calendar Reform Committee.

### Cited Findings

**Swiss Ephemeris licensing and accuracy**
- Two licensing models: AGPL, or the Swiss Ephemeris Professional License. The choice must be made before distributing software or activating a public service.
- AGPL requires placing the whole project under AGPL or a compatible license.
- The Professional License costs CHF 700, is valid 6 years, and covers unlimited projects.

— [Astrodienst, Swiss Ephemeris info](https://www.astro.com/swisseph/swephinfo_e.htm)

- Swiss Ephemeris 3 is based on JPL DE441.
- Compressed files cover 13000 BCE to 17000 CE: 51 files, about 124 MB.
- For 1200–2400 CE the ephemeris is built into the library, with no files needed.
- Mean deviation from DE441 is 0.04–0.21 milliarcseconds. The largest is 1.7 mas, for the Moon.
- Swiss Ephemeris 2 now receives only security fixes.

— [Astrodienst](https://www.astro.com/swisseph/swephinfo_e.htm). A doc page titled "Swiss Ephemeris 2.10.04", revised 28 Nov 2026, is also live at [astro.com/swisseph/swisseph.htm](https://www.astro.com/swisseph/swisseph.htm). Version naming should be checked at build time.

**JavaScript and WASM ports of Swiss Ephemeris (all inherit SE licensing)**
- `sweph-wasm` (npm): AGPL-3.0-or-later. — [jsDelivr](https://www.jsdelivr.com/package/npm/sweph-wasm); [Snyk](https://security.snyk.io/package/npm/sweph-wasm)
- `@fusionstrings/swisseph-wasm`: the wrapper is labelled MIT, but its docs note the underlying Swiss Ephemeris is dual-licensed and that use implies compliance. — [docs.rs](https://docs.rs/crate/swisseph-wasm/latest)
- `swisseph-wasm` (prolaxu): no license statement found. — [GitHub Pages demo](https://prolaxu.github.io/swisseph-wasm/); [unpkg README](https://unpkg.com/swisseph-wasm@0.0.5/README.md)
- `sweph`: Node.js native bindings, not for the browser. — [GitHub timotejroiko/sweph](https://github.com/timotejroiko/sweph)
- `swisseph-js`. — [GitHub swisseph-js/swisseph](https://github.com/swisseph-js/swisseph)

**astronomy-engine (Don Cross)**
- MIT license. Accurate to ±1 arcminute, with tests against NOVAS and JPL Horizons.
- Available in C, C#, JavaScript, Python and Kotlin.
- Minified JS is 116,485 bytes, against a goal of under 120 KB.
- Provides geocentric Moon vectors and supports the Ecliptic J2000 frame.
- The README lists no lunar-node function.

— [GitHub cosinekitty/astronomy](https://github.com/cosinekitty/astronomy)

**Ayanamsa**
- **Calendar Reform Committee definition:** the Indian calendar's zero point is the ecliptic point whose true tropical longitude was **23°15′00″ on 21 March 1956, 0h UT**. — [Cambridge, IAU Symposium paper](https://resolve.cambridge.org/core/journals/symposium-international-astronomical-union/article/effect-of-the-new-equinox-definition-on-the-zeropoint-of-longitude-of-the-indian-calendar/93E5CF48518F9C350FB67FFC82E27187)
- **Saka calendar:** adopted from 21 March 1956. — [archive.org, History of Calendar (Saha & Lahiri)](https://archive.org/stream/HistoryOfCalendarPanchangaCommittee/History-of-Calendar-Panchanga-Committee_djvu.txt)
- **Swiss Ephemeris constants and J2000 values:**
  - Lahiri: `SE_SIDM_LAHIRI` (1), 23.8571° at J2000. Described as Spica fixed at 180° (0° Libra), the Government of India's official ayanamsa.
  - Krishnamurti (KP): `SE_SIDM_KRISHNAMURTI` (5), 23.7602°.
  - Raman: `SE_SIDM_RAMAN` (3), 22.4108°.
  - True Citra: `SE_SIDM_TRUE_CITRA` (27), about 23.86°. It is dynamic, putting Spica (HIP 65474) at exactly 180° on each date.
  - Formula: Sidereal = Tropical − Ayanamsha.

  — [Kerykeion/LibEphemeris ayanamsha reference](https://kerykeion.net/libephemeris/docs/reference/ayanamsha) (secondary documentation of the SE constants)
- **Conflict: does Lahiri put Spica at exactly 180°?** Wikipedia says the claim that Lahiri intended Spica at exactly 0° Libra is unsubstantiated, and that Spica's actual longitude is nearer 29° Virgo. — [Wikipedia, Ayanamsa](https://en.wikipedia.org/wiki/Ayan%C4%81%E1%B9%83%C5%9Ba). The app should treat "Lahiri (ICRC 23°15′00″ at 1956-03-21)" and "True Chitra (Spica at exactly 180°)" as separate options.

**Open-source Vedic libraries**
- **PyJHora:**
  - License AGPL-3.0-or-later. Latest version 5.0.6, released 23 Nov 2026. Python ≥3.10.
  - Depends on pyswisseph. UIs use PyQt6 (desktop) and nicegui (web).
  - 20 ayanamsa modes; Lahiri is the default from v5.0.2.
  - Dashas: Vimsottari, Ashtottari, Yogini, Narayana and more.
  - Yogas: 284 per the 4.5.5 changelog; the page elsewhere says about 201.
  - Vargas D1–D300, panchanga, and North, South and East Indian chart styles.
  - Repo: naturalstupid/pyjhora.

  — [PyPI PyJHora](https://pypi.org/project/PyJHora/)
- **jyotishganit:** its PyPI page failed to load, so license and engine are **[unverified]**. — [PyPI](https://pypi.org/project/jyotishganit)
- **jyotisha (panchanga library):** [GitHub jyotisham/jyotisha](https://github.com/jyotisham/jyotisha). License not checked.

### Inferences
- **Licensing decision:**
  - If the app will be open source under AGPL, a Swiss Ephemeris WASM build is the most accurate option.
  - If it may be closed source, or monetised without opening the code, either pay the CHF 700 Professional License or use astronomy-engine (MIT) with your own ayanamsa, node and house code.
  - PyJHora is AGPL, so porting its code also brings in AGPL obligations. Using it only as a reference oracle in tests avoids that.
- **Accuracy budget:**
  - A ±1′ planetary error is negligible for rashi and nakshatra placement except near boundaries.
  - D60 shashtiamsha divisions are 30′ wide, so ±1′ errors matter there.
  - Ascendant accuracy is usually dominated by birth-time uncertainty: about 4 minutes of clock time per degree on average **[unverified figure]**.
- **Validation:** generate reference charts with PyJHora or Swiss Ephemeris offline, then compare the browser output in CI. Check at least sidereal longitudes, lagna, nakshatra and pada, Vimshottari dasha start dates, and D9 placements.

### Gaps
Not fetched this session, so **[unverified]**:
- Swiss Ephemeris documentation on mean vs true node, Placidus and house-cusp algorithms, and Moshier precision.
- Sidereal-time and obliquity formulas, and astronomy-engine's sidereal-time API (the README excerpt did not mention it).
- Time-zone and DST handling, such as the IANA tzdata history needed for pre-1970 Indian births and India's wartime time changes.
- Offline geocoding options (e.g., GeoNames dumps).
- Licenses for kerykeion, VedicAstro and jyotishganit.
- Published test reference values beyond the J2000 ayanamsa figures above.

## Existing software features worth emulating for a learning app

### Takeaway
Only PyJHora's feature list was verified this session. It claims parity with Jagannatha Hora v8.0, so it serves as a proxy for JHora's feature set:
- the three chart styles
- divisional charts, including custom vargas
- multiple dasha systems with drill-down into sub-periods
- yoga detection
- panchanga
- 20 ayanamsas

Feature sets for Parashara's Light, Kala, Astro-Seek and Maitreya were not checked.

### Cited Findings
- PyJHora says it implements almost all features of Jagannatha Hora v8.0 and PVR Rao's book. Listed features:
  - multiple dashas with sub-period drill-down
  - about 284 yogas
  - vargas D1–D300, including custom and mixed vargas
  - Bhava charts, Sudarshana and other chakras
  - North, South and East Indian chart styles
  - panchanga (tithi, nakshatra, yoga, karana, vaara, muhurtas)

  — [PyPI PyJHora](https://pypi.org/project/PyJHora/)

### Inferences
- For learners, the most valuable features combine computation with classical rules:
  - a layout toggle over the same data
  - yoga detection that shows *why* a yoga fired and links the classical verse
  - a bhava-judgment panel that runs the Phaladeepika ch. 15 and BPHS ch. 11 checks as flags with verse citations
  - a bhava-sandhi warning (Phaladeepika 15.13–14)
  - a "count from Moon / Sun / karaka" re-rooting toggle (Phaladeepika 15.20–24)
  - dasha drill-down
  - Ashtakavarga bindus, since Phaladeepika 15.12 and 15.28 use them in judgment and timing

### Gaps
- Verified feature sets for Jagannatha Hora, Parashara's Light, Kala, Astro-Seek Vedic and Maitreya are **[unverified]**: their official pages were not fetched.
- No source was found on which features learners value most.
