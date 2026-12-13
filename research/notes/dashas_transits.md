# Dasha (planetary period) systems and Gochara (transit) techniques: exact calculation rules and timing principles

**How sources are labelled (as the coordinator required):**
- **[CLASSICAL]**: a rule taken from the text of a classical work in an English translation I actually read during this research.
- **[MODERN/SECONDARY: name]**: a rule that comes only from a modern author or website.
- **[UNVERIFIED]**: I found no source I could check. These items must not be stated as fact.
- **[COMPUTED]**: arithmetic I worked out myself from the classical formulas.

**Main primary sources used:**
- **BPHS** (Brihat Parashara Hora Shastra), English translation, archive.org e-text "BrihatParasharaHoraSastraVedicAstrologyEbook". The page does not name the translator. The style uses Hindi-form terms ("Kendr", "Trikon", "Candr") and has inline notes reading "Addition from Santhanam", which points to G.C. Sharma's translation with Santhanam notes. Treat that attribution as inferred. In this edition the dasha chapters are Ch. 46 (systems), 47 (effects), 51 (antardasha computation) and 52–61 (AD and PD effects). Other editions may number them differently. URL: https://archive.org/stream/ParasharaHoraSastra/BrihatParasharaHoraSastraVedicAstrologyEbook_djvu.txt
- **Phaladeepika** (Mantreswara), translated by V. Subrahmanya Sastri (2nd ed. 1950), on wisdomlib. The OCR has not been proofread. Ch. 23 covers Ashtakavarga, Ch. 24 Ashtakavarga effects per Horasara, and Ch. 26 Gochara.

**Classical sources I could not reach** (no reliable full-text translation online): Laghu Parashari / Jataka Chandrika verse text, Jaimini Upadesa Sutras, Uttara Kalamrita, Jataka Parijata, Saravali and Brihat Jataka dasha chapters, Tajika texts, and the K.N. Rao books. These appear as gaps below.

---

## 1. Vimshottari dasha: calculation (sequence, years, starting dasha, balance, antardasha, pratyantardasha, year length, worked example)

### Takeaway
BPHS Ch. 46 (vv. 12–16) gives a fixed 9-planet, 120-year cycle that starts from the lord of the Moon's birth nakshatra. The birth balance comes from the rule of three: dasha years × (portion of the nakshatra the Moon has yet to traverse ÷ total). BPHS Ch. 51 v.1 gives the AD formula: (MD years × AD planet years) ÷ 120. The PD formula is the same, with AD length in place of MD years. BPHS does not explicitly fix the length of a dasha "year". Software and modern authors disagree on it (365.25 Julian vs ~365.256 sidereal vs 360 savana), and the choice moves every boundary.

