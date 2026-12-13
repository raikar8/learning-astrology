# Teach Jyotish as Sourced Reasoning, Never Prophecy

A sourced Jyotish syllabus is possible, and so is a chart-reading app that never predicts. The core of Parashari astrology (grahas, rashis, bhavas, nakshatras, drishti, dignity, functional nature by Lagna, the major yogas, the sixteen divisional charts, Shadbala, Ashtakavarga, Vimshottari dasha and transits from the Moon) rests on verse-numbered rules in **Brihat Parashara Hora Shastra (BPHS, R. Santhanam translation)**, **Phaladeepika (V. Subrahmanya Sastri, 1950)**, **Saravali** and **Brihat Jataka**, and almost every one of those rules reduces to arithmetic on one circle: the 360° sidereal ecliptic cut into 12 signs, 27 nakshatras and 108 padas, where each pada is exactly one navamsa. The direct answers are short. Learn from the Lagna (rasi, D1) chart first, but BPHS itself computes a D1 planet's strength from seven divisional charts, so the navamsa (D9) belongs in the second level and the finer vargas only where the birth time can support them. Read natal houses from the Lagna, transits from the Moon (Phaladeepika 26.1), and father and 10th/11th-house matters also from the Sun (BPHS 7.39; Phaladeepika 15.22–24). For the 9th, the 10th and livelihood, and the wife, Saravali explicitly says to read from whichever of the Lagna and the Moon is stronger (32.2, 33.2, 33.65, 34.46), but no text says how to decide which one is stronger. "Bhavat bhavam" (house-from-house counting) is classical in method (Phaladeepika 15.20), but the label and its usual attribution to Uttara Kalamrita could not be verified. Many popular items turn out to be modern or unsourced and must be labelled that way in the app: Kala Sarpa yoga, 5th/9th aspects for Rahu, the names "Sade Sati" and "Kantaka Shani", the ">4 bindus" transit rule, Indu Lagna's kala values, Rahu Kalam (absent from Muhurta Chintamani), the 18-point Ashtakoota pass mark (from Muhurta Martanda, not Muhurta Chintamani) and Narayana dasha. The texts also disagree with each other more than most students expect; this report collects more than eighty such conflicts, and each one becomes an app setting rather than a hidden choice. On the engineering side, astronomy-engine (MIT) suits a closed-source app and Swiss Ephemeris (AGPL or a CHF 700 licence) suits an open one. PyJHora (AGPL) works well as an offline test oracle, provided its ten or so documented deviations from the classical rules are known.

## How to read the labels, editions and verse numbers in this report

Every rule below carries one of four provenance badges, and the app should show the same badges. **`CLASSICAL`** means the rule was read in a translation of a classical text and is cited by chapter and verse. **`MODERN: author`** means it comes only from a named modern author or from software. **`DERIVED`** means it is arithmetic worked out from a cited rule, with no new astrological claim. **`UNVERIFIED`** means the claim circulates but no checkable source was found, so it must never be shown as fact.

