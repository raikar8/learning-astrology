# Jaimini System and Krishnamurti Paddhati (KP): Concepts, Calculation Rules, Prediction Methods, and Relation to Parashari Astrology

**Sourcing labels used throughout (per coordinator's strict-sourcing instruction):**
- **[PRIMARY-TR]**: rule taken from a translation of a classical text (Jaimini Upadesa Sutras, BPHS), or from K.S. Krishnamurti's own KP Readers. The translator or edition is named.
- **[MODERN/SECONDARY: name]**: rule stated only by a modern author or website.
- **[DERIVED]**: arithmetic or logic computed by the researcher from a sourced rule. No new claims.
- **[UNVERIFIED]**: commonly repeated, but no source found this session. Do not present as fact.

**Main primary texts actually consulted:**
- B. Suryanarain Rao, *Jaiminisutras* (English translation, 1955 edition), full OCR text on archive.org. Cited below as "BSR".
- PVR Narasimha Rao's article transcribing the Sanskrit of BPHS, Karaka chapter, verses 1–17, with a literal translation.
- BPHS Ch. 8 (rasi drishti), via enjoylearningsanskrit.com.
- K.S. Krishnamurti, *KP Readers* I, III, IV and VI, OCR text on archive.org (item "kp-readers"). Cited as "KP Reader N". The OCR is noisy, so the original printed page should be checked before quoting in a syllabus.

Sanjay Rath's *Jaimini Maharishi's Upadesa Sutras*, K.N. Rao's Jaimini books, and Iranganti Rangacharya's *Jaimini Sutramritam* were **not** accessible in full text. Positions attributed to them below come only from secondary reports and are labelled.

---

## Q1. Jaimini system: origin, teachers, chara karakas, rasi drishti, arudhas, karakamsa, argala, yogas, sign strength, dashas, and combination with Parashari

### Takeaway
The core Jaimini calculations all have a sutra-level basis in the Upadesa Sutras (BSR translation, Adhyaya 1 Pada 1 and Adhyaya 2 Pada 3), and several are paralleled in BPHS:
- chara karakas by highest degree, with "seven or eight" karakas
- sign aspects (rasi drishti)
- argala, with a reverse count for Ketu
- arudha pada and upapada
- sign-based dashas, and the sources of sign strength

Many of the rules apps actually implement are commentary or modern conventions, and schools disagree on them:
- the 7-vs-8 karaka choice
- the "move to 10th" arudha exception
- the argala pairing 4↔10, 2↔12, 11↔3
- AK–AmK raja yogas
- Narayana dasa

An app should make these configurable.

### Cited Findings

**Origin, texts and teachers**
- **Structure of the text.** In BSR's numbering the Upadesa Sutras are in four Adhyayas, each with four Padas. The first sutra, 1.1.1 *Upadesam vyakhyasyamah*, announces the teaching. BSR's contents list puts Shoola dasas, Sthira dasas, Navamsa dasas and Brahma/Rudra/Maheshwara in Adhyaya 2. — [BSR Jaiminisutras 1955, archive.org](https://archive.org/stream/Jaiminisutras1955EditionByBSRao/Jaiminisutras%201955%20Edition%20by%20B%20S%20Rao_djvu.txt)
- **Katapayadi encoding.** BSR's notes decode many sutras with the Katapayadi letter-number scheme. For example, he decodes Su. 1.2.2 *Panchamooshikamarjaraha* to the sign Mesha (AK in Aries navamsa). So the sutra text cannot be read literally; commentary is essential, which is a major source of school disagreement. — [BSR](https://archive.org/stream/Jaiminisutras1955EditionByBSRao/Jaiminisutras%201955%20Edition%20by%20B%20S%20Rao_djvu.txt)
- **Sanjay Rath's edition.** Rath's *Jaimini Maharishi's Upadesa Sutras* (Sagar Publications) gives the Sanskrit text with an English translation. [MODERN/SECONDARY: publisher listing] — [Exotic India listing](https://www.exoticindiaart.com/book/details/jaimini-maharishi-s-upadesa-sutras-idj587)
- **Rangacharya.** A secondary source calls Iranganti Rangacharya one of "the foremost authorities alive" in Jaimini astrology. His work *Jaimini Sutramritam* discusses the second source of strength (sutra 2.4.1) for Chara Paryaya and Navamsa dasas. [MODERN/SECONDARY] — [Sutramritam blog, 2010](https://sutramritam.blogspot.com/2010/03)
- **PVR's integrated view.** PVR Narasimha Rao's textbook *Vedic Astrology: An Integrated Approach* presents Parashari and Jaimini techniques (arudhas, argala, chara karakas, rasi dashas) as one system. It argues that the belief that Parasara and Jaimini taught totally different approaches is mistaken. [MODERN/SECONDARY: PVR] — [book PDF, front matter](https://lakshminarayanlenasia.com/wp-content/uploads/2022/10/docs2/LakshmiNarayanLenasia.com/Astrology%20(Jyotish)%20collection/Vedic%20Astrology%20an%20Integrated%20Approach%20by%20P.V.R.%20Narasimha%20Rao.pdf); [PVR textbook update](https://www.vedicastrologer.org/articles/vedic_astro_textbook.pdf)

**Chara karakas: Jaimini text [PRIMARY-TR: BSR]**
- **Su. 1.1.11** *Atmadhikah kaladibhir na bhogah saptanam ashtanam va*: the planet with the highest degrees (kala, i.e. degrees and minutes) among seven planets, or eight with Rahu, is the Atmakaraka (AK). — [BSR](https://archive.org/stream/Jaiminisutras1955EditionByBSRao/Jaiminisutras%201955%20Edition%20by%20B%20S%20Rao_djvu.txt)
- **Su. 1.1.13–18** give the order, each next lower in degrees: Amatya (1.1.13), Bhratri (1.1.14), Matri (1.1.15), Putra (1.1.16), Gnati (1.1.17), Dara (1.1.18). **The Jaimini list has no Pitri-karaka.** — [BSR](https://archive.org/stream/Jaiminisutras1955EditionByBSRao/Jaiminisutras%201955%20Edition%20by%20B%20S%20Rao_djvu.txt)
- **Su. 1.1.19** *Matra saha putram eke samamananti*: some authorities hold that one planet can be both Matrikaraka and Putrakaraka. — [BSR](https://archive.org/stream/Jaiminisutras1955EditionByBSRao/Jaiminisutras%201955%20Edition%20by%20B%20S%20Rao_djvu.txt)
- **Su. 1.1.12** *Sa ishte bandha-mokshayoh*: the AK is decisive for bondage and liberation. — [BSR](https://archive.org/stream/Jaiminisutras1955EditionByBSRao/Jaiminisutras%201955%20Edition%20by%20B%20S%20Rao_djvu.txt)

**Chara karakas: BPHS Karaka chapter, verses 1–17 [PRIMARY-TR: Sanskrit transcribed, literal translation by PVR Narasimha Rao]**
- **Chapter numbering.** The chapter is numbered 32 in Santhanam's edition, and 34 in some internet editions, per a secondary source. — [Medium, D. Giri](https://deepanshugiri108.medium.com/charkarkas-seven-or-eight-709fa427c605)
- **vv. 1–2:** seven karakas (Sun to Saturn) or eight (up to Rahu). If two planets are equal by degrees, consider up to Rahu. The verse closes "thus some consider seven, some eight" (*saptaiva karakan evam kecid ashtau pracakshate*). — [PVR, Parasara's Teachings on Chara Karakas (2008)](https://www.vedicastrologer.org/articles/c_karaka.pdf)
- **vv. 3–4:** AK has the highest degrees. If degrees are equal, compare minutes, then seconds. — [PVR](https://www.vedicastrologer.org/articles/c_karaka.pdf)
- **v. 5:** Rahu's degrees are subtracted from 30 because of his reverse motion (*vilomagamanad rahor amshah shodhyah khavahnitah*). — [PVR](https://www.vedicastrologer.org/articles/c_karaka.pdf)
- **vv. 13–15 (eight-karaka order):** AK, AmK, BK, MK, **Pitri-K**, PK, GK, DK. — [PVR](https://www.vedicastrologer.org/articles/c_karaka.pdf)
- **vv. 16–17:** "others say the Matrikaraka is also the Putrakaraka". If two planets are equal in degree, the higher karaka is lost (*lopa*), and its results are read from the sthira (fixed) karaka. — [PVR](https://www.vedicastrologer.org/articles/c_karaka.pdf)

**Disagreement: the two 7-karaka lists**
- Jaimini's 7 (BSR 1.1.13–18) are AK, AmK, BK, MK, PK, GK, DK, with no Pitri.
- BPHS as read by PVR has a 7-scheme of AK, AmK, BK, MK, PiK, GK, DK, with PK merged into MK.
- The user's brief lists the Jaimini 7. An app needs both options. — [BSR](https://archive.org/stream/Jaiminisutras1955EditionByBSRao/Jaiminisutras%201955%20Edition%20by%20B%20S%20Rao_djvu.txt); [PVR](https://www.vedicastrologer.org/articles/c_karaka.pdf)

**Disagreement: when to use 7 vs 8 karakas**
- **PVR [MODERN: PVR's interpretation of BPHS]:**
  - Use 8 karakas (include Rahu) only when two of the seven planets share the same whole degree; otherwise use 7.
  - Decide the AK using degrees, minutes and seconds. Rank all other karakas by whole degrees only.
  - When two planets tie in a degree, the higher of the two contested portfolios goes to the sthira karaka. The lower portfolio goes to whichever tied planet is more advanced within the degree.
  - Karakas never change during life; there is "no chara karaka parivartana".
  — [PVR](https://www.vedicastrologer.org/articles/c_karaka.pdf)
- **Sanjay Rath [MODERN/SECONDARY, as reported by PVR]:** 8 karakas for charts of humans and other beings, 7 for mundane charts. PVR rejects this as inconsistent with BPHS. — [PVR](https://www.vedicastrologer.org/articles/c_karaka.pdf)
- **Jagannatha Hora default [MODERN/SECONDARY: third-party site jagannathhora.com]:** 8 karakas, Rahu as 30° minus his longitude, Ketu excluded. — [jagannathhora.com chara karaka guide](https://jagannathhora.com/chara-karakas-jaimini-complete-guide/)
- **B.V. Raman / K.N. Rao:** a search aggregate attributes the 7-planet scheme to them. **[UNVERIFIED: no primary K.N. Rao text seen]**
- **Ketu:** the sources consulted all exclude Ketu. BSR's 1.1.11 says only "seven or eight". — [BSR](https://archive.org/stream/Jaiminisutras1955EditionByBSRao/Jaiminisutras%201955%20Edition%20by%20B%20S%20Rao_djvu.txt)

**Rasi drishti (sign aspects)**
- **Jaimini [PRIMARY-TR: BSR]:**
  - Su. 1.1.2 *Abhipasyanti rikshani*: signs aspect the signs in front of them.
  - Su. 1.1.3 *Parswabhe cha*: BSR glosses this as "excepting the next (adjacent) signs".
  - Su. 1.1.4 *Tannishthascha tadvat*: planets in those signs aspect likewise.
  — [BSR](https://archive.org/stream/Jaiminisutras1955EditionByBSRao/Jaiminisutras%201955%20Edition%20by%20B%20S%20Rao_djvu.txt)
- **Disagreement on 1.1.3.** Sanjay Rath's course reads *parsva* as the flanking signs at the edge of vision, which are aspected too, not as an exception. Ernst Wilhelm's notes also treat 1.1.2 as one combined sutra. Sutra numbering differs by edition. [MODERN/SECONDARY] — [Rath course (Scribd)](https://www.scribd.com/document/917103102/A-Course-on-Jaimini-Mahar%E1%B9%A3i-s-Upade%C5%9Ba-S%C5%ABtra-Rath-1-Annas-Archive); [Ernst Wilhelm Upadesa Sutras 1](https://kupdf.net/download/upadesa-sutras-1_58f3f015dc0d60ef4cda982f_pdf)
- **BPHS Ch. 8 [PRIMARY-TR: enjoylearningsanskrit.com translation]:**
  - v. 2: movable signs aspect fixed signs, and fixed signs aspect movable signs.
  - v. 3: dual signs aspect the other dual signs, not themselves.
  - vv. 3/5: the adjacent position is excluded (*samipastham parityajya*).
  - vv. 4–5: planets in those signs aspect accordingly.
  - vv. 6–9: a drishti-chakra (square or circular) is described.
  — [BPHS ch. 8](https://enjoylearningsanskrit.com/scriptures/parashara/chapter-8)
- **[DERIVED] table for an app**, using sign numbers Aries=1:

  | Sign type | Signs | Rule | Aspected signs, counted from the sign |
  |---|---|---|---|
  | Movable | 1, 4, 7, 10 | aspects the 3 fixed signs except the adjacent (next) one | 5th, 8th, 11th (Aries → Leo, Scorpio, Aquarius) |
  | Fixed | 2, 5, 8, 11 | aspects the 3 movable signs except the adjacent (previous) one | 3rd, 6th, 9th (Taurus → Cancer, Libra, Capricorn) |
  | Dual | 3, 6, 9, 12 | aspects the other 3 dual signs | 4th, 7th, 10th (Gemini → Virgo, Sagittarius, Pisces) |

  - Rasi drishti is mutual between the paired signs.
  - Secondary sites state the same 5/8/11 and 3/6/9 counts. — [astromitra rashi drishti](https://www.astromitra.com/jaimini/rashi-drishti.php)

**Argala (intervention) [PRIMARY-TR: BSR]**
- **Su. 1.1.5** *Darabhagyasulastha argala nidhyatuh*: the 4th, 2nd and 11th from a sign or planet form argala.
- **Su. 1.1.6** *Kamastha tu bhuyasa papanam*: the 3rd forms argala when it holds (many) malefics.
- **Su. 1.1.7** *Rihpha-neecha-kamastha virodhinah*: planets in the 12th, 10th and 3rd obstruct (virodhargala).
- **Su. 1.1.8** *Na nyuna vibalascha*: obstruction fails if the obstructers are fewer or weaker.
- **Su. 1.1.9** *Pragvat trikone*: trines (5th, 9th) act similarly.
- **Su. 1.1.10** *Vipareetam ketoh*: for Ketu, count argala and obstruction in reverse.
- Source for all of the above: [BSR](https://archive.org/stream/Jaiminisutras1955EditionByBSRao/Jaiminisutras%201955%20Edition%20by%20B%20S%20Rao_djvu.txt)
- **Pairing convention.** The usual pairing is 4th obstructed by 10th, 2nd by 12th, 11th by 3rd, and 5th by 9th. It is not explicit in BSR's rendering. **[UNVERIFIED: modern convention; not confirmed in a primary text this session]**

**Arudha pada and Upapada**
- **Jaimini Su. 1.1.29** *Yavadisasrayam padam rikshanam* [PRIMARY-TR: BSR]: count from the house to its lord. The pada is the same number of signs counted onward from the lord.
- **Su. 1.1.30** *Swasthe darah*: BSR renders this as "if the lagna lord is in the 4th, the 7th becomes the pada".
- **Su. 1.1.31** *Sutasthe janma*: BSR renders this as "if the lord is in the 7th, the lagna itself becomes the Arudha Lagna (AL)".
- **Effect of BSR's reading [DERIVED].** BSR reads 1.1.30–31 as simple illustrations of the counting rule, not exceptions. Lord in 4th → 4 from 4th = 7th; lord in 7th → 7 from 7th = 1st. So BSR's translation contains **no** "move to 10th" exception. — [BSR](https://archive.org/stream/Jaiminisutras1955EditionByBSRao/Jaiminisutras%201955%20Edition%20by%20B%20S%20Rao_djvu.txt)
- **Other readings [MODERN/SECONDARY: Madura Krishnamurthi Sastri, tr. Venkat Ramana]:**
  - **BPHS with Ganeshadatta's commentary:** the lagna becomes the arudha when its lord is in the 1st or 7th, with no exception.
  - **Neelakantha:** 7th when the lord is in the 4th, 1st when the lord is in the 7th.
  - **Ayodhyanatha and Somanatha:** 4th or 10th.
  - **Krishna Mishra:** depends on odd or even sign.
  - **Raghava Bhatta and Narasimhasuri:** used these sutras for dashas, not arudha.
  - **Uttara Kalamrita (Kalidasa) and Gautama Samhita:** mention only eight padas.
  - **Sastri's own standard:** a house's arudha cannot be its own house or its 7th. Lord in 1st → 1st; lord in 4th → 4th; lord in 7th → 10th; lord in 10th → 7th.
  — [Saptarishis Astrology: The Arudha Chapter of BPHS](https://saptarishisastrology.com/the-arudha-chapter-of-bphs-by-madura-krishnamurthi-sastri/)
- **Modern "move to 10th" rule [MODERN/SECONDARY].** If the arudha falls in the 1st or 7th from the house, take the 10th from that position. A secondary study notes that K.N. Rao prefers to ignore this exception. — [Scribd "Arudapada" study](https://www.scribd.com/doc/233381367/Arudapada)
- **App consequence [DERIVED]:**
  - Modern rule, lord in the house itself: count 1 from the house = the house (1st from house) → take 10th = 10th from house.
  - Sastri's standard for the same case: the 1st.
  - These are incompatible, so the setting must be configurable.
- **Upapada, Jaimini Su. 1.4.1 [PRIMARY-TR: BSR]:** take the 12th house from lagna; its pada is the Upapada (UL).
- **Upapada results [PRIMARY-TR: BSR]:**
  - Su. 1.4.2–4: malefic influence on UL or the 2nd from it threatens the spouse or brings renunciation; the Sun in the 2nd from UL is excepted; benefic aspect cancels.
  - Su. 1.4.5–22: effects of the 2nd from UL.
  - Su. 1.4.23: the same predictions apply to the 7th from UL and its lords.
  — [BSR](https://archive.org/stream/Jaiminisutras1955EditionByBSRao/Jaiminisutras%201955%20Edition%20by%20B%20S%20Rao_djvu.txt)
- **Darapada [MODERN/SECONDARY: same Sastri article]:** the arudha of the 7th; the arudha of the 12th is the Upapada. — [Saptarishis](https://saptarishisastrology.com/the-arudha-chapter-of-bphs-by-madura-krishnamurthi-sastri/)

**Karakamsa and Swamsa**
- **Karakamsa [PRIMARY-TR: BSR, Adhyaya 1 Pada 2]:**
  - The whole pada is about the navamsa occupied by the AK.
  - BSR's notes say: find the AK and place him in the navamsa chart.
  - Su. 1.2.2 onward give results by Karakamsa sign (Mesha, Vrishabha and so on).
  - Su. 1.2.14–22 give planets conjoining the AK in navamsa, for career and inclinations.
  - Houses from Karakamsa (4th, 7th, 9th and others) are also judged; Su. 1.2.64–81 cover courage, character, moksha and devotion.
  — [BSR](https://archive.org/stream/Jaiminisutras1955EditionByBSRao/Jaiminisutras%201955%20Edition%20by%20B%20S%20Rao_djvu.txt)
- **Swamsa vs Karakamsa:** the distinction (sign of AK in D-9 vs the same sign viewed in the rasi chart) is **[UNVERIFIED]**. No source this session defined it; schools use the terms differently.

**Jaimini yogas**
- **Raja yogas in BSR, Adhyaya 1 Pada 3 [PRIMARY-TR: BSR]:**
  - Su. 1.3.25: one planet aspecting the Chandra, Navamsa and Drekkana lagnas (and their 7ths) gives maharaja status.
  - Su. 1.3.26: aspecting five of the six lagnas gives raja yoga.
  - Su. 1.3.27: Navamsa, Hora and Ghatika lagnas aspected by one planet give raja yoga.
  - Su. 1.3.31: 3rd and 6th from AK with malefics.
  - Su. 1.3.32: benefics in 2/4/5/8 from the lords of lagna or 7th.
  — [BSR](https://archive.org/stream/Jaiminisutras1955EditionByBSRao/Jaiminisutras%201955%20Edition%20by%20B%20S%20Rao_djvu.txt)
- **Amatya results:** Su. 1.2.82 *Amatyadasay chaivam* extends results to the Amatyakaraka. — [BSR](https://archive.org/stream/Jaiminisutras1955EditionByBSRao/Jaiminisutras%201955%20Edition%20by%20B%20S%20Rao_djvu.txt)
- **AK–AmK raja yogas:** raja yogas specifically from AK–AmK conjunction, aspect or exchange were **not found in the BSR text**. **[UNVERIFIED / likely MODERN: e.g. Rath/K.N. Rao schools]**

**Sign strength (choosing the stronger sign) [PRIMARY-TR: BSR, Adhyaya 2 Pada 3]**
- Su. 2.3.5 *Atha pranah* introduces the sources of strength. The first set, in order:
  1. **Su. 2.3.6** *Karakayogah prathamo bhanam*: a sign conjoined with the Atmakaraka is strongest. In BSR's rendering this is primary, above Shadbala.
  2. **Su. 2.3.7** *Saumye bhuyasa*: otherwise, the sign with more planets.
  3. **Su. 2.3.8** *Tatas tungadih*: then exaltation, mooltrikona and friendly signs.
  4. **Su. 2.3.9** *Nisargas tatah*: then natural strength. BSR's note: movable < fixed < dual.
  5. **Su. 2.3.10:** a sign takes strength from its lord's strength.
  6. **Su. 2.3.11** *Agrayatto viseshat*: the planet with the most advanced degrees is most powerful.
  7. **Su. 2.3.12** *Prativesikah purushe*: for odd signs, strength from planets in the 2nd and 12th.
  8. **Su. 2.3.13:** "this is the first (set)".
  — [BSR](https://archive.org/stream/Jaiminisutras1955EditionByBSRao/Jaiminisutras%201955%20Edition%20by%20B%20S%20Rao_djvu.txt)
- **Co-lord rule for rasi-dasa years [PRIMARY-TR: BSR's own notes to Adhyaya 1 Pada 1, i.e. translator commentary, not sutra]:**
  - Scorpio is co-ruled by Mars and Ketu; Aquarius by Saturn and Rahu.
  - Prefer, in order: the lord in its own sign; then the lord conjoined with planets, and with more planets; then the lord in the stronger sign (fixed > movable, dual > fixed); then the one giving more years; and the exalted lord is preferred.
  — [BSR](https://archive.org/stream/Jaiminisutras1955EditionByBSRao/Jaiminisutras%201955%20Edition%20by%20B%20S%20Rao_djvu.txt)
- **Somanatha's order [MODERN/SECONDARY: compiled document citing Somanatha on Jaimini 2.3].** Somanatha also orders the tie-breakers and ends with natural strength, dual > fixed > movable. Another commentary cited is Akumalla Narasimha Suri on sutra 2.3.12. — [Scribd "Jaimini Sastra – A Revelation"](https://www.scribd.com/doc/148844782/29-JaiminiSastra-ARevelation)
- **Second source of strength:** sutra 2.4.1, per Rangacharya's school. [MODERN/SECONDARY] — [Sutramritam blog](https://sutramritam.blogspot.com/2010/03)

**Jaimini dashas**
- **Chara (rasi) dasa [PRIMARY-TR: BSR]:**
  - Su. 1.1.25: counting runs direct in odd signs.
  - Su. 1.1.26: counting runs reverse in even signs.
  - Su. 1.1.27 *Nakwachit*: there are exceptions. BSR names Taurus, Scorpio, Aquarius and Leo.
  - Su. 1.1.28: dasa years = number of signs from the sign to its lord.
  - Su. 1.1.34: antardashas divide the dasa among the 12 signs.
  — [BSR](https://archive.org/stream/Jaiminisutras1955EditionByBSRao/Jaiminisutras%201955%20Edition%20by%20B%20S%20Rao_djvu.txt)
- **Year adjustments [PRIMARY-TR: BSR's own notes, translator commentary]:** add 1 year if the lord is exalted, subtract 1 if debilitated. Example in the notes: Scorpio with Mars in Capricorn = 3 + 1 = 4 years. — [BSR](https://archive.org/stream/Jaiminisutras1955EditionByBSRao/Jaiminisutras%201955%20Edition%20by%20B%20S%20Rao_djvu.txt)
- **Navamsa dasa [PRIMARY-TR: BSR]:**
  - Su. 2.3.1: for an odd lagna, dashas start from the lagna; 9 years each.
  - Su. 2.3.2: for an even lagna, they start from the abhimukha sign. Commentators: 8th from a movable lagna, 6th from a fixed lagna, 7th from a dual lagna.
  — [BSR](https://archive.org/stream/Jaiminisutras1955EditionByBSRao/Jaiminisutras%201955%20Edition%20by%20B%20S%20Rao_djvu.txt)
- **Sthira dasa [PRIMARY-TR: BSR]:**
  - Su. 2.3.3 *Sasinandapavakah kramad abdah sthiradasayam*: movable signs 7 years, fixed 8, dual 9.
  - Su. 2.3.4 *Brahmadir esha*: Sthira dasa starts from the sign holding Brahma. Brahma is defined at Su. 2.1.47.
  — [BSR](https://archive.org/stream/Jaiminisutras1955EditionByBSRao/Jaiminisutras%201955%20Edition%20by%20B%20S%20Rao_djvu.txt)
- **Shoola dasa [PRIMARY-TR: BSR contents]:** treated in Adhyaya 2 Padas 2–3, used for the death of parents and relatives. Longevity uses Rudra, Maheshwara and Brahma (Adhyaya 2 Pada 1). — [BSR](https://archive.org/stream/Jaiminisutras1955EditionByBSRao/Jaiminisutras%201955%20Edition%20by%20B%20S%20Rao_djvu.txt)
- **Narayana dasa:** not found by name in the BSR text. It is widely taught by modern authors (PVR, Rath). **[UNVERIFIED in primary; MODERN/SECONDARY]**

**Jaimini and Parashari overlap**
- BPHS itself contains:
  - a Karaka chapter with chara karakas, 7/8 karakas and the Rahu reversal
  - Ch. 8 on rasi drishti
  - an Arudha chapter
  So "Jaimini" tools are not foreign to Parashari texts. — [PVR (BPHS Karaka ch.)](https://www.vedicastrologer.org/articles/c_karaka.pdf); [BPHS ch. 8](https://enjoylearningsanskrit.com/scriptures/parashara/chapter-8); [Saptarishis (BPHS Arudha ch.)](https://saptarishisastrology.com/the-arudha-chapter-of-bphs-by-madura-krishnamurthi-sastri/)

### Inferences
- **Where Jaimini and Parashari disagree in practice:**
  - **Aspects:** sign-to-sign rasi drishti vs planet-specific graha drishti (7th for all; special aspects for Mars, Jupiter, Saturn).
  - **Karakas:** variable chara karakas vs fixed naisargika/sthira karakas.
  - **Dashas:** sign-based (Chara, Sthira, Navamsa, Shoola) vs nakshatra-based Vimshottari.
  - **Strength:** Jaimini sign strength (AK conjunction first) vs Shadbala.
  - **Integrators:** PVR and Rath use both systems side by side (e.g., Vimshottari plus Narayana/Chara dasa, graha plus rasi drishti). This is a modern stance; BSR's translation sometimes frames Jaimini's rules as superseding (e.g., AK strength above Shadbala).
- **App configuration flags needed:**
  - karaka scheme: Jaimini-7 / BPHS-7 / BPHS-8-conditional (PVR) / always-8 (Rath)
  - arudha exception: none (BSR literal) / Sastri / modern 1st-7th → 10th
  - argala pairing on/off
  - Scorpio/Aquarius co-lordship selection
  - chara dasa direction exceptions (*nakwachit*), which differ by commentator
- **Karaka ranking:** the karaka-ranking code should use the longitude within the sign. Rahu's value is 30° − (Rahu's longitude within the sign). Apply minutes and seconds at least for the AK, per BPHS vv. 3–4.

### Gaps
- No full text of Sanjay Rath's, K.N. Rao's or Iranganti Rangacharya's Jaimini books was accessible, so their exact positions are secondary-only.
- Not located in a primary text:
  - an explicit BPHS verse for the "1st/7th → 10th" arudha exception (the Santhanam chapter is archived on archive.org but not read)
  - Narayana dasa rules
  - AK–AmK raja yoga sutras
  - a Swamsa definition
- Jaimini dasha calculation details for apps (Chara dasa starting sign, direction rules per K.N. Rao vs Rath vs PVR, antardasha order) need a dedicated follow-up from those authors' books.

---

## Q2. KP (Krishnamurti Paddhati): founder and readers, ayanamsa, Placidus cusps, 249 subs, significators, cuspal sub-lord, ruling planets, horary, Vimshottari, house groupings, later developments

### Takeaway
KSK's own Readers lay out the core rules:
- **Zodiac:** Krishnamurti ayanamsa, very close to Lahiri.
- **Cusps:** Placidus-type cusps via Raphael's Tables of Houses.
- **Subs:** each 13°20′ star split into 9 subs proportional to Vimshottari years, with span = years × 6′40″.
- **Table size:** 249 entries, because 6 subs straddle sign boundaries.
- **Significators:** a 4-level hierarchy.
- **Promise:** decided by the cuspal sub-lord.
- **Ruling planets:** five at the moment of judgment.
- **Horary:** numbers 1–249.
- **Timing:** Vimshottari dasha only.

Sub lords of the lagna and Moon as ruling planets, the 4-step theory, Cuspal Interlinks and the KP–Nadi linkage are later developments that I could not source.

### Cited Findings

**Founder and texts**
- **Publication timeline [MODERN/SECONDARY: Scribd compilation].** KP first appeared in 1966 (Sagar Publications). KP Readers I–VI followed in 1970–71 during KSK's lifetime (Mahabala Publishers / Hariman Publications). Reader II is a reprint from *Krishnamurti Padhdhati* Vol. 1 (1966). — [Scribd "Evolution of KP Readers"](https://www.scribd.com/document/395343834/EVOLUTION-OF-KP-READERS)
- **Reader titles** in the archive.org item "kp-readers":
  - I: Casting the Horoscope
  - II: Fundamental Principles
  - III: Predictive Stellar Astrology
  - IV: Marriage, Married Life, Children
  - V: Transits
  - VI: Horary Astrology
  The item also holds KP Ezine issues for 2007–2021. — [archive.org kp-readers](https://archive.org/details/kp-readers)
- **KSK's magazine [PRIMARY-TR: KP Reader I].** KSK mentions his magazine *Astrology and Athrishta*. — [KP Reader I](https://archive.org/download/kp-readers/J_KP%20reader_1_casting%20the%20horoscope_djvu.txt)
- **KSK's death year (1972):** **[UNVERIFIED]**

**Ayanamsa**
- **KSK's own table [PRIMARY-TR: KP Reader I].** KSK publishes his own ayanamsa table (e.g., 1900 = 22°22′, 1950 = 23°04′, 1955 = 23°08′). For years beyond the table, add 50.2388475″ per year. — [KP Reader I](https://archive.org/download/kp-readers/J_KP%20reader_1_casting%20the%20horoscope_djvu.txt)
- **KSK on Lahiri.** He calls the difference between his value and those of Lahiri and C.G. Rajan "negligible". He insists all astrologers use one ayanamsa so that charts and dasha balances agree. — [KP Reader I](https://archive.org/download/kp-readers/J_KP%20reader_1_casting%20the%20horoscope_djvu.txt)
- **Size of the gap [MODERN/SECONDARY].**
  - A 1900 comparison table gives Lahiri ≈ 22°27′37.7″ vs Krishnamurti ≈ 22°21′50″, a gap of about 6′. — [saravali aya_basics](https://saravali.github.io/astrology/aya_basics.html)
  - [DERIVED] KSK's own printed 1900 value (22°22′) vs that Lahiri figure gives about 5′38″.
  - Another source puts "KP old" about 5′49″ below Lahiri in 2026, and a newer "KP New" (KPNA) value within a few arcseconds of Lahiri. — [jagannathhora.com KP New ayanamsha](https://jagannathhora.com/kp-new-ayanamsha-explained/)
  - The Swiss Ephemeris manual has a dedicated "Krishnamurti ayanamshas" section; the exact definition was not retrieved. — [Swiss Ephemeris docs](https://www.astro.com/swisseph-download/doc/swisseph.htm)
- **Why the gap matters [MODERN/SECONDARY].** A 6′ shift can move a cusp into an adjacent sub, changing the cuspal sub-lord. — [AjmerAstro Lahiri vs KP](https://www.ajmerastro.com/blog/lahiri-vs-kp-ayanamsa-difference)

**House system**
- **[PRIMARY-TR: KP Reader I]**
  - KSK surveys house systems (Campanus, Regiomontanus and others) and names Placidus ("Semi-Arc System") as the method in common use.
  - He recommends Raphael's *Tables of Houses*, alongside Raphael's Ephemeris with the Krishnamurti ayanamsa (or the Krishnamurti Ephemeris).
  - Reader VI: cusps are read from Raphael's (sayana) tables and converted by subtracting the ayanamsa for the date.
  — [KP Reader I](https://archive.org/download/kp-readers/J_KP%20reader_1_casting%20the%20horoscope_djvu.txt); [KP Reader VI](https://archive.org/download/kp-readers/J_KP%20reader_6_Horary%20Astrology_djvu.txt)
- **Raphael's tables = Placidus:** standard background knowledge. **[UNVERIFIED this session]**

**Subs: the core KP innovation [PRIMARY-TR: KP Reader III]**
- **Division rule.** Each constellation is divided into 9 unequal parts in the proportion of the Vimshottari years.
  - A constellation is 13°20′ = 800′, so each planet's sub = its years × 6⅔′ (800/120).
  - Spans: Sun 40′; Mars and Ketu 46′40″; Moon 1°06′40″; Saturn 2°06′40″; Rahu exactly 2°; Jupiter 1°46′40″; Venus 2°13′20″.
  - Mercury prints as "1°53′40″" in the OCR. Arithmetic gives 17 × 6′40″ = **1°53′20″** [DERIVED; OCR/typo].
  — [KP Reader III](https://archive.org/download/kp-readers/J_KP%20reader_3_Predictive%20Stellar%20Astrology_djvu.txt)
- **Order of subs.** The first sub belongs to the star lord, then the subs follow in Vimshottari order, like bhuktis in a dasha. Example: Krittika = Sun, Moon, Mars, Rahu, Jupiter, Saturn, Mercury, Ketu, Venus. — [KP Reader III](https://archive.org/download/kp-readers/J_KP%20reader_3_Predictive%20Stellar%20Astrology_djvu.txt)
- **Why the sub matters.** KSK uses it to separate twins born minutes apart. The Reader I preface material says Krishnamurti found the "SUB" to be the deciding factor. — [KP Reader I](https://archive.org/download/kp-readers/J_KP%20reader_1_casting%20the%20horoscope_djvu.txt)
- **249 not 243 [PRIMARY-TR: KP Reader VI].** 27 × 9 = 243. Because certain subs fall in two adjacent signs, the sign–star–sub combinations number 249. Reader VI also says one can sub-divide further and record the results, which is the basis for sub-subs. — [KP Reader VI](https://archive.org/download/kp-readers/J_KP%20reader_6_Horary%20Astrology_djvu.txt)
- **Exact formulas [DERIVED from KP Reader III]:**
  - Star span = 13°20′ = 800′.
  - Sub span = 13°20′ × Y/120 = Y × 6′40″, where Y = dasha years: Ke 7, Ve 20, Su 6, Mo 10, Ma 7, Ra 18, Ju 16, Sa 19, Me 17; total 120.
  - Sub-sub span = (sub span) × Y′/120, with sub-subs starting from the sub lord and following Vimshottari order. This is the same recursion KSK applies to dasha sub-sub periods in Reader I.
  - Star index n = floor(λ / 13°20′), counting 0 for Ashwini. Star lord = sequence[n mod 9], where sequence = Ke, Ve, Su, Mo, Ma, Ra, Ju, Sa, Me.
- **Researcher's computation [DERIVED].** I computed the full 249-row table from these rules (Python, exact fractions). It yields exactly 249 rows.
  - The 6 split subs:
    - Krittika–Rahu at Aries/Taurus (rows 22/23)
    - Punarvasu–Moon at Gemini/Cancer (62/63)
    - U.Phalguni–Rahu at Leo/Virgo (105/106)
    - Vishakha–Moon at Libra/Scorpio (145/146)
    - U.Ashadha–Rahu at Sagittarius/Capricorn (188/189)
    - P.Bhadrapada–Moon at Aquarius/Pisces (228/229)
  - The computed table matches KSK's Reader VI horary examples:
    - No. 48 = Gemini, Rahu star (Ardra), Jupiter sub, starting at 8°40′ Gemini.
    - No. 74 = Cancer, Pushya (Saturn star), Jupiter sub, starting at 14°53′20″ Cancer.
    - No. 249 = Pisces, Revati, Saturn sub, ending at 30° Pisces.
  — confirmation source: [KP Reader VI](https://archive.org/download/kp-readers/J_KP%20reader_6_Horary%20Astrology_djvu.txt)
- **Sample sub table: Ashwini (0°00′–13°20′ Aries; sign lord Mars, star lord Ketu) [DERIVED; consistent with KP Reader III spans]**

  | KP No. | Sub lord | From (Aries) | To (Aries) | Span |
  |---|---|---|---|---|
  | 1 | Ketu | 0°00′00″ | 0°46′40″ | 46′40″ |
  | 2 | Venus | 0°46′40″ | 3°00′00″ | 2°13′20″ |
  | 3 | Sun | 3°00′00″ | 3°40′00″ | 40′00″ |
  | 4 | Moon | 3°40′00″ | 4°46′40″ | 1°06′40″ |
  | 5 | Mars | 4°46′40″ | 5°33′20″ | 46′40″ |
  | 6 | Rahu | 5°33′20″ | 7°33′20″ | 2°00′00″ |
  | 7 | Jupiter | 7°33′20″ | 9°20′00″ | 1°46′40″ |
  | 8 | Saturn | 9°20′00″ | 11°26′40″ | 2°06′40″ |
  | 9 | Mercury | 11°26′40″ | 13°20′00″ | 1°53′20″ |

- **Sample split at a sign boundary: end of Krittika (star lord Sun) [DERIVED]**
  - No. 20: Moon sub, Aries 27°20′–28°26′40″
  - No. 21: Mars sub, Aries 28°26′40″–29°13′20″
  - No. 22: Rahu sub, Aries 29°13′20″–30°00′ (sign lord Mars)
  - No. 23: Rahu sub continues, Taurus 0°00′–1°13′20″ (sign lord Venus)
  - No. 24: Jupiter sub, Taurus 1°13′20″–3°00′
- **Sign / star / sub lord chain [PRIMARY-TR: KP Reader III].** For each planet and cusp, note the lords of the sign, the star and the sub. The sign and star lords indicate jointly, and the sub narrows the result. Example given: twins with a Taurus–Rohini meridian. — [KP Reader III](https://archive.org/download/kp-readers/J_KP%20reader_3_Predictive%20Stellar%20Astrology_djvu.txt)
- **Reading the 7th cusp's chain [PRIMARY-TR: KP Reader IV].** The lords of the sign, star and sub of the 7th cusp describe the first partner; those of the 2nd cusp describe a second partner. — [KP Reader IV](https://archive.org/download/kp-readers/J_KP%20reader_4_Marriage-married-Life-Children_djvu.txt)

**Significator hierarchy [PRIMARY-TR: KP Reader III]**
- KSK states a universal rule ("Rule is ever universal"), in decreasing strength:
  1. planets in the constellation (star) of the occupants of the house
  2. the occupants themselves
  3. planets in the star of the house lord
  4. the house lord
  5. planets conjoined with or aspected by these
- He also states that planets occupying a constellation signify the bhava occupied by that constellation's lord.
- The same a–d hierarchy is used in Reader IV for the partner's profession (houses 4, 8, 12).
— [KP Reader III](https://archive.org/download/kp-readers/J_KP%20reader_3_Predictive%20Stellar%20Astrology_djvu.txt); [KP Reader IV](https://archive.org/download/kp-readers/J_KP%20reader_4_Marriage-married-Life-Children_djvu.txt)

**Cuspal sub-lord: promise [PRIMARY-TR: KP Reader VI]**
- Significators show the chance of success. Whether the matter is promised is decided by the sub-lord of the relevant cusp.
- **Retrogression rules:**
  - 7th-cusp sub-lord direct but its star lord retrograde → the native cannot marry the person in view.
  - 7th-cusp sub-lord retrograde and in the star of a retrograde planet → marriage is denied.
  - A significator of 2/7/11 in the star of a retrograde planet cannot give marriage in its periods.
— [KP Reader VI](https://archive.org/download/kp-readers/J_KP%20reader_6_Horary%20Astrology_djvu.txt)

**Ruling planets [PRIMARY-TR: KP Reader VI]**
- At the moment of judgment, the ruling planets are:
  1. the lord of the day (Sunday = Sun … Saturday = Saturn)
  2. the lord of the star of the rising degree (lagna)
  3. the lord of the lagna sign
  4. the lord of the Moon's star
  5. the lord of the Moon's sign
- **Nodes as agents:** a node in a sign owned by a ruling planet is included. Examples: Rahu in Capricorn or Aquarius represents Saturn; Ketu in Leo represents Sunday/Sun.
- **Exclusions and delays:** ruling planets in the star of a retrograde planet are rejected. Retrograde ruling planets delay the result until they turn direct.
— [KP Reader VI](https://archive.org/download/kp-readers/J_KP%20reader_6_Horary%20Astrology_djvu.txt)
- **Sub lords of lagna and Moon as ruling planets.** Including them (giving the "lagna sign/star/sub lord, Moon sign/star/sub lord" set in the brief) is **not in this Reader VI passage**. **[UNVERIFIED: later KP practice]**

**KP horary with numbers 1–249 [PRIMARY-TR: KP Reader VI]**
- The querent gives a number between 1 and 249.
- The number selects the sign–star–sub row of the KP table, and that row's starting degree is taken as the ascendant. Other cusps are then computed for the time and place of judgment.
- Worked example: No. 74 → lagna 14°53′20″ Cancer, Delhi, 7:30 a.m. IST.
- KSK rejects the label "numerology".
— [KP Reader VI](https://archive.org/download/kp-readers/J_KP%20reader_6_Horary%20Astrology_djvu.txt)

**Dasha [PRIMARY-TR: KP Reader I preface material]**
- Vimshottari is described as the only dasha to follow in Kaliyuga.
- Sub-period and sub-sub-period proportions are worked by the 120-year ratio.
- Reader III illustrates Moon's progress through Bharani (Venus star) as successive bhuktis or subs: Venus–Sun, then Moon, Mars, Rahu, Jupiter and so on.
— [KP Reader I](https://archive.org/download/kp-readers/J_KP%20reader_1_casting%20the%20horoscope_djvu.txt); [KP Reader III](https://archive.org/download/kp-readers/J_KP%20reader_3_Predictive%20Stellar%20Astrology_djvu.txt)

**House groupings [PRIMARY-TR]**
- **Marriage:** houses 2, 7 and 11 (Reader IV, repeatedly). — [KP Reader IV](https://archive.org/download/kp-readers/J_KP%20reader_4_Marriage-married-Life-Children_djvu.txt)
- **Finance, fortune and status:** planets in the star of the occupants of 2, 6, 10 or 11 are the strongest for wealth, especially if in the sub of significators of 2, 6 or 11. Houses 8, 9, 12 and 5 are treated as the contrary group in the same passage. — [KP Reader III](https://archive.org/download/kp-readers/J_KP%20reader_3_Predictive%20Stellar%20Astrology_djvu.txt)
- **Gifts:** houses 2, 3, 6, 11 in the "universal rule" passage. — [KP Reader III](https://archive.org/download/kp-readers/J_KP%20reader_3_Predictive%20Stellar%20Astrology_djvu.txt)
- **Partner's profession:** houses 4, 8, 12 (i.e., 10th, 2nd and 6th from the 7th). — [KP Reader IV](https://archive.org/download/kp-readers/J_KP%20reader_4_Marriage-married-Life-Children_djvu.txt)
- **"Job = 2-6-10-11":** a separate service-specific statement was not located. **[UNVERIFIED as a separate rule]**

**Aspects in KP [PRIMARY-TR: KP Reader VI]**
- KSK describes both:
  - Hindu sign-based aspects: all planets aspect the 7th; Saturn also the 3rd and 10th; Jupiter the 5th and 9th; Mars the 4th and 8th.
  - Western exact-angle aspects, classed as harmonious or adverse (the OCR garbles the degree values).
- The notes do not record which he prioritises.
— [KP Reader VI](https://archive.org/download/kp-readers/J_KP%20reader_6_Horary%20Astrology_djvu.txt)

**Later developments**
- **4-step theory [MODERN/SECONDARY: astrologer's site].** A KP variant developed and named by a Maharashtra-based astrologer and mechanical engineer. It leans on the cuspal sub-lord and uses ruling planets mainly to confirm it. The author concedes it may conflict with original KP rules. It has been taught by distance course since 1996. — [indianindustriesdirectory.com/astrologyask](https://indianindustriesdirectory.com/catalog/astrologyask/index.html)
- **Name of the 4-step originator:** the source does not give it. Sunil Gondhalekar is commonly named. **[UNVERIFIED]**
- **Cuspal Interlinks (S.P. Khullar)** and the **KP–Nadi astrology connection:** no source found this session. **[UNVERIFIED]**
- **Controversy:** KSK's claim that his ayanamsa alone is correct (Reader I, "Ayanamsa – Verification" dialogue) vs later revisions (KP New ayanamsa). — [KP Reader I](https://archive.org/download/kp-readers/J_KP%20reader_1_casting%20the%20horoscope_djvu.txt); [jagannathhora.com KPNA](https://jagannathhora.com/kp-new-ayanamsha-explained/)

### Inferences
- **App computation pipeline (KP):**
  1. sidereal longitudes with the KP ayanamsa (offer KP-old / KP-new / Lahiri)
  2. Placidus cusps
  3. for each planet and cusp, look up sign / star / sub (and optionally sub-sub) lords from the 249 table, built with the formulas above
  4. significators per house by the 4-level hierarchy
  5. cuspal sub-lord promise test for house groups
  6. Vimshottari dasha / bhukti / antara filtered by significators
  7. ruling planets at judgment time, for confirmation and horary
- **Exact fractions.** Sub boundaries are multiples of 6′40″ (= 1/9°). Implement in integer arc-seconds (6′40″ = 400″; a star = 48,000″) to avoid floating-point boundary errors.
- **High sensitivity to inputs.** Because the cuspal sub-lord decides promise and Placidus cusps move about 1° per 4 minutes of time, KP is highly sensitive to birth time and to the ayanamsa choice (a 6′ difference). The app should show the distance to the next sub boundary.

### Gaps
- KP Reader II and V were not text-searched.
- Not confirmed from KSK's own words:
  - exact year-by-year correspondence of the KP ayanamsa formula
  - his death year
  - the "sub lords in ruling planets" convention
  - the "job = 2-6-10-11" grouping
- No sources found for Khullar's *Cuspal Interlinks*, the KP–Nadi link, or a primary attribution for the 4-step theory.
- The OCR of the KP Readers has errors. Verify numeric tables against print.

---

## Q3. Relationship between KP and mainstream Parashari (Vedic) astrology: what KP keeps and what it discards

### Takeaway
KP keeps the sidereal (nirayana) zodiac, the 27 nakshatras with their Vimshottari lords, the Vimshottari dasha, and the nine grahas. It replaces whole-sign bhavas with Placidus cusps and adds the sub. Classical yogas, vargas and Parashari aspect doctrine are de-emphasised rather than formally abolished: KSK's Readers still mention Hindu aspects and "Rajayoga". Claims that "pure KP discards yogas and varga charts" are a characterisation by later practitioners, not a sourced KSK rule.

### Cited Findings
- **Kept: sidereal zodiac.** KP is explicitly nirayana; the ayanamsa is subtracted from sayana positions. — [KP Reader I](https://archive.org/download/kp-readers/J_KP%20reader_1_casting%20the%20horoscope_djvu.txt); [KP Reader VI](https://archive.org/download/kp-readers/J_KP%20reader_6_Horary%20Astrology_djvu.txt)
- **Kept: nakshatras, Vimshottari lords and the dasha.** These are retained; subs are derived from the Vimshottari proportions; Vimshottari is the only dasha used. — [KP Reader III](https://archive.org/download/kp-readers/J_KP%20reader_3_Predictive%20Stellar%20Astrology_djvu.txt); [KP Reader I](https://archive.org/download/kp-readers/J_KP%20reader_1_casting%20the%20horoscope_djvu.txt)
- **Changed: houses and their significance.**
  - Houses are cusp-based (Placidus via Raphael's tables), not whole-sign.
  - Planets signify the houses occupied by their star lords. — [KP Reader I](https://archive.org/download/kp-readers/J_KP%20reader_1_casting%20the%20horoscope_djvu.txt); [KP Reader III](https://archive.org/download/kp-readers/J_KP%20reader_3_Predictive%20Stellar%20Astrology_djvu.txt)
  - The traditional view puts the weight on the sign. In KP, the star lord and sub lord dominate, and a planet's result comes through the star it occupies. — [KP Reader III](https://archive.org/download/kp-readers/J_KP%20reader_3_Predictive%20Stellar%20Astrology_djvu.txt)
- **KSK's polemic against tradition.** The Reader I preface material says traditional astrologers "switched on" to KP, casting away the traditional method "which has no definite principles". — [KP Reader I](https://archive.org/download/kp-readers/J_KP%20reader_1_casting%20the%20horoscope_djvu.txt)
- **Aspects not abolished in KSK's text.** Reader VI explains both Hindu (7th; Saturn 3/10; Jupiter 5/9; Mars 4/8) and Western aspects. So the claim that pure KP drops Parashari aspects is **[UNVERIFIED as a KSK rule]**. — [KP Reader VI](https://archive.org/download/kp-readers/J_KP%20reader_6_Horary%20Astrology_djvu.txt)
- **Yoga vocabulary in KSK's text.** Reader III example readings mention "Rajayoga" in passing. So yoga vocabulary appears, but no yoga-based rules are given in the passages seen. — [KP Reader III](https://archive.org/download/kp-readers/J_KP%20reader_3_Predictive%20Stellar%20Astrology_djvu.txt)
- **Varga charts:** no varga (D-9 etc.) procedure appears in the KP Reader passages searched. KSK's position on vargas was not located. **[UNVERIFIED that KP formally "discards" vargas]**
- **Same chart, different results.** Jaimini and Parashari share whole-sign foundations, rasi drishti (BPHS ch. 8) and chara karakas (BPHS Karaka ch.). KP's Placidus cusps mean a planet can be in a different "house" in KP than in a Parashari whole-sign chart. [DERIVED from cited house-system rules] — [BPHS ch. 8](https://enjoylearningsanskrit.com/scriptures/parashara/chapter-8); [PVR on BPHS Karakas](https://www.vedicastrologer.org/articles/c_karaka.pdf); [KP Reader I](https://archive.org/download/kp-readers/J_KP%20reader_1_casting%20the%20horoscope_djvu.txt)

### Inferences
- **Syllabus ordering:**
  1. Parashari basics: signs, grahas, nakshatras, Vimshottari, whole-sign houses, graha drishti.
  2. Then branch two ways:
     - Jaimini: sign-centric. Chara karakas, rasi drishti, arudhas, sign dashas. Largely compatible with Parashari charts and present in BPHS.
     - KP: nakshatra/sub-centric. Placidus cusps, significators, cuspal sub-lord, ruling planets. Shares the nakshatra/Vimshottari layer but needs a different chart engine.
- **Chart engines:** an app needs two engines: whole-sign (Parashari/Jaimini) and Placidus-cusp (KP). It also needs at least two ayanamsa settings (Lahiri; KP), since a ~6′ ayanamsa difference rarely matters for whole-sign work but can change KP sub-lords.

### Gaps
- KSK's explicit statements on yogas, divisional charts and the relative priority of Hindu vs Western aspects were not located in the searched Reader text. Reader II (Fundamental Principles) is the likely place and was not searched.
- No scholarly (non-practitioner) comparative study of KP vs Parashari was found.