### Cited Findings
- **[CLASSICAL] Order and lords.** BPHS 46.12–14: "Beginning from Kritika, the Lords of Dashas are Surya, Candr, Mangal, Rahu, Guru, Sani, Budh, Ketu and Sukr in that order. Thus, if the Nakshatras from Kritika to the Janm Nakshatr are divided by nine, the remainder will signify the Lord of the commencing Dasha." The same verses justify 120 years as the natural lifespan in Kali Yuga. — [BPHS e-text, Ch.46](https://archive.org/stream/ParasharaHoraSastra/BrihatParasharaHoraSastraVedicAstrologyEbook_djvu.txt)
  - The order starting from Krittika is Sun, Moon, Mars, Rahu, Jupiter, Saturn, Mercury, Ketu, Venus. Starting from Ashwini (as the user wrote it) it is Ketu 7, Venus 20, Sun 6, Moon 10, Mars 7, Rahu 18, Jupiter 16, Saturn 19, Mercury 17. This is the same cyclic order.
- **[CLASSICAL] Years.** BPHS 46.15: the periods of Surya, Candr, Mangal, Rahu, Guru, Sani, Budh, Ketu and Sukr "are 6, 10, 7, 18, 16, 19, 17, 7 and 20 in that order" (sum 120). — [BPHS e-text](https://archive.org/stream/ParasharaHoraSastra/BrihatParasharaHoraSastraVedicAstrologyEbook_djvu.txt)
- **[CLASSICAL] Balance at birth.** BPHS 46.16: "Multiply the Dasha period of the Grah concerned by the period of the stay of Candr in Janm Nakshatr, that has expired and divide that amount by the total period of the stay of Candr in that Nakshatr... If this figure is deducted from the total period of the Dasha, we will get the balance." — [BPHS e-text](https://archive.org/stream/ParasharaHoraSastra/BrihatParasharaHoraSastraVedicAstrologyEbook_djvu.txt)
  - The classical rule is time-based: *bhayat* (time elapsed in the nakshatra) ÷ *bhabhog* (the Moon's total time in that nakshatra). This is stated explicitly in the Ashtottari section, BPHS 46.21–22.
  - Modern software usually takes the proportion of arc (degrees elapsed ÷ 13°20'). Because the Moon's speed varies within a nakshatra, the two methods give slightly different balances. **[UNVERIFIED]**: I did not find a source documenting which method each program uses.
- **[MODERN/SECONDARY: Wikipedia]** The first mahadasha balance "is calculated on the basis of the rule of three". Only the first MD is partial and later MDs run their full years. ADs and PDs follow the same order and are proportional. — [Wikipedia: Dasha (astrology)](https://en.wikipedia.org/wiki/Dasha_(astrology))
- **[CLASSICAL] Antardasha.** BPHS 51.1: "multiply the Dasha years of the former with the Dasha years of the latter and divide the product by the total Dasha years of all the Grahas." So AD = MD_years × AD_planet_years ÷ 120. — [BPHS e-text Ch.51](https://archive.org/stream/ParasharaHoraSastra/BrihatParasharaHoraSastraVedicAstrologyEbook_djvu.txt)
- **[CLASSICAL] Pratyantardasha.** BPHS 51.1 and 61.1: "multiplying the years etc. of the Antar Dasha... by the Dasha years of each Grah and by dividing the product by the total span of the Vimshottari Dasha, namely 120 years". So PD = AD_length × PD_planet_years ÷ 120. Sukshma and Prana levels follow the same recursion (BPHS Chs. 62–63 cover their effects). — [BPHS e-text](https://archive.org/stream/ParasharaHoraSastra/BrihatParasharaHoraSastraVedicAstrologyEbook_djvu.txt)
- **[CLASSICAL] Order of sub-periods.** BPHS 51.2: "In every Dasha the first Antar Dasha belongs to the Lord of the Dasha. Then the further Antar Dashas belong to the other 8 Grahas in the same order... The same applies to Pratyantar Dasha." — [BPHS e-text](https://archive.org/stream/ParasharaHoraSastra/BrihatParasharaHoraSastraVedicAstrologyEbook_djvu.txt)
- **[MODERN/SECONDARY] Year length, 365.25 days.** Wikipedia gives the dasha year as the solar year of "365.25 days". — [Wikipedia](https://en.wikipedia.org/wiki/Dasha_(astrology))
- **[MODERN/SECONDARY: Shyamasundara Dasa] Case for the solar year.** He argues that Parashara and the Rishis used the ~365.25-day solar year for mahadashas. On his account the 360-day *savana* year is a Vedic sacrificial year (Rig Veda 1.164.48; Aitareya Brahmana 7.17), not an astrological one, and a 360-day astrological year "makes absolutely no astronomical sense". He gives the sidereal year as 365.256363 days, about 20 minutes longer than the solar year he uses. — [Shyamasundara Dasa, "How Long is a Year"](https://shyamasundaradasa.com/jyotish/resources/articles/how_long_year/how_long_year_3.html)
- **[MODERN/SECONDARY: PyJHora package notes] Software options.** PyJHora added `drik.dhasa_year_duration`, which offers several year definitions (true and mean sidereal, savana and others). Every dhasa can use any of them. The author says the mean sidereal option comes closest to JHora 8.0, while other options "cannot be guaranteed" to match JHora, whose algorithm is unknown. — [PyJHora on PyPI](https://pypi.org/project/PyJHora/)
- **[MODERN/SECONDARY: RoxyAPI developer blog] Size of the 360-day drift.** Using savana 360 produces a "consistent drift of about 1.46 percent on every period boundary". — [RoxyAPI](https://roxyapi.com/blogs/verify-vimshottari-dasha-drikpanchang-cross-check)
  - Another source in the same search says Saturn MD under savana ends ~100 days earlier. This matches 19 × 5.25 ≈ 99.75 days. — [dekhopanchang: dasha year length](https://dekhopanchang.com/en/learn/dasha-year-length)
- **[COMPUTED] Worked example (longitude-proportion method).**
  - **Setup.** Sidereal Moon at 45°00' (15°00' Taurus). Rohini spans 40°00'–53°20', and its lord is the Moon (10 years).
  - **Balance.** Elapsed arc is 5°00' of 13°20', a fraction of 0.375. The fraction remaining is 0.625. Balance of Moon MD = 0.625 × 10 = **6.25 years**.
  - **Balance in days by convention.** 6.25 × 365.25 = 2282.81 days. 6.25 × 365.2564 = 2282.85 days. 6.25 × 360 = 2250 days. The savana boundary therefore falls about 33 days earlier, and the gap compounds over each later dasha.
  - **ADs inside the Moon MD (10 years = 120 months).** AD months = 10 × X ÷ 120 × 12 = X. The general shortcut: in an MD of Y years, the AD of a planet with X years lasts Y × X ÷ 10 months.
    - Moon 10, Mars 7, Rahu 18, Jupiter 16, Saturn 19, Mercury 17, Ketu 7, Venus 20, Sun 6.
    - Total 120 months.
  - **Running AD at birth.** Elapsed part of the MD = 10 − 6.25 = 3.75 years = 45 months. Moon (10) + Mars (7) + Rahu (18) = 35 months, so the Moon–Jupiter AD is running at birth. 10 of its 16 months have passed and 6 months remain. After it come Moon–Saturn (19 months), and so on. Mars MD (7 years) starts at age 6.25, then Rahu MD (18 years), and so on.
  - **One PD inside the Moon–Jupiter AD (16 months).** The Jupiter PD = 16 × 16 ÷ 120 = 2.133 months.

### Inferences
- An app should store a configurable year length: 365.25 Julian, mean sidereal ~365.2564, and 360 savana at minimum. It should also offer two balance methods: arc proportion and BPHS-style time proportion (bhayat/bhabhog). Match tests against JHora's mean-sidereal setting if JHora parity is wanted.
- Because AD and PD are exact proportions, the 9 ADs of any MD sum exactly to the MD, and the 9 PDs to the AD. Use that as a unit test.

### Gaps
- BPHS (this translation) does not state a day count for the dasha year. Santhanam's notes on this point were not checked.
- I did not verify which programs use the arc method and which use the time method for the balance.

---

## 2. Vimshottari interpretation: MD lord by lordship/placement/strength, AD lord relative to MD lord, Laghu Parashari rules (yogakaraka, maraka, Rahu/Ketu)

### Takeaway
BPHS judges a dasha in two steps:
- the dasha lord's natural nature, strength, house placement, dignity and lordship (Chs. 34, 47);
- the AD lord's position counted from the MD lord: kendra, trikona and 11th are good; 6th, 8th and 12th are bad (Chs. 52–60).

The functional benefic/malefic, yogakaraka and maraka rules usually credited to Laghu Parashari appear in BPHS Ch. 34 (yogakaraka) and Ch. 44 (maraka). I could not check the Laghu Parashari verse text itself.

### Cited Findings
- **[CLASSICAL] Two kinds of effects.** BPHS 47.2: dasha effects are "general and distinctive". General effects come from the planet's natural characteristics, and distinctive effects from its placement etc. — [BPHS e-text Ch.47](https://archive.org/stream/ParasharaHoraSastra/BrihatParasharaHoraSastraVedicAstrologyEbook_djvu.txt)
- **[CLASSICAL] Timing within the MD by decanate.** BPHS 47.3–4:
  - A planet in the 1st dreshkana gives its effects at the start of the dasha, in the 2nd in the middle, and in the 3rd at the end.
  - The order is reversed if the planet is retrograde.
  - "The Dasha effects of Rahu and Ketu, who are always retrograde, will always be realized in the reverse order."
  - — [BPHS e-text](https://archive.org/stream/ParasharaHoraSastra/BrihatParasharaHoraSastraVedicAstrologyEbook_djvu.txt)
- **[CLASSICAL] Placement and dignity.** BPHS 47.5–6: results are favourable if, at the start of the dasha, the lord is in the Lagna or in exaltation, own or a friendly sign. They are unfavourable if the lord is in the 6th, 8th or 12th, debilitated, or in an inimical sign. 47.7–15 (Sun MD) shows the pattern for each planet:
  - **Good:** own or exalted sign, kendra or 11th, associated with the 9th or 10th lord, strong in vargas.
  - **Bad:** debilitated, weak in the 6th/8th/12th, joined with malefics or with the lords of the 6th/8th/12th.
  - **Modifiers:** a benefic aspect mitigates; a malefic aspect makes results "always unfavourable".
  - — [BPHS e-text](https://archive.org/stream/ParasharaHoraSastra/BrihatParasharaHoraSastraVedicAstrologyEbook_djvu.txt)
- **[CLASSICAL] AD lord relative to MD lord.** In Ch. 52 (ADs in the Sun MD):
  - vv. 11–12: auspicious effects such as marriage, children and gains "if there are benefics in the 1st, the 9th, or a Kendr from the Lord of the Dasha";
  - vv. 13–14: inauspicious effects "if Candr is in the 6th, the 8th, or the 12th from the Lord of the Dasha, or, if Candr is weak... premature death, if Candr is the Lord of a Marak Bhava."
  - The same test (good in a kendra, trikona, 11th or 2nd from the dasha lord; bad in the 6th, 8th or 12th from it) recurs throughout Chs. 52–60, e.g. Guru "in the 6th, or in the 8th from the Lord of the Dasha", Sani "in the 8th, or the 12th from the Lord of the Dasha".
  - — [BPHS e-text Chs.52–60](https://archive.org/stream/ParasharaHoraSastra/BrihatParasharaHoraSastraVedicAstrologyEbook_djvu.txt)
- **[CLASSICAL] Functional nature by lordship.** BPHS 34.2–7:
  - Benefics owning kendras lose their beneficence, and malefics owning kendras lose their maleficence.
  - Trikona lords are auspicious, and the Lagna lord is especially so (it is both kendra and kona).
  - Lords of the 3rd, 6th and 11th give evil.
  - The 12th and 8th lords give results according to association. The 8th lord is inauspicious as the 12th from the 9th, specially harmful if he also owns the 3rd, 7th or 11th, and auspicious if he also owns a kona.
  - "In each group the significance will be in the ascending order."
  - "Randhr's lordship of Surya and Candr is not evil."
  - — [BPHS e-text Ch.34](https://archive.org/stream/ParasharaHoraSastra/BrihatParasharaHoraSastraVedicAstrologyEbook_djvu.txt)
- **[CLASSICAL] Kendradhipati dosha scale.** BPHS 34.8–10: in kendra-lordship maleficence, Candr, Budh, Guru and Sukr "are significant in the ascending order" (Venus suffers most). — [BPHS e-text](https://archive.org/stream/ParasharaHoraSastra/BrihatParasharaHoraSastraVedicAstrologyEbook_djvu.txt)
- **[CLASSICAL] Raja yoga and yogakaraka.**
  - BPHS 34.11–12: exchange, conjunction in a kendra or kona, or full mutual aspect between a kendra lord and a kona lord produces Raja yoga.
  - 34.13: one planet owning both a kona and a kendra is "specially a Yog Karak".
  - 34.14: a malefic kendra lord becomes auspicious only if it also owns a kona.
  - 34.15: if the kendra or kona lord also owns an evil house, mere relationship does not give Raja yoga.
  - — [BPHS e-text](https://archive.org/stream/ParasharaHoraSastra/BrihatParasharaHoraSastraVedicAstrologyEbook_djvu.txt)
- **[CLASSICAL] Rahu and Ketu.**
  - BPHS 34.16: "Rahu and Ketu give predominantly the effects, as due to their yuti with a Bhava Lord, or, as due to the Bhava they occupy."
  - 34.17: Rahu or Ketu in a kendra, aspected by or joined with a kona or kendra lord, becomes yogakaraka.
  - — [BPHS e-text](https://archive.org/stream/ParasharaHoraSastra/BrihatParasharaHoraSastraVedicAstrologyEbook_djvu.txt)
- **[CLASSICAL] Lagna-wise lists.** BPHS 34.19 onward gives yogakarakas and killers for each lagna. Examples:
  - **Taurus lagna:** "Sani will cause Raj Yog".
  - **Cancer lagna:** "Mangal is capable of conferring a full-fledged Yog".
  - **Aries lagna:** Venus "is a direct (independent) killer".
  - — [BPHS e-text](https://archive.org/stream/ParasharaHoraSastra/BrihatParasharaHoraSastraVedicAstrologyEbook_djvu.txt)
- **[CLASSICAL] Marakas** (BPHS Ch. 44):
  - **Primary marakas (44.2–3).** The 2nd and 7th are maraka houses, with the 2nd the more powerful. The lords of the 2nd and 7th, malefics in them, and malefics joined with their lords are marakas. Their MDs and ADs bring death according to the native's longevity class.
  - **Secondary candidates (44.6–7).** A benefic related to the 12th lord, the 8th lord's dasha, and an exclusive malefic may also kill.
  - **Saturn (44.9).** An ill-disposed Saturn related to a maraka "will be the first to kill in preference to other Grahas".
  - **Longevity bands (44.10–14).** Short life is under 32 years, medium is 32–64, long is 64–100. Longevity cannot be decided before age 20.
  - **Nakshatra-based marakas (44.15–21).** Death may come in the dasha of the Vipat (3rd), Pratyak (5th) or Vadha (7th) star for short, medium and long life respectively. ADs of the lords of the 6th, 8th and 12th may also be fatal.
  - **Rahu and Ketu (44.22–24).** They become marakas in the 1st, 7th, 8th or 12th, in the 7th from a maraka lord, or joined with one. Rahu is a maraka for Capricorn and Scorpio lagnas. Benefic aspect or conjunction removes Rahu's ill effects in the 6th/8th/12th.
  - — [BPHS e-text Ch.44](https://archive.org/stream/ParasharaHoraSastra/BrihatParasharaHoraSastraVedicAstrologyEbook_djvu.txt)
- **[CLASSICAL] Rahu/Ketu signs and the end of Rahu dasha.**
  - BPHS 50.42: "Four Rasis from Kumbh and four Rasis from Vrischik belong to Rahu and Ketu, respectively". Their dasha is beneficial if they occupy these signs.
  - 50.46–47: loss, imprisonment or death "at the end of the Dasha of Rahu", especially with malefics in the 5th and 9th from Rahu.
  - These verses sit in the Char etc. dashas chapter.
  - — [BPHS e-text Ch.50](https://archive.org/stream/ParasharaHoraSastra/BrihatParasharaHoraSastraVedicAstrologyEbook_djvu.txt)
- **[MODERN/SECONDARY] Laghu Parashari / Jataka Chandrika.**
  - It condenses Parashari dasa-bhukti principles into about 42 ślokas in one Sanskrit edition. The South Indian *Jataka Chandrika* has about 80 ślokas attributed to Venkatesa Pandita.
  - O.P. Verma's translation has chapters on yogakarakatva, maraka houses, "Speciality of Saturn as Maraka" (Ch. 28) and "Dasa-Bhuktis of Rahu-Ketu" (Ch. 36).
  - — [wisdomlib book listing](https://www.wisdomlib.org/shop/books/jyotisha/laghu-parasari-jataka-chandrika); [Wikipedia: Laghu Parashari](https://www.wikipedia.com/wiki/Laghu_Parashari)
- **[UNVERIFIED] "Kujavat Ketu, Shanivat Rahu".** The dictum that Ketu acts like Mars and Rahu like Saturn is attributed to Jataka Chandrika only in search snippets of Scribd documents. I did not verify it.

### Inferences
- An app rule engine can encode BPHS Ch. 34 as a functional-nature table per lagna. For a given MD/AD it can then score:
  - dignity and house of the MD lord (Ch. 47.5–6);
  - the house of the AD lord counted from the MD lord (6/8/12 bad; 1/4/5/7/9/10/11 good; Chs. 52–60);
  - maraka status (Ch. 44).
- BPHS 47.3–4 (decanate timing, reversed for retrograde planets and the nodes) gives a classical within-dasha timing rule that few apps implement.

### Gaps
- Laghu Parashari verse numbers and wording were not accessed. These include the commonly cited rules that a yogakaraka's results come in the AD of a related benefic, and that a maraka kills only in the AD of a related planet. They are **[UNVERIFIED]** and should be checked against Verma's or Ranjan Publications' editions.
- The interpretive rules of Uttara Kalamrita and Phaladeepika (Ch. 20, dashas) were not checked.

---

## 3. Yogini, Ashtottari and other conditional nakshatra dashas (Shodashottari, Dwadashottari etc.)

### Takeaway
BPHS 46.17–43 defines 9 conditional nakshatra dashas. Each has a seed nakshatra, a divisor, a lord order, year lengths and an applicability condition. BPHS 46.195–199 defines the 36-year Yogini dasha. Note one mix-up in the brief: the "day/night birth with Krishna/Shukla paksha" condition belongs to **Shodashottari** in BPHS, not Ashtottari. A paksha-based Ashtottari rule appears only in a later work (Mansagari, as cited by a secondary source).

### Cited Findings
- **[CLASSICAL] Yogini.**
  - **Lords and years.** 8 yoginis: Mangal(a), Pingal(a), Dhanya, Bhramari, Bhadrika, Ulka, Siddha, Sankat(a). Their planets are "Candr, Surya, Guru, Mangal, Budh, Sani, Sukr and Rahu". Periods are "1, 2, 3, 4, 5, 6, 7 and 8 years" (total 36).
  - **Start formula.** "Add 3 to the Janm Nakshatr and divide it by 8. The remainder will indicate the Yogini Dasha of Mangal, etc."
  - **Balance.** Worked out from bhayat/bhabhog as for Vimshottari.
  - — BPHS 46.195–199, [BPHS e-text](https://archive.org/stream/ParasharaHoraSastra/BrihatParasharaHoraSastraVedicAstrologyEbook_djvu.txt)
  - **[COMPUTED] Examples.** Rohini (#4): (4+3) mod 8 = 7, so Siddha (Venus, 7 years). Ardra (#6): 9 mod 8 = 1, so Mangala (Moon, 1 year). Remainder 0 means Sankata (Rahu, 8 years).
- **[CLASSICAL] Ashtottari** (BPHS 46.17–22):
  - **Applicability.** The translation reads: adopt Ashtottari "when Rahu not being in Lagn, in any other Kendr, or Trikon to the Lord of the Lagn".
  - **Nakshatra groups.** Starting from Ardra: Sun 4 nakshatras, Moon 3, Mars 4, Mercury 3, Saturn 4, Jupiter 3, Rahu 4, Venus 3.
  - **Years.** "6, 15, 8, 17, 10, 19, 12 and 21" (total 108). Ketu has no dasha.
  - **Share per nakshatra.** For malefics a nakshatra is ¼ of the planet's dasha (the OCR shows "Vi"); for benefics it is ⅓.
  - **Special cases.** Uttarashadha uses only its first 3 padas as bhabhog. Abhijit = 4th pada of Uttarashadha plus the first 1/15 of Shravana. Shravana's bhabhog is reduced by that 1/15.
  - — [BPHS e-text](https://archive.org/stream/ParasharaHoraSastra/BrihatParasharaHoraSastraVedicAstrologyEbook_djvu.txt)
  - **[COMPUTED] Nakshatra-to-lord map (28 nakshatras incl. Abhijit):**

    | Lord | Years | Nakshatras |
    |---|---|---|
    | Sun | 6 | Ardra, Punarvasu, Pushya, Ashlesha |
    | Moon | 15 | Magha, P.Phalguni, U.Phalguni |
    | Mars | 8 | Hasta, Chitra, Swati, Vishakha |
    | Mercury | 17 | Anuradha, Jyeshtha, Mula |
    | Saturn | 10 | P.Ashadha, U.Ashadha, Abhijit, Shravana |
    | Jupiter | 19 | Dhanishtha, Shatabhisha, P.Bhadrapada |
    | Rahu | 12 | U.Bhadrapada, Revati, Ashwini, Bharani |
    | Venus | 21 | Krittika, Rohini, Mrigashira |

- **Disagreement over the Ashtottari condition:**
  - [MODERN/SECONDARY: P.V.R. Narasimha Rao, as quoted in search results] Ashtottari applies "if Rahu is in a quadrant/trine from lagna lord, but not occupying lagna".
  - Another secondary table states the inverse ("Rahu is not in Ascendant, Kendra or Trikona").
  - The same secondary material says that with Rahu in a kendra from the lagna lord the Ardra-based sequence applies, and with Rahu in a trikona a "Krttikadi" Ashtottari applies.
  - It cites Mansagari 5.22: Vimshottari for Krishna paksha births and Ashtottari for Shukla paksha births.
  - PVR also argues Parashara's conditions are "necessary... not sufficient".
  - — [PVR conditional dasas (vedicastrologer.org)](https://www.vedicastrologer.org/articles/pp_cond_dasas.pdf); [saravali.github.io special nakshatra dasas](https://saravali.github.io/astrology/dasa_nakshatra.html). This is search-snippet level only: I did not open the full PDF.
- **[CLASSICAL] Other conditional dashas, BPHS 46.23–43** ([BPHS e-text](https://archive.org/stream/ParasharaHoraSastra/BrihatParasharaHoraSastraVedicAstrologyEbook_djvu.txt)):

  | Dasha (vv.) | Condition | Seed / count / divisor | Lord order | Years (total) |
  |---|---|---|---|---|
  | Shodashottari (23–26) | Day birth in Krishna paksha or night birth in Shukla paksha. Also: lagna in Moon hora with Krishna paksha, or Sun hora with Shukla paksha | Pushya → janma, ÷8 | Sun, Mars, Jup, Sat, Ketu, Moon, Merc, Ven | 11,12,13,14,15,16,17,18 (116) |
  | Dwadashottari (27–28) | Lagna in a Venus navamsha | Janma → Revati, ÷8 | Sun, Jup, Ketu, Merc, Rahu, Mars, Sat, Moon | 7,9,11,13,15,17,19,21 (112) |
  | Panchottari (29–30) | Cancer lagna and in a Cancer dwadashamsha | Anuradha → janma, ÷7 | Sun, Merc, Sat, Mars, Ven, Moon, Jup | 12–18 (105) |
  | Shatabdika (31–34) | Vargottama lagna | Revati → janma, ÷7 | Sun, Moon, Ven, Merc, Jup, Mars, Sat | 5,5,10,10,20,20,30 (100) |
  | Chaturashiti-sama (35–36) | 10th lord in 10th | Swati → janma, ÷7 | Sun, Moon, Mars, Merc, Jup, Ven, Sat | 12 each (84) |
  | Dwisaptati-sama (37–39) | Lagna lord in 1st or 7th | Mula → janma, ÷8 | Sun, Moon, Mars, Merc, Jup, Ven, Sat, Rahu | 9 each (72) |
  | Shashtihayani (40–41) | Sun in lagna | Fixed nakshatra lists | Jup, Sun, Mars, Moon, Merc, Ven, Sat, Rahu | Jup/Sun/Mars 10; others 6 (60) |
  | Shat-trimshat-sama (42–43) | Day birth with lagna in Sun hora, or night birth with lagna in Moon hora | Shravana → janma, ÷8 | Moon, Sun, Jup, Mars, Merc, Sat, Ven, Rahu | 1–8 (36) |

  - Shashtihayani nakshatra lists: Jup = Ashwini, Bharani, Krittika, Punarvasu; Sun = Rohini, Mrigashira, Ardra, U.Ashadha; Mars = Pushya, Ashlesha, Magha, Revati; Moon = P.Phalguni, U.Phalguni, Hasta; Merc = Swati, Vishakha, Anuradha; Ven = Jyeshtha, Mula, P.Ashadha; Sat = Abhijit, Shravana, Dhanishtha; Rahu = Shatabhisha, P.Bhadra, U.Bhadra.
  - Totals marked in parentheses are my sums **[COMPUTED]**.
- **[CLASSICAL] Parashara's own ranking.** BPHS 46.2–11: Vimshottari "is the most appropriate for the general populace", and the others are "followed in special cases". The sages recognise Kala Chakra as "supreme". After listing Char, Sthir, Kendr, Karak, Brahma Grah, Manduk, Shul, Yogardh, Drig, Trikon, Rasi, Panchswara, Yogini, Pind, Nausargik, Ashtakavarga, Sandhya, Pachak, Tara and others, the text adds: "in our view all these Dashas are not appropriate". — [BPHS e-text](https://archive.org/stream/ParasharaHoraSastra/BrihatParasharaHoraSastraVedicAstrologyEbook_djvu.txt)

### Inferences
- The counting convention needs care in code. "Count from X to janma, divide by N, remainder → lord" is inclusive counting, and remainder 0 maps to the last lord. Dwadashottari counts janma → Revati, the reverse direction.
- Each conditional dasha's eligibility test can be implemented as a boolean on the chart. The engine should still default to Vimshottari, given BPHS 46.2–5 and PVR's "necessary, not sufficient" caveat.

### Gaps
- The Sanskrit of BPHS 46.17 is ambiguous about whether Rahu should or should not be in a kendra/trikona from the lagna lord. Santhanam's rendering was not checked.
- Mansagari was not accessed directly.

---

## 4. Jaimini Chara dasha (K.N. Rao vs Sanjay Rath / P.V.R. Narasimha Rao) and Narayana dasha

### Takeaway
Both BPHS and PVR set the direction of the sequence by whether the 9th sign is odd- or even-"footed" (*pada*). Years come from counting from the dasha sign to its lord. Scorpio and Aquarius have co-lord tie-breakers. The authorities disagree on four points:
- whether to add or subtract 1 year for an exalted or debilitated lord (BPHS yes, PVR no);
- the order of sign-type strength in the co-lord tie-break (BPHS: dual > fixed > movable; PVR: movable > fixed > dual);
- whether the dasha starts from lagna (classical, and K.N. Rao) or from the strongest of lagna, Moon and Sun (PVR's 2014 innovation);
- whether to subtract 1 from the count (PVR explicit; implicit in BPHS).

### Cited Findings
- **[CLASSICAL] Direction.** BPHS 46.167: "If the Rasi in Dharm Bhava is in an odd Pad, the counting should be from the Rasi in the Lagn onwards. The counting would be in the reverse order, if the Pad is even." In the translator's example, Tula (9th) is odd-pada, so the sequence runs forward. Kumbh is even-pada, so its years are counted in reverse. Mesh is odd-pada. — [BPHS e-text Ch.46](https://archive.org/stream/ParasharaHoraSastra/BrihatParasharaHoraSastraVedicAstrologyEbook_djvu.txt)
- **[CLASSICAL] Scorpio/Aquarius and exaltation adjustments** (BPHS 46.158–166):
  - **Both lords in own signs:** the dasha is 12 years.
  - **Otherwise:** the years equal the count from the sign to the sign occupied by its lord. If one lord is in the sign, count to the other.
  - **Lords in different signs:** count to the stronger. A sign with a planet beats an empty one; the sign with more planets is stronger. If tied, use sign strength: "the Fixed Rasi is considered stronger than the Movable one and the Dual Rasi is considered more powerful than the Fixed Rasi". If still equal, count to the sign "with bigger number".
  - **Exaltation:** if one sign holds an exalted planet, count to it.
  - **Adjustments:** "1 should be added in the number of years in the case of a Rasi with an exalted Grah and 1 should be deducted... with a Grah in debilitation."
  - The translator's example gives Aquarius 8 years when counting in reverse to a Rahu joined with another planet.
  - The core verses 147–157 are shown as "(147-157) ..." (omitted) in this e-text.
  - — [BPHS e-text](https://archive.org/stream/ParasharaHoraSastra/BrihatParasharaHoraSastraVedicAstrologyEbook_djvu.txt)
- **[CLASSICAL] Chara-type antardashas.**
  - BPHS 51.5: rasi ADs = dasha years ÷ 12.
  - 51.6: ADs start from the dasha sign or the 7th from it, whichever is stronger; forward if the dasha sign is odd, reverse if even.
  - 51.7–12: special orders for movable, fixed and dual dasha signs (pak and bhoga rasi).
  - — [BPHS e-text Ch.51](https://archive.org/stream/ParasharaHoraSastra/BrihatParasharaHoraSastraVedicAstrologyEbook_djvu.txt)
- **[MODERN/SECONDARY: P.V.R. Narasimha Rao, "Unlocking the Power of Parasara's Chara Dasa", 2014 v1]:**
  - **(1) Seed sign.** Take the signs of lagna, Moon and Sun and use the one with the strongest lord.
  - **(2) Direction.** Go zodiacally or anti-zodiacally according to whether the 9th from that sign is odd- or even-footed. Footedness: "Ar, Ta, Ge, Li, Sc and Sg are odd-footed. Cn, Le, Vi, Cp, Aq and Pi are even-footed."
  - **(3) Years.** Count from the dasha sign to the sign of its lord, zodiacally for odd-footed signs and anti-zodiacally for even-footed, "then subtract 1". A lord in its own sign therefore gives 12 years (Le dasa of 12 years in his example).
  - **(4) No exaltation adjustment.** "Some people add/subtract one year for exaltation/debilitation. We get better results by avoiding it."
  - **Sc/Aq co-lord rules, applied in order:**
    1. Both lords in the sign: 12 years.
    2. One in the sign: take the other.
    3. Both outside: take the stronger.
    4. The one conjoining more planets is stronger.
    5. Movable > fixed > dual.
    6. The one giving more years is stronger.
  - **Seed-strength rules, applied in order:**
    - (a) lord exalted, in moolatrikona or own sign;
    - (b) lord joining more planets;
    - (c) lord in a trine from the sign;
    - (d) lord in a quadrant from the sign;
    - (e) lord more advanced in its sign;
    - (f) a deeply combust, war-defeated, deep-gandanta or deeply debilitated lord counts as weak;
    - (g) a tie between two signs of the same lord goes to the sign whose oddity differs from the lord's sign.
  - **Divisional charts.** Judge in the relevant varga: D-7 children, D-9 marriage, D-10 career, D-20 spiritual, D-24 education.
  - **Interpretation.** "Dasa of a sign gives the results of the house and planets occupying it. It can also give the results of the house occupied by its lord."
  - **Worked D-7 dates.** Le 1963-08-07 → 1975-08-07 (12 years); Vi → 1985 (10 years); Li → 1997 (12 years); Sc → 2004 (7 years via Ketu); Sg → 2007 (3 years); Cp → 2019 (12 years); Aq → 2021 (2 years via Rahu); Pi → 2033 (12 years); Ar → 2041 (8 years).
  - PVR also states that rasi dashas "as understood by today's scholars" do not work with consistency when judged only from the rasi chart.
  - — [vedicastrologer.org PDF](https://www.vedicastrologer.org/articles/pp_chara_dasa.pdf)
- **[MODERN/SECONDARY: forum/blog] JHora variants.** A JHora user thread reports that with Ketu as lord of Scorpio, JHora's "KN Rao's Chara dasa" gives 7 years while its "Parasara's chara dasa" gives 6 years (one subtracted for Ketu's debilitation). This means the KN Rao option in JHora does not apply the BPHS exaltation/debilitation ±1. — [jyotish-blog 2005](https://jyotish-blog.blogspot.com/2005/02/chara-dasa-lords-of-aq-and-sc-re.html)
- **[MODERN/SECONDARY: Astrobix] Different co-lord tie-break.** Ketu is stronger than Mars when Ketu is with planets, and the planet with more degrees left is stronger. This differs from both BPHS and PVR. — [Astrobix lesson](https://astrobix.com/learn/66-calculation-of-scorpio-aquarius-sign.html)
- **[CLASSICAL] Related BPHS rasi dashas** (BPHS 46.168–176):
  - **Sthira:** movable 7, fixed 8, dual 9 years, starting from the Brahma graha's sign.
  - **Yogardha:** years = half of (Chara + Sthira), starting from the stronger of lagna and 7th, forward if odd and reverse if even.
  - **Kendradi:** dasha signs taken in kendra–panaphara–apoklima order from the stronger of lagna and 7th.
  - — [BPHS e-text](https://archive.org/stream/ParasharaHoraSastra/BrihatParasharaHoraSastraVedicAstrologyEbook_djvu.txt)
- **[MODERN/SECONDARY: Rath/PVR school, via Scribd lesson copies] Narayana dasha:**
  - It starts from the stronger of lagna and 7th.
  - The direction depends on whether the 9th from the starting sign is odd- or even-footed.
  - Saturn in the stronger of the 1st/7th makes the sequence zodiacal, and Ketu there reverses it "no matter what".
  - Results are read from the 7th from the dasha sign (paaka/bhoga).
  - — [Scribd: Narayana dasa lessons](https://www.scribd.com/doc/59522144/narayandasa); [Scribd: NarayanaDasa-Resources](https://www.scribd.com/doc/151715883/NarayanaDasa-Resources)
  - These are low-reliability copies. I found no Narayana dasha in the BPHS e-text: a search for "Narayan" matched only an unrelated remedy verse.

### Inferences
- An app needs at least three Chara dasha variants with switches:
  1. **BPHS:** start from lagna; 9th-pada direction; ±1 for exaltation/debilitation; co-lord sign-type order dual > fixed > movable.
  2. **"K.N. Rao" (JHora option):** start from lagna; no ±1 adjustment, as reported.
  3. **PVR 2014:** seed from the strongest of lagna, Moon and Sun; subtract 1; no ±1; co-lord order movable > fixed > dual; computed in vargas.
- The direction of the BPHS sign-type ordering is opposite to PVR's. Flag it prominently in any syllabus.
- The BPHS example's footedness classification (Li odd, Aq even, Ar odd) matches PVR's six-and-six grouping, which supports reading "pada" as these groups rather than simple odd/even signs.

### Gaps
- I did not access K.N. Rao's own book (*Predicting through Jaimini's Chara Dasha*) or the Jaimini Upadesa Sutras text. Rao's exact rules on starting sign, antardasha order (he is commonly said to start ADs from the sign next to the MD sign) and second-cycle years (commonly "12 minus first-cycle years") are **[UNVERIFIED]**.
- Sanjay Rath's own Chara/Narayana texts were not accessed.

---

## 5. Kalachakra dasha (brief)

### Takeaway
BPHS treats Kalachakra as the "supreme" dasha. It is a pada-based (navamsha-pada) rasi dasha with savya (direct) and apasavya (reverse) nakshatra groups and Deha/Jiva signs. The lord years, which apply to the signs they own, are Sun 5, Moon 21, Mars 7, Mercury 9, Jupiter 10, Venus 16, Saturn 4.

### Cited Findings
- **[CLASSICAL] Placement in the text.** BPHS 46.6–11 says Kala Chakra is recognised as "supreme". The method runs from 46.52 onward.
- **[CLASSICAL] Nakshatra groups.** Ashwini–Bharani–Krittika go in the Savya chakra and Rohini–Mrigashira–Ardra in the Apasavya, alternating in triplets: 15 nakshatras savya and 12 apasavya.
- **[CLASSICAL] Pada sequences.** Each pada has a Deha sign, a Jiva sign and a sequence of 9 sign-lords. Example: Ashwini pada 1 has Deha Aries, Jiva Sagittarius, and lords Aries → Sagittarius.
- **[CLASSICAL] Years.** 46.84: "5, 21, 7, 9, 10, 16 and 4 years are the Dasha spans of Surya, Candr, Mangal, Budh, Guru, Sukr and Sani."
- **[CLASSICAL] Kalachakra antardasha.** BPHS 51.7–12: computed like Vimshottari, "span of Dasha... multiplied by the span of the Dasha of the Rasi... divided by the total Dasha years".
- — [BPHS e-text](https://archive.org/stream/ParasharaHoraSastra/BrihatParasharaHoraSastraVedicAstrologyEbook_djvu.txt)

### Inferences
- Kalachakra needs the full pada table (BPHS 46.60–81) plus the rules for the jumps (Manduka/Markati/Simhavalokana gatis, mentioned near 46.~110 in the e-text). That is out of scope here. Suggest it as an advanced or optional module.

### Gaps
- I did not extract the full gati (jump) rules or the per-pada total years (paramayus), so they are not documented here.

---

## 6. Transits (Gochara) from the Moon: favourable houses, Vedha, Saturn in 12/1/2 (Sade Sati), 4th/8th (Kantaka/Ashtama), Jupiter and Rahu/Ketu

### Takeaway
Phaladeepika Ch. 26 lists favourable houses counted from the natal Moon for each planet, each paired with a vedha (obstruction) house. Two pairs are exempt: Sun–Saturn and Moon–Mercury. It gives harsh results for Saturn in the 12th, 1st, 2nd, 4th and 8th from the Moon. That is the classical basis for what later tradition calls Sade Sati, Kantaka and Ashtama Shani, but the fetched chapter does not use those names. Dignity and Ashtakavarga bindus override the basic tables.

### Cited Findings
- **[CLASSICAL] Favourable houses and vedha pairs** (Phaladeepika 26.2–8, Sastri translation; unproofread OCR, so read with care):

  | Planet | Favourable from Moon | Vedha pairs (favourable house → obstructing house) |
  |---|---|---|
  | Sun | 3, 6, 10, 11 | 11→5, 3→12, 10→4, 6→9 |
  | Moon | 1, 3, 6, 7, 10, 11 | 7→2, 1→5, 6→12, 11→8, 10→4, 3→9 |
  | Mars | 3, 6, 11 | 3→12, 11→5, 6→9 |
  | Mercury | 2, 4, 6, 8, 10, 11 | 2→5, 4→3, 6→9, 8→1, 10→8, 11→12 |
  | Jupiter | 2, 5, 7, 9, 11 | 2→12, 5→4, 7→3, 9→10, 11→8 |
  | Venus | all except 6, 7, 10 | 1→8, 2→7, 3→1, 4→10, 5→9, 8→5, 9→11, 11→3, 12→6 (garbled OCR) |
  | Saturn | 3, 6, 11 (as Mars) | 3→12, 11→5, 6→9 |
  | Rahu/Ketu | as Sun (per v.2 summary) | as Sun |

  - The base list in v.2 omits the 11th, and later verses add it for each planet.
  - A favourable house is obstructed when a planet occupies its paired vedha house.
  - — [Phaladeepika Ch.26, wisdomlib](https://www.wisdomlib.org/hinduism/book/phaladeepika-by-mantreswara-text-and-translation/d/doc1621598.html)
- **[CLASSICAL] Vedha exceptions.** Saturn does not obstruct the Sun, and the Sun does not obstruct Saturn (26.3, 26.5). Mercury and the Moon do not obstruct each other (26.4, 26.6). The commentary explains this by the father–son relationship. — [Phaladeepika Ch.26](https://www.wisdomlib.org/hinduism/book/phaladeepika-by-mantreswara-text-and-translation/d/doc1621598.html)
- **[CLASSICAL] Saturn from the Janma rasi** (26.22–23):
  - **1st:** illness and funeral rites.
  - **2nd:** trouble to wealth and children.
  - **4th:** loss of wife, relatives and wealth.
  - **8th:** loss of children, cattle, friends and wealth, plus illness.
  - **12th:** fruitless work, theft by enemies, and sickness of wife and sons.
  - 26.33: Saturn, Sun, Mars or Jupiter in the 12th, 8th or 1st brings danger to life, loss of position and loss of wealth. 26.34: Saturn in the 1st brings loss of honour and wealth.
  - — [Phaladeepika Ch.26](https://www.wisdomlib.org/hinduism/book/phaladeepika-by-mantreswara-text-and-translation/d/doc1621598.html)
- **[CLASSICAL] When within a sign a planet acts** (26.25): Sun and Mars in the first 10° of a sign, Jupiter and Venus in the middle 10°, Moon and Saturn in the last 10°, Mercury and Rahu throughout. — [Phaladeepika Ch.26](https://www.wisdomlib.org/hinduism/book/phaladeepika-by-mantreswara-text-and-translation/d/doc1621598.html)
- **[CLASSICAL] Dignity overrides** (26.30–32): a planet in an unfavourable house does no harm if exalted or in its own sign. A planet in a favourable house gives no result if debilitated, in an enemy's sign, or eclipsed (combust). — [Phaladeepika Ch.26](https://www.wisdomlib.org/hinduism/book/phaladeepika-by-mantreswara-text-and-translation/d/doc1621598.html)
- **[CLASSICAL] Bindu override** (26.41): a planet passing a sign with more benefic Ashtakavarga bindus gives good results "even in the 6th, 8th, or 12th from the Moon". — [Phaladeepika Ch.26](https://www.wisdomlib.org/hinduism/book/phaladeepika-by-mantreswara-text-and-translation/d/doc1621598.html)
- **[MODERN/SECONDARY: blog table] Conflicting secondary table.** It gives Saturn and Rahu 3, 6, 11 with vedha 12, 9, 5, and the Sun 3, 6, 10, 11 with vedha 9, 12, 4, 5. That agrees with Phaladeepika for the Sun and Saturn but puts Rahu with Saturn rather than with the Sun. — search result summary from Phaladeepika query; secondary blogs, not opened.

### Inferences
- **Sade Sati [COMPUTED/INFERRED].** Saturn's transit through the 12th, 1st and 2nd from the natal Moon covers 3 signs. At roughly 2.5 years per sign (sidereal orbit ~29.5 years ÷ 12) that is about 7.5 years. The term "Sade Sati" (seven and a half) and the labels "Kantaka Shani" (commonly the 4th from the Moon, sometimes 1/4/7/10) and "Ashtama Shani" (8th) are later popular names. Phaladeepika 26.22–23 supplies the classical effects behind them.
- A gochara engine should evaluate four things for each transiting planet:
  1. the house from the natal Moon (favourable or not);
  2. whether any planet occupies the paired vedha house, minus the two exempt pairs;
  3. the dignity override (26.30–32);
  4. the bindu override (26.41).

### Gaps
- **Names:** the classical origin of the names "Sade Sati", "Kantaka Shani" and "Ashtama Shani" is **[UNVERIFIED]**. None of them appears in the fetched Phaladeepika text.
- **Rahu/Ketu and Venus rows:** the Rahu/Ketu favourable houses (as Sun per this OCR, as Saturn in common modern tables) and the Venus vedha row need checking against a clean edition of Phaladeepika 26.2 and 26.8.
- **Other texts:** the BPHS gochara material and the Saravali/Brihat Samhita gochara chapters were not checked for disagreement.

---

## 7. Ashtakavarga in transit (bindus, kakshya)

### Takeaway
Phaladeepika Ch. 23 divides each sign into 8 kakshyas (30°/8 = 3°45'). The first belongs to Saturn and the second to Jupiter, with the Lagna last. A transiting planet gives a contributor's benefic effect when it passes through the kakshya owned by the planet that contributed the bindu. Bindu counts per sign scale results from 0 (loss of life) up to 8 (kingdom). In the Sarvashtakavarga, more than 28 bindus in a sign is auspicious.

### Cited Findings
- **[CLASSICAL] Kakshya lords** (Phaladeepika 23.16–19):
  - 23.16: a sign with a benefic dot is divided "into 8 equal divisions" to time the effect.
  - 23.19: "The first division belongs to Saturn; the 2nd to Jupiter", and the last to the Lagna.
  - 23.18 lists the lords as Lagna, Moon, Mercury, Venus, Sun, Mars, Jupiter, Saturn: the same order, enumerated from the end. The OCR is garbled here.
  - — [Phaladeepika Ch.23, wisdomlib](https://www.wisdomlib.org/hinduism/book/phaladeepika-by-mantreswara-text-and-translation/d/doc1621595.html)
- **[COMPUTED] Kakshya table.** Reading 23.18–19 together gives Saturn 0°–3°45', Jupiter 3°45'–7°30', Mars 7°30'–11°15', Sun 11°15'–15°, Venus 15°–18°45', Mercury 18°45'–22°30', Moon 22°30'–26°15', Lagna 26°15'–30°. The page does not state "3°45'"; it is simply 30 ÷ 8.
- **[CLASSICAL] Bindu-count effects.**
  - 23.11 maps bindus in a sign to effects: 0 = possible loss of life, rising through loss, expenditure, fear, accomplishment and wealth to kingdom or high office at 8.
  - 23.14: a planet transiting the house with the most bindus advances that house's matters, and few or no bindus reverse this.
  - 23.20: in the Sarvashtakavarga, a sign "exceeding 28" is auspicious.
  - 23.21: if the bindu total in the benefic houses from the Moon exceeds 28, the effect is good.
  - — [Phaladeepika Ch.23](https://www.wisdomlib.org/hinduism/book/phaladeepika-by-mantreswara-text-and-translation/d/doc1621595.html)
- **[CLASSICAL] Horasara-based thresholds** (Phaladeepika 24.37): "Signs containing 30 or more benefic dots will always prove benefic", 25–30 middling, and below 25 bring sorrow. 24.39–40: transits over signs with more dots give good results. — [Phaladeepika Ch.24](https://www.wisdomlib.org/hinduism/book/phaladeepika-by-mantreswara-text-and-translation/d/doc1621596.html)
- **[CLASSICAL] Saturn timing from Ashtakavarga** (Phaladeepika 24.2–3, 14): Saturn transiting the nakshatra indicated by a remainder computation, or a trine to it, threatens the father. Years are derived by multiplying bindu sums by 7 and dividing by 27. The OCR is unproofread. — [Phaladeepika Ch.24](https://www.wisdomlib.org/hinduism/book/phaladeepika-by-mantreswara-text-and-translation/d/doc1621596.html)

### Inferences
- **Thresholds.** Two classical SAV thresholds exist side by side: >28 (Phaladeepika 23.20) and ≥30 benefic / 25–30 middling / <25 bad (24.37, Horasara). An app should show the bindu count rather than a single verdict.
- **The ">4 bindus" rule.** The common modern rule that a transit is good when a planet's own Bhinnashtakavarga has more than 4 bindus in the sign is **[UNVERIFIED]**. It was not in the fetched chapter. The 23.11 scale (0–8 bindus) is the closest classical form.

### Gaps
- BPHS Ashtakavarga chapters and the sodhya-pinda reduction steps were not extracted. Phaladeepika Ch. 24 mentions trikona and ekadhipatya reductions (24.16–21) only briefly.

---

## 8. K.N. Rao's double transit and combining dasha + transit ("promise – period – transit")

### Takeaway
I found no classical text that defines a Jupiter-plus-Saturn "double transit". It is a modern technique popularised by K.N. Rao. Secondary sources describe it as Jupiter and Saturn both influencing (by transit or aspect) the house or lord concerned, for example the 7th for marriage. It indicates the year, not the exact date, and works only when a supporting dasha is running. The classical layering is natal promise, then dasha, then gochara. It rests on BPHS's dasha-effect framework and Phaladeepika's gochara modifiers. I found no single classical verse stating "no promise, no result".

### Cited Findings
- **[MODERN/SECONDARY: various blogs/articles] Double transit.**
  - It is "the technique popularised by... K.N. Rao".
  - Marriage rule of thumb: Saturn and Jupiter both aspect the 7th house or 7th lord at the same time, within 6–12 months.
  - Childbirth, marriage, inheritance and career events are said to occur when the double transit is on the 5th, 7th and so on.
  - Caveats: it "indicates the year and the theme — never the week", and transits alone are insufficient without the dasha.
  - — search results incl. [dekhopanchang module](https://dekhopanchang.com/te/learn/modules/11-3), [onlinejyotish lesson](https://www.onlinejyotish.com/free-astrology/astrology-lessons/lesson_151.php), [Outlook India](https://www.outlookindia.com/astrology/astro-picks/favorable-time-periods-for-marriage-based-on-transits)
- **[MODERN/SECONDARY] K.N. Rao's chara dasa applied to marriage.** N.V. Raghunatha Rao's *Timing of Marriage with Tested Techniques* (Motilal Banarsidass) applies it and includes examples where the technique did not work. — [Motilal Banarsidass](https://www.motilalbanarsidass.com/products/timing-of-marriage-with-tested-techniques)
- **[CLASSICAL] Building blocks for the layering:**
  - Dasha results depend on the natal strength and placement of the lord (BPHS 47.2–6) and on the AD lord's relation to the MD lord (Chs. 52–60).
  - Planets in the dasha sign or in the 5th/9th from it, and the sign where the dasha begins and ends, modify results (BPHS 50.40–52).
  - Transit results are modified by vedha, dignity and bindus (Phaladeepika 26.2–8, 26.30–32, 26.41).
  - — [BPHS e-text](https://archive.org/stream/ParasharaHoraSastra/BrihatParasharaHoraSastraVedicAstrologyEbook_djvu.txt); [Phaladeepika Ch.26](https://www.wisdomlib.org/hinduism/book/phaladeepika-by-mantreswara-text-and-translation/d/doc1621598.html)
- **[CLASSICAL] Transits at dasha start.** BPHS 50.51–52: the bhava occupied by Rahu "at the commencement of the Dasha" is harmed, and Venus and Moon in the 2nd at the commencement give a kingdom. This ties dasha onset to the planetary positions at the time it starts. — [BPHS e-text Ch.50](https://archive.org/stream/ParasharaHoraSastra/BrihatParasharaHoraSastraVedicAstrologyEbook_djvu.txt)

### Inferences
- **Timing pipeline:**
  1. **Promise.** Check the natal and varga chart for the event: house, lord and karaka, using yogas and BPHS Ch. 34 functional nature.
  2. **Period.** Find the MD, AD and PD whose lords are connected to that house or lord (Vimshottari), and confirm with a rasi dasha (Chara, in the relevant varga per PVR).
  3. **Transit.** Within that window, look for the double transit (Jupiter + Saturn on the house or lord; modern), then a favourable gochara from the Moon with no vedha (Phaladeepika), then bindu or kakshya support (Phaladeepika Ch. 23). Use Ashtakavarga kakshyas for finer timing.
- **Attribution.** "No promise, no result" is widely repeated pedagogy. Its attribution to any classical verse is **[UNVERIFIED]**.

### Gaps
- K.N. Rao's *Planets and Children* and his own statement of double-transit rules were not accessed. Whether he requires transit, aspect, or both, and whether he counts from lagna, Moon or both, is **[UNVERIFIED]**.
- I found no independent statistical validation of the double transit.

---

## 9. Varshaphala (Tajika annual chart) — mention

### Takeaway
Varshaphala (the Tajika solar-return chart) is a separate annual timing system. It is not part of BPHS's dasha chapters. I did not research it in this pass.

### Cited Findings
- BPHS 46.6–11 does not list Tajika or Varshaphala among the dashas. The e-text's dasha list runs from Vimshottari through Tara. — [BPHS e-text](https://archive.org/stream/ParasharaHoraSastra/BrihatParasharaHoraSastraVedicAstrologyEbook_djvu.txt)

### Inferences
- In a syllabus, Varshaphala fits as an optional annual layer after natal dasha and gochara.

### Gaps
- I did not access Tajika Neelakanthi or another Tajika text. The rules for muntha, the year lord (varshesha), Mudda dasha and sahams are all **[UNVERIFIED]** here.