Edition differences matter because verse numbers move. "BPHS-S" is Santhanam's translation, Vol. 1 (Ch. 1–45) and Vol. 2 (Ch. 46 onward), read as archive.org OCR ([BPHS-S Vol. 1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt); [Vol. 2](https://archive.org/download/BPHSEnglish/BPHS%20-%202%20RSanthanam_djvu.txt)). "BPHS-e" is a second archive.org e-text that names no translator. It contains notes marked "Addition from Santhanam", which suggests G.C. Sharma's translation, but that is an inference ([BPHS-e](https://archive.org/stream/ParasharaHoraSastra/BrihatParasharaHoraSastraVedicAstrologyEbook_djvu.txt)). Chapter numbers differ between editions. The avastha chapter is Ch. 45 in Santhanam but Ch. 47 in wisdomlib's listing ([wisdomlib](https://www.wisdomlib.org/shop/books/jyotisha/brihat-parashara-hora-shastra/doc234221.html)). Sudarshana Chakra is Ch. 74 online but Ch. 76 at wisdomlib ([wisdomlib](https://www.wisdomlib.org/shop/books/jyotisha/brihat-parashara-hora-shastra/doc234250.html)). The Karaka chapter is 32 in Santhanam and 34 in some internet editions ([Giri](https://deepanshugiri108.medium.com/charkarkas-seven-or-eight-709fa427c605)). Phaladeepika ("PD") verse numbers come from un-proofread wisdomlib OCR and should be checked against the 1950 scan ([PD index](https://www.wisdomlib.org/hinduism/book/phaladeepika-by-mantreswara-text-and-translation)). The online Saravali translation does not name its translator ([Saravali tr.](https://lakshminarayanlenasia.com/wp-content/uploads/2022/10/docs2/LakshmiNarayanLenasia.com/Astrology%20(Jyotish)%20collection/Saravali%20(Kalyana%20Varma).pdf)). Santhanam's own notes are commentary, not Parashara's verses, and are labelled that way.

A few terms recur throughout. A **graha** is a planet (the nine include the Sun, Moon and the lunar nodes Rahu and Ketu). A **rashi** is a 30° sign. A **bhava** is a house. A **nakshatra** is one of 27 lunar mansions, and a **pada** is a quarter of one. **Lagna** is the ascendant (the rising sign), **drishti** is aspect, a **varga** is a divisional chart, the **navamsa** (D9) is the ninth-division chart, a **dasha** is a planetary period, **gochara** is transit, and a **yoga** is a defined planetary combination.

## Three direct answers, each anchored to a verse

### Do you need divisional charts, or can you study from the Lagna chart alone?

The classical answer is "the rasi chart first, but not the rasi chart alone." **Saravali 3.12**, headed "Sub-Divisions Essential", says effects "should be predicted according to the divisions of Houses" and that without knowing the strength of their lords "one cannot lay even a step forward" `CLASSICAL` ([Saravali](https://archive.org/details/KalyanaVarmasSaravali_201707)). BPHS-S Ch. 6 v.2–41 defines sixteen vargas, and Ch. 7 v.1–8 gives each one a domain: wealth from the hora (D2), siblings from the drekkana (D3), children from the saptamsa (D7), spouse from the navamsa (D9), power and position from the dasamsa (D10), parents from the dvadasamsa (D12), and so on `CLASSICAL` ([BPHS-S Vol. 1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt)).

The stronger argument is structural. BPHS computes the strength of a planet in the Lagna chart from its divisional placements. **Saptavargaja bala**, one part of Shadbala ("six-fold strength"), scores dignity in D1, D2, D3, D7, D9, D12 and D30 (BPHS-S 27.2–4), and **Vimshopaka** strength weights up to sixteen vargas (BPHS-S 7.17–27) `CLASSICAL` ([BPHS-S Vol. 1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt)). A D1-only reading therefore cannot reproduce BPHS's own strength figures `DERIVED`.

The texts disagree on how many vargas matter. Brihat Jataka uses six (the shadvarga), Saravali seven, Phaladeepika ten and BPHS sixteen ([BJ Iyer](https://archive.org/details/wg1079); [PD](https://archive.org/details/phaladeepika-2nd-ed.-1950-by-v-subrahmanya-sastri)). **Phaladeepika III.3** supplies a usable weighting: "The effect is full in the Rasis. In the other Vargas, it is half; and in the Shodasamsa, Dasamsa and Shashtyamsa Vargas, it is ¼" `CLASSICAL` ([PD](https://archive.org/details/phaladeepika-2nd-ed.-1950-by-v-subrahmanya-sastri)). That supports teaching D1 as the base and vargas as modifiers.

Birth time is the practical limit. The ascendant moves about 1° every 4 minutes on average, so a varga with N parts per sign keeps its lagna sign for only about 120/N minutes `DERIVED`. That is roughly 13 minutes for D9, 12 for D10 and 2 for D60. **P.V.R. Narasimha Rao** (hereafter PVR) states that the D10 lagna changes sign every 12 minutes and the D24 lagna every 5, and warns that these figures assume uniform motion, "That is not the case in reality" `MODERN: PVR` ([PVR textbook](https://www.vedicastrologer.org/articles/vedic_astro_textbook.pdf)). No classical verse was found that explicitly requires a natal yoga to be confirmed in the D9; the nearest rules scale conjunction results by navamsa or varga dignity (PD 18.17; Saravali 15.23) ([PD 18](https://www.wisdomlib.org/hinduism/book/phaladeepika-by-mantreswara-text-and-translation/d/doc1621590.html)).

So the recommendation is to read only D1 in Level 1, add D9 and vargottama in Level 2, and leave the finer vargas for Level 3, applied only to charts with a reliable or rectified time. The app should show, for every varga lagna, how many minutes of birth time separate it from the next sign.

### When do you read from the Lagna, the Moon (Chandra) or the Sun (Surya)?

The texts split three ways. BPHS keeps the Lagna as the default and reads the Moon "also". Phaladeepika makes the Moon primary for transits. **Saravali states the "stronger of the Lagna and the Moon" rule explicitly, but topic by topic rather than as one general rule.** No text gives a procedure for deciding which of the two is stronger, so any such procedure in the app is `DERIVED` and must be labelled that way.

| Situation | Reference point | Classical basis | Badge |
|---|---|---|---|
| Natal houses by default | Lagna | BPHS Sudarshana ch. v.18 records that the sages taught results "solely from the ascendant"; v.20 falls back to the Lagna ([BPHS ch. 74](https://enjoylearningsanskrit.com/scriptures/parashara/chapter-74)) | `CLASSICAL` |
| Natal houses, second opinion | Moon | BPHS-e 12.11: "base the effects on Candr also, as are applicable to Lagn"; BPHS-e 7.40–41 and BPHS-S 7.39–43: the 4th, 1st, 2nd, 11th and 9th also judged from the Moon ([BPHS-e](https://archive.org/stream/ParasharaHoraSastra/BrihatParasharaHoraSastraVedicAstrologyEbook_djvu.txt)) | `CLASSICAL` |
| Transits (gochara) | Moon | PD 26.1: "it is only the Moon's Lagna that is most important for ascertaining the gocaraphala" ([PD 26](https://www.wisdomlib.org/hinduism/book/phaladeepika-by-mantreswara-text-and-translation/d/doc1621598.html)) | `CLASSICAL` |
| Lunar yogas (Sunapha, Kemadruma, Adhi) | Moon | BPHS-S 37; PD 6.5; Saravali 13 ([PD 6](https://www.wisdomlib.org/hinduism/book/phaladeepika-by-mantreswara-text-and-translation/d/doc1621578.html)) | `CLASSICAL` |
| Some yogas from either point | Lagna or Moon | Gajakesari (BPHS-S 36.3–4), Amala (36.5–6), Adhi (PD 6.42–43), Mahapurusha (PD 6.4) | `CLASSICAL` |
| Father; 10th and 11th matters | Sun (as well as Lagna) | BPHS-S 7.39–43: the 9th from Lagna and from the Sun both show the father; BPHS-e 7.39: Karma and Labha effects "also known from similar Bhavas, counted from Surya"; PD 15.22–24 reads the father's whole life from the Sun | `CLASSICAL` |
| Solar yogas (Vesi, Vasi, Ubhayachari) | Sun | BPHS-S 38.1–4 ([BPHS-S Vol. 1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt)) | `CLASSICAL` |
| Sun and Moon in houses apart from the Lagna | All three rings (Sudarshana) | BPHS Sudarshana ch. v.19–20; results checked against Ashtakavarga, with the stronger prevailing (v.27–28) | `CLASSICAL` |
| Any relative | That relative's karaka sign as lagna | PD 15.21 ([PD 15](https://www.wisdomlib.org/hinduism/book/phaladeepika-by-mantreswara-text-and-translation/d/doc1621587.html)) | `CLASSICAL` |
| 9th house; 10th house and livelihood; wife (7th) | Stronger of Lagna and Moon | Saravali 32.2 ("Effects of the 9th counted from the stronger of the Ascendant and the Moon will come to pass"); 33.2 and 33.65 (10th and livelihood, "whichever is stronger will prevail"); 34.46 (wife, "the stronger of them having more significance") ([Saravali tr.](https://lakshminarayanlenasia.com/wp-content/uploads/2022/10/docs2/LakshmiNarayanLenasia.com/Astrology%20(Jyotish)%20collection/Saravali%20(Kalyana%20Varma).pdf)) | `CLASSICAL` |
| First dasha of Moola dasa; female-chart trimsamsa; appearance from the navamsa | Strongest of Lagna, Sun, Moon; stronger of Moon and Lagna; stronger of the two navamsa lords | Saravali 41.3–5 (Satyacharya's view, against Manittha's in 41.1–2); 46.5; 51.1 | `CLASSICAL` |
| Moon-sign descriptions | Moon sign, if strong | PD 9.13 applies the results for a sign as Lagna to the same sign occupied by the Moon; Saravali 23.88 says Moon-sign results come "fully" only when the Moon, its sign and the sign's lord are all strong ([PD 9](https://www.wisdomlib.org/hinduism/book/phaladeepika-by-mantreswara-text-and-translation/d/doc1621581.html)) | `CLASSICAL` |
| How to decide which is "stronger" | — | No procedure found in any text. Candidate criteria are Saravali 3.25 (sign aspected by its lord, a friend of its lord, Mercury or Jupiter), Saravali 23.88, and BPHS 27 bhava bala and Shadbala; ranking with them is an inference | `DERIVED` |
| One general rule that the Lagna always outranks the Moon, or the reverse | — | Not stated by Saravali, BPHS or Phaladeepika | `UNVERIFIED` |
| Lagna = body, Moon = mind, Sun = soul; strongest of the three starts the Sudarshana dasha | — | PVR §31.2–31.3, which he calls "only an approximation" ([PVR textbook](https://www.vedicastrologer.org/articles/vedic_astro_textbook.pdf)) | `MODERN: PVR` |

One wording in Sudarshana v.20 is ambiguous. The translation reads "if two or three (planets) are in one house, then one should declare results from the ascendant". The bracketed "planets" is the translator's addition, and the verse may instead mean that two or three of the reference points share a sign `DERIVED` ([BPHS ch. 74 v.20](https://enjoylearningsanskrit.com/scriptures/parashara/chapter-74/verse-20/)). The app should show both readings.

### What is bhavat bhavam, and where does it come from?

**Bhavat bhavam** ("house from house") treats a house as a new lagna and counts the twelve houses again from it. The method is classical. **Phaladeepika 15.20** says that when a bhava is judged, "that Bhava should be considered as the Lagna" and the twelve houses are counted from it. **15.21** applies the same move to relatives by treating each karaka's sign as the lagna. **15.22–24** gives worked instances: the 4th from the Sun is the father's mother and the 9th from the Sun is the father's father `CLASSICAL` ([PD 15](https://www.wisdomlib.org/hinduism/book/phaladeepika-by-mantreswara-text-and-translation/d/doc1621587.html)). BPHS-e 7.39–43 gives a Parashari parallel built on karakas (natural significators): siblings from the 3rd from Mars, children from the 5th from Jupiter, spouse from the 7th from Venus, and death and loss from the 8th and 12th from Saturn `CLASSICAL` ([BPHS-e](https://archive.org/stream/ParasharaHoraSastra/BrihatParasharaHoraSastraVedicAstrologyEbook_djvu.txt)).

The label itself is a different matter. The Sanskrit term "bhavat bhavam", and its common attribution to Uttara Kalamrita, could not be verified in any accessible text `UNVERIFIED`. Uttara Kalamrita is also late: its author is placed "after the 16th or the 17th century" ([Wikipedia: Uttara Kalamrita](https://en.wikipedia.org/wiki/Uttara_Kalamrita)). The arithmetic is exact `DERIVED`: the nth house from house h is ((h − 1) + (n − 1)) mod 12 + 1.

| Phrase | Result | Phrase | Result |
|---|---|---|---|
| 9th from 9th | 5th | 7th from 7th | 1st |
| 3rd from 3rd | 5th | 4th from 9th | 12th (mirrors "4th from Sun = father's mother") |
| 7th from 4th | 10th | 11th from 4th | 2nd |
| 10th from 10th | 7th | 3rd from 4th | 6th |
| 5th from 5th | 9th | | |

Relationship labels built on these counts (for example, 11th from the 4th as the mother's elder sibling) depend on significations that were not verified, so they carry `DERIVED/UNVERIFIED`. A related maxim, "karako bhava nashaya" (a karaka placed in its own house harms that house), has its nearest anchor in PD 15.26. Mantreswara reports it as the view of "some authorities" for the Sun in the 9th, the Moon in the 4th, Mars in the 3rd, Jupiter in the 5th, Venus in the 7th and Saturn in the 8th. The slogan itself was not found in any text, so the app should present it as a modern maxim.

## One circle generates every technique: the concept map

Nearly every Jyotish technique turns out to be a function of a planet's sidereal longitude, the Lagna, the time since sunrise, or a count around the circle. Seeing this makes the subject a single system rather than a list of things to memorise.

```mermaid
graph TD
  A["Tropical longitude (ephemeris)"] -->|"minus ayanamsa"| E["360° sidereal ecliptic"]
  E --> S["12 rashis × 30°<br/>odd/even, movable/fixed/dual, element"]
  E --> N["27 nakshatras × 13°20′"]
  N --> P["108 padas × 3°20′"]
  S --> NV["108 navamsas × 3°20′"]
  P ---|"same arcs: p = floor(λ / 3°20′)"| NV
  S --> V["Vargas D2–D60<br/>(start sign + floor(d·N/30)) mod 12"]
  NV --> VG["Vargottama: D1 sign = D9 sign"]
  V --> SB["Shadbala Saptavargaja + Vimshopaka"]
  N --> NL["Nakshatra lords: Krittika = Sun → Ashwini = Ketu"]
  NL --> VD["Vimshottari 120 yr; AD = MD × years / 120"]
  VD --> KP["KP subs: years × 6′40″; 249 rows"]
  N --> TA["Tara count mod 9"]
  TA --> TB["Tarabala; Ashtakoota Tara; Vipat / Pratyak / Vadha"]
  N --> AK["Ashtakoota yoni, gana, nadi"]
  S --> GA["Gandanta: water-sign end = Ketu-nakshatra start"]
  N --> GA
  E --> PA["Panchanga: tithi 12°, karana 6°, yoga 13°20′"]
  L["Lagna (rising degree)"] --> H["Whole-sign bhavas: kendra, trikona, dusthana"]
  S --> H
  H --> FN["Lordship → functional nature (BPHS 34)"]
  FN --> YG["Yogas and their cancellations"]
  S --> DG["Dignity: exaltation, moolatrikona, own"]
  DG --> FR["Natural friendship generated from moolatrikona (BPHS 3.55)"]
  FR --> SB
  FR --> AV2["Avasthas (Jagradadi, Deeptadi)"]
  H --> DR["Graha drishti (BPHS 26) and rashi drishti (BPHS 8)"]
  DR --> SB
  H --> AV["Ashtakavarga: 8 references → BAV → SAV 337"]
  AV --> KK["Kakshya: 8 × 3°45′ → transit timing"]
  H --> SU["Sudarshana: Lagna, Moon, Sun rings; year = house"]
  SR["Sun at sunrise + k × minutes"] --> SL["Bhava, Hora, Ghatika Lagna; Pranapada"]
  SL --> JM["Jaimini raja yogas; Varnada"]
  S --> JR["Rashi drishti by modality; chara karakas by degree"]
  L --> MU["Tajika Muntha = Lagna + years"]
```

| Derived concept | How it follows from the foundation | Source | Badge |
|---|---|---|---|
| Sidereal longitude | Tropical longitude minus ayanamsa | [Kerykeion SE reference](https://kerykeion.net/libephemeris/docs/reference/ayanamsha) | `MODERN` |
| Sign qualities | A sign's index mod 2 gives odd/even (male/malefic vs female/benefic), mod 3 gives movable/fixed/dual, mod 4 gives fire/earth/air/water | BPHS-S 4.5; Saravali 3.20–21 | `CLASSICAL` |
| Nakshatra, pada, navamsa | With p = floor(λ / 3°20′): nakshatra = floor(p/4) + 1, pada = (p mod 4) + 1, navamsa sign = p mod 12 from Aries, which equals BPHS's movable/fixed/dual rule (6.12) | BPHS-S 6.12; BJ 1.4 defines each sign as nine padas ([BJ](https://archive.org/details/brihatjataka00varaiala)) | `DERIVED` from `CLASSICAL` |
| Nakshatra lords | Vimshottari order starts at Krittika = Sun (BPHS-S 46.12–14), so counted back, Ashwini = Ketu and Bharani = Venus; each lord rules three nakshatras, nine apart | [BPHS-S Vol. 2](https://archive.org/download/BPHSEnglish/BPHS%20-%202%20RSanthanam_djvu.txt) | `DERIVED` |
| Ketu nakshatras open fire signs | 120° / 13°20′ = 9, so 0° Aries, Leo and Sagittarius are Ashwini, Magha and Mula, all ruled by Ketu; Cancer, Scorpio and Pisces end with Ashlesha, Jyeshtha and Revati, all ruled by Mercury | Arithmetic | `DERIVED` |
| Gandanta | Saravali 3.20–21 puts gandanta at the end of Cancer, Scorpio and Pisces, which is exactly a nakshatra junction and a navamsa-cycle junction | [Saravali](https://archive.org/details/KalyanaVarmasSaravali_201707) | `CLASSICAL` + `DERIVED` |
| Vargottama | A planet whose D1 sign equals its D9 sign; this is the 1st, 5th or 9th navamsa of movable, fixed or dual signs | BJ 1.14; Saravali 3.13; PD III.1 | `CLASSICAL` |
| All vargas | Every varga except D2 and D30 is (start sign + floor(d·N/30)) mod 12 | BPHS-S 6.5–41 | `DERIVED` |
| Vimshottari dasha | Nakshatra lord plus the Moon's elapsed fraction gives the birth balance; sub-periods are proportional (BPHS 51.1) | [BPHS-e](https://archive.org/stream/ParasharaHoraSastra/BrihatParasharaHoraSastraVedicAstrologyEbook_djvu.txt) | `CLASSICAL` |
| KP subs | Vimshottari proportions applied inside each nakshatra: span = years × 6′40″; 27 × 9 = 243 becomes 249 because six subs straddle sign boundaries | KP Reader III, VI ([KP III](https://archive.org/download/kp-readers/J_KP%20reader_3_Predictive%20Stellar%20Astrology_djvu.txt)) | `CLASSICAL` (KSK) |
| Tara cycle | Count nakshatras inclusively mod 9 (Janma, Sampat, Vipat …); reused in Tarabala, the Ashtakoota Tara koota (Muhurta Chintamani 6.24), BPHS 44's Vipat/Pratyak/Vadha stars and Jataka Parijata's Navatara | [Jatakaveda](https://jatakaveda.com/library/teachers/rama-daivajna/the-eight-parts/) | Mixed |
| Panchanga | Tithi = (Moon − Sun) / 12°; karana = (Moon − Sun) / 6°; yoga = (Sun + Moon) / 13°20′, the same arc as a nakshatra | [panchang methodology](https://github.com/surendrajat/panchang/blob/main/docs/METHODOLOGY.md) | `MODERN` |
| Friendship | BPHS 3.55 generates natural friendship from each planet's moolatrikona; it feeds compound friendship, Saptavargaja bala, avasthas and the Ashtakoota Graha maitri koota | BPHS-S 3.55–58 | `CLASSICAL` |
| Shadbala's dependencies | Depends on vargas (Saptavargaja), aspects (Drik bala via the Ch. 26 curve), house cusps (Dig and Bhava bala) and astronomy (cheshta, declination) | BPHS-S 27 | `DERIVED` |
| Kakshya | Each sign split into eight 3°45′ strips, one for each Ashtakavarga contributor | PD XXIII.18–19 | `CLASSICAL` |
| Special lagnas | Sun's longitude at sunrise plus k × minutes since sunrise (k = 0.25, 0.5, 1.25); Pranapada moves at 5° a minute | BPHS-S 5.2–8, 3.71–74 | `CLASSICAL` + `DERIVED` |
| Kalapurusha | Aries = head through Pisces = feet; the natural zodiac becomes the template for house meanings (Lal Kitab uses it as a fixed house frame instead) | BPHS-S 4.4; PD 1.4 | `CLASSICAL` |
| Sudarshana and Muntha | Sudarshana dasha house = ((Y − 1) mod 12) + 1 for running year Y; Tajika Muntha = natal Lagna + completed years mod 12 | BPHS ch. 74; Hayanaratna 5.1 | `CLASSICAL` + `DERIVED` |
| Birth-time cascade | Lagna 1°/4 min → varga lagna about 120/N min → Hora Lagna 1°/2 min → Ghatika Lagna 1°/48 s → Pranapada 5°/min; Vimshottari date error ≈ (n × m)/4 days | PVR Ch. 32 | `MODERN: PVR` + `DERIVED` |

## A four-level syllabus runs from sky vocabulary to parallel systems

The order below follows the dependencies in the concept map, so each topic needs only what comes before it. Level 1 is vocabulary. Level 2 is Parashari judgement from the D1 and D9 charts. Level 3 covers strength, timing and refinement, and Level 4 covers the parallel systems. Read the classical texts alongside the levels, in this order.

| Order | Text | What to read, and when | Translation used here |
|---|---|---|---|
| 1 | BPHS | Ch. 3–8 and 11 (Level 1); Ch. 34–42 (Level 2); Ch. 6–7, 26–28, 44–46, 51–61, 66–72 and 74 (Level 3) | Santhanam (Ranjan); BPHS-e for the dasha chapters |
| 2 | Laghu Parashari (Jataka Chandrika) | With BPHS 34 in Level 2. It has 42 verses in 5 chapters by an unknown author and is based on BPHS. Sareen lays it out as Samjna 1–13, Yoga 14–22, Ayurdaya 23–28, Dashaphala 29–36, Mishra 37–42 ([Wikipedia](https://en.wikipedia.org/wiki/Laghu_Parashari); [Sareen ed.](https://www.exoticindiaart.com/book/details/idj616/)) | None read verse by verse; its rules are cited through BPHS 34 and 44 |
| 3 | Phaladeepika (Mantreswara; 28 adhyayas, 865 slokas) | Ch. 15 (bhava judgement), Ch. 6–7 (yogas, neecha bhanga) and Ch. 18 (conjunctions) in Level 2; Ch. 3, 23–24 and 26 in Level 3 ([Wikipedia](https://en.wikipedia.org/wiki/Phaladeepika)) | V. Subrahmanya Sastri, 1950 (free) |
| 4 | Saravali (Kalyanavarma) | Ch. 13–19 (lunar and solar yogas, conjunctions of 2 to 6 planets), Ch. 21 (Nabhasa) and Ch. 35–39 (Raja yogas and what obstructs them) in Level 2 | Online translation (translator unconfirmed); check against Santhanam's 2-volume edition |
| 5 | Brihat Jataka (Varahamihira; 27 chapters) | Ch. 1–2 (basics, Kalapurusha) and Ch. 11–14 (Raja, Nabhasa, Moon and two-planet yogas), as the root source Saravali builds on | Iyer 1885; Vijnanananda 1912; Neely (Sanskrit, wisdomlib) |
| 6 | Jataka Parijata | Gandanta, Pushkara and mrityu bhaga tables (Level 3) | V. Subrahmanya Sastri, 1932 ([JP](https://archive.org/details/JatakaParijata1932)) |

### Level 1: foundations, the vocabulary of the sky

**Signs (rashis).** BPHS-S 4.5 lists the twelve signs in order as movable, fixed and dual, and alternately malefic/benefic and male/female. Santhanam's note explains that odd signs are male and cruel and even signs are female and soft, and Saravali 3.20–21 agrees `CLASSICAL` ([BPHS-S Vol. 1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt)). Sign lords follow Saravali 3.11: Mars, Venus, Mercury, Moon, Sun, Mercury, Venus, Mars, Jupiter, Saturn, Saturn and Jupiter for Aries through Pisces ([Saravali](https://archive.org/details/KalyanaVarmasSaravali_201707)). Only some sign directions are quoted in a verse: Aries and Leo east, Taurus and Virgo south, Gemini west. The others follow the element pattern (fire east, earth south, air west, water north) by inference `DERIVED`.

**Planets (grahas).** BPHS-S 3.11 is the master rule for natural nature: "the Sun, Saturn, Mars, decreasing Moon, Rahu and Ketu are malefics while the rest are benefics. Mercury, however, is a malefic if he joins a malefic." Santhanam's commentary adds that a waning Moon conjunct or aspected by a benefic "turns a benefic" `CLASSICAL` ([BPHS-S Vol. 1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt)). Natural nature is therefore conditional, and the app needs rules that evaluate it chart by chart.

Karakatva (what each planet signifies) comes from the Ch. 3 verse "The Sun is the soul of all. The Moon is the mind. Mars is one's strength … Jupiter confers knowledge and happiness. Venus governs semen…". The OCR damages part of this verse; BJ 2.1 and JP 2.1 supply the missing parts, giving speech for Mercury and sorrow for Saturn ([BJ](https://archive.org/details/brihatjataka00varaiala); [JP](https://archive.org/details/JatakaParijata1932)). Gender is in v.19 and elements in v.20. Verse 20 gives fire, earth, ether, water and air to Mars, Mercury, Jupiter, Venus and Saturn, and **assigns no element to the Sun or Moon**. Popular "Sun = fire, Moon = water" tables are therefore `UNVERIFIED`.

| Graha | Exaltation (deepest) | Debilitation | Moolatrikona (BPHS-S 3.51–54) | Own signs | Vimshottari years (BPHS-S 46.15) |
|---|---|---|---|---|---|
| Sun | Aries 10° | Libra 10° | Leo 0–20° | Leo | 6 |
| Moon | Taurus 3° | Scorpio 3° | Taurus 3–30° | Cancer | 10 |
| Mars | Capricorn 28° | Cancer 28° | Aries 0–12° | Aries, Scorpio | 7 |
| Mercury | Virgo 15° | Pisces 15° | Virgo 15–20° | Gemini, Virgo | 17 |
| Jupiter | Cancer 5° | Capricorn 5° | Sagittarius 0–10° | Sagittarius, Pisces | 16 |
| Venus | Pisces 27° | Virgo 27° | Libra 0–15° | Taurus, Libra | 20 |
| Saturn | Libra 20° | Aries 20° | Aquarius 0–20° | Capricorn, Aquarius | 19 |
| Rahu / Ketu | disputed | disputed | — | ownership used only in some Jaimini dashas (Santhanam on 34.16) | 18 / 7 |

BPHS-S 3.59–60 sets how much of its good effect a planet gives by dignity `CLASSICAL`:

| Dignity | Share of good effect |
|---|---|
| Exaltation | Full |
| Moolatrikona | ¾ |
| Own sign | ½ |
| Friend's sign | ¼ |
| Neutral's sign | ⅛ |
| Debilitation or enemy's sign | Nil |

Bad effects run in reverse.

Uranus, Neptune and Pluto appear nowhere in the Santhanam BPHS. PVR writes that they "were not taught by any seers of Vedic astrology" `MODERN: PVR` ([PVR textbook](https://www.vedicastrologer.org/articles/vedic_astro_textbook.pdf)).

The upagrahas (shadow points) are pure arithmetic from the Sun `CLASSICAL`:

- Dhuma = Sun + 133°20′
- Vyatipata = 360° − Dhuma
- Parivesha = Vyatipata + 180°
- Indrachapa = 360° − Parivesha
- Upaketu = Indrachapa + 16°40′

Adding 30° to Upaketu returns the Sun, which serves as a self-check. Gulika is the ruler of Saturn's eighth of the day. Santhanam says Gulika and Mandi are "one and the same" and computes Gulika at the start of Saturn's portion.

**Nakshatras.** There are 27 equal nakshatras of 13°20′, each with four padas of 3°20′. BPHS-S 6.24–26 lists their deities as the D27 lords, from Dastra (the Ashvini Kumaras) for Ashwini to Pusha for Revati `CLASSICAL`.

**Abhijit**, the occasional 28th nakshatra, is used only in Ashtottari and Shashtihayani dashas. It spans the 4th pada of Uttarashadha plus the first fifteenth of Shravana (BPHS-S Vol. 2 note to Ch. 46), which is 276°40′–280°53′20″ `DERIVED` ([BPHS-S Vol. 2](https://archive.org/download/BPHSEnglish/BPHS%20-%202%20RSanthanam_djvu.txt)).

Gana, yoni and nadi tables are **not** in BPHS, Phaladeepika or Saravali. They belong to muhurta texts (Level 4).

**Houses (bhavas).** BPHS-S 7.33–36 defines the house classes `CLASSICAL`:

| Class | Houses |
|---|---|
| Kendras (angles) | 1, 4, 7, 10 |
| Panapharas (succedent) | 2, 5, 8, 11 |
| Apoklimas (cadent) | 3, 6, 9, 12 |
| Konas or trikonas (trines) | 5, 9 |
| Trikas or dusthanas (evil houses) | 6, 8, 12 |
| Chaturasras | 4, 8 |
| Upachayas (growing houses) | 3, 6, 10, 11 |

BPHS-S 7.37–38 names the houses, from Tanu (1st) to Vyaya (12th). BPHS-S 11.2–13 lists what each signifies; for example, the 4th covers conveyances, relatives, mother, happiness, lands and houses, and the 10th covers authority, profession, honour and father. Brihat Jataka 1.16 gives a parallel naming in which the 8th is "Randhra", the hole ([BJ](https://archive.org/details/brihatjataka00varaiala)). Learners should use whole-sign houses, where each rashi is one house, as PVR recommends `MODERN: PVR`. The cusp-based alternative waits for Level 3.

**Planetary friendship (maitri).** BPHS-S 3.55 gives a rule that generates the friendships rather than a bare list. Take the signs that are 2nd, 4th, 5th, 8th, 9th and 12th from a planet's moolatrikona. Their lords, plus the lord of the planet's exaltation sign, are its friends; the remaining lords are enemies. A planet that qualifies as both is neutral `CLASSICAL`. Santhanam's worked case: Saturn rules the 11th sign from Aries (enemy) but also rules Mars's exaltation sign (friend), so Saturn is neutral to Mars.

| Planet | Friends | Neutral | Enemies |
|---|---|---|---|
| Sun | Moon, Mars, Jupiter | Mercury | Venus, Saturn |
| Moon | Sun, Mercury | Mars, Jupiter, Venus, Saturn | none |
| Mars | Sun, Moon, Jupiter | Venus, Saturn | Mercury |
| Mercury | Sun, Venus | Mars, Jupiter, Saturn | Moon |
| Jupiter | Sun, Moon, Mars | Saturn | Mercury, Venus |
| Venus | Mercury, Saturn | Mars, Jupiter | Sun, Moon |
| Saturn | Mercury, Venus | Jupiter | Sun, Moon, Mars |

Temporary friendship comes from BPHS-S 3.56. Planets in the 2nd, 3rd, 4th, 10th, 11th or 12th from each other are temporary friends; every other position, including conjunction, is temporary enmity. The compound (panchadha) relationship of BPHS-S 3.57–58 combines natural and temporary `CLASSICAL`:

| Natural relationship | + temporary friend | + temporary enemy |
|---|---|---|
| Friend | Adhimitra (extreme friend) | Neutral |
| Neutral | Friend | Enemy |
| Enemy | Neutral | Adhishatru (extreme enemy) |

Natural relationships run one way: the Moon counts Mercury as a friend, but Mercury counts the Moon as an enemy. Friendships for the nodes appear only in Santhanam's commentary, not in any verse.

**Aspects (drishti).** BPHS-S 26.2–5 grades aspects by the house counted from the aspecting planet: the 3rd and 10th get ¼, the 5th and 9th ½, the 4th and 8th ¾, and the 7th full. Saturn, Jupiter and Mars have full special aspects on the 3rd/10th, 5th/9th and 4th/8th respectively `CLASSICAL` ([BPHS-S Vol. 1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt)). The 1st, 2nd, 6th, 11th and 12th houses from a planet receive no aspect.

| House from aspecting planet | 3 | 4 | 5 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|
| Sun, Moon, Mercury, Venus | ¼ | ¾ | ½ | 1 | ¾ | ½ | ¼ |
| Mars | ¼ | **1** | ½ | 1 | **1** | ½ | ¼ |
| Jupiter | ¼ | ¾ | **1** | 1 | ¾ | **1** | ¼ |
| Saturn | **1** | ¾ | ½ | 1 | ¾ | ½ | **1** |

**Sign aspect (rashi drishti)** is a separate layer that works sign to sign and is always mutual (BPHS-S 8.1–3). Each movable sign aspects the three fixed signs except the one next to it. Each fixed sign aspects the three movable signs except the one next to it. Each dual sign aspects the other three dual signs. Santhanam notes that Parashara is the original source of this aspect, which Jaimini later used `CLASSICAL`.

**Rahu and Ketu have no graha-drishti verse in BPHS.** In a note to BPHS-S 9.7–11, Santhanam infers that "Rahu has aspects" but gives no house list. The 5/7/9 aspects often given for the nodes are modern and the sources conflict `MODERN` ([astrosight](https://astrosight.ai/planets/rahu-drishti-in-astrology)).

**Kalapurusha (the cosmic person).** BPHS-S 4.1–4 describes Vishnu as "Time personified", with the twelve signs as his limbs: Aries the head, Taurus the face, then arms, heart, stomach, hip, below the navel, privities, thighs, knees, ankles, and Pisces the feet. Santhanam notes that for an individual the sequence runs from the Lagna `CLASSICAL`. The texts disagree on three of the signs:

| Sign | BPHS-S 4.4 | BJ 1.4 | PD 1.4 |
|---|---|---|---|
| 3rd | Arms | Breast | Breast |
| 6th | Hip | Navel | Hip |
| 7th | Below the navel | Abdomen | Groins |

Sources: [BJ](https://archive.org/details/brihatjataka00varaiala); [PD](https://archive.org/details/Phaladeepika2ndEd.1950ByVSubrahmanyaSastri).

The planets are Kalapurusha's faculties (BJ 2.1): Sun soul, Moon mind, Mars strength, Mercury speech, Jupiter knowledge, Venus desire, Saturn sorrow. Sastri notes that Saturn works in reverse: "When Saturn is strong, there is less of misery" (JP 2.1). Sign 4 is the heart and sign 8 the privities, which lines up with the bhava names Griha ("dwelling") and Randhra ("hole"). That alignment is an inference; the texts do not argue it.

BJ 5.24–25 adds a body map by rising drekkana, used for marks and wounds. Brihat Samhita 105's "Nakshatra Purusha" maps nakshatras to body parts, but it is a worship rite, not a natal technique ([BS 105](https://www.wisdomlib.org/hinduism/book/brihat-samhita/d/doc229369.html)).

**Chart formats.** North Indian charts fix the houses: House 1 is always the top-centre diamond, and the signs move. South Indian charts fix the signs and mark the ascendant's cell ([Wikipedia: Kundali](https://en.wikipedia.org/wiki/Kundali_(astrology))). The East Indian layout is poorly documented. The exact South Indian cell placement, and the marks used for the ascendant and retrograde planets, are `UNVERIFIED` from any fetched source. Confirm them against PyJHora, which renders all three styles ([PyPI PyJHora](https://pypi.org/project/PyJHora/)).

### Level 2: Parashari judgement from the Lagna and navamsa

**Combustion, planetary war and retrogression come first.** These states modify every later judgement.

Combustion (asta) is a planet's loss of strength near the Sun. Its orbs come from Surya Siddhanta 9.6–9, measured in "degrees of time" ([SS ch. 9](https://www.swaveda.com/texts/surya-siddhanta/9/)):

| Planet | Orb |
|---|---|
| Jupiter | 11° |
| Saturn | 15° |
| Mars | 17° |
| Venus | 8° or 10°, depending on direction |
| Mercury | 12° when retrograde, 14° when direct |

Santhanam's table (note to BPHS-S 7.28–29) adds the Moon at 12° and gives Saturn 16°. It also says the nodes are never combust.

Planetary war (graha yuddha) happens only between Mars, Mercury, Jupiter, Venus and Saturn, when two of them are within 1°. The northern, brighter planet wins (SS 7.19–21) ([SS ch. 7](https://www.swaveda.com/texts/surya-siddhanta/7/)). BPHS-S 27.20 then moves the difference in Shadbala from the loser to the winner, and BPHS-S 11 says a house suffers if its lord is defeated in war `CLASSICAL`.

Retrogression enters strength through Cheshta bala, where vakra (retrograde motion) earns the maximum of 60 virupas (BPHS-S 27.21–23). The popular rule that "retrograde planets act like exalted ones" has no verse in these notes `UNVERIFIED`. Phaladeepika and Saravali also disagree on retrograde planets (see the disagreements section).

**Natural versus functional nature for each Lagna.** This is the hinge of Parashari reasoning. A planet's natural nature (BPHS-S 3.11) says whether it is benevolent in general. Its functional nature says whether it is good *for this chart*, through the houses it rules from the Lagna. PVR's analogy: natural nature is whether a person is good, and functional nature is whether that person does good to you `MODERN: PVR`. BPHS-S Ch. 34 gives the rules `CLASSICAL` ([BPHS-S Vol. 1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt); [varahamihira.blogspot on 34.2](https://varahamihira.blogspot.com/2004/06/functional-nature-of-planets-i.html)):

- **34.2:** "Benefics owning angles will not give benefic effects while malefics owning angles will not remain inauspicious." Kendra lordship cancels a planet's natural nature; it does not reverse it.
- **34.3–4:** Trine lords are auspicious, the Lagna lord especially. Lords of the 3rd, 6th and 11th give evil.
- **34.5–7:** Lords of the 2nd, 12th and 8th act according to their associations.
  - The 8th lord is inauspicious because the 8th is the 12th from the 9th. It is worse if it also owns the 3rd, 7th or 11th, and good if it also owns a trine.
  - "The 8th lordship of the Sun and the Moon is not evil."
  - When a planet owns two houses, the more important house dominates.
- **34.8–10:** Among natural benefics, the harm from kendra lordship increases from the Moon to Mercury to Jupiter to Venus (Santhanam).
- **34.11–15:**
  - Exchange, conjunction or mutual aspect between a kendra lord and a trikona lord makes a Raja yoga.
  - A planet that owns both a kendra and a trikona is a **yogakaraka**.
  - A malefic kendra lord turns auspicious only if it also owns a trine.
  - Mere association does not give the yoga if the kendra or trikona lord also owns the 3rd, 6th or 11th.
- **34.16–17:** Rahu and Ketu give results according to the lord they join or the house they occupy. They act as yogakarakas when in a kendra with a trine lord, or in a trine with a kendra lord.

Laghu Parashari condenses the same rules, but its verse text could not be opened. So the claims sometimes attributed to it in uploaded copies are `UNVERIFIED` wording: the kendra strength order 10th > 7th > 4th > 1st, Saturn as the first killer, and Venus and Saturn giving each other's results ([Scribd LP upload](https://www.scribd.com/document/453228453/Laghu-Parashari-doc)). Sareen's commentary scores lordships numerically: kendra lords +1 to +4, trine lords +5 to +7, and 3/6/11 lords −7 to −9 `MODERN: Sareen`.

The table below sets the BPHS verses for each Lagna (34.19–44) against PVR's consolidated Table 30. House lordships are computed. The BPHS malefic and auspicious lists are quoted from OCR; the yoga notes are paraphrased from OCR and should be checked against a printed copy.

| Lagna | Lordships (derived) | BPHS malefic | BPHS auspicious | BPHS yoga note | PVR yogakaraka | PVR functional benefics / malefics |
|---|---|---|---|---|---|---|
| Aries | Su5 Mo4 Ma1,8 Me3,6 Ju9,12 Ve2,7 Sa10,11 | Saturn, Mercury, Venus | Jupiter, Sun | Saturn–Jupiter conjunction alone not auspicious | — | Su Ma Ju / Me Ve Sa |
| Taurus | Su4 Mo3 Ma7,12 Me2,5 Ju8,11 Ve1,6 Sa9,10 | Jupiter, Venus, Moon | Saturn, Sun | Saturn gives Raja yoga alone | Saturn | Su Me Sa / Mo Ju Ve |
| Gemini | Su3 Mo2 Ma6,11 Me1,4 Ju7,10 Ve5,12 Sa8,9 | Mars, Jupiter, Sun | Venus only | — | — | Ve / Su Ma Ju |
| Cancer | Su2 Mo1 Ma5,10 Me3,12 Ju6,9 Ve4,11 Sa7,8 | Venus, Mercury | Mars, Jupiter, Moon | Mars gives a full yoga | Mars | Mo Ma Ju / Me Ve |
| Leo | Su1 Mo12 Ma4,9 Me2,11 Ju5,8 Ve3,10 Sa6,7 | Mercury, Venus, Saturn | Mars, Jupiter, Sun | Jupiter–Venus not auspicious | Mars | Su Ma Ju / Me Ve Sa |
| Virgo | Su12 Mo11 Ma3,8 Me1,10 Ju4,7 Ve2,9 Sa5,6 | Mars, Jupiter, Moon | Mercury, Venus | Mercury + Venus give yoga | — | Me Ve / Mo Ma Ju |
| Libra | Su11 Mo10 Ma2,7 Me9,12 Ju3,6 Ve1,8 Sa4,5 | Jupiter, Sun, Mars | Saturn, Mercury | Moon + Mercury give Raja yoga (OCR) | Saturn | Me Ve Sa / Su Ma Ju |
| Scorpio | Su10 Mo9 Ma1,6 Me8,11 Ju2,5 Ve7,12 Sa3,4 | Venus, Mercury, Saturn | Jupiter, Moon | Sun and Moon yogakarakas as a pair | — | Mo Ju / Me Ve Sa |
| Sagittarius | Su9 Mo8 Ma5,12 Me7,10 Ju1,4 Ve6,11 Sa2,3 | Venus only | Mars, Sun | Sun + Mercury strong yoga | — | Su Ma / Ve Sa |
| Capricorn | Su8 Mo7 Ma4,11 Me6,9 Ju3,12 Ve5,10 Sa1,2 | Mars, Jupiter, Moon | Venus, Mercury | Venus the best yogakaraka | Venus | Ve Me Sa / Ma Ju |
| Aquarius | Su7 Mo6 Ma3,10 Me5,8 Ju2,11 Ve4,9 Sa12,1 | Jupiter, Moon, Mars | Venus, Saturn | Venus the only Raja-yoga planet | Venus | Ve Sa / Mo Ma Ju |
| Pisces | Su6 Mo5 Ma2,9 Me4,7 Ju1,10 Ve3,8 Sa11,12 | Saturn, Venus, Sun, Mercury | Mars, Moon | Mars + Jupiter give yoga | — | Mo Ma / Su Me Ve Sa |

Sources: [BPHS-S Ch. 34](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt); [PVR Table 30](https://www.vedicastrologer.org/articles/vedic_astro_textbook.pdf).

The two tables disagree in six places, and those are exactly the cases where the student must reason about dual lordship or the Moon's phase:

| Lagna | Planet | BPHS | PVR |
|---|---|---|---|
| Taurus | Mercury | In neither list ("mixed") | Functional benefic |
| Libra | Venus | Neutral | Functional benefic |
| Scorpio | Sun and Moon | Yogakarakas as a pair | No yogakaraka |
| Sagittarius | Saturn | Not listed as malefic ("only Venus"), but called a killer | Functional malefic |
| Aries | Mars | In neither list | Functional benefic |
| Capricorn | Moon | Malefic | Left out, because the Moon's nature depends on its phase for movable Lagnas |

In the app, each planet's status should be explained as a reasoning chain, never shown as a bare label. For example: "Saturn for Taurus owns the 9th (trikona) and the 10th (kendra), so it is a yogakaraka by BPHS 34.13; BPHS 34.23–24 names Saturn as the giver of Raja yoga."

Maraka status (the "killer" role of the 2nd and 7th lords, BPHS 44) belongs to longevity doctrine. Keep it as a separate tag that is taught as history and never computed into timing.

**Judging a house and counting from other points.** Phaladeepika 15 and BPHS-S 11.14–16 give the bhava-judgement method. It rests on three things: the bhava (house) itself, its lord (bhavesha) and its significator (karaka). It forms the delineation checklist later in this report. The lessons on reading from the Lagna, Moon and Sun, and on bhavat bhavam, from the direct-answers section belong here.

**Navamsa and vargottama.** Introduce the D9 here through its one-line formula, navamsa sign = floor(λ / 3°20′) mod 12, and the vargottama rule (a planet in the same sign in D1 and D9). Brihat Jataka 1.14 says vargottama planets "will produce good effects", and Saravali 3.13 adds that a vargottama Lagna makes one "an important person in his circle" `CLASSICAL` ([BJ Iyer](https://archive.org/details/wg1079)).

**Two-planet combinations.** Two texts give fixed results for conjunctions based on the planets' natures, regardless of Lagna:

- Saravali Ch. 15, attributed in 15.1 to the "Vriddha Yavanas". Example: Moon–Mars at 15.8, "valorous, brave in war, blood disorders".
- Phaladeepika 18.1–5, covering all 21 pairs of the seven planets.

Both scale these results by varga dignity (Saravali 15.23; PD 18.17). PD 18.5 says to combine pair results when three or more planets are together `CLASSICAL` ([PD 18](https://www.wisdomlib.org/hinduism/book/phaladeepika-by-mantreswara-text-and-translation/d/doc1621590.html)). Neither list includes the nodes. A conjunction should be explained in three layers:

1. the natural pair result;
2. the lordship result for this Lagna (for Cancer Lagna, Moon–Mars is a kendra–trikona Raja yoga under BPHS 34.11–12);
3. modifiers: varga dignity, combustion and orb.

### Level 2 continued: the yoga catalogue as reasoning chains

Each yoga below is written as a detection rule with its source, the classical reasoning behind it, any cancellation or weakening rule, and the points where the texts disagree. Houses are counted inclusively, so the 2nd from X is the next sign. Several yogas share a name with a different rule in another text; the app must give each version its own ID.

| Yoga | Detection rule and source | Reasoning chain | Cancellation / weakening | Variants and disagreements |
|---|---|---|---|---|
| Sunapha, Anapha, Durudhara | A planet other than the Sun in the 2nd (Sunapha), 12th (Anapha) or both (Durudhara) from the Moon: BPHS-S 37.7–10; PD 6.5; Saravali 13.1 | Planets flanking the Moon (mind) support it | Saravali 13.8–9: depends on the Moon's phase and the strength of the causing planets; results per causing planet in 13.10–29 | Permutation counts: Saravali 13.3 gives 30/30/180, BJ 13.4 differs. Whether the nodes count is not stated |
| Kemadruma | No planet except the Sun with the Moon or in the 2nd/12th from it: BPHS-S 37.11–13 | The Moon is unsupported | PD 6.5, "some authorities": cancelled if a kendra is occupied, the Moon is conjunct a planet, or planets sit in kendras from the Moon. BJ 13.3 is similar (reading of the Sanskrit). Saravali 39.19: with an unaspected Moon it destroys Raja yogas | Conjunction is part of the definition (BPHS) or a cancellation (PD). Kendras counted from the Lagna, the Moon or both. Saravali 13.2 adds aspect, ambiguously |
| Adhi | Benefics in the 6th, 7th and 8th from the Moon: BPHS-S 37.5; BJ 13.2 | Benefics around the Moon's 7th | Graded by strength: king, minister or army chief | PD 6.42–43 also counts from the Lagna. Whether one or all three houses must be occupied is `UNVERIFIED`. Lagnadhi (BPHS-S 36.37) is a separate yoga |
| Vasumati / upachaya wealth | Benefics in upachayas (3, 6, 10, 11) from the Moon: BPHS-S 37.6; Saravali 13.32 (also from the Lagna); PD 6.19 calls it Vasumati | Growth houses held by benefics | All benefics there: great wealth; two: moderate; one: little | Reference point varies |
| Gajakesari | Jupiter in a kendra from the Lagna or the Moon, conjunct or aspected by a benefic, not debilitated, combust or in an enemy sign: BPHS-S 36.3–4 | Jupiter (wisdom, protection) angular to the Moon | Santhanam: "this kind of angularity cannot yield supreme effects" | PD 6.14, 6.16: simply the Moon in a kendra from Jupiter. PVR: from the Moon, with conditions `MODERN`. "Not retrograde" appears only in a vendor blog `MODERN` |
| Shakata (PD) | The Moon in the 6th, 8th or 12th from Jupiter: PD 6.14, 6.17 | The Moon in Jupiter's dusthanas | Cancelled if the Moon is in a kendra from the Lagna | **Name clash:** the Nabhasa Sakata (all planets in the 1st and 7th: Saravali 21.15, 21.30) is a different yoga |
| Amala | *Exclusively* a benefic in the 10th from the Lagna or Moon: BPHS-S 36.5–6; PD 6.19–20 | Benefic influence on the 10th (action) | — | Needs a stated policy on whether a waxing Moon or Mercury counts as benefic |
| Vesi, Vasi, Ubhayachari | A planet other than the Moon in the 2nd, 12th or both from the Sun: BPHS-S 38.1–4 | Support around the Sun | Malefics there give the opposite results | PD 6.8–10 splits each into benefic and malefic versions |
| Budhaditya | Sun and Mercury in one sign `MODERN: PVR` | — | PVR: combust planets "lose some of their power" | The pair results are classical (Saravali 15.4; PD 18.1) but the *name* was not found classically. Mercury is never more than about 28° from the Sun, so the pairing is very common |
| Chandra-Mangala | Moon and Mars in one sign `MODERN: PVR` | — | — | Pair results are classical (Saravali 15.8; PD 18.2); the name is `UNVERIFIED` as classical |
| Pancha Mahapurusha (Ruchaka, Bhadra, Hamsa, Malavya, Sasa) | Mars, Mercury, Jupiter, Venus or Saturn in own or exaltation sign *in a kendra*: PD 6.1–4; Saravali 37.2 | A dignified planet in an angle | Saravali 38.22: with weak luminaries, no kinghood, only "children and wealth in its period" | PD 6.4 also counts from the Moon; PVR says Lagna only `MODERN`. Its location in BPHS is unverified |
| Raja yoga (kendra–trikona) | A kendra lord related to a trikona lord. Exchange, conjunction or mutual aspect are strongest; mutual kendra/trikona placement is weaker: BPHS-S 34.11–12, 39.28, 39.33–37. Santhanam on 39.1: a Lagna–5th exchange is supreme | "Vishnu sits in the quadrants and Lakshmi in the trines" `MODERN: PVR` | BPHS 34.15 (co-ownership of 3/6/11). Santhanam on 39.23: Arudha Lagna and Dara Pada in 6/8 or 2/12. Saravali 39 obstructions. Bhavartha Ratnakara IX.6 | PD 6.37–38: 9th and 10th lords together; also Sankha yoga. The name "Dharma-Karmadhipati" is `MODERN: PVR` |
| Dignity Raja yogas | Three or more planets exalted or in own sign in kendras (PD 7.1); 3–4 strong planets exalted or in moolatrikona (Saravali 35.2) | Many dignified planets | PD 7.2: no Duryoga and no combustion | Grading differs between the texts |
| Dhana (wealth) | 5th and 11th lords in own signs (BPHS-S 41.2–8); an own-sign planet in the Lagna with benefics (41.9–15); "the 9th lord and the 5th lord are capable of bestowing wealth" (41.16); PD 7.25 | Wealth houses and trines linked | Daridra (poverty) yogas: BPHS-S 42.2, 42.5, 42.16–18 (Mercury's aspect reverses Mars and Saturn in the 2nd) | "Association of the 1st, 2nd, 5th, 9th and 11th lords" not found as a verse `UNVERIFIED` |
| Neecha bhanga (debilitation cancelled) | A debilitated planet whose debilitation-sign lord or exaltation-sign lord is in a kendra from the Moon or Lagna (PD 7.26, 7.29); those two lords in mutual kendras (7.27); aspected by its sign lord (7.28) | The debilitation is "rescued" by its lords | PD 7.3: a bright, retrograde debilitated planet outside 6/8/12 | Not found in BPHS-S Vol. 1. "Conjunct the exalted planet", "vargottama" and "exalted in navamsa" are `UNVERIFIED` variants. The view that a weak cancellation only neutralises the debilitation is `MODERN` |
| Viparita (Harsha, Sarala, Vimala) | Lord of the 6th, 8th or 12th in a dusthana: PD 6.57, 6.63, 6.65, 6.69 (which yoga goes with which lord is inferred from the numbering) | Damage to the houses of "damage" (BPHS 34.5–6; PD 15.4–5, 15.19) | Association with other house lords | Uttara Kalamrita (secondary report) requires a *different* dusthana; PD and PVR allow the lord's own. PD 6.70 gives Duryoga and its reverse |
| Parivartana (exchange) | Two house lords exchange signs. 66 exchanges: Dainya 30 (involving the 6th/8th/12th lords), Khala 8 (involving the 3rd lord), Maha 28 (the rest): PD 6.32–34 | Mutual reception | — | The counts check: C(12,2) = 66, 66 − C(9,2) = 30, C(8,2) = 28 `DERIVED`. A planet owning two houses needs a classification policy |
| Saraswati | Venus, Jupiter and Mercury in kendras, trikonas or the 2nd, with Jupiter dignified and strong: PD 6.26–27 | Planets of learning well placed | — | — |
| Lakshmi | 9th lord in a kendra in own, moolatrikona or exaltation sign, with a strong Lagna lord: BPHS-S 36.27–28 | The fortune lord is dignified | — | PD 6.21, 6.24 adds Venus: a different rule |
| Parvata | Benefics in kendras; the 7th and 8th empty or holding only benefics: BPHS-S 36.7–8 | — | — | PD 6.35–36 gives an entirely different rule |
| Kahala | 4th lord and Jupiter in mutual kendras, with a strong Lagna lord: BPHS-S 36.9–10 | — | — | PD 6.35 and PVR each give a different rule |
| Chamara | Lagna lord exalted in a kendra and aspected by Jupiter: BPHS-S 36.11–12 | — | — | PD 6.44 uses "Chamara" for a 1st-house bhava yoga |
| Shubha / Papa Kartari | Benefics (Shubha) or malefics (Papa) in both the 2nd and 12th from the Lagna: PD 6.8, 6.11; BPHS-S 36.1–2 | The house is hemmed in by benefics or malefics | — | PVR applies kartari to any house or planet `MODERN` |
| Nabhasa (32 types) | Patterns in the shape and count of the seven planets: BPHS-S 35.1–2; Saravali 21; BJ 12 | The overall pattern of the chart | Sankhya yogas apply only "when those mentioned previously are absent" (PD 6.39–41) | BPHS-S 35.50: they act in all dashas |
| Arishta cancellation | A bright Jupiter in the Lagna (Saravali 12.1); Rahu in 3/6/11 aspected by benefics (12.3–5); Jupiter and Venus in kendras (12.13) | — | — | Longevity framing: teach as history |
| Sayanadi Raja yoga | Moon in the 10th in the Kautuka or Prakasana avastha (BPHS-web sl. 154) | Based on planetary state (avastha) | — | PVR generalises it `MODERN` |
| Kala Sarpa | Absent from BPHS, Phaladeepika and Jataka Parijata `MODERN` ([jagannathhora](https://jagannathhora.com/kaal-sarp-dosha-complete-guide/)) | — | — | BPHS's Sarpa-shapa is a different concept |
| Guru-Chandala, Grahan | Not found in any classical chapter fetched `UNVERIFIED`; PD 18 does not include Rahu at all | — | — | — |

Sources for the table: [BPHS-S Vol. 1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt); [PD 6](https://www.wisdomlib.org/hinduism/book/phaladeepika-by-mantreswara-text-and-translation/d/doc1621578.html); [PD 7](https://www.wisdomlib.org/hinduism/book/phaladeepika-by-mantreswara-text-and-translation/d/doc1621579.html); [Saravali tr.](https://lakshminarayanlenasia.com/wp-content/uploads/2022/10/docs2/LakshmiNarayanLenasia.com/Astrology%20(Jyotish)%20collection/Saravali%20(Kalyana%20Varma).pdf); [BJ 13](https://www.wisdomlib.org/hinduism/book/brihat-jataka-by-varahamihira-sanskrit-english/d/doc1501548.html); [PVR textbook](https://www.vedicastrologer.org/articles/vedic_astro_textbook.pdf); [UK via aaps.space](https://aaps.space/docs/raja-yogas/viparita-raja-yogas/).

### How the classics judge whether a yoga delivers

The texts agree on three points. Yogas deliver in proportion to the strength of the planets that form them. Specific counter-conditions can cancel them. And they act in the dashas of their own planets, except Nabhasa yogas, which act throughout life `CLASSICAL` ([BPHS-S Vol. 1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt)):

- **BPHS-S 39.3–5:** yogas are read from both the natal Lagna and the Karakamsa (see Jaimini in Level 4), and give full, half or quarter results according to strength.
- **BPHS-S 36.38–39:** the Lagna lord's divisional dignities (Parijatamsa, Gopuramsa and so on) change the outcome.
- **BPHS-S 35.50:** Nabhasa yogas act in all dashas.

Saravali Ch. 39 lists about twenty "obstructions to Raja yogas" `CLASSICAL` ([Saravali tr.](https://lakshminarayanlenasia.com/wp-content/uploads/2022/10/docs2/LakshmiNarayanLenasia.com/Astrology%20(Jyotish)%20collection/Saravali%20(Kalyana%20Varma).pdf)). Examples:

- two or more of Mars, Saturn, Jupiter and the Sun debilitated, with one of them in the Lagna (39.2)
- a vargottama Lagna that no planet aspects (39.5)
- yoga planets in planetary war or without splendour (39.13)
- the Sun at its deepest debilitation (10° Libra), which "destroys all Raja yogas" (39.15–17)
- three or more planets debilitated (39.20)
- Venus in its debilitation navamsa (39.22)

When a yoga and an obstruction coexist, "the stronger one of these two will only prevail" (39.23).

Phaladeepika also makes royal yogas conditional ([PD 7](https://www.wisdomlib.org/hinduism/book/phaladeepika-by-mantreswara-text-and-translation/d/doc1621579.html)):

- no Duryoga, and no planet "eclipsed by the Sun's rays" (7.2)
- no malefic in the Lagna (7.13)
- "no planet in depression" (7.18)

Saravali 6.1–6 and BPHS-S 32 add a "co-worker" rule: dignified planets in mutual kendras support each other.

PVR adds practical filters `MODERN: PVR` ([PVR §11.7.2](https://www.vedicastrologer.org/articles/vedic_astro_textbook.pdf)):

- no affliction by functional malefics;
- a close orb: "Anything greater than 5 or 6 degrees is too large for a Raaja Yoga to give its full results";
- no combustion, debilitation, enemy sign or bad avastha;
- a count of dignities across the dasa-varga charts (Parijata = 2, Uttama = 3, Gopura = 4, and so on).

He also gives warnings the app should repeat:

- kendra–trikona links are found "in many charts";
- "Just one yoga cannot make or break a personality";
- software yoga lists "are sometimes erroneous".

No source accessible here gave B.V. Raman's or K.N. Rao's rules on whether a yoga will fructify. The "age of maturity of planets" rule was not found in any text opened.

### Level 3: strength, divisional charts, timing and refinement

Level 3 is where Jyotish becomes heavily computational, so each topic below gives the formula, its source and a worked example. The full formula catalogue is collected again in the mathematics reference section that follows the levels.

**Divisional charts (vargas), all sixteen.** BPHS-S Ch. 6 v.2–41 defines every varga. Let s be the sign index (Aries = 0 … Pisces = 11), d the degrees within the sign and N the number of parts. Then every varga except D2 and D30 reduces to **varga sign = (start + floor(d·N/30)) mod 12**, and only the rule for the start sign changes `DERIVED` ([BPHS-S Vol. 1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt)). Each row of the table below was cross-checked against PyJHora's default "Traditional Parasara" method ([PyJHora charts.py](https://raw.githubusercontent.com/amanmavi-max/PyJHora__/main/src/jhora/horoscope/chart/charts.py)).

| Varga | Part | Start sign (BPHS-S Ch. 6) | Domain (BPHS-S 7.1–8) | PyJHora default |
|---|---|---|---|---|
| D2 Hora | 15° | Special: odd sign, first half Leo (Sun), second half Cancer (Moon); even sign reversed (v.5–6) | Wealth | Matches (method 2) |
| D3 Drekkana | 10° | Same sign, then 5th, then 9th: (s + 4i) (v.7–8) | Siblings | Matches |
| D4 Chaturthamsa | 7°30′ | Kendras from the sign: (s + 3i) (v.9) | Fortunes | Matches |
| D7 Saptamsa | 4°17′8.57″ | Odd: same sign; even: the 7th (v.10–11) | Children | Matches |
| D9 Navamsa | 3°20′ | Movable: same; fixed: 9th; dual: 5th (v.12); identical to floor(λ/3°20′) mod 12 | Spouse | Matches |
| D10 Dasamsa | 3° | Odd: same; even: 9th (v.13–14) | Power and position | Matches |
| D12 Dvadasamsa | 2°30′ | Same sign (v.15) | Parents | Matches |
| D16 Shodasamsa | 1°52′30″ | Movable Aries, fixed Leo, dual Sagittarius (v.16) | Conveyances | Matches |
| D20 Vimsamsa | 1°30′ | Movable Aries, fixed Sagittarius, dual Leo (v.17–21) | Worship | Matches |
| D24 Chaturvimsamsa | 1°15′ | Odd Leo, even Cancer (v.22–23) | Learning | **Differs: PyJHora's default (method 3) starts even signs from Leo; BPHS is its method 1** |
| D27 Bhamsa | 1°6′40″ | Fire Aries, earth Cancer, air Libra, water Capricorn (v.24–26) | Strength and weakness | Matches |
| D30 Trimsamsa | 5/5/8/7/5° | Special: odd signs Mars, Saturn, Jupiter, Mercury, Venus for 5, 5, 8, 7, 5°; even signs reversed (v.27–28) | Evils | Matches |
| D40 Khavedamsa | 45′ | Odd Aries, even Libra (v.29–30) | Auspicious and inauspicious effects | Matches |
| D45 Akshavedamsa | 40′ | Movable Aries, fixed Leo, dual Sagittarius (v.31–32) | All indications | Matches |
| D60 Shashtyamsa | 30′ | (s + i) in Santhanam's example, or i mod 12 if counted from Aries (v.33–41) | All indications | Method 1 (from the sign) is the default |

D30 has no "start sign" in BPHS. The verse gives only the lord of each band. The chart sign is a convention `DERIVED`: odd signs use each lord's odd sign (Aries, Aquarius, Sagittarius, Gemini, Libra) and even signs use its even sign (Taurus, Virgo, Pisces, Capricorn, Scorpio). For D60, Santhanam's worked example puts Venus at Capricorn 13°25′ and computes 26 mod 12 = 2, +1 = 3, then counts 3 signs from Capricorn to reach Pisces. Read on its own, the verse could instead mean counting from Aries, which gives Gemini. The app must therefore offer both readings.

*Worked example, one planet through all sixteen vargas* `DERIVED` (script-checked in the notes). The planet is at sidereal Taurus 17°40′, so s = 1 (an even, fixed sign) and d = 17.667°.

- D2: second half of an even sign, so **Leo**.
- D3: i = 1, so the 5th from Taurus, **Virgo**.
- D4: i = 2, so **Scorpio**.
- D7: i = 4, counted from the 7th (Scorpio), so **Pisces**.
- D9: floor(47.667/3.333) = 14, and 14 mod 12 = 2, so **Gemini**. The rule check agrees: Capricorn (the 9th from Taurus) + 5 = Gemini.
- D10: i = 5, counted from Capricorn, so **Gemini**.
- D12: i = 7, so **Sagittarius**.
- D16: i = 9, counted from Leo, so **Taurus**.
- D20: i = 11, counted from Sagittarius, so **Scorpio**.
- D24: i = 14, counted from Cancer, so **Virgo**.
- D27: i = 15, counted from Cancer, so **Libra**.
- D30: the 12–20° band of an even sign, so **Pisces** (Jupiter).
- D40: i = 23, counted from Libra, so **Virgo**.
- D45: i = 26, counted from Leo, so **Libra**.
- D60: i = 35. Counted from the sign it is **Aries**; counted from Aries it is **Pisces**. The part is named "Deva", a benefic part, because even signs use the reversed name list.

**Vargottama** means a planet occupies the same sign in D1 and D9. BJ 1.14 locates it in the 1st, central and last navamsas of movable, fixed and dual signs respectively ([BJ Iyer](https://archive.org/details/wg1079)). The algebra confirms this `DERIVED`. A fixed sign starts its navamsas at s + 8, so i = 4 gives s + 12 ≡ s. A dual sign starts at s + 4, so i = 8 gives s + 12 ≡ s.

Varga groups and dignity names come from BPHS-S 6.42–53 `CLASSICAL`:

- Shadvarga: D1, D2, D3, D9, D12, D30.
- Saptavarga: the Shadvarga plus D7.
- Dasavarga: the Saptavarga plus D10, D16 and D60.
- Shodashavarga: all sixteen.

A planet in 2 to 10 "good" dasavargas earns the names Parijata (2), Uttama, Gopura, Simhasana, Paravata, Devaloka, Brahmaloka, Shakravahana and Shridhama (10). A good varga is one where the planet is exalted, in moolatrikona, in its own sign, or in the sign of a kendra lord from the Arudha Lagna. BPHS-S 7.1–8 adds a rule for houses. A house flourishes when its lord falls in a benefic shodasamsa (D16) and diminishes when its lord falls in a malefic shashtyamsa (D60).

**Vimshopaka (twenty-point strength)** is computed as Strength = Σ (weight × vishwa) / 20, following BPHS-S 7.17–27 `CLASSICAL`. The vishwa score depends on the planet's relation to the lord of the sign it occupies: own sign 20, extreme friend 18, friend 15, neutral 10, enemy 7, extreme enemy 5. The weights for each scheme are:

| Scheme | Weights |
|---|---|
| Shadvarga | D1 6, D2 2, D3 4, D9 5, D12 2, D30 1 |
| Saptavarga, reading (a) | D1 5, D2 2, D3 3, D7 2½, D9 4½, D12 2, D30 1 |
| Saptavarga, reading (b) (PyJHora) | D1 5, D2 2, D3 3, D9 2½, D12 4½, D30 2, D7 1 |
| Dasavarga | D1 3, D60 5, the other eight 1½ each |
| Shodashavarga | D1 3½, D60 4, D9 3, D16 2, D2 1, D3 1, D30 1, the other nine ½ each |

The two Saptavarga readings arise because the verse lists the weights 5, 2, 3, 2½, 4½, 2 and 1 without saying which varga each belongs to.

The result is read on bands: below 5 a planet cannot give auspicious results, 5–10 gives some good, 10–15 is mediocre, and above 15 is wholly favourable. The app must show both Saptavarga readings ([PyJHora const.py](https://raw.githubusercontent.com/amanmavi-max/PyJHora__/main/src/jhora/const.py)).

**Shadbala (six-fold strength)** comes from BPHS-S Ch. 27. Every component is measured in virupas, where 60 virupas = 1 rupa `CLASSICAL` ([BPHS-S Vol. 1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt)).

| Component | Formula and source | Worked value |
|---|---|---|
| Uchcha (exaltation) | (planet − deep debilitation point), reduced to ≤180°, ÷ 3 (v.1) | Santhanam: Sun at Pisces 12°15′ gives (342°15′ − 190°)/3 = **50.75** |
| Saptavargaja | In each of D1, D2, D3, D7, D9, D12, D30: moolatrikona 45, own 30, extreme friend 20, friend 15, neutral 10, enemy 4, extreme enemy 2 (v.2–4) | Maximum 7 × 45 = 315 `DERIVED` |
| Ojayugma | 15 for Moon or Venus in an even sign, or other planets in an odd sign; the same again for the navamsa (v.4½; Santhanam's note "35" is an OCR error, use 15) | 0, 15 or 30 |
| Kendradi | Kendra 60, panaphara 30, apoklima 15 (v.5) | — |
| Drekkana | 15 for male planets in the 1st drekkana, female in the 2nd, neuter in the 3rd (v.6) | — |
| Dig (direction) | Subtract the 4th cusp for Sun and Mars, the 7th for Jupiter and Mercury, the 10th for Moon and Venus, the ascendant for Saturn; reduce to ≤180°; ÷ 3 (v.7) | Full at Jupiter/Mercury in the 1st, Moon/Venus in the 4th, Saturn in the 7th, Sun/Mars in the 10th |
| Kala (time) | Natonnata; paksha (Moon − Sun, ≤180°)/3 for benefics and 60 minus that for malefics, doubled for the Moon; tribhaga; year/month/weekday/hora lords 15/30/45/60; ayana; yuddha (v.8–17, 20) | — |
| Cheshta (motion) | Cheshta kendra = shighrocca − (mean + true)/2, ≤180°, ÷ 3; the eight-motion table gives vakra (retrograde) 60 (v.18, 21–25) | — |
| Naisargika (natural) | 60/7 × (1…7) for Saturn, Mars, Mercury, Jupiter, Venus, Moon, Sun (v.14) | Sun 60.00, Moon 51.43, Venus 42.86, Jupiter 34.29, Mercury 25.71, Mars 17.14, Saturn 8.57 |
| Drik (aspect) | −¼ of the aspect pinda for malefic aspects, +¼ for benefic, plus the full aspect of Mercury and Jupiter (v.19) | Uses the virupa curve below |

The required totals are Sun 6.5, Moon 6, Mars 5, Mercury 7, Jupiter 6.5, Venus 5.5 and Saturn 5 rupas, that is 390, 360, 300, 420, 390, 330 and 300 virupas (v.32–33). The nodes are excluded from Shadbala.

Ishta and Kashta phala in Santhanam's Ch. 28 work from rasmis (rays). Uchcha rasmi (UR) = (planet − debilitation point, ≤6 signs) + 1 sign, with the degrees doubled. Cheshta rasmi (CR) is computed the same way from the cheshta kendra. Then **Ishta = [10(CR − 1) + 10(UR − 1)]/2** and **Kashta = 60 − Ishta** `CLASSICAL`. The formula Ishta = √(Uchcha bala × Cheshta bala), used in much software, is not in Santhanam's Ch. 28 and is `UNVERIFIED`.

Bhava bala (BPHS-S 27.26–31) combines four parts:

- a directional component, measured from a reference cusp chosen by the house's sign;
- a ±¼ adjustment for benefic or malefic aspect, plus the aspects of Jupiter and Mercury;
- the Shadbala of the house lord;
- +60 if Jupiter or Mercury occupies the house and −60 for Saturn, Mars or the Sun.

PyJHora's 7.0-rupa minimum for bhava bala has no verse behind it `MODERN`.

**The exact aspect (drishti virupa) curve** comes from BPHS-S 26.6–8 with Santhanam's notes `CLASSICAL`. Let θ = longitude of the aspected point − longitude of the aspecting planet, reduced to 0–360°. Then:

| θ | Virupas |
|---|---|
| 30–60° | (θ − 30)/2 |
| 60–90° | (θ − 60) + 15 |
| 90–120° | (120 − θ)/2 + 30 |
| 120–150° | 150 − θ |
| 150–180° | 2(θ − 150) |
| 180–300° | (300 − θ)/2 |
| Otherwise | 0 |

Three planets get additions. Mars gains +15 for θ in 90–120° or 210–240°. Jupiter gains +30 for 120–150° or 240–270°. Saturn gains +45 for 60–90° or 270–300°.

The checks hold `DERIVED`. θ = 180° gives 60 (full), 90° gives 45 (¾), 120° gives 30 (½) and 60° gives 15 (¼), and each special aspect reaches exactly 60. For a worked case, take θ = 100°. That gives (120 − 100)/2 + 30 = **40 virupas** for an ordinary planet and 40 + 15 = **55** for Mars.

The curve shows something the house-fraction table hides. A "full" 7th-house aspect between planets at opposite ends of their signs can fall well below 60. For example, θ = 160° gives 2 × 10 = 20 virupas. The app's precise mode should therefore show the curve.

**Ashtakavarga (eight-source points).** BPHS-S Ch. 66 lists, for each planet, the houses counted from eight reference points (the seven planets and the Lagna) where that planet receives a benefic point. Santhanam's convention calls these benefic marks **rekhas** (lines) and the malefic marks **bindus** (dots), which is the reverse of most modern software. PVR calls this "merely a problem of different naming conventions" `CLASSICAL` + `MODERN: PVR` ([BPHS-S Vol. 2](https://archive.org/download/BPHSEnglish/BPHS%20-%202%20RSanthanam_djvu.txt)).

The Bhinnashtakavarga (BAV, one planet's own table) totals are Sun 48, Moon 49, Mars 39, Mercury 54, Jupiter 56, Venus 52 and Saturn 39. These sum to **337**, so every Sarvashtakavarga (SAV, all seven tables added together) also sums to 337, an average of about 28.08 per sign `DERIVED`. The full benefic-place table follows PyJHora, which uses Parashara's version.

Parashara and Varahamihira differ in three cells (PVR pp. 161–162):

- Moon's BAV, the 9th from the Moon versus the 9th from Mars;
- Moon's BAV, the 2nd versus the 12th from Jupiter;
- Venus's BAV, the 4th versus the 5th from Mars.

The reductions (shodhana) are next. Trikona shodhana (BPHS-S 67) subtracts the smallest of each trine group. Ekadhipatya shodhana (BPHS-S 68) applies to the two signs owned by one planet and depends on whether those signs are occupied. The Ch. 68 OCR is truncated after the fourth sub-rule.

SAV thresholds disagree: BPHS 72 says above 30 is good, 25–30 medium and below 25 bad, while Phaladeepika 23.20 says above 28 is good. The reductions and thresholds are therefore app settings.

Each sign divides into eight **kakshyas** (sub-zones) of 3°45′ each (Phaladeepika 23.18–19). Their lords run in this order `CLASSICAL` ([PD 23](https://www.wisdomlib.org/hinduism/book/phaladeepika-by-mantreswara-text-and-translation/d/doc1621595.html)):

| Kakshya | Lord |
|---|---|
| 0–3°45′ | Saturn |
| 3°45′–7°30′ | Jupiter |
| 7°30′–11°15′ | Mars |
| 11°15′–15° | Sun |
| 15°–18°45′ | Venus |
| 18°45′–22°30′ | Mercury |
| 22°30′–26°15′ | Moon |
| 26°15′–30° | Lagna |

For code, kakshya lord = order[floor(d / 3.75)] `DERIVED`.

**Vimshottari dasha (the 120-year planetary-period cycle).** It starts from the lord of the Moon's birth nakshatra, in the order Ketu 7, Venus 20, Sun 6, Moon 10, Mars 7, Rahu 18, Jupiter 16, Saturn 19 and Mercury 17 years (BPHS 46.12–15). The balance at birth follows **BPHS 46.16**, which is time-based. The dasha years are multiplied by the Moon's elapsed time in the nakshatra (bhayat), divided by its total time in that nakshatra (bhabhog), and the result is subtracted from the full period. Software usually uses the elapsed *arc* instead, and the two methods diverge because the Moon's speed varies `CLASSICAL` ([BPHS-e](https://archive.org/stream/ParasharaHoraSastra/BrihatParasharaHoraSastraVedicAstrologyEbook_djvu.txt)). Sub-periods are proportional:

- antardasha (AD) = MD years × AD-lord years / 120 (BPHS 51.1);
- pratyantardasha (PD) = AD length × PD-lord years / 120;
- each sub-period cycle starts with the lord of the period above it (51.2).

*Worked example (arc method)* `DERIVED`. The Moon is at 15°00′ Taurus (45°), in Rohini (40°–53°20′), which is ruled by the Moon (10 years).

- Elapsed fraction: 5°/13°20′ = 0.375. Balance: 0.625 × 10 = **6.25 years**.
- In days, by year length: 365.25 days gives 2282.81; 365.2564 gives 2282.85; the 360-day savana year gives 2250. The savana boundary falls about 33 days early. Over a 19-year Saturn dasha the shortfall reaches 19 × 5.25 ≈ 99.75 days.
- Inside a 10-year MD, each AD lasts X months, where X is the AD lord's years (10 × X / 120 × 12 = X). In general, an AD lasts Y × X / 10 months inside a Y-year MD.
- Elapsed part of the Moon MD: 10 − 6.25 = 3.75 years = 45 months. The Moon AD (10 months), Mars AD (7) and Rahu AD (18) use up 35 months. So the **Moon–Jupiter AD is running at birth**, with 6 of its 16 months left.
- One PD inside that AD: the Jupiter PD lasts 16 × 16 / 120 = 2.133 months.

As a unit test, the nine ADs of any MD must sum exactly to the MD ([Dasha year sources](https://dekhopanchang.com/en/learn/dasha-year-length)).

BPHS 47.3–4 adds a timing rule within each dasha. A dasha lord in the first drekkana of its sign gives results early in the dasha, in the second drekkana in the middle, and in the third at the end. The order is reversed for retrograde planets, and therefore always for Rahu and Ketu `CLASSICAL`.

The AD lord is judged by its position counted from the MD lord. A kendra, trikona or the 11th is favourable, and the 6th, 8th or 12th is unfavourable; this test recurs throughout BPHS Ch. 52–60.

**Conditional and sign-based dashas.** Yogini dasha (BPHS 46.195–199) has eight yoginis with periods of 1 to 8 years (36 in total). Their planets are Moon, Sun, Jupiter, Mars, Mercury, Saturn, Venus and Rahu. The starting yogini is **(birth nakshatra number + 3) mod 8**, where remainder 0 means Sankata, the eighth `CLASSICAL`. Example `DERIVED`: Rohini (#4) gives 7 mod 8 = 7, so Siddha (Venus, 7 years).

Ashtottari (108 years; BPHS 46.17–22) begins counting from Ardra and uses Abhijit as a nakshatra. Its eligibility condition, whether Rahu is or is not in a kendra or trikona from the Lagna lord, is disputed between the translation and PVR. BPHS 46.23–43 defines eight further conditional dashas, each with an eligibility test:

| Dasha | Total years | Eligibility |
|---|---|---|
| Shodashottari | 116 | Day birth in Krishna paksha, or night birth in Shukla paksha |
| Dwadashottari | 112 | Lagna in a Venus navamsa |
| Panchottari | 105 | Cancer Lagna in a Cancer dvadasamsa |
| Shatabdika | 100 | Vargottama Lagna |
| Chaturashiti-sama | 84 | 10th lord in the 10th |
| Dwisaptati-sama | 72 | Lagna lord in the 1st or 7th |
| Shashtihayani | 60 | Sun in the Lagna |
| Shat-trimshat-sama | 36 | Day birth with Lagna in the Sun's hora, or night birth with Lagna in the Moon's hora |

Parashara himself says Vimshottari "is the most appropriate for the general populace" (46.2–11).

Chara dasha (a sign-based dasha) counts years from the dasha sign to the sign of its lord. The direction is set by whether the 9th sign is odd- or even-"footed" (BPHS 46.167). Aries, Taurus, Gemini, Libra, Scorpio and Sagittarius are odd-footed; the other six are even-footed. Scorpio and Aquarius each have two lords and need tie-breaks (46.158–166). PVR's 2014 worked D7 sequence shows the arithmetic `MODERN: PVR` ([PVR Chara](https://www.vedicastrologer.org/articles/pp_chara_dasa.pdf)): Leo 12 years (1963–1975), Virgo 10, Libra 12, Scorpio 7 via Ketu, Sagittarius 3, Capricorn 12, Aquarius 2 via Rahu, Pisces 12, Aries 8. The variants are listed in the disagreements section.

Kalachakra assigns years by sign lord: Sun 5, Moon 21, Mars 7, Mercury 9, Jupiter 10, Venus 16, Saturn 4 (46.84). It needs a pada table and jump rules, so it belongs to an optional module.

**Transits (gochara) from the Moon.** Phaladeepika 26.2–8 lists the favourable houses counted from the natal Moon, each paired with a vedha (obstruction) house `CLASSICAL` ([PD 26](https://www.wisdomlib.org/hinduism/book/phaladeepika-by-mantreswara-text-and-translation/d/doc1621598.html)):

| Planet | Favourable houses from the Moon | Vedha pairs (favourable → obstructing) |
|---|---|---|
| Sun | 3, 6, 10, 11 | 11→5, 3→12, 10→4, 6→9 |
| Moon | 1, 3, 6, 7, 10, 11 | 7→2, 1→5, 6→12, 11→8, 10→4, 3→9 |
| Mars, Saturn | 3, 6, 11 | 3→12, 11→5, 6→9 |
| Mercury | 2, 4, 6, 8, 10, 11 | 2→5, 4→3, 6→9, 8→1, 10→8, 11→12 |
| Jupiter | 2, 5, 7, 9, 11 | 2→12, 5→4, 7→3, 9→10, 11→8 |
| Venus | All except 6, 7, 10 | The row is garbled in the OCR |
| Rahu, Ketu | As the Sun in the OCR's v.2 summary (modern tables say as Saturn) | — |

Three rules modify the table:

- The Sun–Saturn and Moon–Mercury pairs never obstruct each other (26.3–6).
- A planet that is exalted or in its own sign does no harm from a bad house, and a planet that is debilitated, in an enemy's sign or combust gives nothing from a good house (26.30–32).
- A sign with more Ashtakavarga points overrides the table, even in the 6th, 8th or 12th from the Moon (26.41).

Phaladeepika 26.22–23 gives harsh Saturn results in the 12th, 1st, 2nd, 4th and 8th from the Moon. The popular names "Sade Sati", "Kantaka" and "Ashtama Shani" do not occur in that chapter `UNVERIFIED` as classical labels. The 7½-year span is pure arithmetic: three signs at about 2.5 years each `DERIVED`. Phaladeepika 26.25 says where in a sign each planet acts. The Sun and Mars act in the first 10°, Jupiter and Venus in the middle 10°, the Moon and Saturn in the last 10°, and Mercury and Rahu throughout.

The "double transit" (Jupiter and Saturn together influencing a house) is a modern K.N. Rao technique `MODERN`. The slogan "no promise, no result" has no verse `UNVERIFIED`.

**Sudarshana Chakra (three-ring chart).** The BPHS chapter (Ch. 74 online, Ch. 76 at wisdomlib) builds three concentric rings of twelve houses, counted from the Lagna, the Moon and the Sun (vv.4–7). A house is judged by its occupants, the aspects on it and its lord (vv.8–17). The Sudarshana dasha gives one house per year in a twelve-year cycle (vv.21–26), and results are cross-checked against Ashtakavarga, with "the stronger" prevailing (vv.27–28) `CLASSICAL` ([BPHS ch. 74](https://enjoylearningsanskrit.com/scriptures/parashara/chapter-74)).

The dasha house for running year Y is **((Y − 1) mod 12) + 1**, which equals (completed years mod 12) + 1 `DERIVED`. PVR's three published applications are examples 126–128 `MODERN: PVR`:

- Example 126 (D24): 18th year, so the 6th house.
- Example 127 (Indira Gandhi, 1976–77): 59 completed years, so 60 mod 12 = 0, read as the 12th house; counted from the Sun this is Libra.
- Example 128 (D9): 26th year, so the 2nd house.

**Planetary states (avasthas).** BPHS-S Ch. 45 defines five families `CLASSICAL` ([BPHS-S Vol. 1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt)).

| Family | Rule | Result share |
|---|---|---|
| Baladi (age states) | 6° bands, reversed in even signs: Bala, Kumara, Yuva, Vriddha, Mrita (45.3–4) | ¼, ½, full, negligible, nil |
| Jagradadi (alertness states) | Own sign or exaltation = awake; friend's or neutral's sign = dreaming; enemy's sign or debilitation = asleep (45.5–6) | Full, medium, nil |
| Deeptadi (mood states) | Deepta (exalted), Swastha (own sign), Pramudita (great friend's sign), Santa (friend's sign), Deena (neutral's sign), Vikala (with a malefic), Khala (enemy's sign), Kopa (combust) (45.7–10). The verse says "nine" but names eight | Phaladeepika 3.20: full at Pradeepta, nil at Vikala, proportional between |
| Lajjitadi (emotional states) | Lajjita, Garvita, Kshudita, Trushita, Mudita, Kshobhita, defined by placement, conjunction and aspect (45.11–18) | Kshudita and Kshobhita "destroy" the house (45.18) |
| Sayanadi (activity states, 12) | Formula below (45.30–37) | Special results in sl. 147–154 |

The Sayanadi formula is Santhanam's **Avastha = [(s × p × n) + (a + g + r)] mod 12**, where:

- s is the planet's nakshatra number;
- p is the planet number (Sun 1 … Saturn 7);
- n is the planet's navamsa number within its sign (1–9);
- a is the birth nakshatra number;
- g is the running ghati of birth (1 ghati = 24 minutes);
- r is the Lagna's sign number.

Santhanam's example: Sun in Krittika in the 3rd navamsa of Taurus, birth star Krittika, birth time 30 ghatis 33 vighatis (so g = 31), Scorpio Lagna. That gives (3 × 1 × 3) + (3 + 31 + 8) = **51**, and 51 mod 12 = 3 = **Netrapani**.

PVR's Example 49 gives Mercury at 3° Aries: (1 × 4 × 1) + 25 + 30 + 6 = 65, and 65 mod 12 = 5 = Gamana `MODERN: PVR`. BPHS 11.14–16 ties avasthas to houses. A house prospers when its lord is youthful or awake, and suffers when its lord is old, dead or asleep.

**Special lagnas.** Each starts from the Sun's longitude at sunrise and moves at a fixed rate (BPHS-S 5.2–8) `CLASSICAL`. The general form is **lagna = Sun at sunrise + k × minutes since sunrise**, where k is 0.25° per minute for the Bhava Lagna, 0.5° for the Hora Lagna and 1.25° for the Ghatika Lagna `DERIVED`.

Santhanam's example: birth 12 ghatis 30 vighatis after sunrise, with the Sun at 132°. The results are BL = 132 + 75 = 207° (Libra 27°), HL = 132 + 150 = 282° (Capricorn 12°) and GL = 132 + 375 = 507° → 147° (Leo 27°). PVR's example: 766 minutes after sunrise, with the Sun at 294°17′. The results are BL 10°17′ Pisces, HL 17°17′ Aquarius and GL 21°47′ Virgo `MODERN: PVR`.

Two further lagnas follow different rules:

- **Varnada** (BPHS-S 5.10–24) combines counts of the Lagna and HL, counting forward from Aries for odd signs and backward from Pisces for even ones. In Santhanam's example, Libra Lagna (7) and Scorpio HL (5) give 12, which counted backward from Pisces is Aries.
- **Sree Lagna** = Lagna + (Moon's elapsed fraction of its nakshatra × 360°). PVR's Example 10 gives 18°47′ Pisces `MODERN: PVR`.

The kala values for Indu Lagna are `UNVERIFIED`.

**Bhava chalit (cusp-weighted houses).** Phaladeepika 15.13–14 says a planet at a bhava sandhi (the junction between houses) gives no effect, a planet at the bhava madhya (the house's mid-point) gives full effect, and positions between are weighted by "rule of three" (proportion). Jataka Parijata transmits the same rule and credits it to Sripati `CLASSICAL`. The Sripati trisection is described only in secondary sources:

- Madhyas 1, 4, 7 and 10 are the Ascendant, IC, Descendant and MC.
- Each quadrant is split into three equal parts.
- Each sandhi is the mid-point between adjacent madhyas.

The algorithm is therefore `DERIVED` from a secondary description ([Wikipedia: Bhava](https://en.wikipedia.org/wiki/Bh%C4%81va)).

**Nakshatra sensitive points.** Most of these are boundary tests on the circle:

- **Gandanta.** The water-sign ends at 120°, 240° and 360° (Saravali 3.20–21; BJ). How far it extends either side (±48′ is common) is `UNVERIFIED`.
- **Mrityu bhaga (death degrees).** Phaladeepika 13.10, Phaladeepika 13.11 and Jataka Parijata 1.57 give three conflicting tables.
- **Pushkara bhaga.** Jataka Parijata 1.58. The Pushkara navamsa is secondary only.
- **22nd drekkana and 64th navamsa.** The Jataka Parijata chhidra (weak-point) grahas. The 64th navamsa from the Moon falls in the 4th sign from the Moon's navamsa sign, because 63 = 5 × 12 + 3 `DERIVED`.
- **Tara counts.** Phaladeepika 26's 28-star scheme names the 23rd star Vainasika. BPHS 44 names Vipat, Pratyak and Vadha as the 3rd, 5th and 7th taras.

**Birth-time rectification.**

- **Pranapada** (BPHS-S 3.71–74) = Sun + (vighatis/15) signs, plus 240° if the Sun is in a fixed sign or 120° if dual. The birth is "auspicious" if Pranapada falls in the 2nd, 4th, 5th, 9th, 10th or 11th from the Lagna. In Santhanam's example, 985 vighatis/15 = 65.66 signs = 5 signs 20°; with the Sun at 15° Aries, Pranapada = **Libra 5°**. Pranapada moves at 5° per clock minute, twenty times faster than the Lagna `DERIVED`. The common "trine or 7th from the Moon" version of the rule is `UNVERIFIED`.
- **Nisheka** (BPHS-S 4.25–30) works back to a conception chart from the Saturn–Gulika distance plus the arc from the Lagna cusp to the 9th cusp. Santhanam tests it on a 1984 case.
- **Kunda** (Lagna × 81) and **Tattwa** have no BPHS verse.
- **PVR's event-based "pyramid"** fixes the D9 or D10 lagna first, then refines with D4, D12, D24 and D20 `MODERN: PVR`. He rejects Pranapada and Kunda because they fail the twins test. His error rule is that a Vimshottari date moves by about (n × m)/4 days, where n is the years of the birth dasha and m the minutes of clock error. A Venus birth dasha (20 years) with a 2-minute error therefore shifts dates by 10 days.

### Level 4: parallel systems, each with its own source base

Each Level 4 system reuses the Level 1 circle but changes either the reference point or the rule set. The app should keep each one in its own module, with its own provenance.

**Jaimini.** The Jaimini system rests on the sutras, read here in B.S. Rao's 1955 translation (BSR) ([BSR](https://archive.org/stream/Jaiminisutras1955EditionByBSRao/Jaiminisutras%201955%20Edition%20by%20B%20S%20Rao_djvu.txt)).

- **Chara karakas** ("movable significators", assigned by degree within sign). Sutra 1.1.11 makes the planet with the highest degree the Atmakaraka (AK, "soul significator"), counting "among seven, or eight". Sutras 1.1.13–18 then assign Amatya (AmK), Bhratri (BK), Matri (MK), Putra (PK), Gnati (GK) and Dara (DK) in descending order of degree. **Jaimini's list of seven has no Pitri (father) karaka.**
- **The BPHS karaka chapter**, as PVR reads it, differs `CLASSICAL` via PVR ([PVR c_karaka](https://www.vedicastrologer.org/articles/c_karaka.pdf)):
  - It allows seven or eight karakas.
  - Its eight-karaka order inserts Pitri after MK.
  - Rahu counts as **30° minus his degree**, because he moves backward (v.5).
  - When two planets tie on degree, the higher karaka is "lost" and read from the fixed (sthira) karaka.
- **Argala** (planetary "intervention", sutras 1.1.5–10). The 4th, 2nd and 11th from a sign intervene. They are obstructed from the 10th, 12th and 3rd. Counting is reversed for Ketu.
- **Arudha** ("reflected image" of a house, 1.1.29–31). Count from a house to its lord, then the same number of signs again. BSR's reading has no "move to the 10th" exception. Madura Krishnamurti Sastri's standard is that an arudha may not fall in its own house or the 7th from it ([Saptarishis](https://saptarishisastrology.com/the-arudha-chapter-of-bphs-by-madura-krishnamurthi-sastri/)). The common modern 1st/7th → 10th rule is `MODERN`.
- **Upapada** (1.4.1) is the arudha of the 12th house.
- **Sign strength** (2.3.6–12) puts the sign holding the AK first.
- **Narayana dasha** is not found in the BPHS e-text `UNVERIFIED` as a classical text. It comes from Rath and PVR. **The AK–AmK Raja yoga** is likewise `UNVERIFIED`.

**KP (Krishnamurti Paddhati)** is a modern system by K.S. Krishnamurti, primary in its own Readers. It keeps the sidereal zodiac, the nakshatras and Vimshottari. It replaces whole-sign houses with Placidus cusps taken from Raphael's tables, and it adds the **sub**.

- **Sub spans.** Each 13°20′ nakshatra is divided in Vimshottari proportions, so a sub spans **13°20′ × Y/120 = Y × 6′40″**:

| Sub lord | Span |
|---|---|
| Sun | 40′ |
| Moon | 1°06′40″ |
| Mars, Ketu | 46′40″ |
| Rahu | 2°00′ |
| Jupiter | 1°46′40″ |
| Saturn | 2°06′40″ |
| Mercury | 1°53′20″ (the Reader's OCR shows 1°53′40″, a typo) |
| Venus | 2°13′20″ |

  Source: [KP Reader III](https://archive.org/download/kp-readers/J_KP%20reader_3_Predictive%20Stellar%20Astrology_djvu.txt).
- **Order of subs.** The first sub in each nakshatra belongs to the nakshatra's lord. The rest follow in Vimshottari order.
- **Why 249 subs, not 243.** 27 × 9 = 243, but six subs straddle a sign boundary and are counted once in each sign, which gives 249 (Reader VI). The six are:
  - Krittika–Rahu, at Aries/Taurus
  - Punarvasu–Moon, at Gemini/Cancer
  - Uttara Phalguni–Rahu, at Leo/Virgo
  - Vishakha–Moon, at Libra/Scorpio
  - Uttarashadha–Rahu, at Sagittarius/Capricorn
  - Purva Bhadrapada–Moon, at Aquarius/Pisces
- **Check against KSK.** The computed table reproduces KSK's horary rows No. 48, 74 and 249 `DERIVED`.
- **Significators and promise.** Reader III ranks significators: planets in the star of a house's occupants, then the occupants, then planets in the star of the house lord, then the lord. The **cuspal sub-lord** decides whether a matter is promised.
- **Ruling planets.** There are five: the day lord, the Lagna star lord, the Lagna sign lord, the Moon's star lord and the Moon's sign lord. Adding the Lagna and Moon sub-lords is later practice `UNVERIFIED`.
- **Ayanamsa.** KSK's ayanamsa is about 6′ below Lahiri. His table gives 1950 = 23°04′, plus 50.2388″ per year.
- **Unsourced methods.** The "4-step" method and Khullar's methods are `UNSOURCED`.
- **Implementation note.** Implement subs in integer arcseconds. 6′40″ = 400″ and one nakshatra = 48,000″, so integers avoid boundary errors `DERIVED`.

**Tajika varshaphala (annual chart).** This is Perso-Arabic astrology brought into Sanskrit in Gujarat between the 10th and 13th centuries. Gansten's translation of Balabhadra's *Hayanaratna* (1649) is the best scholarly source ([Gansten intro](https://www.wisdomlib.org/hinduism/book/hayanaratna-the-jewel-of-annual-astrology/d/doc1500866.html)).

- **Year length.** The year is a solar return. The traditional year constant, 365 days 15 ghatis 31 palas 30 vipalas = **365.25875 days**, lies within about 3½ minutes of the sidereal year, not the tropical year. PVR's 2014 tropical-return proposal is `MODERN` ([Gansten 1.6](https://www.wisdomlib.org/hinduism/book/hayanaratna-the-jewel-of-annual-astrology/d/doc1500887.html)).
- **Muntha** = natal Lagna + completed years, mod 12, one sign per year (Samarasimha; Nilakantha) ([Gansten 5.1](https://www.wisdomlib.org/hinduism/book/hayanaratna-the-jewel-of-annual-astrology/d/doc1500929.html)).
- **Lord of the year.** There are five candidates ([Gansten 5.8](https://www.wisdomlib.org/hinduism/book/hayanaratna-the-jewel-of-annual-astrology/d/doc1500936.html)):
  1. the natal Lagna lord;
  2. the year-Lagna lord;
  3. the Muntha lord;
  4. the triplicity lord;
  5. the Sun-sign lord for a day birth, or the Moon-sign lord for a night birth.

  The chosen candidate must aspect the year Lagna.
- **Aspects** are counted by sign distance: 5/9 open-friendly, 3/11 secret-friendly, 4/10 secret-enemy, 1/7 open-enemy. 2/6/8/12 carry no aspect.
- **Orbs:** Sun 15°, Moon 12°, Mars 8°, Mercury 7°, Venus 7°, Jupiter 9°, Saturn 9°.
- **Itthasala strength** = (orb of the faster planet − separation) ÷ orb × 20 ([Gansten 3.3](https://www.wisdomlib.org/hinduism/book/hayanaratna-the-jewel-of-annual-astrology/d/doc1500905.html)).
- **Punya saham** (the "lot of merit") = Ascendant + Moon − Sun by day, and Ascendant + Sun − Moon by night. Add 30° if the Ascendant does not lie between the two, though that correction is disputed ([Gansten 4.2](https://www.wisdomlib.org/hinduism/book/hayanaratna-the-jewel-of-annual-astrology/d/doc1500922.html)).
- **Patyamsa periods** ([Gansten 7.1](https://www.wisdomlib.org/hinduism/book/hayanaratna-the-jewel-of-annual-astrology/d/doc1500965.html)):
  1. Sort the degrees-within-sign of the planets and Lagna.
  2. Take the successive differences.
  3. Constant = year length ÷ the largest degree.
  4. Each period = its difference × the constant.
- **Mudda dasha** (Vimshottari compressed into one year) appears only in modern software `MODERN`.

**Prashna (horary).** Prasna Marga (Kerala, 1649) was composed by Narayanan Nambutiri; its attribution to "Harihara" is disputed. It is read in Raman's translation. Its 32 chapters cover:

- arudha, breath, touch and omens;
- Ashtamangala (counting cowries mod 8);
- illness, marriage, progeny and lost articles;
- temple questions (Devaprasna).

It uses Parashari tools such as Sarvashtakavarga ([Wikipedia: Prasna Marga](https://en.wikipedia.org/wiki/Prasna_Marga)). Gansten (2014) traces *Prashna Tantra* to Samarasimha and Sahl ibn Bishr, which makes it Tajika horary. *Shatpanchashika* has 56 verses in 7 chapters. KP horary uses the 1–249 table: KSK's No. 74 puts the Lagna at 14°53′20″ Cancer.

**Nadi.** Palm-leaf Nadi is a hereditary Tamil practice. Leaves are found by thumbprint and question-and-answer elimination, and none has been independently dated, so it **cannot be computed** and should be taught as cultural history ([Wikipedia: Nadi astrology](https://en.wikipedia.org/wiki/Nadi_astrology)).

Chart-based Nadi can be computed:

- **Bhrigu Nandi Nadi** links planets in the same sign, in trine (1/5/9), or in the 2nd, 12th or 7th from each other. It reads them through karakas: Jupiter is the native in a man's chart, Venus the wife, Saturn work. It times events by Jupiter and Saturn transits `MODERN/SECONDARY`.
- **Nadiamsa (D150)** has 150 parts per sign. Schools split on equal 12′ parts versus unequal parts.
- **Deva Keralam (Chandra Kala Nadi)** is available in Santhanam's 3-volume translation.

**Muhurta and marriage matching.** These come from Muhurta Chintamani (MC, Rama Daivajna) and Brihat Samhita (BS) 98 `CLASSICAL`, read through Jatakaveda's study of MC with the Pramitakshara commentary ([Jatakaveda: the eight parts](https://jatakaveda.com/library/teachers/rama-daivajna/the-eight-parts/)).

- **Panchanga** (the five daily limbs) is all arithmetic `MODERN` code ([panchang methodology](https://github.com/surendrajat/panchang/blob/main/docs/METHODOLOGY.md)):
  - tithi = floor(((Moon − Sun) mod 360)/12°) + 1
  - nakshatra = floor(sidereal Moon/13°20′) + 1
  - yoga = floor(((Sun + Moon) sidereal mod 360)/13°20′) + 1, where the ayanamsa is subtracted twice
  - karana = floor(((Moon − Sun) mod 360)/6°), mapped to eleven names
  - vara (weekday) runs from sunrise to sunrise
- **Nakshatra groups.** BS 98.6–11 sorts the nakshatras into fixed, sharp, severe, light, soft and mixed groups, each suited to different activities ([BS 98](https://www.wisdomlib.org/hinduism/book/brihat-samhita/d/doc229361.html)).
- **Inauspicious day-segments.** MC 1.37–39 gives Kulika, Kalavela, Yamaghanta and Kantaka as 1/16-day units. **Rahu Kalam does not appear in MC** ([Jatakaveda: exceptions](https://jatakaveda.com/library/teachers/rama-daivajna/exceptions-widowhood-and-the-daily-periods/)). The weekday tables for Rahu Kalam, Yamaganda and Gulika are `UNVERIFIED`.
- **Ashtakoota** (eight-factor marriage matching). MC 6.21 lists the eight kootas, worth 1 to 8 points for a total of 36: Varna, Vashya, Tara, Yoni, Graha maitri, Gana, Bhakoot and Nadi. MC 6.32–37 gives the cancellations. MC itself states **no pass mark**. "Above 18" comes from Muhurta Martanda (1571). The software tables for vashya and gana date from a 1939 Hindi commentary.
- **Kuja dosha** (the "Mars affliction"). The Pramitakshara commentary on MC 6.7 gives houses 2, 4, 7, 8 and 12. Attributing 1, 4, 7, 8 and 12 to BPHS is secondary.

**Lal Kitab.** These are five Urdu volumes published 1939–1952 and attributed to Roop Chand Joshi; the authorship is disputed. The system ignores signs and uses a fixed Aries-first chart, with permanent houses (pakka ghar) for each planet. It adds artificial planets (masnui), karmic debts (rina), a 120-row annual table and a 35-year cycle. All sources found are secondary and conflict with one another `MODERN/SECONDARY`. Teach it as twentieth-century cultural history. Its remedies are never computed or recommended.

## The mathematics behind every computable concept

This section collects every formula in the syllabus, each with a short worked example and a provenance badge. Use it as the app's "show the math" catalogue. Unless a row says otherwise, longitudes are sidereal, signs are indexed Aries = 0 and counts are inclusive.

### Circle, zodiac and nakshatra arithmetic

| Concept | Formula | Worked example | Badge |
|---|---|---|---|
| Sidereal longitude | λ_sid = (λ_trop − ayanamsa) mod 360 | Lahiri was 23°37′51″ in Santhanam's 1984 case (BPHS-S 4.25–30 notes). A tropical 70°00′ becomes 46°22′09″ = Taurus 16°22′09″ | `DERIVED` |
| Ayanamsa references | Lahiri (ICRC): the zero point had tropical longitude 23°15′00″ on 1956-03-21 0h UT. Swiss Ephemeris J2000 constants: Lahiri 23.8571°, KP 23.7602°, Raman 22.4108°; True Chitra puts Spica at 180° on every date ([Cambridge IAU](https://resolve.cambridge.org/core/journals/symposium-international-astronomical-union/article/effect-of-the-new-equinox-definition-on-the-zeropoint-of-longitude-of-the-indian-calendar/93E5CF48518F9C350FB67FFC82E27187); [SE constants](https://kerykeion.net/libephemeris/docs/reference/ayanamsha)) | Lahiri minus Raman ≈ 1.45° at J2000, which explains why Raman's printed charts differ from Lahiri charts | `MODERN` + `DERIVED` |
| Sign and degree | sign = floor(λ/30); d = λ mod 30 | λ = 47.667° → sign 1 (Taurus), d = 17.667° | `DERIVED` |
| Sign qualities | odd/even = sign mod 2; movable/fixed/dual = sign mod 3; fire/earth/air/water = sign mod 4 | Taurus (1): even, fixed, earth | `DERIVED` from BPHS-S 4.5 |
| Pada index | p = floor(λ / 3°20′), from 0 to 107 | λ = 45° → p = 13 | `DERIVED` |
| Nakshatra and pada | nakshatra = floor(p/4) + 1; pada = (p mod 4) + 1 | p = 13 → Rohini (4), pada 2 (Rohini spans 40°–53°20′; pada 2 spans 43°20′–46°40′) | `DERIVED` |
| Navamsa (D9) | D9 sign = p mod 12 | p = 13 → Taurus. With d = 15°, i = 4, and Capricorn + 4 = Taurus, the planet is vargottama | `DERIVED` from BPHS-S 6.12 |
| Vargottama test | D1 sign = D9 sign, i.e. i = 0, 4 or 8 for movable, fixed or dual signs | 15° Taurus (fixed, i = 4) is vargottama | `DERIVED` from BJ 1.14 |
| Nakshatra lord | lord = [Ke, Ve, Su, Mo, Ma, Ra, Ju, Sa, Me][(nakshatra − 1) mod 9] | Rohini (4) → Moon | `DERIVED` from BPHS 46.12–14 |
| Gandanta junctions | The water-sign ends at 120°, 240° and 360° each coincide with a nakshatra boundary and a navamsa-cycle boundary, because 120/13.333 = 9 | 0° Leo = Magha (Ketu) begins | `DERIVED` + Saravali 3.20–21 |
| Abhijit span | 276°40′ to 276°40′ + 13°20′/15 = 280°53′20″ | — | `DERIVED` from BPHS-S Vol. 2 note |
| Upagrahas | Dhuma = Sun + 133°20′; Vyatipata = 360 − Dhuma; Parivesha = Vyatipata + 180; Indrachapa = 360 − Parivesha; Upaketu = Indrachapa + 16°40′; check: Upaketu + 30° = Sun | Sun 10° → Dhuma 143°20′, Vyatipata 216°40′, Parivesha 36°40′, Indrachapa 323°20′, Upaketu 340°; 340 + 30 = 370 ≡ 10° ✓ | `CLASSICAL` (BPHS-S 3) + `DERIVED` |
| House from house | nth from h = ((h − 1) + (n − 1)) mod 12 + 1 | 9th from 9th = 5th | `DERIVED` from PD 15.20 |

### Divisional charts and strength

| Concept | Formula | Worked example | Badge |
|---|---|---|---|
| General varga | (start(s) + floor(d·N/30)) mod 12; start rules in the Level 3 table | Taurus 17°40′, D24: Cancer + 14 = Virgo | `DERIVED` from BPHS-S 6 |
| D2 special case | Odd sign: d < 15 → Leo, else Cancer; even sign reversed | Taurus 17°40′ → Leo | `CLASSICAL` 6.5–6 |
| D30 special case | Odd sign bands 0–5 Mars (Aries), 5–10 Saturn (Aquarius), 10–18 Jupiter (Sagittarius), 18–25 Mercury (Gemini), 25–30 Venus (Libra). Even sign bands 0–5 Venus (Taurus), 5–12 Mercury (Virgo), 12–20 Jupiter (Pisces), 20–25 Saturn (Capricorn), 25–30 Mars (Scorpio) | Taurus 17°40′ → Pisces | `CLASSICAL` 6.27–28; sign convention `DERIVED` |
| D60 | Santhanam: floor(2d) mod 12, +1, counted from the planet's own sign; alternative reading: counted from Aries | Venus Capricorn 13°25′: 26 mod 12 = 2, +1 = 3, so the 3rd sign from Capricorn = Pisces (from Aries: Gemini) | `CLASSICAL` + dispute |
| Birth-time tolerance | Average minutes a varga lagna stays in one sign ≈ 120/N | D9 ≈ 13.3 min, D10 12, D24 5, D60 2 | `DERIVED`; PVR's figures agree |
| Vimshopaka | Σ weight × vishwa / 20 | A planet in its own sign in all six Shadvarga charts scores (6+2+4+5+2+1) × 20/20 = 20 | `CLASSICAL` 7.17–27 |
| Effect by dignity | Full, ¾, ½, ¼, ⅛, 0 for exaltation, moolatrikona, own, friend, neutral, enemy/debilitation | — | `CLASSICAL` 3.59–60 |
| Uchcha bala | (λ − deep debilitation, ≤180) / 3 | Sun at 342°15′: (342.25 − 190)/3 = 50.75 | `CLASSICAL` 27.1 |
| Naisargika bala | 60 × k/7, k = 7 (Sun) down to 1 (Saturn) | Moon: 60 × 6/7 = 51.43 | `CLASSICAL` 27.14 |
| Paksha bala | Benefics: (Moon − Sun, ≤180)/3; malefics: 60 minus that; the Moon's value doubled | Moon − Sun = 90° → benefics 30, malefics 30 | `CLASSICAL` 27.10–11 |
| Shadbala minimums | 6.5, 6, 5, 7, 6.5, 5.5, 5 rupas for Sun to Saturn (×60 gives virupas) | Mercury needs 420 virupas | `CLASSICAL` 27.32–33 |
| Ishta phala | [10(CR − 1) + 10(UR − 1)]/2; Kashta = 60 − Ishta | CR = UR = 4 → 30 | `CLASSICAL` 28.6 |
| Drishti virupa | Piecewise curve in Level 3, plus Mars +15, Jupiter +30, Saturn +45 in their bands | θ = 100° → 40 (Mars 55) | `CLASSICAL` 26.6–8 + Santhanam |
| Baladi state | Odd sign: floor(d/6) → Bala, Kumara, Yuva, Vriddha, Mrita; even sign reversed | 23° Cancer (even) → Kumara, ½ result (PVR) | `CLASSICAL` 45.3–4 |
| Sayanadi state | [(s × p × n) + (a + g + r)] mod 12, with 0 = 12 (Nidra) | Santhanam: 51 mod 12 = 3 = Netrapani | `CLASSICAL` 45.30–37 (Santhanam's rendering) |
| Combustion test | Planet–Sun distance < orb: Jupiter 11, Saturn 15 (Santhanam 16), Mars 17, Venus 8 or 10, Mercury 12 or 14, Moon 12 (Santhanam) | Venus 9° from the Sun → combust by the 10° orb, not by the 8° orb | `CLASSICAL` SS 9.6–9 |
| Graha yuddha | Two of Mars to Saturn within 1° → war; BPHS adds the Shadbala difference to the winner | — | `CLASSICAL` SS 7; BPHS 27.20 |
| Parivartana counts | C(12,2) = 66; Dainya = 66 − C(9,2) = 30; Khala = C(9,2) − C(8,2) = 8; Maha = C(8,2) = 28 | 30 + 8 + 28 = 66 ✓ | `DERIVED` from PD 6.32–34 |

### Ashtakavarga

| Concept | Formula | Worked example | Badge |
|---|---|---|---|
| BAV | BAV[planet][sign] = Σ over 8 references of contrib[planet][ref][(sign − ref_sign) mod 12 + 1] | Saturn's BAV in Scorpio with natal Mercury in Aries: Scorpio is the 8th from Aries, which is one of Mercury's contributing houses for Saturn (6, 8, 9, 10, 11, 12), so Mercury adds 1 | `DERIVED` from BPHS-S 66 |
| SAV | Σ of the 7 BAVs per sign; the 12 signs total 337 | Vajpayee's rasi SAV: 29+22+27+29+28+38+29+26+23+34+28+24 = 337 ✓ | `DERIVED` |
| Kakshya | lord = [Sa, Ju, Ma, Su, Ve, Me, Mo, Lagna][floor(d/3.75)] | Saturn at 20° Scorpio → index 5 → Mercury's kakshya. Mercury contributes there (row above), so the strip carries a rekha | `CLASSICAL` PD 23.18–19 + `DERIVED` |
| SAV thresholds | BPHS 72: >30 good, 25–30 medium, <25 bad. PD 23.20: >28 good | 28 ≈ 337/12 | `CLASSICAL` (two presets) |
| BAV transit reading | 6–7 points excellent, 0–1 very poor | — | `MODERN: PVR` |

### Time, dashas and annual charts

| Concept | Formula | Worked example | Badge |
|---|---|---|---|
| Vimshottari balance (BPHS) | MD years × (bhabhog − bhayat)/bhabhog, using the Moon's time in its nakshatra | Needs the Moon's nakshatra entry and exit times from the ephemeris | `CLASSICAL` 46.16 |
| Vimshottari balance (arc) | MD years × (13°20′ − elapsed arc)/13°20′ | Moon at 15° Taurus → 6.25 years | `MODERN` software practice |
| AD and PD | AD = MD × AD-lord years / 120; PD = AD × PD-lord years / 120 | Moon–Jupiter AD = 16 months; Jupiter PD within it = 2.133 months | `CLASSICAL` 51.1 |
| Year length | 365.25 (Julian), 365.2564 (sidereal) or 360 (savana) days | 6.25 years = 2282.81, 2282.85 or 2250 days | `MODERN` (setting) |
| Yogini start | (birth nakshatra + 3) mod 8; 0 → Sankata | Ardra (6) → 9 mod 8 = 1 → Mangala (Moon, 1 year) | `CLASSICAL` 46.195–199 |
| Chara dasha years | Count from the dasha sign to its lord's sign (forward for odd-footed signs, backward for even-footed). BPHS: ±1 for an exalted or debilitated lord. PVR: subtract 1, so a lord in its own sign gives 12 years | PVR D7: Leo with its lord in Leo → 12 years | `CLASSICAL` 46.158–167 / `MODERN: PVR` |
| Rasi dasha sub-periods | AD = dasha years / 12 (BPHS 51.5) | A 12-year dasha gives 1-year ADs | `CLASSICAL` |
| Sudarshana dasha | house = (completed years mod 12) + 1; ADs are monthly signs counted from the dasha sign; PDs ≈ 2.5 days | 30 completed years → 7th house. With Lagna Pisces, Moon Aquarius, Sun Cancer: Virgo, Leo and Capricorn | `CLASSICAL` + `DERIVED` |
| Vimshottari error from birth-time error | ≈ (n × m)/4 days | Venus birth dasha (20 years) with a 2-minute error → 10 days | `MODERN: PVR` |
| Special lagnas | Sun at sunrise + k × minutes since sunrise; k = 0.25 (BL), 0.5 (HL), 1.25 (GL) | 766 minutes, Sun at 294°17′: HL = 294°17′ + 383° = 677°17′ → 317°17′ = 17°17′ Aquarius ✓ | `CLASSICAL` 5.2–8 + `DERIVED` |
| Pranapada | Sun + (vighatis/15) × 30° + {0, 240°, 120°} for a movable, fixed or dual Sun | Sun at 15° Gemini, 985 vighatis: 75 + 120 + 170 = 365 → Aries 5° | `CLASSICAL` 3.71–74 |
| Lagna motion | ≈ 1° per 4 minutes on average; the true rate varies by sign and latitude | — | `MODERN: PVR` + `DERIVED` |
| Tajika year | Solar return; year constant 365.25875 days | — | `CLASSICAL` (Hayanaratna) |
| Muntha | (natal Lagna sign + completed years) mod 12 | Leo Lagna, 30 years: 4 + 30 = 34 mod 12 = 10 → Aquarius | `CLASSICAL` |
| Punya saham | Day: Asc + Moon − Sun; night: Asc + Sun − Moon; +30° if the Asc is not between them (disputed) | Day chart: Asc 100°, Moon 200°, Sun 50° → 250°. The Asc lies between the Sun and Moon, so no correction | `CLASSICAL` (Samjnatantra 3.5) |
| Itthasala strength | (orb of the faster planet − separation)/orb × 20 | Mars 16°, Sun 2°, Sun's orb 15 → (15 − 14)/15 × 20 = 1;20 | `CLASSICAL` (Gansten 3.3) |

### Panchanga, matching and KP

| Concept | Formula | Worked example | Badge |
|---|---|---|---|
| Tithi | floor(((Moon − Sun) mod 360)/12) + 1; 1–15 Shukla, 16–30 Krishna | Moon 100°, Sun 40° → 60/12 = 5 → tithi 6 (Shukla Shashthi) | `MODERN` code |
| Karana | k = floor(elongation/6): k = 0 Kimstughna; k = 1–56 cycles Bava, Balava, Kaulava, Taitila, Gara, Vanija, Vishti; 57–59 Shakuni, Chatushpada, Naga | Elongation 60° → k = 10 → (10 − 1) mod 7 = 2 → Kaulava | `DERIVED` |
| Vishti (Bhadra) | k ∈ {7, 14, …, 56} | Shukla 4th (second half), 8th (first half), and so on | `DERIVED` |
| Yoga | floor(((Sun + Moon) sidereal mod 360)/13°20′) + 1 | Sidereal Sun + Moon = 140° → 10.5 → yoga 11 | `MODERN` code (yoga names `UNVERIFIED`) |
| Nakshatra of the day | floor(sidereal Moon/13°20′) + 1 | Moon 100° → 8 (Pushya) | `MODERN` code |
| Tara count | Count inclusively from the birth star A to the target star B: n = ((B − A) mod 27) + 1, then r = n mod 9 (0 = 9th tara, Parama Mitra); r = 3, 5, 7 are Vipat, Pratyak, Vadha | Ashwini (1) to Krittika (3) → 3 = Vipat | `DERIVED` from MC 6.24 |
| Tara koota | 3 if neither direction is bad, 1½ if one is | — | `CLASSICAL` (MC 6.24 via Jatakaveda) |
| Bhakoot | d = ((sign_B − sign_A) mod 12) + 1; bad pairs 2/12, 5/9, 6/8; good 7, bad 0, bad but cancelled 4 | Aries–Scorpio: d = 8 → 6/8, bad. Same lord (Mars) with different nadis cancels it (MC 6.32) → 4 | `DERIVED` + `CLASSICAL` |
| Nadi | nadi = [Adi, Madhya, Antya, Antya, Madhya, Adi][(nakshatra − 1) mod 6]; same nadi 0, different 8 | Ashwini → Adi; Bharani → Madhya | `DERIVED` (table `UNVERIFIED`) |
| Graha maitri | 5 / 4 / 3 / 2 / 1 / 0 by the natural friendship of the two Moon-sign lords | Moon signs Leo and Cancer: Sun and Moon are mutual friends → 5 | `CLASSICAL` MC 6.27–28 |
| Gana (MC scoring) | Same gana 6; Deva–Manushya 4; others 0 | — | `CLASSICAL` (software uses an asymmetric 1939 table) |
| Ashtakoota total | Varna 1 + Vashya 2 + Tara 3 + Yoni 4 + Maitri 5 + Gana 6 + Bhakoot 7 + Nadi 8 = 36 | — | `CLASSICAL` MC 6.21 |
| KP sub span | 13°20′ × Y/120 = Y × 400″ | Moon at 45° → 5°00′ into Rohini = 18,000″. Moon sub ends at 4,000″, Mars at 6,800″, Rahu at 14,000″, Jupiter at 20,400″ → Jupiter sub. Chain: Venus (sign), Moon (star), Jupiter (sub) | `DERIVED` from KP Reader III |
| Chara karakas | Rank by degree within sign; Rahu = 30° − degree; seven or eight karakas | Su 12°, Mo 25°, Ma 3°, Me 18°, Ju 27°, Ve 8°, Sa 21°, Ra 10° (counts as 20°). Seven: AK Ju, AmK Mo, BK Sa, MK Me, PK Su, GK Ve, DK Ma. Eight: AK Ju, AmK Mo, BK Sa, MK Ra, PiK Me, PK Su, GK Ve, DK Ma | `CLASSICAL` (BSR 1.1.11–18; BPHS via PVR) + `DERIVED` |
| Vimshottari sub-period check | Σ AD = MD; Σ PD = AD | Unit test | `DERIVED` |

## Worked examples for Ashtakavarga transits and Sudarshana

These three walk-throughs show the "present facts, do not merge them" style the app should follow.

**Constructed kakshya transit** `DERIVED` from Phaladeepika 23 and PVR. Natal Mercury is in Aries and transiting Saturn is at 20° Scorpio.

1. **Find the kakshya.** 20° falls in 18°45′–22°30′, which is Mercury's kakshya (PD 23.19).
2. **Check the kakshya lord's contribution.** In Saturn's BAV, Mercury contributes in the 6th, 8th, 9th, 10th, 11th and 12th houses from itself. Scorpio is the 8th from Aries, so this kakshya **carries a rekha**. Had natal Mercury been in Taurus, Scorpio would be the 7th from it and the strip would be empty.
3. **Count Saturn's BAV total in Scorpio.** The range is 0 to 8; PVR treats 6–7 as excellent and 0–1 as very poor.
4. **Count Scorpio's SAV total.** Read it against both the BPHS-72 and PD-23 thresholds.
5. **Show all four facts side by side.** Do not combine them into one verdict.

**PVR's Indira Gandhi kakshya case (Ex. 110, pp. 335–337)** `MODERN: PVR`. At her assassination on 31 Oct 1984, the transiting Sun was at 14°24′ Libra, inside its own (Sun) kakshya. "Sun is benefic in Li only with respect to lagna, Moon, Mercury, Jupiter and Saturn", so the Sun's kakshya there has no rekha. PVR counts 5 of the 7 planets, including the Vimshottari dasha lord Saturn, in kakshyas without rekhas. He also warns that the technique is only for fine-tuning ([PVR textbook](https://www.vedicastrologer.org/articles/vedic_astro_textbook.pdf)).

**PVR's Vajpayee D10 SAV case (Ex. 108, 19 March 1998)** `MODERN: PVR`. The D10 SAV row reads Ar 23, Ta 26, Ge 33, Cn 20, Le 28, Vi 33, Li 26, Sc 35, Sg 28, Cp 31, Aq 24, Pi 30, which sums to 337. Six of the seven transiting planets sat in strong SAV signs on the day he became Prime Minister. The exception was Jupiter, the dasha lord, in Aquarius: SAV 24 but BAV 7.

**Sudarshana, worked** `DERIVED` from BPHS ch. 74 and PVR §31.3. Use Lagna Pisces, Moon Aquarius, Sun Cancer.

- **The three rings.** The 10th house is Sagittarius from the Lagna, Scorpio from the Moon and Aries from the Sun. Judge each sign by its occupants, aspects and lord (vv. 10–14).
- **Dasha for a given age.** At 30 completed years the 31st year runs, and 31 → the 7th house: Virgo, Leo and Capricorn.
- **Antardasha.** The 4th solar month is the 4th sign from Virgo, which is Sagittarius.
- **Pratyantardasha.** The 3rd pratyantardasha inside it is Aquarius, at about 2.5 days each. That length matches PVR's "sixty-hour" Tajika charts and the "two-and-a-half-day" phrase in v.22. The match is an inference.
- **Cross-check.** Set each ring against Ashtakavarga, where "the stronger" governs (vv. 27–28).

## A verse-backed checklist before any reading

Two classical chapters supply a complete pre-judgement checklist: Phaladeepika 15 ("Method of studying the effects of the Bhavas") and BPHS 11 ("Judgement of Bhavas"). Every item below is a yes/no flag the app can compute and link to its verse `CLASSICAL` ([PD 15](https://www.wisdomlib.org/hinduism/book/phaladeepika-by-mantreswara-text-and-translation/d/doc1621587.html); [BPHS-e](https://archive.org/stream/ParasharaHoraSastra/BrihatParasharaHoraSastraVedicAstrologyEbook_djvu.txt)). The student does the weighing; the app only shows the flags.

| Step | Question | Source |
|---|---|---|
| 0 | Is the birth time reliable enough for the vargas and special lagnas you intend to use? Check the minutes to the next varga boundary. | PVR Ch. 32 `MODERN`; 120/N rule `DERIVED` |
| 1 | Which benefics, malefics or the house's own lord occupy or aspect the house? Are any of them debilitated, combust or in an enemy sign? | PD 15.1 |
| 2 | What sits in the trines and in the 2nd, 4th, 7th and 10th from the house? | PD 15.2 |
| 3 | Is the house lord in the 8th, combust, debilitated or in an enemy sign without benefic support? | PD 15.3 |
| 4 | Are there malefics in the 6th, 8th or 12th from the house? | PD 15.4 |
| 5 | Is the house lord in a dusthana (6th, 8th, 12th), or does a dusthana lord occupy the house? PD lists 6/8/12; BPHS 11.14–16 adds the 3rd and 11th. Show both lists; do not merge them. | PD 15.5; BPHS 11.14–16 |
| 6 | Does the house lord aspect its own house? Has it lost a planetary war? What is its avastha (youthful or awake versus old, dead or asleep)? | BPHS 11.14–16 |
| 7 | Are the house, its lord and its karaka all weak and hemmed in by malefics? Are all three strong? | PD 15.6, 15.25 |
| 8 | Do the karaka checks apply? These are karaka strength, counting from the karaka's sign, and "karako bhava nashaya" (modern label) | PD 15.15–17, 15.21, 15.26 |
| 9 | Is a key planet at a bhava sandhi (zero effect) or a bhava madhya (full effect)? | PD 15.13–14 |
| 10 | Taking the house as the lagna (bhavat bhavam), what do its own houses show? | PD 15.20 |
| 11 | Repeat the reading from the Moon and the Sun where the texts call for it. For the 9th, the 10th and the 7th, note which of the Lagna and the Moon you judge stronger, and on what criterion. Run Sudarshana if the Sun and Moon fall away from the Lagna. | BPHS 7.39–43; 12.11; ch. 74 vv.18–20; Saravali 32.2, 33.2, 33.65, 34.46 |
| 12 | Which planets connect to the house's lords, and by which of the five relationships: exchange, conjunction, mutual aspect, mutual kendra or mutual trikona? | PD 15.30 |
| 13 | Which yogas involve these lords, and which cancellations or obstructions apply? | BPHS 34–42; PD 6–7; Saravali 39 |
| 14 | Which divisional chart rules this matter, and what is the lord's dignity there? | BPHS 7.1–8; PD III.3 |
| 15 | Which dasha and antardasha lords connect to the house, and where is the AD lord counted from the MD lord? | BPHS 47, 52–60 |
| 16 | What does transit from the Moon show, after vedha, dignity and bindu overrides? | PD 26; PD 23 |
| 17 | Record what the student concluded and why. Later, compare that conclusion with the known event (see past-event testing in the app spec). | App practice |

## Where the texts disagree, and what the app does about each

Every row below is a real conflict found in the notes. Each becomes a named setting, a side-by-side view or a visible warning, so the app never makes the choice silently. The default given is a teaching default only; the student can change any of them.

| # | Topic | Position A | Position B (and others) | App treatment (default) |
|---|---|---|---|---|
| 1 | Kalapurusha, 3rd/6th/7th signs | BPHS 4.4: arms, hip, below the navel | BJ 1.4: breast, navel, abdomen; PD 1.4: breast, hip, groins | Side-by-side body map |
| 2 | Elements of the Sun and Moon | BPHS 3.20: none assigned | Popular tables: Sun fire, Moon water `UNVERIFIED` | Show "not assigned" |
| 3 | Waning Moon with a benefic | BPHS 3.11: waning Moon is malefic | Santhanam's note: turns benefic with benefic association | Toggle; default to the verse |
| 4 | Node exaltation | Disputed | — | Hidden by default |
| 5 | Gulika and Mandi | Santhanam: one and the same, computed at the start of Saturn's portion | Middle or end of the portion; separate points | Setting: start, middle or end |
| 6 | Rahu/Ketu graha drishti | BPHS: no verse | 5/7/9 modern; 7th only; Santhanam infers "has aspects" | 7th only shown, labelled; 5/9 behind a "modern" toggle |
| 7 | Reading of Jaimini sutra 1.1.3 | BSR | Rath | Note on the rashi-drishti panel |
| 8 | PyJHora aspect table | BPHS 26: every planet aspects the 7th fully | PyJHora's Mars row shows 0.25 on the 7th; Rahu/Ketu set to 1 everywhere | Test-oracle exception list |
| 9 | Combustion orbs | SS 9.6–9: Saturn 15°, no Moon value | Santhanam: Saturn 16°, Moon 12°; PyJHora swaps Jupiter and Venus | Setting: SS or Santhanam |
| 10 | Retrograde planets | PD 7.3 and Saravali 5.14/5.39 differ in effect | "Retrograde = exalted" `UNVERIFIED` | Show both verses; unverified rule hidden |
| 11 | House system | Whole sign (PVR) | Sripati/chalit (Santhanam; PD 15.13–14; BPHS bhava bala uses cusps); Placidus (KP) | Whole sign, with a chalit overlay toggle |
| 12 | Gandanta definition | Ends of water signs (Saravali 3.20–21; BJ) | JP: ghatis at nakshatra junctions; PD 1.4 "others": end of every sign; extent ±48′ `UNVERIFIED` | Setting plus a warning |
| 13 | Functional nature per Lagna | BPHS 34.19–44 | PVR Table 30 (six cells differ) | Two columns |
| 14 | Effect of kendra lordship | BPHS 34.2: cancels natural nature | Modern "functional malefic" reading | Explanation text |
| 15 | Gajakesari | BPHS 36.3–4: strict conditions | PD 6.14, 6.16: Moon in a kendra from Jupiter; PVR variant | Separate yoga IDs |
| 16 | Kemadruma | BPHS 37.11–13: conjunction is part of the definition | PD 6.5: conjunction cancels it; kendras counted from Lagna or Moon; Saravali 13.2 adds aspect | Variant selector |
| 17 | Adhi yoga | From the Moon (BPHS 37.5) | Also from the Lagna (PD 6.42–43); one or all three houses `UNVERIFIED` | Variant selector |
| 18 | Mahapurusha reference point | PD 6.4: Lagna or Moon | PVR: Lagna only | Variant selector |
| 19 | Neecha bhanga | PD 7.26–30, 7.3 | Extra variants `UNVERIFIED`; not found in BPHS-S Vol. 1 | Classical rules only |
| 20 | Viparita | PD and PVR: lord may be in its own dusthana | Uttara Kalamrita (secondary): a different dusthana | Setting |
| 21 | Lakshmi, Parvata, Kahala, Chamara | BPHS 36 | PD 6 (different rules under the same names) | Separate yoga IDs |
| 22 | Shakata | PD 6.14/6.17: Moon in 6/8/12 from Jupiter | Nabhasa Sakata: all planets in the 1st and 7th | Separate yoga IDs |
| 23 | Amala benefic policy | Exclusively a benefic in the 10th | Whether a waxing Moon or Mercury counts | Setting |
| 24 | Sunapha permutation counts | Saravali 13.3: 30/30/180 | BJ 13.4 | Note |
| 25 | D2 hora | BPHS: Leo and Cancer only | Parivritti, Kashinatha, Raman, Somanatha (software names) | Scheme selector |
| 26 | D3 drekkana | BPHS: 1st, 5th, 9th | Jagannatha, parivritti, Somanatha | Scheme selector |
| 27 | D24 | BPHS: odd from Leo, even from Cancer | PyJHora default: all from Leo | BPHS default |
| 28 | D60 count origin | From the sign (Santhanam's example) | From Aries (verse read alone) | Setting; show both |
| 29 | General varga formula | BPHS sign-type rules | Saravali 3.18 read literally = parivritti | Note |
| 30 | Even-sign variants in D7/D10/D12/D16/D20 | BPHS forward counting | Reversed counting in software | Scheme selector |
| 31 | Saptavarga Vimshopaka weights | Reading (a) | Reading (b) (PyJHora) | Setting; show both |
| 32 | How many vargas | BJ 6; Saravali 7 | PD 10; BPHS 16 | Set selector |
| 33 | Ojayugma value | Verse: 15 | Santhanam's note: "35" (OCR) | 15 |
| 34 | Ishta phala | Ch. 28 rasmi formula | √(Uchcha × Cheshta) `UNVERIFIED` | Classical formula; other labelled |
| 35 | Bhava bala minimum | No verse | PyJHora 7.0 rupas | No threshold shown |
| 36 | BAV cells | Parashara | Varahamihira (3 cells) | Setting |
| 37 | Rekha versus bindu | Santhanam: rekha = benefic | Modern: bindu = benefic | Show "benefic point" with a naming note |
| 38 | SAV thresholds | BPHS 72: 25/30 | PD 23.20: 28; PD 24.37 (Horasara): 30/25 | Two presets |
| 39 | Ekadhipatya shodhana | Rules 1–4 (BPHS 68) | Further sub-rules truncated; PVR notes "controversies" | Show steps; warn |
| 40 | Transit by own BAV | PD 23.11: 0–8 scale | ">4 bindus" rule `UNVERIFIED` | Show the count only |
| 41 | Deeptadi list | BPHS: 8 named ("nine") | PVR: 9 with Duhkhita; PD 3.18–19: 10 | Source tabs |
| 42 | Lajjitadi conditions | BPHS: "or"; Trushita needs a malefic aspect | PVR: "and"; Trushita needs an enemy's aspect | Setting |
| 43 | Pranapada test | BPHS 3.71–74: 2/4/5/9/10/11 from the Lagna | "Trine or 7th" `UNVERIFIED` | Classical rule |
| 44 | Mrityu bhaga | PD 13.10 | PD 13.11; JP 1.57 | Three tables |
| 45 | Vimshottari balance | Time-based (BPHS 46.16) | Arc-based (software) | Setting; show both |
| 46 | Dasha year length | 365.25 | 365.2564; 360 | Setting |
| 47 | Ashtottari condition | Translation: Rahu not in a kendra/trikona from the Lagna lord | PVR: Rahu in a kendra/trikona; Mansagari: by paksha | Show the condition text; never auto-select |
| 48 | Chara dasha rules | BPHS: Lagna start, ±1 for exaltation/debilitation, dual > fixed > movable | PVR 2014: strongest of Lagna/Moon/Sun, subtract 1, no ±1, movable > fixed > dual; "K.N. Rao" JHora option: no ±1 | Three presets |
| 49 | Chara AD order and second cycle | BPHS 51.5–12 | K.N. Rao's rules `UNVERIFIED` | BPHS |
| 50 | Narayana dasha | Not found in BPHS | Rath/PVR school | Labelled modern |
| 51 | Rahu/Ketu transit table | PD 26.2 OCR: as the Sun | Modern tables: as Saturn | Show both; warn |
| 52 | Saturn transit names | PD 26.22–23 effects | "Sade Sati" and similar names `UNVERIFIED` | Names labelled modern |
| 53 | Sudarshana v.20 | "(planets)" in one house → Lagna | Reference points sharing a sign → Lagna | Show both readings |
| 54 | Sudarshana dasha start | BPHS: Lagna-based rings | PVR: strongest of three, an "approximation" | Setting |
| 55 | Chara karakas | Jaimini 7 (no Pitri) | BPHS 7 or 8 with Pitri; PVR: 8 only on a tie; Rath: 8 for humans; JHora default 8 | Setting |
| 56 | Arudha exception | BSR: no exception | Sastri: not own house or 7th; modern 1st/7th → 10th; K.N. Rao ignores | Setting |
| 57 | Jaimini sign-strength order | BPHS chara: dual > fixed > movable | PVR: reverse | Setting |
| 58 | KP ayanamsa | KSK table | Lahiri (about 6′ apart); "KP New" | Setting; show the sub-boundary distance |
| 59 | KP ruling planets | Five (Reader VI) | Adding Lagna/Moon sub-lords `UNVERIFIED` | Five |
| 60 | Ashtakoota scoring | MC/Pramitakshara: gana 6/4/0, symmetric | 1939 asymmetric tables in software | Two columns |
| 61 | Ashtakoota threshold | MC: none | Muhurta Martanda: >18; modern bands unsourced | No pass/fail shown |
| 62 | Fixed karana order | Most sources | arXiv "Calendars of India" (unconfirmed): Naga before Chatushpada | Setting |
| 63 | Kuja dosha houses | Pramitakshara on MC 6.7: 2/4/7/8/12 | Attributed to BPHS: 1/4/7/8/12 (secondary); 6-house union (inference) | Show source sets |
| 64 | Rahu Kalam | Not in MC | Common South Indian tables `UNVERIFIED` | Labelled regional |
| 65 | Tajika aspect strengths | Samarasimha | Vamana/Haribhatta; Balabhadra departs from Nilakantha | Setting |
| 66 | Punya saham +30° | Samarasimha, Tejahsimha, Vamana, Balabhadra | Haribhatta, Keshava, Ganesha omit it; Vishvanatha rejects it | Setting |
| 67 | Lord of the year when none aspects | Yadava: Muntha lord | Tuka: year-Lagna lord; Ganesha: natal aspect rule; PyJHora's own logic | Setting |
| 68 | Tajika year start | Sidereal return (365.25875) | PVR: tropical return | Setting |
| 69 | Muntha | Sign only | Tajikasara 126: with degrees | Setting |
| 70 | Harsha bala | Venus's house of joy = 5th; points 5, 4 or 1 | PyJHora: Venus = 12th | Classical; oracle exception |
| 71 | Triplicity rulers | Table (a): Manittha/Tejahsimha | Table (b): Tajikamuktavali-tippani | Setting |
| 72 | Nadiamsa | Equal 12′ parts | Unequal parts | Setting |
| 73 | Prasna Marga author | Narayanan Nambutiri | "Harihara" | Note |
| 74 | Ayanamsa | Lahiri (ICRC 1956 definition) | True Chitra (Spica at 180°); KP; Raman; the "Lahiri = Spica" claim disputed | Selector; Lahiri default |
| 75 | Bhavat bhavam label | Method: PD 15.20 | Term and Uttara Kalamrita attribution `UNVERIFIED` | Cite PD |
| 76 | Lagna versus Moon | BPHS 12.11, 7.40–41 and Sudarshana vv.18–20: Lagna default, Moon "also"; PD 26.1: Moon primary for transits | Saravali 32.2, 33.2, 33.65, 34.46, 41.3–5, 46.5, 51.1: the stronger of the two, topic by topic; Saravali 23.88: Moon-sign results need a strong Moon, sign and lord; no text gives a procedure for judging "stronger" | Show both readings side by side, with the Saravali rule applied only to its own topics. Any strength comparison is labelled `DERIVED` |
| 77 | Laghu Parashari text | 42 verses (Sareen) | Jataka Chandrika about 80 verses (Venkatesa) | Note |
| 78 | Tara scheme | 27-star nine-tara cycle | PD 26: 28-star count (Vainasika = 23rd) | Both |
| 79 | Kakshya listing | PD 23.18 lists the lords from the end | PD 23.19 "first is Saturn" | Single derived order, noted |
| 80 | Chart data | Ramakrishna 18 Feb 6:23 (Raman) / 6:04 (Bardhan) | 17 Feb 5:15 (astrotheme); Vivekananda a.m./p.m.; Gandhi rated C or A | Example-chart warnings |
| 81 | BPHS chapter numbers | Santhanam (e.g. avasthas Ch. 45, karakas 32, Sudarshana 74) | wisdomlib 47 / 34 / 76; G.C. Sharma edition differs | Edition-tagged citations |

## Functional specification for a chart-reading learning app that never predicts

### Product rule: the app shows the reasoning and the student draws the conclusion

The app is a calculator and a library of reasoning chains. It must never produce a sentence of the form "you will…", a score that stands in for a verdict, or a pass/fail label. Every computed fact carries three things: the formula that produced it, its provenance badge, and the verse or author it rests on. Every rule card is phrased as a chain. For example: "Saturn owns your 9th and 10th from a Taurus Lagna → it owns a trikona and a kendra → BPHS 34.13 calls such a planet a yogakaraka → BPHS 34.23–24 names Saturn for Taurus → now check: dignity, combustion, avastha, aspects from functional malefics, the varga dignity (BPHS 36.38–39), and Saravali 39's obstructions." The student then writes their own reading in a notes field.

### Core feature: enter any birth chart and watch every calculation step

The student can enter any date, time and place. The app builds an accurate kundli (birth chart) as an expandable **calculation pipeline**. Each step shows its formula, its inputs, its intermediate values and its source, and any step can be opened to its rule card.

| Step | What is computed | Shown to the student | Source and notes |
|---|---|---|---|
| 1. Input → universal time | Date, time and place go to latitude and longitude, via an offline place list or manual entry. The time zone and any DST then convert local time to UT. | Raw input, chosen place coordinates, time-zone offset, DST flag, resulting UT | Engineering step. The research notes contain no time-zone source, so the app should state which time-zone database it uses. Historical Indian charts were often recorded in local mean time (e.g. Nehru 23:36 LMT), so the app must accept LMT input |
| 2. Julian Day (and ΔT/TT if needed) | A continuous day count for the ephemeris | JD (UT), ΔT and JD (TT) where the library uses them | Not documented in the notes. Take the formula and ΔT model from the chosen library's documentation and display them; listed as an open gap |
| 3. Tropical longitudes | Sun to Saturn from the ephemeris | Each longitude, its speed, and a retrograde flag (negative speed) | astronomy-engine (MIT) is accurate to ±1′ against NOVAS/JPL Horizons and is about 116 KB. It **has no lunar-node or ayanamsa function**, so mean and true node need their own formula, taken from a documented source and labelled; the notes give none. Swiss Ephemeris (DE441-based) is the AGPL alternative ([astronomy-engine](https://github.com/cosinekitty/astronomy); [SE](https://www.astro.com/swisseph/swephinfo_e.htm)) |
| 4. Ayanamsa → sidereal | λ_sid = λ_trop − ayanamsa | Selected ayanamsa, its value for the date, each sidereal longitude | Options: Lahiri (ICRC: 23°15′00″ on 1956-03-21; J2000 23.8571°, drifting about 50.29″ a year), True Chitra (Spica at 180°), KP (23.7602° at J2000; KSK's table 1950 = 23°04′ + 50.2388″ a year), Raman (22.4108°) ([SE constants](https://kerykeion.net/libephemeris/docs/reference/ayanamsha); [panchang methodology](https://github.com/surendrajat/panchang/blob/main/docs/METHODOLOGY.md)) |
| 5. Ascendant and MC | Local sidereal time and obliquity of the ecliptic, then the rising degree (Lagna) and the meridian (MC) | LST, obliquity, latitude, Lagna, MC; also the Lagna's actual rate in minutes per degree for this birth | Spherical-astronomy step not documented in the notes. Show the library's formula and values. PVR's rule of thumb is 1° per 4 minutes, but he warns the motion is not uniform |
| 6. Houses | Whole-sign houses (default); Sripati bhava madhya and sandhi; Placidus for KP | Each house's sign; chalit madhyas and sandhis; each planet's rule-of-three weight (PD 15.14) | Sripati trisection is `DERIVED` from a secondary description; Placidus follows KP Reader I |
| 7. Placement layers | Sign, degree, nakshatra, pada, navamsa and all sixteen vargas; dignity; combustion; war; avasthas | Every formula from the mathematics section with its values, e.g. "p = floor(45/3.333) = 13 → Rohini 2 → D9 Taurus" | BPHS 3, 6, 26, 27, 45; SS 7, 9 |
| 8. Derived tools | Dashas, panchanga, Ashtakavarga, Shadbala, karakas, yogas, special lagnas, Sudarshana, Tajika | Each with its formula, settings and source link | As cited throughout this report |

The pipeline has four further requirements.

**Validation.** A built-in test page recomputes published check values and shows pass or fail with the difference:

- Vajpayee's rasi SAV row (sums to 337);
- Cosby's Jupiter at 29°49′ Sagittarius (birth data printed in PVR's text);
- Jayalalithaa's Sree Lagna at 22°22′ Sagittarius;
- Indira Gandhi's transit Sun at 14°24′ Libra on 31 Oct 1984;
- Bill Gates's Narayana dasha (Gemini Oct 1955–59, Aquarius 1959–64);
- Rajiv Gandhi's Niryana Shoola dasha (Aries Aug 1985–92);
- Santhanam's special-lagna, Pranapada and Sayanadi examples;
- KP rows No. 48, 74 and 249.

PyJHora runs as an offline oracle, with its known deviations whitelisted (see the technical stack).

**Accuracy and limits note.** Each chart shows the following:

- **Birth-time sensitivity:** the minutes to the next sign boundary for the Lagna, every varga lagna, the KP cuspal sub-lords and Pranapada.
- **Dasha date shift:** the Vimshottari date shift per minute of birth-time error, using (n × m)/4.
- **Ayanamsa effect:** how many placements change between Lahiri and the selected alternative.
- **Ephemeris accuracy:** ±1′, enough for signs, nakshatras and most vargas, but marginal near D60 and KP sub boundaries.
- **Data quality:** the Rodden rating when the chart comes from the example set.

**Privacy.** All calculation runs locally in the browser. Birth data never leaves the device and is not sent in URLs or to any server.

**Saved charts.** Charts can be saved locally, in browser storage, for later study, together with the student's notes and event log. Export and import use a local file.

### Feature set

| Feature | What it does | Rules and sources it draws on |
|---|---|---|
| North/South chart toggle | One data model drawn in two (or three) layouts | North: fixed houses, House 1 at the top centre. South: fixed signs, with the ascendant cell marked. Exact South grid placement `UNVERIFIED`: confirm against PyJHora ([Wikipedia: Kundali](https://en.wikipedia.org/wiki/Kundali_(astrology))) |
| Yoga detector with "what to check" | Lists each detected yoga by its ID and text variant. The panel shows the detection chain, the cancellation checks (pass, fail or not applicable), the delivery checks (strength, varga dignity, Saravali 39 obstructions, PD 7.2/7.13/7.18 conditions, PVR's orb and filters labelled modern) and the dashas in which the yoga can act | Yoga catalogue section; BPHS 34–42; PD 6–7; Saravali 12–21, 35–39 |
| Aspect explainer | Click a planet: graha drishti fractions, virupa values from the curve, rashi drishti as a separate mutual layer, natural versus functional nature shown side by side and never netted, and the node toggle | BPHS 26, 8, 27.19, 34 |
| Lagna-wise functional nature table | For each of the twelve Lagnas: lordships, the BPHS verdict, PVR's verdict, and yogakaraka and maraka tags. Each cell explains its reasoning | BPHS 34.19–44; PVR Table 30 |
| Varga derivation with show-the-math | Select a planet and a varga: s, d, N, i, start rule, result, scheme name, alternative schemes, minutes to the boundary | BPHS 6; disagreements 25–31 |
| Dasha tool | Vimshottari (balance method, year length, three levels), Yogini, conditional dashas with an eligibility display, Chara (three presets), Sudarshana, Kalachakra (later) | BPHS 46–51; PVR |
| Transit tool | Transits from the Moon with favourable and vedha flags, the two exemptions, dignity and bindu overrides, PD 26.25 sign-third timing, and Saturn 12/1/2/4/8 effects with names labelled modern | PD 26 |
| Ashtakavarga tool | Prastara matrix, BAV, SAV, reductions shown step by step, kakshya transit view with the "rekha present?" chain, both threshold presets | BPHS 66–68, 72; PD 23–24 |
| Sudarshana tool | Three rings, year, month and roughly 2.5-day sub-periods, Ashtakavarga cross-check | BPHS ch. 74 |
| Strength tool | Shadbala table with every component and its formula; the minimum required; Vimshopaka in four schemes; Ishta/Kashta; bhava bala | BPHS 7, 27, 28 |
| Reference-point switcher | Re-reads any house from the Lagna, Moon, Sun or a karaka, with bhavat bhavam counting. For Saravali's topics (9th, 10th and livelihood, wife) it shows both readings and lists the candidate strength criteria. It does not pick a winner, because no text gives the comparison procedure | PD 15.20–24; BPHS 7.39–43; Saravali 32.2, 33.2, 33.65, 34.46, 23.88 |
| Delineation checklist | The 18-step checklist as flags with verse links | PD 15; BPHS 11 |
| Past-event testing | The student logs known events from their own life (date, category, the house or karaka they think it belongs to). The app shows which rules were active on that date: dasha, AD and PD lords, transits, Ashtakavarga, Sudarshana year. The student marks whether each rule's reasoning fits. The app keeps a tally per rule and per text variant and never turns it into a forecast | Retrospective use of the tools above; PVR's rectification-by-events method |
| Rectification lab | Moves the birth time minute by minute and shows which varga lagnas, dasha dates and KP subs change; Pranapada and Nisheka as history; PVR's pyramid method | BPHS 3.71–74, 4.25–30; PVR 32 |
| Disagreement settings | A settings page listing every row of the disagreements table, with the current choice visible on every affected screen | Disagreements section |
| Provenance badges | Every rule, value and label carries `CLASSICAL` (text, chapter, verse, edition), `MODERN: author`, `DERIVED` or `UNVERIFIED`. Unverified items are hidden by default | All |
| Branch modules | Jaimini, KP, Tajika, Prashna (KP number method and Prasna Marga reference), BNN, muhurta/panchanga, Ashtakoota (MC and software scoring side by side; no pass mark) | Level 4 |

### Taught as history only, never computed

Some material is shown as text with its sources but never turned into a number, date or verdict:

- longevity estimates and maraka timing (BPHS 44 bands, Vipat/Pratyak/Vadha death stars, the Nisheka parents' longevity, Varnada life limits, Saravali 12 arishtas);
- remedies of any kind (Lal Kitab and others);
- palm-leaf Nadi;
- Lal Kitab's annual table.

The maraka tag in the functional-nature table is a lordship label only. It is never connected to the dasha tool.

### Technical stack and licensing

| Component | Choice | Licence and notes |
|---|---|---|
| Ephemeris (closed-source or monetised app) | astronomy-engine | MIT; ±1′; about 116 KB; must add nodes, ayanamsa and houses in-house ([GitHub](https://github.com/cosinekitty/astronomy)) |
| Ephemeris (open-source app) | Swiss Ephemeris WASM | AGPL, or a CHF 700 Professional Licence valid 6 years for unlimited projects. SE3 is based on DE441, with mean deviation 0.04–0.21 mas. sweph-wasm is AGPL ([SE info](https://www.astro.com/swisseph/swephinfo_e.htm)) |
| Ayanamsa | Lahiri (default), True Chitra, KP, Raman | Lahiri and True Chitra are separate options because the claim that Lahiri puts Spica at 180° is disputed ([Wikipedia: Ayanamsa](https://en.wikipedia.org/wiki/Ayan%C4%81%E1%B9%83%C5%9Ba)) |
| Test oracle | PyJHora 5.0.6 | AGPL-3.0, Python ≥3.10. Use it offline in tests only, never ship or port its code ([PyPI](https://pypi.org/project/PyJHora/)) |
| Arithmetic | Integer arcseconds for KP subs and boundary tests | 6′40″ = 400″ |

PyJHora has known deviations from the classical rules. Each one becomes a whitelisted test exception:

- Its Mars aspect row (0.25 on the 7th) and Rahu/Ketu aspects set to 1 everywhere.
- Its direct combustion list swaps Jupiter (10) and Venus (11).
- Its D24 default is method 3, where BPHS is method 1.
- It uses Saptavarga Vimshopaka reading (b).
- It applies a 7.0-rupa bhava bala minimum with no verse behind it.
- It puts Venus's harsha house at 12 instead of 5.
- It has its own year-lord selection logic.
- Its Mudda dasha and the JHora year-length match are modern.

## Example charts: what each one tests, and how far to trust it

**Use PVR's free textbook as the validation suite and Raman's charts as reading practice.** PVR states that he uses Lahiri (Chitrapaksha) ayanamsa, and his book prints exact intermediate values the app can test against. In most of his charts, though, the birth data sits in chart images that have to be read by hand. Raman used his own ayanamsa, which is about 1.5° from Lahiri; that figure is general knowledge and has not been confirmed from his preface. So Raman's charts suit lessons on yogas and rectification, not arc-minute checks ([PVR textbook](https://www.vedicastrologer.org/articles/vedic_astro_textbook.pdf)).

None of the classic Indian charts carries Rodden's top rating. Every rating below comes from mirrors of Astro-Databank, because astro.com blocked automated access, so each needs a manual check. The Rodden scale runs AA (birth record), A (memory or family), B (biography), C (caution, no source), DD (conflicting) and X (no time) ([Wikipedia: Astrodatabank](https://en.wikipedia.org/wiki/Astrodatabank)).

| Chart | Birth data | Published source and location | What it illustrates | Rating (mirror) | Caveats |
|---|---|---|---|---|---|
| Indira Gandhi | 19 Nov 1917, 23:11, Allahabad | PVR Chart 61, Ex. 61, 86, 94, 110 (pp. 335–337); a K.N. Rao lecture (unofficial upload) | Ashtottari, Niryana Shoola, Shoola with sthira karakas, kakshya transits, Sudarshana Ex. 127 | A | Best validation chart. Capricorn Lagna, Moon in Cancer; transit Sun 14°24′ Libra |
| Jawaharlal Nehru | 14 Nov 1889, 23:30–23:36 LMT, Allahabad | Raman, *Notable Horoscopes* | Rectification: Raman fixed 11:33 p.m. from events; a family chart later gave 11:30 p.m., Cancer Lagna | A (ADB 23:36) | Three times within 6 minutes, all Cancer Lagna |
| Sri Aurobindo | 15 Aug 1872, 5:00 a.m., Kolkata | PVR Chart 38, Ex. 83, pp. 271–272 | Drigdasa: Scorpio 1906–13, Cancer 1918–25, Libra from Aug 1925 | B | Cancer Lagna |
| A.B. Vajpayee | In the chart image | PVR Chart 3, Ex. 39, 77–78, 101, 108 | SAV check row (rasi and D10), Sudasa, D10 | not checked | Read the data from the image |
| J. Jayalalithaa | In the chart image | PVR Chart 35, Ex. 79, pp. 265–266 | Sudasa from Sree Lagna 22°22′ Sagittarius | not checked | — |
| Rajiv Gandhi | In the chart image | PVR Chart 39, Ex. 45, 85, 90 | D3; Niryana Shoola (Aries Aug 1985–Aug 1992) | not checked | Shoola material is death timing: history only |
| Bill Gates | In the chart image | PVR Chart 24, Ex. 68 | Narayana dasha: Gemini Oct 1955–59, Aquarius 1959–64 | not checked | Narayana dasha is modern (Rath/PVR) |
| Ronald Reagan | In the chart image | PVR Charts 7/34, Ex. 36, 76 | Argala; Narayana dasha from Taurus | not checked | Scorpio Lagna |
| P.V. Narasimha Rao | In the chart image | PVR Chart 6, Ex. 35 (pp. 107–108), 62 (pp. 229–230) | Argala; Ashtottari; Viparita yoga with Mars and Sun 17′ apart | not checked | — |
| B.V. Raman | In the chart image | PVR Chart 23, Ex. 58, 60, 66 | Vimshottari variants, Ashtottari, Narayana | not checked | Maraka material: history only |
| J.F. Kennedy Jr. | In the chart image | PVR Chart 21, Ex. 56, 107 | Transits with D11 | not checked | Maraka material: history only |
| Navin Patnaik | In the chart image | PVR Chart 19, Ex. 54 | Vimshottari timing, Arudha Lagna, Rajya saham | not checked | — |
| Bill Cosby | 12 Jul 1937, 00:30, zone +5:00 W, 75W10 39N57 | PVR Ex. 27 | Amsabala; check value Jupiter 29°49′ Sagittarius | not checked | Only chart with birth data in PVR's running text |
| Sri Ramakrishna | 18 Feb 1836, about 6:23 (Raman) or 6:04 (Bardhan 2020); astrotheme gives 17 Feb, 5:15 | *Notable Horoscopes*; Bardhan, Int. J. Sanskrit Research 2020 | Pravrajya and spiritual yogas following Raman's *300 Combinations* method | B | Date conflict: teach source criticism |
| Swami Vivekananda | 12 Jan 1863, 6:33 (a.m. widely cited; "p.m." in one snippet of Raman), Calcutta | *Notable Horoscopes* | Spiritual yogas | none found | Lagna is Sagittarius or Capricorn depending on time: `UNVERIFIED` |
| Mahatma Gandhi | 2 Oct 1869, about 07:08 LMT, Porbandar | *Notable Horoscopes* (in the contents) | Analysis not retrieved | C (one site claims A) | Rating `UNVERIFIED` |
| Tagore; Ramanujan | 7 May 1861, 4:02 (or 3:35); 22 Dec 1887, 18:00 (or 17:44 / 16:25 / 18:20) | No Indian book analysis confirmed | Source criticism only | C; B | Competing times |

The recommended order of use follows the ratings:

1. Validate the engine on Indira Gandhi, using PVR's published outputs.
2. Use Nehru and Aurobindo next.
3. Practise yoga reasoning on Ramakrishna and Vivekananda, with the conflicts shown.
4. Hold Gandhi, Tagore and Ramanujan for lessons on data quality.

No published KP Reader chart, Prasna Marga query chart or K.N. Rao Chara dasha example could be verified. KP practice therefore has to use the A-rated charts, labelled "practice, not a published KP analysis".

## Open gaps, and the printed books that close them

The notes leave specific holes. Each needs a physical or library copy, not more web searching.

| Gap | Why it matters | Book that closes it |
|---|---|---|
| Laghu Parashari's verse text (all its rules are cited here only through secondary summaries) | Functional-nature and maraka rules as LP states them | O.P. Verma, K.S. Charak or Sareen editions (Ranjan / Exotic India listings) |
| BPHS verse-by-verse checks against print (OCR damage: Mercury's karakatva, ojayugma "35", the Saptavarga weight order, Ch. 68 shodhana, the Ch. 34 yoga notes, Sudarshana numbering, node aspects) | Many app defaults rest on OCR | R. Santhanam, *BPHS* Vols. 1–2 (Ranjan); G.C. Sharma, *BPHS* (Sagar) for the edition comparison |
| Saravali's translator, and checks of 3.18, 12, 13 and 39 | Yoga cancellations and Kemadruma variants | R. Santhanam, *Saravali* (2 vols., Ranjan) |
| Phaladeepika verse numbers (un-proofread wisdomlib OCR), 26.2/26.8 transit rows, Ch. 13 mrityu bhaga | Transit table rows for Rahu/Ketu and Venus | V. Subrahmanya Sastri, *Phaladeepika* (1950 print; archive.org scan) |
| Uttara Kalamrita (bhavat bhavam attribution; Viparita variant) | Two unverified attributions | Uttara Kalamrita translations (P.S. Sastri; V. Subrahmanya Sastri) |
| Jataka Parijata ghati counts for gandanta and adhyaya numbers | Gandanta extent | V. Subrahmanya Sastri, *Jataka Parijata* (1932, 3 vols.) |
| Jaimini sutra readings (1.1.3, arudha), K.N. Rao's Chara dasha rules, Narayana dasha source | Three Chara presets and the arudha setting | Sanjay Rath's Jaimini translation; Iranganti Rangacharya, *Jaimini Sutramritam*; K.N. Rao, *Predicting through Jaimini's Chara Dasha* (Vani) |
| B.V. Raman's methods, ayanamsa and printed charts | Example-chart positions; Shadbala cross-check; yoga delivery rules | Raman, *Notable Horoscopes* (MLBD), *Three Hundred Important Combinations*, *Graha and Bhava Balas*, *How to Judge a Horoscope* Vols. 1–2, *Muhurtha*, *Varshaphal* (13th ed.), and his *Prasna Marga* translation |
| Muhurta Chintamani verses (tarabala, lagna shuddhi, ceremony rules), the yoni/vashya/gana tables, Kalaprakashika | Muhurta module and the Ashtakoota tables | A complete MC translation such as G.C. Sharma's; Kalaprakashika (Subramania Iyer); Muhurta Martanda |
| KP Readers II and V (print), KP ruling-planet conventions | KP module completeness | K.S. Krishnamurti, *KP Readers* I–VI (print) |
| Tajika: Nilakantha's ratios, the remaining 12 yogas, the haddā table check | Tajika module | *Tajika Neelakanthi* translation; Gansten's *Hayanaratna* (OAPEN, open access) for §§3.5–3.16 and 2.5 ([OAPEN](https://library.oapen.org/handle/20.500.12657/42540)) |
| Lal Kitab primary text | History module accuracy | The 1952 Urdu edition (or an authenticated facsimile) |
| Astro-Databank ratings and source notes | Every example chart rating | Manual lookup on astro.com |
| PVR chart birth data (images) | The validation suite | Manual reading of the PVR PDF pages cited |
| Engineering formulas outside the notes: Julian Day, ΔT, sidereal time, obliquity, ascendant, mean/true node, time-zone history | Pipeline steps 1, 2, 3 (nodes) and 5 | The chosen ephemeris library's documentation, cited inside the app |
| A verified institutional syllabus (BVB Pragya/Visharad claims) | Benchmarking the levels | No official BVB syllabus found; SLBSRSV's Jyotish Pragya diploma and university MA Jyotish syllabi are the nearest public documents |

## Conclusion

The research supports one central design decision. Jyotish should be taught as a **derivation tree rather than a list**, because almost every technique is a function of one sidereal longitude, the Lagna and the time since sunrise. A student who understands that 108 padas equal 108 navamsas, that Krittika = Sun seeds every nakshatra lord, and that Shadbala itself consumes seven vargas will see why the Lagna chart is the starting point but cannot be the whole method. That student will also see why birth-time precision limits which vargas they may use, roughly 120/N minutes per varga-lagna sign. The second takeaway is that disagreement is the norm, not the exception. More than eighty conflicts surfaced across texts, editions and software, and several touch everyday tools: Chara dasha rules, D24 and D60, Saptavarga weights, transit rows and Ashtakoota scoring. An app that hides these choices teaches one school's defaults as if they were Parashara.

The never-predict rule turns out to be easy to honour, because the classics themselves work as conditional reasoning chains. Yogas need strength and the absence of Saravali 39's obstructions. Houses need lord, karaka and Ashtakavarga support. Transits need vedha, dignity and bindu checks. Encoding those chains as transparent flags is more faithful to the texts than any single score. The past-event tester lets a student check those chains against their own known history without the app ever claiming a future. The biggest remaining risks are textual, not computational. The three most cited "classical" sources are read through OCR and secondary summaries: Laghu Parashari, Santhanam's BPHS and the Phaladeepika verse numbers. The first purchases should therefore be the print editions of Santhanam's BPHS, Laghu Parashari and Muhurta Chintamani, and every default in the app should stay provisional until those checks are done.
