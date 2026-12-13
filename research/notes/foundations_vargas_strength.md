# Parashari Jyotish foundations: grahas, rashis, bhavas, nakshatras, maitri, drishti, vargas, strength (Shadbala), Ashtakavarga

> **How these notes are sourced** (the user's strict sourcing rule)
> - **Primary texts read in full-text OCR for these notes:**
>   - BPHS, R. Santhanam translation, Vol. 1 (Ch.1–45) and Vol. 2 (Ch.46+). Cited as **BPHS-S Ch.x v.y**. [Vol 1 text](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt), [Vol 2 text](https://archive.org/download/BPHSEnglish/BPHS%20-%202%20RSanthanam_djvu.txt). Santhanam's own *Notes* are labelled "Santhanam note (commentary)" to keep them apart from Parashara's verses.
>   - Phaladeepika, V. Subrahmanya Sastri tr., 2nd ed. 1950. Cited as **PD Adhyaya.sloka**. [archive.org](https://archive.org/details/phaladeepika-2nd-ed.-1950-by-v-subrahmanya-sastri)
>   - Brihat Jataka, N. Chidambaram Iyer tr., 1885. Cited as **BJ ch.st**. [archive.org](https://archive.org/details/wg1079)
>   - Saravali, English translation; I did not verify the translator. Cited as **Sar ch.v**. [archive.org](https://archive.org/details/KalyanaVarmasSaravali_201707)
>   - Surya Siddhanta, Burgess tr., for combustion and planetary war. [SS ch.9](https://www.swaveda.com/texts/surya-siddhanta/9/), [SS ch.7](https://www.swaveda.com/texts/surya-siddhanta/7/)
> - **Modern or secondary sources (labelled that way where used):**
>   - P.V.R. Narasimha Rao, *Vedic Astrology: An Integrated Approach* (free textbook). Page numbers are the printed ones. [PDF](https://www.vedicastrologer.org/articles/vedic_astro_textbook.pdf)
>   - PyJHora source code, used as a programmer's cross-check of the formulas. The original `naturalstupid/PyJHora` GitHub repo returned 404, so I read a public fork: [charts.py](https://raw.githubusercontent.com/amanmavi-max/PyJHora__/main/src/jhora/horoscope/chart/charts.py), [const.py](https://raw.githubusercontent.com/amanmavi-max/PyJHora__/main/src/jhora/const.py), [utils.py](https://raw.githubusercontent.com/amanmavi-max/PyJHora__/main/src/jhora/utils.py). The package is listed on [PyPI](https://pypi.org/project/PyJHora/).
> - **OCR caveat:** the Santhanam text is OCR. Where digits were garbled, I say so. Verse numbers come from Santhanam's headings, and the chapter numbers follow his edition (other editions, e.g. G.C. Sharma's, number chapters differently).
> - **Labels used below:** **[DERIVED]** = my own arithmetic or logic from cited rules. **[MODERN]** = modern author or software only. **[UNVERIFIED]** = I could not find a source.

---

## 1. The nine grahas: nature, karakatva, gender, element, dignities, Vimshottari years; outer planets and upagrahas

### Takeaway
BPHS Ch.3 gives most of the graha basics as explicit verses: benefic/malefic nature (v.11), karakatva (the "soul, mind..." verse), gender (v.19), the five elements (v.20), exaltation and debilitation degrees (v.49-50) and moolatrikona ranges (v.51-54). BPHS Ch.46 v.12-15 gives the Vimshottari order and years. Uranus, Neptune and Pluto appear in none of the classics I searched. Upagrahas (Dhuma etc. and Gulika/Mandi) are defined by BPHS Ch.3 with exact formulas.

### Cited Findings
- **Benefic/malefic (natural)**, from BPHS-S Ch.3 v.11: "the Sun, Saturn, Mars, decreasing Moon, Rahu and Ketu are malefics while the rest are benefics. Mercury, however, is a malefic if he joins a malefic." — [BPHS-S Vol1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt)
  - Santhanam's note (commentary) adds these points:
    - Waning Moon (Krishna paksha) is malefic and waxing Moon (Shukla paksha) is benefic.
    - A Moon conjunct or aspected by a benefic "turns a benefic, even if in a waning state".
    - If the waning Moon and Mercury are together, both are benefics.
    - He also cites a Yavana/Saravali view on Moon *strength* by elongation: 0–120° medium, 120–240° very auspicious, 240–360° weak. — [BPHS-S Vol1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt)
  - For Paksha bala, BPHS-S Ch.27 v.10-11 (Santhanam note) treats Mercury as malefic when conjunct a malefic, and the Moon in the dark half as malefic. — [BPHS-S Vol1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt)
  - PyJHora's code comment encodes Mercury as "benefic if alone or with other benefics" and the Moon as benefic for tithi ≤ 15 (Shukla paksha). [MODERN implementation] — [PyJHora const.py](https://raw.githubusercontent.com/amanmavi-max/PyJHora__/main/src/jhora/const.py)
- **Karakatva (natural significations)**, from BPHS-S Ch.3 (the verse just before v.16-17; verse number OCR-damaged): "The Sun is the soul of all. The Moon is the mind. Mars is one's strength … Jupiter confers knowledge and happiness. Venus governs semen (potency) while Saturn denotes [grief]". Mercury's line (speech) is OCR-damaged in this copy, and the word "grief" for Saturn is also OCR-damaged. — [BPHS-S Vol1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt)
- **Gender**, from BPHS-S Ch.3 v.19: "Mercury and Saturn are neuters. The Moon and Venus are females while the Sun, Mars and Jupiter are males." — [BPHS-S Vol1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt)
- **Element (pancha bhuta)**, from BPHS-S Ch.3 v.20: "fire, earth, ether, water and air are respectively governed by Mars, Mercury, Jupiter, Venus and Saturn." This verse assigns no element to the Sun or Moon. — [BPHS-S Vol1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt)
- **Gunas and castes**, from BPHS-S Ch.3 v.21-22:
  - Sattvic: Sun, Moon, Jupiter. Rajasic: Venus, Mercury. Tamasic: Mars, Saturn.
  - Brahmin: Jupiter, Venus. Royal: Sun. Vaishya: Moon, Mercury. Shudra: Saturn. Mars's caste is OCR-garbled.
  - Planetary deities (v.18): Agni, Varuna, Subrahmanya, Maha Vishnu, Indra, Sachi Devi and Brahma for Sun through Saturn. — [BPHS-S Vol1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt)
- **Exaltation and debilitation**, from BPHS-S Ch.3 v.49-50. Exaltation signs for Sun through Saturn are Aries, Taurus, Capricorn, Virgo, Cancer, Pisces and Libra. The deepest degrees are 10, 3, 28, 15, 5, 27 and 20. Debilitation is the 7th sign at the same degree. — [BPHS-S Vol1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt)
  - Brihat Jataka 1.13 also covers exaltation points (Neely translation, per the wisdomlib index). I did not verify that verse's text. — [wisdomlib BJ](https://www.wisdomlib.org/hinduism/book/brihat-jataka-by-varahamihira-sanskrit-english/d/doc1501576.html)
  - PyJHora encodes deep exaltation as absolute longitudes [10, 33, 298, 165, 95, 357, 200]. This matches BPHS. — [PyJHora const.py](https://raw.githubusercontent.com/amanmavi-max/PyJHora__/main/src/jhora/const.py)

| Graha | Exaltation (deep) | Debilitation (deep) | Moolatrikona (BPHS Ch.3 v.51-54) | Own signs | Vimshottari years (BPHS Ch.46 v.15) |
|---|---|---|---|---|---|
| Sun | Aries 10° | Libra 10° | Leo 0–20° (rest of Leo = own) | Leo | 6 |
| Moon | Taurus 3° | Scorpio 3° | Taurus 3–30° (0–3° = exaltation zone) | Cancer | 10 |
| Mars | Capricorn 28° | Cancer 28° | Aries 0–12° (rest = own) | Aries, Scorpio | 7 |
| Mercury | Virgo 15° | Pisces 15° | Virgo 15–20° (0–15 exaltation, 20–30 own) | Gemini, Virgo | 17 |
| Jupiter | Cancer 5° | Capricorn 5° | Sagittarius 0–10° (first third; rest own) | Sagittarius, Pisces | 16 |
| Venus | Pisces 27° | Virgo 27° | Libra 0–15° (second half own) | Taurus, Libra | 20 |
| Saturn | Libra 20° | Aries 20° | Aquarius 0–20° ("same as the Sun in Leo") | Capricorn, Aquarius | 19 |
| Rahu | (disputed) | (disputed) | — | — | 18 |
| Ketu | (disputed) | (disputed) | — | — | 7 |

Sources for the table: [BPHS-S Vol1 Ch.3](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt) and [BPHS-S Vol2 Ch.46](https://archive.org/download/BPHSEnglish/BPHS%20-%202%20RSanthanam_djvu.txt). Own signs follow the sign-lord list in Sar 3.11 ("Mars, Venus, Mercury, Moon, Sun, Mercury, Venus, Mars, Jupiter, Saturn, Saturn and Jupiter are the Lords, respectively, of Aries to Pisces") — [Saravali](https://archive.org/details/KalyanaVarmasSaravali_201707).

- **Node dignities**: Santhanam's note to Ch.3 v.49-50 says "As for the exaltations and debilitation of the nodes, there are different views" and refers to his Horasara. — [BPHS-S Vol1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt)
- **Node sign ownership**: per Santhanam's commentary on BPHS-S Ch.34 v.16, the node "ownerships are for calculation of some of 'Jaimini' dasas etc. and not in a common context". The verse itself says Rahu and Ketu give effects according to the house lord they join or the house they occupy. — [BPHS-S Vol1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt)
- **Ratio of effects by dignity**, from BPHS-S Ch.3 v.59-60:
  - Good effects: full in exaltation, ¾ in moolatrikona, ½ in own sign, ¼ in a friend's sign, ⅛ in a neutral's sign, nil in debilitation or an enemy's sign.
  - Inauspicious effects run in reverse. — [BPHS-S Vol1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt)
- **Vimshottari order**, from BPHS-S Ch.46 v.12-14: "Beginning from Krittika the lords of Dasas are the Sun, the Moon, Mars, Rahu, Jupiter, Saturn, Mercury, Ketu and Venus." Count the nakshatras from Krittika to the janma nakshatra and divide by 9; the remainder gives the first dasa lord. The verse adds that the Kaliyuga human life span is "generally taken as 120 years". — [BPHS-S Vol2](https://archive.org/download/BPHSEnglish/BPHS%20-%202%20RSanthanam_djvu.txt)
- **Upagrahas (aprakasha grahas)**, from BPHS-S Ch.3 (verse numbers partly illegible in the OCR):
  - Dhuma = Sun + 4s 13°20′ (i.e. +133°20′).
  - Vyatipata = 360° − Dhuma.
  - Parivesha = Vyatipata + 180°.
  - Indrachapa = 360° − Parivesha.
  - Upaketu = Chapa + 16°40′.
  - Adding 30° to Upaketu gives back the Sun, which is a self-check.
  - The verse says all five are "malefics by nature".
  - Santhanam's worked example: Dhuma 173°20′ → Vyatipata 226°40′ … Upaketu 10°. — [BPHS-S Vol1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt)
- **Gulika and the Kala Velas**, from BPHS-S Ch.3:
  - Divide the day duration into 8 equal parts. The first part goes to the weekday lord and the rest follow in weekday order. The 8th part is lordless.
  - Saturn's part = Gulika, Sun's = Kala, Mars's = Mrityu, Jupiter's = Yamaghantaka, Mercury's = Ardhaprahara.
  - At night, the first part goes to the lord of the 5th weekday from the day in question.
  - Santhanam's note says Gulika and Mandi "are one and the same". He quotes the Chaukhamba/Benares BPHS Ch.4 v.15 ("Namantaram tu tasyaiva Mandi…"), which "is not available in our version".
  - He also says Gulika's position "should be found out for the beginning of Saturn's Muhurta only" (Santhanam preface).
  - **Disagreement:** whether Gulika is computed at the start, the middle or the end of Saturn's portion. Santhanam (commentary) chooses the start. — [BPHS-S Vol1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt)
- Phaladeepika treats Mandi/Gulika in its own section. The index lists "Effect of Gulika in the 12 Bhavas" and "Upagrahas have only half the power of Mandi". — [PD](https://archive.org/details/phaladeepika-2nd-ed.-1950-by-v-subrahmanya-sastri)
- **Outer planets**:
  - I found no mention of Uranus, Neptune, Pluto or Herschel anywhere in the Santhanam BPHS text (full-text search).
  - P.V.R. Narasimha Rao [MODERN] writes that "the use of Uranus, Neptune and Pluto were not taught by any seers of Vedic astrology" (p.20). — [PVR textbook](https://www.vedicastrologer.org/articles/vedic_astro_textbook.pdf)

### Inferences
- [DERIVED] For an app, natural benefic status is conditional and needs runtime rules:
  - Moon: phase test (Shukla = benefic). Optionally, Santhanam's note lets benefic conjunction or aspect override a waning Moon.
  - Mercury: malefic if conjunct a malefic.
  - Store both conventions and expose them as a setting, because texts and software differ.
- [DERIVED] Nakshatra lords follow from BPHS's Krittika-start rule. Krittika = Sun means the Vimshottari sequence backwards puts Ketu at Ashwini and Venus at Bharani. Each lord rules three nakshatras, 9 apart. This matches PyJHora `nakshatra_lords = [8,5,0,1,2,7,4,6,3,…]` (Ketu, Venus, Sun, Moon, Mars, Rahu, Jupiter, Saturn, Mercury, repeated). — [PyJHora const.py](https://raw.githubusercontent.com/amanmavi-max/PyJHora__/main/src/jhora/const.py)

### Gaps
- The Sun's and Moon's element is not assigned in BPHS Ch.3 v.20. Popular tables (Sun = fire, Moon = water) are [UNVERIFIED] against a classical verse here.
- Exact text of the BPHS karaka verse for Mercury: OCR-damaged.
- Mandi vs Gulika as separate points (some modern software computes them differently) is [UNVERIFIED] here beyond Santhanam's "one and the same".
- Exaltation and debilitation of Rahu/Ketu: the texts differ and the view is not given in BPHS-S itself.

---

## 2. Rashis and bhavas: classification, significations; whole-sign vs Sripati/bhava chalit

### Takeaway
BPHS Ch.4 v.5 gives the rashi classifications. Each sign description (v.6–20) gives its lord, element, direction and rising mode. BPHS Ch.7 v.33-36 defines kendra, panaphara, apoklima, trikona, trika, chaturasra and upachaya. BPHS Ch.11 v.2-13 lists bhava significations. On house systems the commentators disagree: Santhanam credits Sripati to Parashara, while PVR [MODERN] argues for whole sign (each rashi = one house).

### Cited Findings
- **Classification**, from BPHS-S Ch.4 v.5:
  - "Movable, Fixed and Dual are the names given to the 12 signs in order. These are again known as malefic and benefic, successively. Similarly these are male and female."
  - Temperament: Aries/Leo/Sagittarius bilious (pitta); Taurus/Virgo/Capricorn windy (vata); Gemini/Libra/Aquarius mixed; Cancer/Scorpio/Pisces phlegmatic.
  - Santhanam's note: odd signs = male = malefic/cruel; even signs = female = benefic/soft.
  - Sar 3.20-21 says the same (alternately malefic/benefic, male/female; chara/sthira/dvisvabhava). — [BPHS-S Vol1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt), [Saravali](https://archive.org/details/KalyanaVarmasSaravali_201707)
- **Sign descriptions**, from BPHS-S Ch.4 v.6-20:
  - Aries: east, fiery, prishtodaya, night-strong, ruler Mars.
  - Taurus: south, earthy, prishtodaya, ruler Venus.
  - Gemini: west, airy, shirshodaya, night-strong, ruler Mercury.
  - Cancer: watery, prishtodaya, night-strong, ruler Moon.
  - Leo: east, shirshodaya, day-strong, ruler Sun.
  - Virgo: south, shirshodaya, day-strong.
  - Capricorn: lorded by Saturn. — [BPHS-S Vol1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt)
- **Kalapurusha limbs**, from BPHS-S Ch.4 v.4 and Sar 3.5-6: Aries = head, Taurus = face, Gemini = arms, Cancer = heart, Leo = stomach, Virgo = hip, Libra = below navel, Scorpio = privities, Sagittarius = thighs, Capricorn = knees, Aquarius = ankles, Pisces = feet. — [BPHS-S Vol1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt)

| # | Rashi | Lord | Modality | Element | Gender / odd-even | Direction |
|---|---|---|---|---|---|---|
| 1 | Aries | Mars | Movable | Fire | M / odd | East (BPHS 4.6-7) |
| 2 | Taurus | Venus | Fixed | Earth | F / even | South (4.8) |
| 3 | Gemini | Mercury | Dual | Air | M / odd | West (4.9) |
| 4 | Cancer | Moon | Movable | Water | F / even | North [DERIVED, see Inferences] |
| 5 | Leo | Sun | Fixed | Fire | M / odd | East (4.12) |
| 6 | Virgo | Mercury | Dual | Earth | F / even | South (4.13-14) |
| 7 | Libra | Venus | Movable | Air | M / odd | West [DERIVED] |
| 8 | Scorpio | Mars | Fixed | Water | F / even | North [DERIVED] |
| 9 | Sagittarius | Jupiter | Dual | Fire | M / odd | East [DERIVED] |
| 10 | Capricorn | Saturn | Movable | Earth | F / even | South [DERIVED] |
| 11 | Aquarius | Saturn | Fixed | Air | M / odd | West [DERIVED] |
| 12 | Pisces | Jupiter | Dual | Water | F / even | North [DERIVED] |

- **House classes**, from BPHS-S Ch.7 v.33-36:
  - Kendras: 1, 4, 7, 10. Panapharas: 2, 5, 8, 11. Apoklimas: 3, 6, 9, 12.
  - Konas (trines): 5 and 9. Trikas (evil houses): 6, 8, 12.
  - Chaturasras: 4 and 8. Upachayas: 3, 6, 10, 11. — [BPHS-S Vol1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt)
- **Maraka houses**: BPHS-S Ch.34 classes 2nd/7th lordship as killing ("maraka"). Santhanam's notes say "the Sun is termed as a killer as he rules the 7th, a maraka house". The per-lagna "killer" lists are tabulated in section 5. — [BPHS-S Vol1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt)
- **Bhava names**, from BPHS-S Ch.7 v.37-38: Tanu, Dhana, Sahaja, Bandhu, Putra, Ari, Yuvati, Randhra, Dharma, Karma, Labha, Vyaya. — [BPHS-S Vol1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt)
- **Bhava significations**, from BPHS-S Ch.11 v.2-13 (paraphrased):
  1. Physique, appearance, intellect, complexion, vigour, happiness/grief, innate nature.
  2. Wealth, food grains, family, death, enemies, metals, precious stones.
  3. Valour, servants, siblings, initiation, journeys, parents' death.
  4. Conveyances, relatives, mother, happiness, treasure, lands, houses.
  5. Mantras/amulets, learning, knowledge, sons, authority, fall from position.
  6. Maternal uncle, doubts about death, enemies, ulcers, stepmother.
  7. Wife, travel, trade, loss of sight, death.
  8. Longevity, battle, enemies, forts, wealth of the dead, past/future.
  9. Fortune, wife's brother, religion, brother's wife, pilgrimages.
  10. Authority, place, profession, honour, father, living abroad, debts.
  11. All gains, son's wife, income, prosperity, quadrupeds.
  12. Expenses, history of enemies, one's own death. — [BPHS-S Vol1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt)
- **Houses from the Sun and Moon too**, from BPHS-S Ch.7 v.39-43: the 9th from the lagna and from the Sun both show the father. The 4th, 1st, 2nd, 11th and 9th are also judged from the Moon. — [BPHS-S Vol1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt)
- **House systems: the disagreement**
  - Santhanam (preface, commentary) says the MC-based division "popularly called Sripati Paddhati — Originally Parasara advocated this system".
  - In BPHS-S Ch.5, Santhanam cites the Benares (Chaukhamba) edition: a planet on the bhava cusp gives full effects, and one in bhava sandhi gives none for that bhava. — [BPHS-S Vol1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt)
  - PVR [MODERN], pp.77-78: "this author recommends neither [equal-house bhava chakra nor Sripati]. Each rasi is a house." He writes that BPHS has "some *indirect* references … suggesting … house divisions placing houses in 2 rasis" but "quite a few *direct* references" that each house falls in one rasi. He adds that whole sign is the only approach consistent with divisional charts. — [PVR textbook](https://www.vedicastrologer.org/articles/vedic_astro_textbook.pdf)
  - BPHS-S Ch.27 v.26-29 (Bhava bala) works from house *longitudes* (bhava cusps), referencing the ascendant, nadir, descendant and meridian. So Parashara's strength chapters do use cusps. — [BPHS-S Vol1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt)
  - PyJHora implements, as options: equal houses with lagna mid-house, equal houses with lagna as start, Sripati, KP/Placidus, and Western systems. — [PyJHora charts.py](https://raw.githubusercontent.com/amanmavi-max/PyJHora__/main/src/jhora/horoscope/chart/charts.py)

### Inferences
- [DERIVED] Directions not quoted above follow the trine pattern seen in the verified verses (Aries and Leo east; Taurus and Virgo south; Gemini west): fire = E, earth = S, air = W, water = N. I could verify Cancer = north only by pattern, not by quote.
- [DERIVED] For an app: use whole-sign houses as the default for D1 and all vargas (PVR). Offer Sripati/bhava chalit for Bhava bala and for the "planet near sandhi" refinement. Label which convention each output uses.

### Gaps
- Exact verse text for the directions of Cancer and Libra–Pisces was not extracted (OCR pages).
- Classical verse support for "dusthana" as a term (BPHS uses "Trika") and for "maraka = 2nd and 7th" as a definition: located only in Santhanam's notes and in Ch.34 per-lagna verses. The dedicated maraka chapter (Ch.44-45 in Santhanam) was not read.

---

## 3. Nakshatras: spans, padas, lords, deities; Abhijit; how nakshatra, pada, navamsa and sign interlock; gandanta

### Takeaway
There are 27 equal nakshatras of 13°20′. Each has 4 padas of 3°20′, so there are 108 padas, which equal the 108 navamsas. BPHS gives the nakshatra deities (Ch.6 v.24-26, as the D27 lords) and the Vimshottari lords (Ch.46). Abhijit is used only in some dasas: it is the 4th pada of Uttarashadha plus 1/15 of Shravana. The Ketu-nakshatra/fire-sign alignment and the gandanta junctions follow arithmetically. Saravali names the gandanta *signs* (ends of Cancer, Scorpio and Pisces).

### Cited Findings
- **Nakshatra deities**, listed in BPHS-S Ch.6 v.24-26 as the Bhamsa (D27) lords, Ashwini→Revati: Dastra (Ashvini Kumaras), Yama, Agni, Brahma, Chandra, Isa (Rudra), Aditi, Jiva (Brihaspati), Ahi (Sarpa), Pitara, Bhaga, Aryama, Surya, Tvashta, Marut (Vayu), Shakragni (Indra-Agni), Mitra, Vasava (Indra), Rakshasa (Nirriti), Varuna [Apah], Vishvadeva, Govinda (Vishnu), Vasu, Varuna, Ajapa (Aja Ekapada), Ahirbudhnya, Pusha. — [BPHS-S Vol1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt)
  - Note: Santhanam's separate Ch.3 deity table is column-misaligned in the OCR, so I used the Ch.6 verse list.
- **Abhijit**, from the Santhanam/Vol 2 note to BPHS Ch.46 (Ashtottari): "the Dasa calculations for Abhijit Nakshatra are done by taking the 4th pada of Uttarashada plus the 15th part of the beginning of Sravan". It also says "Abhijit Nakshatra is taken into consideration only in the Astottari and Shastihayani Dasas". — [BPHS-S Vol2](https://archive.org/download/BPHSEnglish/BPHS%20-%202%20RSanthanam_djvu.txt)
  - [DERIVED] Abhijit span = 3°20′ + 13°20′/15 (0°53′20″) = 4°13′20″, i.e. sidereal 276°40′ → 280°53′20″.
- **Navamsa start signs**: Sar 3.11 says navamsas for the signs "are calculated from Aries, Capricorn, Libra and Cancer in their order" (fire signs from Aries, earth from Capricorn, air from Libra, water from Cancer). BJ (Iyer, ch.1, st.9 notes) says the same: "commence respectively with the Navamsas of Mesha, Makara, Tula and Kataka". — [Saravali](https://archive.org/details/KalyanaVarmasSaravali_201707), [BJ Iyer](https://archive.org/details/wg1079)
- **Gandanta**, from Sar 3.20-21: "The ending portions of Cancer, Scorpio and Pisces are called Gandanta. It is said, that one born in Gandanta will not survive…". Exceptions follow: a survivor "becomes a king…". — [Saravali](https://archive.org/details/KalyanaVarmasSaravali_201707)
  - Phaladeepika's index has a GANDANTA entry; I did not read the sloka. — [PD](https://archive.org/details/phaladeepika-2nd-ed.-1950-by-v-subrahmanya-sastri)

**Interlocking arithmetic [DERIVED]**
- 360° / 27 = 13°20′ per nakshatra. 13°20′ / 4 = 3°20′ per pada. 30° / 9 = 3°20′ per navamsa. So 1 pada = 1 navamsa, and 27 × 4 = 108 = 12 × 9.
- Global pada index p = floor(λ / 3°20′), with p = 0…107.
  - Nakshatra = floor(p/4) + 1. Pada = (p mod 4) + 1.
  - Navamsa sign = p mod 12, counted from Aries.
  - This equals the BPHS Ch.6 v.12 movable/fixed/dual rule (verified in section 7).
- 120° / 13°20′ = 9 exactly, so every 120° the nakshatra cycle restarts with the same lord. 0° Aries = Ashwini, 0° Leo = Magha, 0° Sagittarius = Mula. All three are Ketu nakshatras (lords per section 1), so each Ketu nakshatra begins a fire sign.
  - The water signs Cancer, Scorpio and Pisces end exactly where Ashlesha, Jyeshtha and Revati end. All three are Mercury nakshatras.
  - So Saravali's sign-gandanta (end of the water signs) coincides with the nakshatra junctions Revati|Ashwini, Ashlesha|Magha and Jyeshtha|Mula. It is also a navamsa-cycle junction: the Pisces 9th navamsa is Pisces, and the Aries 1st navamsa is Aries.
- 108 padas: in navamsa terms, Ashwini's 4 padas = Aries, Taurus, Gemini, Cancer navamsas; Bharani's = Leo…Scorpio; Krittika's = Sagittarius…Pisces; and so on in a cycle.
- PyJHora's Kalachakra navamsa option instead uses a nakshatra-pada lookup table (`kalachakra_navamsa[nak][pada]`), a different scheme. [MODERN] — [PyJHora charts.py](https://raw.githubusercontent.com/amanmavi-max/PyJHora__/main/src/jhora/horoscope/chart/charts.py)

### Inferences
- [DERIVED] For an app, compute nakshatra, pada and navamsa from one integer, p = floor(λ·27·4/360). This guarantees all three stay consistent.

### Gaps
- **Gana / yoni / nadi** tables: not found in BPHS-S, PD or Saravali in this pass. These belong to muhurta and matching texts (e.g., Muhurta Chintamani), which were not consulted. [UNVERIFIED]: do not build these tables from these notes.
- **Gandanta extent** in degrees (e.g., the last pada / last ghatika, or ±48′): not stated in the Saravali verse read. [UNVERIFIED]
- Abhijit as a 28th nakshatra in muhurta (the noon Abhijit muhurta) is a separate concept; not researched.

---

## 4. Planetary friendship: Naisargika, Tatkalika, Panchadha

### Takeaway
BPHS Ch.3 v.55 gives a *generative rule* for natural friendship from the moolatrikona. Lords of the 2nd, 4th, 5th, 8th, 9th and 12th from the moolatrikona, plus the exaltation lord, are friends; the rest are enemies; if both apply, the planet is neutral. Temporal friendship (v.56) counts the 2nd, 3rd, 4th, 10th, 11th and 12th from a planet as friendly. Compound (v.57-58) combines the two.

### Cited Findings
- **Natural rule**, from BPHS-S Ch.3 v.55: "Note the signs which are the 4th, 2nd, 12th, 5th, 9th and the 8th from the Moolatrikona of a planet. The planets ruling such signs are its friends, apart from the lord of its exaltation sign. Lords other than these are its enemies. If a planet becomes its friend as well as its enemy … then it is neutral." Santhanam's worked example: Saturn is both 11th lord from Aries (enemy) and Mars's exaltation lord (friend), so Saturn is neutral to Mars. — [BPHS-S Vol1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt)

| Planet | Friends | Neutral | Enemies |
|---|---|---|---|
| Sun | Moon, Mars, Jupiter | Mercury | Venus, Saturn |
| Moon | Sun, Mercury | Mars, Jupiter, Venus, Saturn | — (none) |
| Mars | Sun, Moon, Jupiter | Venus, Saturn | Mercury |
| Mercury | Sun, Venus | Mars, Jupiter, Saturn | Moon |
| Jupiter | Sun, Moon, Mars | Saturn | Mercury, Venus |
| Venus | Mercury, Saturn | Mars, Jupiter | Sun, Moon |
| Saturn | Mercury, Venus | Jupiter | Sun, Moon, Mars |

- Source for the table: Santhanam's table under Ch.3 v.55 — [BPHS-S Vol1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt). PyJHora encodes the identical lists (`_friendly_planets`, `_enemy_planets`). — [PyJHora const.py](https://raw.githubusercontent.com/amanmavi-max/PyJHora__/main/src/jhora/const.py)
- **Moon has no enemies**: Santhanam's note says the Chaukhamba BPHS and Saravali both state the Sun and Mercury are the Moon's friends and the rest are neutral. — [BPHS-S Vol1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt)
- **Node friendships**: Santhanam's note (commentary, not a verse):
  - Rahu: enemies Sun, Moon, Mars; friends Jupiter, Venus, Saturn; neutral Mercury.
  - Ketu: enemies the luminaries; friends Mars, Venus, Saturn; neutral Mercury, Jupiter.
  - Label: commentary. — [BPHS-S Vol1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt)
- **Temporal friendship**, from BPHS-S Ch.3 v.56: "The planet posited in the 10th, 4th, 11th, 3rd, 2nd or the 12th from another becomes mutual friend. There is enmity otherwise." PyJHora encodes friend offsets [1,2,3,9,10,11] (0-based) and enemy offsets [0,4,5,6,7,8]. So a conjunction (offset 0) is temporal enmity. — [BPHS-S Vol1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt), [PyJHora const.py](https://raw.githubusercontent.com/amanmavi-max/PyJHora__/main/src/jhora/const.py)
- **Compound (panchadha) relationship**, from BPHS-S Ch.3 v.57-58:
  - Friend + friend = extreme friend (adhimitra). Friend + neutral = friend.
  - Enemy + friend = neutral. Enemy + neutral = enemy. Enemy + enemy = extreme enemy (adhishatru).
  - [DERIVED] The table implies neutral + temporal friend = friend and neutral + temporal enemy = enemy.

| Natural ↓ / Temporal → | Temporal friend | Temporal enemy |
|---|---|---|
| Friend | Adhimitra | Sama (neutral) |
| Neutral | Mitra | Shatru |
| Enemy | Sama | Adhishatru |

Sources: [BPHS-S Vol1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt); PyJHora code comment "Table 8: Compound Relationships" — [PyJHora const.py](https://raw.githubusercontent.com/amanmavi-max/PyJHora__/main/src/jhora/const.py)

### Inferences
- [DERIVED] Algorithm: natural[p][q] ∈ {+1, 0, −1}; temporal[p][q] = +1 if ((sign_q − sign_p) mod 12) ∈ {1,2,3,9,10,11}, else −1; compound = natural + temporal mapped as {+2: adhimitra, +1: mitra, 0: sama, −1: shatru, −2: adhishatru}. Natural relationships are one-directional (Moon→Mercury = friend, Mercury→Moon = enemy). Temporal relationships are mutual by definition.
- [DERIVED] Re-deriving the natural table from v.55 reproduces most entries. Santhanam's table is the published reference; implement it as a table and keep the rule for teaching.

### Gaps
- No classical verse located for node friendships; they are commentary only.

---

## 5. Drishti (aspects) in depth: Parashari graha drishti, partial strengths, exact virupa formula, Rahu/Ketu, Jaimini rashi drishti, natural vs functional weighting, lordship-dependent meaning (reasoning steps)

### Takeaway
BPHS Ch.26 v.2-5 gives the graded aspects: 3rd/10th = ¼, 5th/9th = ½, 4th/8th = ¾, 7th = full. All planets have the full 7th aspect. Saturn, Jupiter and Mars get full special aspects on 3/10, 5/9 and 4/8. Ch.26 v.6-8 onwards gives an exact virupa curve as a function of angular distance.
- BPHS does not list Rahu/Ketu special aspects. The 5/7/9 node aspects are [MODERN]/secondary.
- Rashi drishti (BPHS Ch.8 v.1-3, used by Jaimini) is sign-to-sign and mutual. Graha drishti is planet-specific and directional.
- How an aspect "means" depends on natural nature plus the aspecting planet's lordship for the lagna (BPHS Ch.34), as weighted in Drik bala (Ch.27 v.19).

### Cited Findings
- **Graded aspects**, from BPHS-S Ch.26 v.2-5: "3rd and 10th, 5th and 9th, 4th and 8th and lastly 7th — on these places the aspects increase gradually in slabs of quarters i.e 1/4, 1/2, 3/4th and full. The effects … will also be proportionate. All planets aspect the 7th fully. Saturn, Jupiter and Mars have special aspects respectively on 3rd and 10th, 5th and 9th, and 4th and 8th." — [BPHS-S Vol1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt)
  - PVR [MODERN], pp.100-101, teaches the sign-level (whole-sign) version. Example 34: Jupiter in Gemini aspects Libra, Sagittarius and Aquarius; Mars in Leo aspects Scorpio, Aquarius and Pisces; Saturn in Sagittarius aspects Aquarius, Gemini and Virgo. — [PVR textbook](https://www.vedicastrologer.org/articles/vedic_astro_textbook.pdf)

**Partial-aspect matrix** (fraction of full; house counted from the aspecting planet, inclusive)

| House from aspector | 3 | 4 | 5 | 7 | 8 | 9 | 10 | others (1, 2, 6, 11, 12) |
|---|---|---|---|---|---|---|---|---|
| Sun, Moon, Mercury, Venus | ¼ | ¾ | ½ | 1 | ¾ | ½ | ¼ | 0 |
| Mars | ¼ (base) | **1** | ½ | 1 | **1** | ½ | ¼ | 0 |
| Jupiter | ¼ | ¾ | **1** | 1 | ¾ | **1** | ¼ | 0 |
| Saturn | **1** | ¾ | ½ | 1 | ¾ | ½ | **1** | 0 |

- [DERIVED from BPHS Ch.26 v.2-5.] **Software discrepancy:** PyJHora's `planetary_aspect_ratios_on_houses` row for Mars has 0.25 on the 7th house and other shifted values. That differs from BPHS's "all planets aspect the 7th fully", so treat it as a likely bug. The same table sets Rahu/Ketu to 1 for all houses. — [PyJHora const.py](https://raw.githubusercontent.com/amanmavi-max/PyJHora__/main/src/jhora/const.py)
- **Exact drishti (virupa) curve**, from BPHS-S Ch.26 v.6-8 onwards with Santhanam's "Rules 1–6" note. θ = longitude(aspected) − longitude(aspector), normalised to 0–360°.
  - 30°–60°: (θ − 30)/2
  - 60°–90°: (θ − 60) + 15
  - 90°–120°: (120 − θ)/2 + 30
  - 120°–150°: 150 − θ
  - 150°–180°: 2(θ − 150)
  - 180°–300°: (300 − θ)/2
  - 300°–30°: 0
  - For an aspected house, use its cusp.
  - Special additions (Santhanam's simplified form of the Saturn/Mars/Jupiter verses): Mars +15 virupas for θ in 90–120° or 210–240°; Jupiter +30 for 120–150° or 240–270°; Saturn +45 for 60–90° or 270–300°.
  - 60 virupas = 1 rupa. — [BPHS-S Vol1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt)

```python
def drishti_virupa(theta, planet):           # BPHS Ch.26 v.6-8 + Santhanam notes
    t = theta % 360
    if   30 <= t < 60:   v = (t-30)/2
    elif 60 <= t < 90:   v = (t-60)+15
    elif 90 <= t < 120:  v = (120-t)/2 + 30
    elif 120 <= t < 150: v = 150-t
    elif 150 <= t < 180: v = 2*(t-150)
    elif 180 <= t < 300: v = (300-t)/2
    else:                v = 0
    if planet=='Mars'    and (90<=t<120 or 210<=t<240): v += 15
    if planet=='Jupiter' and (120<=t<150 or 240<=t<270): v += 30
    if planet=='Saturn'  and (60<=t<90 or 270<=t<300):  v += 45
    return v   # max 60
```

- [DERIVED] Checks on the curve:
  - θ = 180° gives 60 (full).
  - θ = 90° (4th) gives 45 = ¾. θ = 120° (5th) gives 30 = ½. θ = 60° (3rd) gives 15 = ¼. These match the house fractions.
  - Mars at 90° gives 45 + 15 = 60. Jupiter at 120° gives 30 + 30 = 60. Saturn at 60° gives 15 + 45 = 60.
  - Mars at 210° (8th) gives 45 + 15 = 60. Jupiter at 240° (9th) gives 30 + 30 = 60. Saturn at 270° (10th) gives 15 + 45 = 60.
- **Rashi drishti (sign aspect)**, from BPHS-S Ch.8 v.1-3: "Every movable sign aspects the 3 fixed signs leaving the fixed sign adjacent to it. Every fixed sign lends aspect to the 3 movable signs barring the adjacent movable sign. And a common sign aspects the other three common signs. The planet in a sign lends the same aspect as the sign … does." Santhanam's note: Parashara is the original source of this aspect, later used by Jaimini. — [BPHS-S Vol1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt)
  - PVR [MODERN], pp.102-104, adds:
    - "sign Y will aspect sign X if sign X aspects sign Y" (mutual).
    - Rashi drishti is like the influence of neighbours (due to the sign); graha drishti is like influence through one's own nature and work (due to the planet).
    - Exercise 15 asks for rashi drishti of Rahu and Ketu too. — [PVR textbook](https://www.vedicastrologer.org/articles/vedic_astro_textbook.pdf)
  - Jaimini Upadesa Sutra 1.1.2-3 is commonly cited as the sutra basis. I did not verify the sutra text or translation (secondary summaries only). — [Wikipedia: Jaimini Sutras](https://www.wikipedia.com/wiki/Jaimini_Sutras)
- **Rahu/Ketu aspects: the disagreement**
  - BPHS-S Ch.26 v.2-5 names special aspects only for Saturn, Jupiter and Mars. I found no node-aspect verse in Santhanam's BPHS by full-text search. — [BPHS-S Vol1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt)
  - Santhanam's note to BPHS-S Ch.9 v.7-11 (12th-house arishta, where "the aspect of one of these four planets [Sun, Moon, Rahu, Venus] … will counteract") concludes "(This goes to prove that Rahu has aspects.)" This is commentary inferring that nodes aspect; it gives no house list. — [BPHS-S Vol1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt)
  - Modern websites claim Parashari Rahu aspects of 5/7/9. Others say only the 7th, or attribute 5/9 to Jaimini lineages. All [MODERN], conflicting, and without verse citations. — [astrosight](https://astrosight.ai/planets/rahu-drishti-in-astrology); [tempora](https://www.tempora.ltd/findings/rahu-aspect-on-natal-planets)
  - BPHS-S Ch.27 notes: nodes are excluded from Shadbala, including Drik bala. — [BPHS-S Vol1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt)
- **Weighing benefic vs malefic aspect in strength**
  - Drik bala, from BPHS-S Ch.27 v.19: "Reduce one fourth of the Drishti Pinda if a planet has malefic aspects on it and add a fourth if it is aspected by a benefic. Super add the entire aspect of Mercury and Jupiter."
  - For houses, BPHS-S Ch.27 v.26-29: bhava strength "should be increased by a fourth if the bhava … has a benefic aspect … a malefic's aspect will entail one fourth reduction. If Jupiter or Mercury aspect a bhava, add that planet's aspectual strength also." — [BPHS-S Vol1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt)
- **Functional (lordship) nature**, from BPHS-S Ch.34 v.2-10 (paraphrase of verse plus Santhanam summary):
  - "Benefics owning angles will not give benefic effects while malefics owning angles will not remain inauspicious."
  - Trine lords are auspicious. The lagna lord is especially auspicious (angle + trine).
  - 5th/9th = wealth; 7th/10th = happiness.
  - Lords of 3, 6, 11 give evil. Lords of 12, 2, 8 act by association.
  - The 8th lord is not auspicious (12th from the 9th). It is harmful if it also owns 3/7/11, and auspicious if it also owns a trine.
  - "The 8th lordship of the Sun and the Moon is not evil."
  - The more significant house's lord prevails.
  - Santhanam's notes:
    - Kendradhipatya dosha grows Moon < Mercury < Jupiter < Venus. For malefics: Sun < Saturn < Mars.
    - Within the good groups, strength rises 1 < 4 < 7 < 10 and 5 < 9. Within the evil groups, 3 < 6 < 11 and 12 < 2 < 8.
    - The moolatrikona sign's lordship dominates when a planet owns two signs (e.g., Saturn for Aries lagna is predominantly the 11th lord).
  - v.11-13: a kendra lord and a trikona lord related by exchange, conjunction, mutual full aspect, etc. give raja yoga. A single planet owning both is a yogakaraka.
  - v.14: a malefic kendra lord becomes auspicious only if it also owns a trine.
  - v.16: Rahu/Ketu give results per conjunction with a house lord or per the house occupied. — [BPHS-S Vol1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt)
- Laghu Parashari (Jataka Chandrika) parallels these rules: 3/6/11 lords malefic, trine lords benefic, kendra+trikona yogakaraka. I saw these only in a student summary, not in an authenticated translation, so [UNVERIFIED wording]. — [Scribd summary](https://www.scribd.com/doc/6603635/Jataka-Chandrika)

**Per-lagna functional roles, BPHS-S Ch.34 v.19-44** (verse content; "killer" = maraka)

| Lagna (verses) | Malefic | Auspicious | Yoga / Rajayoga | Killer / notes |
|---|---|---|---|---|
| Aries (19-22) | Saturn, Mercury, Venus | Jupiter, Sun | Saturn+Jupiter conjunction alone not auspicious | Mars as 8th lord helps; Venus "direct killer" |
| Taurus (23-24) | Jupiter, Venus, Moon | Saturn, Sun | Saturn causes Rajayoga; Mercury somewhat auspicious | Jupiter etc. and Mars kill |
| Gemini (25-26) | Mars, Jupiter, Sun | Venus only | Jupiter+Saturn as for Aries | Moon prime killer (by association) |
| Cancer (27-28) | Venus, Mercury | Mars, Jupiter, Moon | Mars full yoga | Saturn, Sun killers by association |
| Leo (29-30) | Mercury, Venus, Saturn | Mars, Jupiter, Sun | Jupiter+Venus not auspicious | Saturn, Moon killers by association |
| Virgo (31-32) | Mars, Jupiter, Moon | Mercury, Venus | Venus+Mercury yoga | Venus also killer; Sun by association |
| Libra (33-34) | Jupiter, Sun, Mars | Saturn, Mercury | "Moon and Mercury will cause Rajayoga" (as OCR reads) | Mars killer |
| Scorpio (35-36) | Venus, Mercury, Saturn | Jupiter, Moon | Sun and Moon yogakarakas | Mars neutral; Venus etc. kill |
| Sagittarius (37-38) | Venus only | Mars, Sun | Sun+Mercury yoga | Saturn killer; Jupiter neutral |
| Capricorn (39-40) | Mars, Jupiter, Moon | Venus, Mercury | Only Venus (OCR-truncated) | Saturn not killer by himself; Sun neutral |
| Aquarius (41-42) | Jupiter, Moon, Mars | Venus, Saturn | Venus only Rajayoga planet | Jupiter, Sun, Mars killers; Mercury mixed |
| Pisces (43-44) | Saturn, Venus, Sun, Mercury | Mars, Moon | Mars+Jupiter yoga | Saturn, Mercury killers; Mars not independently |

— [BPHS-S Vol1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt)

### Inferences
**Reasoning steps for explaining an aspect.** These are my [DERIVED] teaching sequence built from the cited rules; the app explains, it does not predict.
1. **Is there an aspect?**
   - Sign level: count houses from aspector to target. 7th applies for all; 4/8 for Mars, 5/9 for Jupiter, 3/10 for Saturn (BPHS 26.2-5).
   - Optionally add rashi drishti (BPHS 8.1-3) as a separate, mutual layer. Never mix the two silently.
2. **How strong is it?**
   - Show the house fraction (¼ … 1).
   - In "precise mode", show the virupa value from the Ch.26 curve, which depends on actual degrees (a 7th-house aspect can be <60 virupas if the degrees are far apart).
3. **What is the aspector's natural nature?**
   - Benefic or malefic, including the Moon-phase and Mercury-association conditions (BPHS 3.11).
   - This decides the sign of the Drik bala adjustment: +¼ for benefic, −¼ for malefic, plus the full aspect of Jupiter and Mercury (BPHS 27.19).
4. **What does the aspector rule for this lagna?**
   - List the houses it owns, from the sign-lord table.
   - Apply the BPHS Ch.34 hierarchy: trine lord good; kendra lord neutralises; 3/6/11 lord bad; 2/12/8 by association; moolatrikona lordship dominant; Sun/Moon exempt from the 8th-lord blemish.
   - Look up the per-lagna table above for Parashara's explicit verdict.
5. **Combine the two layers as separate statements**, e.g. "Jupiter (natural benefic) aspects your 7th house with full 9th-house drishti. For Gemini lagna, Parashara classes Jupiter as malefic (owner of the 7th and 10th: kendradhipatya; BPHS 34.25-26)."
   - The app should show the two layers side by side. It should not net them into a verdict, because the texts give no numeric formula for combining natural and functional nature.
6. **What is being aspected?** The house significations (BPHS Ch.11), the karakatva of an aspected planet, and the dignity of both planets (ratio of effects, BPHS 3.59-60).
7. **Rahu/Ketu:** display the 7th as a minimum. Show 5/9 (and any other) node aspects only behind a "modern convention" toggle with a disagreement note.

### Gaps
- No classical verse found for node graha-drishti house lists.
- The exact wording of the Saturn and Jupiter special-aspect verses (Ch.26) in Santhanam is partially OCR-garbled. The Santhanam note's simplified "+15/+30/+45" form was used and cross-checked arithmetically.
- Jaimini sutra text for rashi drishti was not verified first-hand.

---

## 6. Combustion (asta), planetary war (graha yuddha), retrogression

### Takeaway
Combustion orbs come from Surya Siddhanta 9.6-9 (heliacal visibility, in "degrees of time"). Santhanam gives a direct/retrograde table in his notes to BPHS Ch.7 v.28-29. Saturn's value differs: 15° in SS vs 16° in Santhanam's table (OCR) and PyJHora. Planetary war is defined in SS ch.7 (only between Mars, Mercury, Jupiter, Venus and Saturn, within 1°); BPHS Ch.27 v.20 adjusts Shadbala for it. Retrogression enters strength via BPHS Ch.27 v.21-23 Cheshta values (vakra = 60 virupas).

### Cited Findings
- **Surya Siddhanta (Burgess)**:
  - 9.6: Jupiter 11°, Saturn 15°, Mars 17°.
  - 9.7: Venus 8° when setting in the west/rising in the east, and 10° when setting in the east/rising in the west.
  - 9.8: Mercury 12° when retrograde, 14° when rapidly advancing.
  - 9.9: planets are visible beyond these distances "in degrees of time". The Moon is omitted from these verses. — [SS ch.9](https://www.swaveda.com/texts/surya-siddhanta/9/)
- **Santhanam's combustion table** (note to BPHS-S Ch.7 v.28-29, which says planets in the 7th from the Sun are fully effective and one with identical longitude loses its good effects, with rule of three in between):

| Planet | Direct | Retrograde |
|---|---|---|
| Moon | 12° | — |
| Mars | 17° | 8° |
| Mercury | 14° | 12° |
| Jupiter | 11° (OCR "l?") | 11° (OCR "ir") |
| Venus | 10° | 8° |
| Saturn | "16" (OCR) | 16° |

  - The same note says Rahu and Ketu are never combust. He also says Venus and Saturn do lose rays when combust, "against the common belief". — [BPHS-S Vol1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt)
- **Software** [MODERN]: PyJHora `combustion_range_of_planets_from_sun = [12,17,14,10,11,15]` (Moon, Mars, Mercury, Jupiter, Venus, Saturn) and retrograde `[12,8,12,11,8,16]`.
  - The direct list gives Jupiter 10 / Venus 11. That is reversed from SS 9.6-7 (Jupiter 11, Venus 10), which looks like a transposition.
  - The retrograde list matches Santhanam's table. — [PyJHora const.py](https://raw.githubusercontent.com/amanmavi-max/PyJHora__/main/src/jhora/const.py)
- **Graha yuddha**, from SS ch.7:
  - 7.1: the five star-planets have encounters (yuddha) with each other. With the Moon they only have conjunction; with the Sun, heliacal setting.
  - 7.19-20: an interval <1° is an encounter; >1° is a conjunction (samagama).
  - 7.20-21: the victor is the planet that is north, bright and large. The vanquished is faint, rough, southern or "struck down". A powerful planet can win even from the south.
  - Burgess notes 7.23 may be an interpolation. — [SS ch.7](https://www.swaveda.com/texts/surya-siddhanta/7/)
- **Shadbala effect**, from BPHS-S Ch.27 v.20: "Should there be a war between the starry planets (i.e. between 2 planets from Mars to Saturn) … the difference between the Shadbalas of the two should be added to the victor's shadbala and deducted from the Shadbala of the vanquished." — [BPHS-S Vol1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt)
- **Bhava harm**: BPHS-S Ch.11 says a bhava suffers if its lord "is defeated in a planetary war". — [BPHS-S Vol1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt)
- **Software thresholds** [MODERN]: PyJHora has `graha_yudh_criteria_1/2/3` (latitudes within 20″ / 1° / 2°). — [PyJHora const.py](https://raw.githubusercontent.com/amanmavi-max/PyJHora__/main/src/jhora/const.py)
- **Retrogression and motions**, from BPHS-S Ch.27 v.21-23: eight motions with Cheshta strengths:

| Motion | Meaning | Virupas |
|---|---|---|
| Vakra | Retrograde | 60 |
| Anuvakra | Retrograde into the previous sign | 30 |
| Vikala | Stationary | 15 |
| Manda | Slower | 30 |
| Mandatara | Slower still | 15 |
| Sama | Slightly increasing | 7.5 |
| Chara | Faster | 45 |
| Atichara | Accelerated into the next sign | 30 |

  - — [BPHS-S Vol1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt)
  - Saravali's translation also lists being "victorious in war … in its retrograde motion, or … not combust" among causes of strength (exact verse not located; text near line 706 of the OCR). — [Saravali](https://archive.org/details/KalyanaVarmasSaravali_201707)

### Inferences
- [DERIVED] SS orbs are "degrees of time" (equatorial/oblique-ascension based), but most software applies them as ecliptic-longitude orbs. That is a simplification; disclose it in the app.

### Gaps
- Phaladeepika's combustion sloka (index entry "COMBUSTION") was not read.
- No classical verse found for the popular "retrograde planets act like exalted" rule. [UNVERIFIED]

---

## 7. Shodashavarga: exact rules, formulas, alternatives, vargottama, significations, Vimshopaka; are vargas necessary; birth-time sensitivity

### Takeaway
BPHS Ch.6 v.2-41 defines all 16 vargas. With s = sign index (Aries = 0), d = degrees within the sign (0–30) and i = floor(d / (30/N)), every varga except D2 and D30 reduces to `varga_sign = (start + i) mod 12`. Only the start sign differs by rule: same sign, sign-type based, odd/even based, element based, or fixed.
- **Disagreements:** D2 (Parashari Sun/Moon only vs parivritti/Kashinatha); D3 (Parashari vs Jagannatha/Somanatha/parivritti); D60 (count from the sign itself vs from Aries); even-sign handling in D7, D10, D12 and D24 in software.
- Vargottama = same sign in D1 and D9 (BJ 1.14; Sar 3.13; PD III.1).
- **Necessity:** Saravali 3.12 calls subdivisions essential. BPHS uses vargas inside Shadbala (Saptavargaja) and Vimshopaka. Phaladeepika III.3 scales effects: full in rasi, ½ in other vargas, ¼ in D16/D10/D60.

### Cited Findings: the rules (verse quotes, BPHS-S Ch.6)
- **D1 / D2 (v.5-6)**: "The first half of an odd sign is the Hora ruled by the Sun while the second half is the Hora of the Moon. The reverse is true in the case of an even sign." Same in Sar 3.14. — [BPHS-S Vol1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt), [Saravali](https://archive.org/details/KalyanaVarmasSaravali_201707)
- **D3 (v.7-8)**: "The 1st, 5th and the 9th Rasis from a sign are its three decanates", lorded by Narada, Agastya and Durvasa. Same in Sar 3.14. — [BPHS-S Vol1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt)
- **D4 (v.9)**: "The lords of the 4 angles from a sign are the rulers of respective Chaturthamsa", i.e. 1st, 4th, 7th, 10th from the sign. Deities: Sanaka, Sananda, Kumara, Sanatana. — [BPHS-S Vol1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt)
- **D7 (v.10-11)**: counting "commences from the same sign in the case of an odd sign. It is from the seventh sign thereof while an even sign is considered." Sar 3.16 lists the start signs Aries, Scorpio, Gemini, Capricorn, Leo, Pisces, Libra, Taurus, Sagittarius, Cancer, Aquarius, Virgo, which agrees. — [BPHS-S Vol1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt), [Saravali](https://archive.org/details/KalyanaVarmasSaravali_201707)
- **D9 (v.12)**: "for a movable sign from there itself, for a fixed sign from the 9th thereof and for a dual sign from the 5th thereof". Deva/Manushya/Rakshasa designations. — [BPHS-S Vol1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt)
- **D10 (v.13-14)**: "Starting from the same sign for an odd sign and from the 9th with reference to an even sign". Deities are the ten directional guardians, reversed for even signs. — [BPHS-S Vol1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt)
- **D12 (v.15)**: "commences from the same sign". Deities Ganesha, Ashvini Kumaras, Yama, Sarpa repeat. Sar 3.13: "The rulers of Dwadasamsas start from that Rasi itself." — [BPHS-S Vol1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt)
- **D16 (v.16)**: "Starting from Aries for a movable sign, from Leo for a fixed sign and from Sagittarius for a dual sign". — [BPHS-S Vol1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt)
- **D20 (v.17-21)**: "From Aries for a movable sign, from Sagittarius for a fixed sign and from Leo for a common sign". — [BPHS-S Vol1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt)
- **D24 (v.22-23)**: "commences from Leo and Cancer respectively for an odd sign and an even sign". — [BPHS-S Vol1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt)
- **D27 (v.24-26)**: "The Bhamsa distribution commences from Aries and other movable signs for all the 12 signs" (fire from Aries, earth from Cancer, air from Libra, water from Capricorn). Deities = nakshatra deities, reversed in even signs. — [BPHS-S Vol1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt)
- **D30 (v.27-28)**: "for an odd sign are Mars, Saturn, Jupiter, Mercury and Venus. Each of them in order rules 5, 5, 8, 7 and 5 degrees … In the case of an even sign, the quantum of Trimsamsa, planetary lordship and deities get reversed." Same in Sar 3.15. — [BPHS-S Vol1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt), [Saravali](https://archive.org/details/KalyanaVarmasSaravali_201707)
- **D40 (v.29-30)**: "For odd signs count from Aries and for an even sign from Libra". — [BPHS-S Vol1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt)
- **D45 (v.31-32)**: "Aries, Leo and Sagittarius are the signs from which the distributions respectively commence for movable, immovable and common signs". — [BPHS-S Vol1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt)
- **D60 (v.33-41)**: "ignore the sign position of a planet and take the degrees … Multiply that figure by 2 and divide the degrees by 12. Add 1 to the remainder which will indicate the sign". Odd-sign names 1–60 are listed; even signs use the reverse order. "Planets in benefic Shashtiamsas produce auspicious results". — [BPHS-S Vol1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt)
  - **Disagreement on the count origin:**
    - Santhanam's worked example *counts from the planet's own sign*: Venus Capricorn 13°25′ → 26 mod 12 = 2 → +1 = 3 → "Count 3 signs from Capricorn" = Pisces.
    - The verse alone ("indicate the sign") can be read as counting from Aries, which gives Gemini in the same example.
    - PyJHora offers both: method 1 "from sign" (default) and method 2 "from Aries", plus even-reversal variants. — [BPHS-S Vol1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt), [PyJHora charts.py](https://raw.githubusercontent.com/amanmavi-max/PyJHora__/main/src/jhora/horoscope/chart/charts.py)
  - Benefic (B) / malefic (M) marking per Santhanam's table, e.g. 1 Ghora (M), 2 Rakshasa (M), 3 Deva (B), 4 Kubera (B), 5 Yaksha (B), 6 Kinnara (B), 7 Bhrashta (M), 9 Garala (M), 10 Vahni (M), 12 Purishaka (M), 13 Apampati (B), 14 Marut (B), 16 Sarpa (M), 17 Amrita (B), 19 Mridu (B), 20–29 (B), 30 Gulika (M), 31 Mrityu (M), 32 Kala (M), 33 Davagni (M), 34 Ghora (M), 35 Yama (M), 37 Sudha (B), 38 Amrita (B), 39 Purnachandra (B).
  - Full list of names (odd signs), v.33-41: Ghora, Rakshasa, Deva, Kubera, Yaksha, Kinnara, Bhrashta, Kulaghna, Garala, Vahni, Maya, Purishaka, Apampati, Marutvan, Kala, Sarpa, Amrita, Indu, Mridu, Komala, Heramba, Brahma, Vishnu, Maheshvara, Deva, Ardra, Kalinasha, Kshitisha, Kamalakara, Gulika, Mrityu, Kala, Davagni, Ghora, Yama, Kantaka, Sudha, Amrita, Purnachandra, Vishadagdha, Kulanasha, Vamshakshaya, Utpata, Kala, Saumya, Komala, Shitala, Karaladamshtra, Chandramukhi, Pravina, Kalapavaka, Dandayudha, Nirmala, Saumya, Krura, Atishitala, Amrita, Payodhi, Bhramana, Chandrarekha. — [BPHS-S Vol1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt)

**Formula table [DERIVED from the verses; each row cross-checked against PyJHora's default "Traditional Parasara" method]**

s = sign index (Ar = 0 … Pi = 11); d = degrees in the sign; i = floor(d·N/30); odd = s even-indexed (Ar, Ge, Le…); mov = s mod 3 == 0; fix = s mod 3 == 1; dual = s mod 3 == 2; element e = s mod 4 (0 fire, 1 earth, 2 air, 3 water).

| Varga | Part size | Varga sign | BPHS Ch.6 | PyJHora default matches? |
|---|---|---|---|---|
| D1 | 30° | s | v.5 | — |
| D2 | 15° | odd: i=0 → Leo (Sun), i=1 → Cancer (Moon); even: reverse | v.5-6 | method 2 "Traditional Parasara (only Le & Cn)" is the default |
| D3 | 10° | (s + 4i) mod 12 | v.7-8 | method 1, yes |
| D4 | 7°30′ | (s + 3i) mod 12 | v.9 | method 1, yes |
| D7 | 4°17′8.57″ | odd: (s + i); even: (s + 6 + i) | v.10-11 | method 1, yes |
| D9 | 3°20′ | mov: s + i; fix: s + 8 + i; dual: s + 4 + i ≡ **floor(λ/3°20′) mod 12** | v.12 | yes (start = fire Ar / earth Cp / air Li / water Cn) |
| D10 | 3° | odd: s + i; even: s + 8 + i | v.13-14 | method 1, yes |
| D12 | 2°30′ | s + i | v.15 | method 1, yes |
| D16 | 1°52′30″ | mov: 0 + i; fix: 4 + i; dual: 8 + i (Ar/Le/Sg) | v.16 | yes |
| D20 | 1°30′ | mov: 0 + i; fix: 8 + i; dual: 4 + i (Ar/Sg/Le) | v.17-21 | yes |
| D24 | 1°15′ | odd: 4 + i (Leo); even: 3 + i (Cancer) | v.22-23 | **No.** PyJHora's *default* is method 3 (even signs also from Leo). BPHS = its method 1 |
| D27 | 1°6′40″ | fire 0 + i; earth 3 + i; air 6 + i; water 9 + i | v.24-26 | yes |
| D30 | unequal | odd: 0–5 Ar (Mars), 5–10 Aq (Saturn), 10–18 Sg (Jupiter), 18–25 Ge (Mercury), 25–30 Li (Venus); even: 0–5 Ta (Venus), 5–12 Vi (Mercury), 12–20 Pi (Jupiter), 20–25 Cp (Saturn), 25–30 Sc (Mars) | v.27-28 | yes |
| D40 | 45′ | odd: 0 + i (Ar); even: 6 + i (Li) | v.29-30 | yes |
| D45 | 40′ | mov: 0 + i; fix: 4 + i; dual: 8 + i | v.31-32 | yes |
| D60 | 30′ | (s + i) [Santhanam example] or (i mod 12) [from-Aries reading] | v.33-41 | method 1 = from sign (default) |

All varga signs are taken mod 12. Sources: [BPHS-S Vol1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt); [PyJHora charts.py](https://raw.githubusercontent.com/amanmavi-max/PyJHora__/main/src/jhora/horoscope/chart/charts.py). The D30 table appears in PyJHora as `odd=[(0,5,0),(5,10,10),(10,18,8),(18,25,2),(25,30,6)]`, `even=[(0,5,1),(5,12,5),(12,20,11),(20,25,9),(25,30,7)]`.

- [DERIVED] The D30 *sign* is a convention for drawing a chart. BPHS specifies only the *lord* (Mars, Saturn, Jupiter, Mercury, Venus). Odd signs map to each lord's odd sign (Ar, Aq, Sg, Ge, Li); even signs map to its even sign (Ta, Vi, Pi, Cp, Sc).
- **Alternative schemes** (as documented in PyJHora docstrings and code [MODERN]):
  - **D2:**
    - "Parasara hora with parivritti & even side reversal (PVR method)".
    - "Raman method".
    - "Parivritti Dwaya (bicyclical)".
    - "Kashinatha Hora": code maps the two halves to the two signs of the sign's lord, e.g. Mars-ruled odd sign → Scorpio then Aries; Leo/Cancer → their own sign.
    - "Somanatha (parivritti alternate)". — [PyJHora charts.py](https://raw.githubusercontent.com/amanmavi-max/PyJHora__/main/src/jhora/horoscope/chart/charts.py)
  - **D3:**
    - Jagannatha drekkana table: Aries → (Ar, Le, Sg); Taurus → (Cp, Ta, Vi); Gemini → (Li, Aq, Ge); Cancer → (Cn, Sc, Pi), repeating by element. So the first drekkana is the *movable sign of the same element*, then its trines.
    - Also "Parivritti Traya" and "Somanatha". — [PyJHora const.py](https://raw.githubusercontent.com/amanmavi-max/PyJHora__/main/src/jhora/const.py)
  - **Parivritti (cyclic):** the parts run continuously through the zodiac, e.g. Hora: Ar → (Ar, Ta), Ge → (Ge, Cn). In general, varga sign = floor(λ·N/30) mod 12. "Even reverse" counts even signs backwards. "Alternate/Somanatha" gives odd signs increasing from Aries and even signs decreasing from Pisces, e.g. Hora: Ar → (Ar, Ta), Ta → (Pi, Aq). PyJHora notes that D9 traditional ≡ parivritti cyclic. — [PyJHora utils.py](https://raw.githubusercontent.com/amanmavi-max/PyJHora__/main/src/jhora/utils.py)
  - **D9 other options:** Kalachakra navamsa, Krishna Mishra / Nadi navamsa (even-sign reversal for water and earth). **D7/D10:** variants for even signs (backward counting from the 7th/9th). **D12/D16/D20:** even-reversal variants. — [PyJHora charts.py](https://raw.githubusercontent.com/amanmavi-max/PyJHora__/main/src/jhora/horoscope/chart/charts.py)
  - **Saravali's general formula (Sar 3.18):** "Convert the longitude into minutes of arc and multiply by the Varga figure concerned. Divide the product by 1800. The resultant figure will reveal the required Varga." Read literally, with the longitude counted from Aries, this is the parivritti-cyclic count. It agrees with BPHS for D9 but not for, e.g., D3. **Flag:** the translation's intended meaning is uncertain. — [Saravali](https://archive.org/details/KalyanaVarmasSaravali_201707)
- **Vargottama**:
  - BJ 1.14 (Iyer): "In the movable and other signs, the first, the central and the last Navamsas are known as Vargottama positions. Planets in such positions will produce good effects." Notes: the 1st navamsa of movable signs, the 5th of fixed, the 9th of dual.
  - Sar 3.13 says the same and adds that a lagna in vargottama makes one "an important person in his circle".
  - PD III.1: "Vargottama is the name given to that particular Navamsa in a Rasi which bears the same name as that of the Rasi itself."
  - — [BJ Iyer](https://archive.org/details/wg1079), [Saravali](https://archive.org/details/KalyanaVarmasSaravali_201707), [PD](https://archive.org/details/phaladeepika-2nd-ed.-1950-by-v-subrahmanya-sastri)
  - [DERIVED check] Using D9 = start + i: movable start = s, so i = 0 gives s. Fixed start = s+8, so i = 4 gives s+12 ≡ s. Dual start = s+4, so i = 8 gives s+12 ≡ s. This is consistent with all three texts.
- **Varga significations**, from BPHS-S Ch.7 v.1-8: "physique from the ascendant, wealth from Hora, happiness through coborn from decanate, fortunes from Chaturthamsa, sons and grandsons from Saptamsa, spouse from Navamsa, power (and position) from Dasamsa, parents from Dvadasamsa, benefits and adversities through conveyances from Shodasamsa, worship from Vimsamsa, learning from Chaturvimsamsa, strength and weakness from Bhamsa, evil effects from Trimsamsa, auspicious and inauspicious effects from Khavedamsa, and all indications from both Akshavedamsa and Shashtiamsa". It adds: "The bhava whose lord is in a malefic Shashtiamsa will diminish … The bhava whose lord is in a benefic Shodasamsa flourish." — [BPHS-S Vol1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt)
- **Varga groupings and dignity names**, from BPHS-S Ch.6 v.42-53:
  - Groups:
    - Shadvarga = D1, D2, D3, D9, D12, D30.
    - Saptavarga = Shadvarga + D7.
    - Dasavarga = Saptavarga + D10, D16, D60.
    - Shodashavarga = all 16.
  - Names for 2…N "good vargas":
    - Shadvarga: Kimshuka, Vyanjana, Chamara, Chhatra, Kundala; Saptavarga adds Mukuta (OCR "Mukula") for 7.
    - Dasavarga: Parijata(2), Uttama, Gopura, Simhasana, Paravata, Devaloka, Brahmaloka, Shakravahana, Shridhama(10).
    - Shodashavarga: Bhedaka(2), Kusuma, Nagapushpa, Kanduka, Kerala, Kalpavriksha, Chandanavana, Purnachandra, Uchchaishrava, Dhanvantari, Suryakanta, Vidruma, Shakrasimhasana, Goloka, Shrivallabha(16).
  - "Good" vargas = exaltation, moolatrikona, own sign, and the signs of the lords of kendras from the Arudha lagna.
  - Vargas of a combust, defeated, weak or badly placed planet are not counted. — [BPHS-S Vol1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt)
- **Vimshopaka**, from BPHS-S Ch.7 v.17-27:
  - Shadvarga weights: D1 6, D2 2, D3 4, D9 5, D12 2, D30 1 (= 20).
  - Saptavarga: the verse gives the weights "5, 2, 3, 2½, 4½, 2 and 1" (OCR "2{, 4i"), without saying which varga each number goes with. There are two readings:
    - (a) In the order D1, D2, D3, D7, D9, D12, D30: D7 2½, D9 4½, D12 2, D30 1.
    - (b) In the Shadvarga order with the Saptamsa appended last (D1, D2, D3, D9, D12, D30, D7): D9 2½, D12 4½, D30 2, D7 1. PyJHora uses this reading.
  - Dasavarga: D1 3, D60 5, the other 8 at 1½ each.
  - Shodashavarga: D2 1, D30 1, D3 1, D16 2, D9 3, D1 3½, D60 4, the other nine ½ each.
  - Varga Vishwa (score out of 20 for the occupied sign's lord relationship): own 20, adhimitra 18, mitra 15, sama 10, shatru 7, adhishatru 5.
  - Strength = Σ weight × vishwa / 20.
  - Reading: <5 cannot give auspicious results; 5–10 some good; 10–15 mediocre; >15 wholly favourable. — [BPHS-S Vol1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt)
  - PyJHora's weights are identical: `shadvarga {1:6,2:2,3:4,9:5,12:2,30:1}`; `sapthavarga {1:5,2:2,3:3,7:1,9:2.5,12:4.5,30:2}`; `dhasavarga {1:3, …, 60:5}`; `shodhasa {1:3.5,2:1,3:1,4:.5,7:.5,9:3,10:.5,12:.5,16:2,20:.5,24:.5,27:.5,30:1,40:.5,45:.5,60:4}`.
    - Its Saptavarga dict reads D7 1, D9 2.5, D12 4.5, D30 2. That is reading (b) above. It matches Santhanam's number sequence if the Saptamsa is the last-listed varga. **Flag:** decide which varga each weight belongs to by checking the Sanskrit verse order. — [PyJHora const.py](https://raw.githubusercontent.com/amanmavi-max/PyJHora__/main/src/jhora/const.py)

### Cited Findings: are vargas necessary, and which set does each text prescribe?
- **Saravali 3.12**, "Sub-Divisions Essential": "The effects of a horoscope should be predicted according to the divisions of Houses. Without knowing the strength of such Lords, one cannot lay even a step forward in the direction of astrology." Saravali ch.3 defines rasi, hora, drekkana, navamsa, dwadasamsa, trimsamsa and saptamsa (3.11-16), a seven-varga set. — [Saravali](https://archive.org/details/KalyanaVarmasSaravali_201707)
- **Brihat Jataka (Iyer, ch.1 st.9 with notes)**: the six divisions "known as the Shadvarga": Rasi, Hora, Drekkana, Navamsa, Dwadasamsa, Trimsamsa. — [BJ Iyer](https://archive.org/details/wg1079)
- **Phaladeepika III.1-3**:
  - Dasavarga = Kshetra (D1), Drekkana, Navamsa, Dasamsa, Hora, Trimsamsa, Saptamsa, Shashtyamsa, Kalamsa (D16), Dwadasamsa.
  - Saptavarga = Dasavarga minus D10, D60, D16. Shadvarga = Saptavarga minus D7.
  - "Some are of opinion that the effect emanating from a Navamsa is similar (or equal) to that of the Rasi and Bhava."
  - III.3: "The effect is full in the Rasis. In the other Vargas, it is half; and in the Shodasamsa, Dasamsa and Shashtyamsa Vargas, it is ¼." — [PD](https://archive.org/details/phaladeepika-2nd-ed.-1950-by-v-subrahmanya-sastri)
- **BPHS**:
  - Gives 16 vargas (Ch.6 v.2-4) and their uses (Ch.7 v.1-8).
  - Builds varga dignity into core strength: Saptavargaja bala in Shadbala uses D1, D2, D3, D7, D9, D12, D30 (Ch.27 v.2-4); Vimshopaka (Ch.7 v.17-27); Ishta/Kashta (Ch.28) halves Subhanka "in other Vargas".
  - Santhanam (commentary) prefers "use of all the 16 Vargas for a truer picture". — [BPHS-S Vol1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt)
- **PVR** [MODERN]: "When we rely on finer techniques of Vedic astrology such as divisional charts and special lagnas for finer predictions, it is crucial to have an accurate birthtime." His textbook also says the bhava lagna moves "at the rate of 1° per 4 minutes". — [PVR textbook](https://www.vedicastrologer.org/articles/vedic_astro_textbook.pdf)

**Birth-time sensitivity [DERIVED arithmetic]**
- The ascendant covers 360° in about one sidereal day (23h56m), so on average about 1° per 4 minutes. PVR states the same 1°/4 min rate for the bhava lagna.
- The actual rate varies with the rising sign and latitude: signs of short and long ascension rise faster or slower.
- A varga part spans 30°/N, so the average minutes for which the varga lagna stays in one sign ≈ (30/N) × 4 = 120/N minutes.

| Varga | Part | Avg. minutes per varga-lagna sign (≈ 120/N) |
|---|---|---|
| D1 | 30° | ~120 min (sign-dependent; roughly 1.5–3 h) |
| D2 | 15° | ~60 |
| D3 | 10° | ~40 |
| D4 | 7.5° | ~30 |
| D7 | 4.29° | ~17 |
| D9 | 3.33° | ~13.3 |
| D10 | 3° | ~12 |
| D12 | 2.5° | ~10 |
| D16 | 1.875° | ~7.5 |
| D20 | 1.5° | ~6 |
| D24 | 1.25° | ~5 |
| D27 | 1.11° | ~4.4 |
| D30 | 5°/7°/8° bands | ~20 / 28 / 32 min per band (unequal) |
| D40 | 0.75° | ~3 |
| D45 | 0.667° | ~2.7 |
| D60 | 0.5° | ~2 |

- Worst case: if the lagna sits just inside a part boundary, even a 1-minute error can flip the varga lagna. So "minutes per sign" is a mean dwell time, not a guaranteed tolerance. The app should display the distance (in time) to the nearest varga boundary for each varga lagna.

**Worked example [DERIVED]: planet at sidereal Taurus 17°40′ (λ = 47.6667°)** (script-checked)
- Taurus is s = 1: even and fixed. d = 17.667°.
  - D2: even, second half → Leo (Sun hora).
  - D3: i = 1 → 5th from Taurus = Virgo.
  - D4: i = 2 → 7th = Scorpio.
  - D7: i = 4; even → 7th (Scorpio) + 4 = Pisces.
  - D9: floor(47.667/3.333) = 14 → 14 mod 12 = 2 = Gemini. Rule check: fixed starts at the 9th (Capricorn) + 5 = Gemini.
  - D10: i = 5; even → 9th (Capricorn) + 5 = Gemini.
  - D12: i = 7 → Sagittarius.
  - D16: i = 9; fixed → Leo + 9 = Taurus.
  - D20: i = 11; fixed → Sagittarius + 11 = Scorpio.
  - D24: i = 14; even → Cancer + 14 = Virgo.
  - D27: i = 15; earth → Cancer + 15 = Libra.
  - D30: even, 12–20° → Pisces (Jupiter).
  - D40: i = 23; even → Libra + 23 = Virgo.
  - D45: i = 26; fixed → Leo + 26 = Libra.
  - D60: i = 35 (36th part). From the sign → Taurus + 35 = Aries. From Aries → Pisces. Name: an even sign uses the reversed list, so part 36 = name #25, "Deva" (B).
- Second check: λ = 4°20′ Aries gives D9 Taurus (pada 2 of Ashwini = 2nd navamsa) and D60 Sagittarius (part 9) under both D60 readings, since Aries is the start sign.

### Inferences
- [DERIVED] Implement every varga as `(start(s, N, scheme) + floor(d·N/30)) % 12`, with D2 and D30 as special cases. Use a scheme parameter per varga (BPHS default plus alternatives) and show the scheme name in the UI.
- [DERIVED] Texts disagree on which vargas are needed: BJ uses 6, Saravali 7, Phaladeepika 10, and BPHS 16. Even BPHS's D1 strength uses 7 vargas (Saptavargaja bala). A "D1-only" reading therefore cannot reproduce BPHS's own Shadbala. Phaladeepika III.3's weighting (rasi full, vargas ½ or ¼) supports teaching D1 first and vargas as modifiers.

### Gaps
- Which varga each Saptavarga Vimshopaka weight belongs to (readings (a) and (b)): needs a check against the printed page and the Sanskrit.
- BJ/Saravali/Phaladeepika verse texts for D10, D16 and D60 rules were not compared (Phaladeepika III.1 lists them but its rules were not read).
- Classical source for the "Kashinatha hora" and "Jagannatha drekkana" names: found only in software. [MODERN]

---

## 8. Shadbala (six-fold strength), required minimums, Ishta/Kashta phala, Bhava bala

### Takeaway
BPHS Ch.27 defines the six balas: Sthana (uchcha + saptavargaja + ojayugma + kendradi + drekkana), Dig, Kala (natonnata, paksha, tribhaga, abda/masa/vara/hora, ayana, yuddha), Cheshta, Naisargika and Drik. Required totals (v.32-33): Sun 390, Moon 360, Mars 300, Mercury 420, Jupiter 390, Venus 330, Saturn 300 virupas (= 6.5, 6, 5, 7, 6.5, 5.5, 5 rupas). Ishta/Kashta in Santhanam's BPHS Ch.28 uses uchcha and cheshta *rasmis*. Bhava bala is in Ch.27 v.26-31.

### Cited Findings
- **Sthana bala, uchcha** (v.1): (planet − deep debilitation point), normalised to ≤ 180°, ÷ 3 = virupas (max 60). Santhanam's example: Sun at Pisces 12°15′ → (342°15′ − 190°)/3 = 50.75. — [BPHS-S Vol1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt)
- **Saptavargaja** (v.2-4): in each of D1, D2, D3, D7, D9, D12 and D30, a planet gets: moolatrikona 45, own 30, adhimitra 20, mitra 15, sama 10, shatru 4, adhishatru 2. Santhanam's note: compound relationships are taken from the rasi chart. — [BPHS-S Vol1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt)
- **Ojayugmarasyamsa** (v.4½): Moon and Venus in even rasi get 15; others in odd rasi get 15; the same again for navamsa. **OCR/translation flag:** Santhanam's note says "35 Virupas", which contradicts the verse's "quarter of Rupa (i.e. 15 Virupas)". Use 15. — [BPHS-S Vol1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt)
- **Kendradi** (v.5): kendra 60, panaphara 30, apoklima 15. — [BPHS-S Vol1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt)
- **Drekkana bala** (v.6): male planets (Sun, Mars, Jupiter) in the 1st drekkana, female (Moon, Venus) in the 2nd, neuter (Mercury, Saturn) in the 3rd get 15. — [BPHS-S Vol1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt)
- **Dig bala** (v.7):
  - Subtract the 4th cusp from Sun/Mars, the 7th cusp from Jupiter/Mercury, the 10th cusp from Venus/Moon, and the ascendant from Saturn. Normalise to ≤ 180, then ÷ 3.
  - Full strength: Jupiter/Mercury in the 1st, Moon/Venus in the 4th, Saturn in the 7th, Sun/Mars in the 10th. — [BPHS-S Vol1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt)
- **Kala bala** (v.8-17):
  - Natonnata: Moon, Mars and Saturn are strong at midnight; Sun, Jupiter and Venus at noon; Mercury always gets 60.
  - Paksha (v.10-11): (Moon − Sun, ≤ 180)/3 for benefics; 60 − that for malefics; the Moon's value is doubled.
  - Tribhaga (v.12): day thirds go to Mercury, Sun, Saturn; night thirds to Moon, Venus, Mars; Jupiter always gets 60.
  - Abda/Masa/Vara/Hora lords (v.13): 15/30/45/60.
  - Ayana (v.15-17): khandas 45, 33, 12, based on declination; the Sun's value is doubled.
  - Yuddha (v.20): see section 6. — [BPHS-S Vol1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt)
- **Naisargika** (v.14): 60/7 × (1…7) for Saturn, Mars, Mercury, Jupiter, Venus, Moon, Sun. PyJHora: [60.00, 51.43, 17.14, 25.71, 34.29, 42.86, 8.57] for Sun…Saturn. — [BPHS-S Vol1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt), [PyJHora const.py](https://raw.githubusercontent.com/amanmavi-max/PyJHora__/main/src/jhora/const.py)
- **Cheshta** (v.18, 21-25):
  - Sun's Cheshta = its Ayana bala; Moon's = its Paksha bala.
  - Mars–Saturn: cheshta kendra = shighrocca − (mean + true)/2, ≤ 180, ÷ 3.
  - Alternative: the eight-motion table (section 6). — [BPHS-S Vol1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt)
- **Drik** (v.19): see section 5. Nodes are not included in Shadbala (Santhanam note). — [BPHS-S Vol1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt)
- **Required minimums** (v.32-33): Sun 6.5, Moon 6.0, Mars 5.0, Mercury 7.0, Jupiter 6.5, Venus 5.5, Saturn 5.0 rupas. Santhanam adds: "Saturn's extreme strength will give long life as well as miseries."
  - v.34-36: component minimums (Sthana, Dig, Kala, Cheshta, Ayana) are 165, 35, 50, 112, 30 for Jupiter, Mercury and Sun; 133, 50, 30, 100, 40 for Moon and Venus; 96, 30, 40, 67, 20 for Mars and Saturn. The Moon/Venus Ayana value is OCR "4a", read as 40. — [BPHS-S Vol1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt)
- **Ishta/Kashta**, from BPHS-S Ch.28 (Santhanam):
  - v.2 Uchcha rasmi: (planet − debilitation point, ≤ 6 signs) + 1 sign; degrees ×2.
  - v.3-4 Cheshta rasmi: from the cheshta kendra, same method. Sun's cheshta kendra = sayana Sun + 3 signs; Moon's = Moon − Sun.
  - v.5 Shubha rasmi = (UR + CR)/2; Ashubha = 8 − Shubha.
  - v.6 **Ishta phala** = [10(CR − 1) + 10(UR − 1)]/2; **Kashta** = 60 − Ishta.
  - v.9 Subhanka by dignity: exaltation 45, moolatrikona 30, own 22, adhimitra 15, mitra 8, sama 4, shatru 2, adhishatru 0, debilitation; halved "in other Vargas".
  - v.10: "auspicious in the first five … the sixth place … equal … other three … inauspicious." — [BPHS-S Vol1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt)
  - **Disagreement:** many modern software tools compute Ishta = √(Uchcha bala × Cheshta bala) (virupas). I did not find that formula in Santhanam's BPHS Ch.28. Its source (e.g., Sripati, B.V. Raman) is [UNVERIFIED] here.
- **Bhava bala** (v.26-31):
  - Bhava digbala: subtract a reference cusp from the bhava longitude.
    - Descendant for bhavas in Gemini, Virgo, Libra, Aquarius or the first half of Sagittarius.
    - Nadir for Aries, Taurus, Leo, the first half of Capricorn or the second half of Sagittarius.
    - Ascendant for Cancer or Scorpio.
    - Meridian for the second half of Capricorn or Pisces.
    - Then normalise to ≤ 180 and ÷ 3.
  - Adjust ±¼ for benefic or malefic aspect, add the Jupiter and Mercury aspect values, then add the bhava lord's Shadbala.
  - v.30-31: +60 if Jupiter or Mercury occupies the bhava; −60 for Saturn, Mars or Sun. +15 for shirshodaya signs in a day birth, dual signs at twilight, prishtodaya signs at night.
  - PyJHora uses a 7.0 rupa minimum for Bhava bala (`minimum_bhava_bala_rupa = 7.0`). [MODERN; no BPHS verse located for this threshold] — [BPHS-S Vol1](https://archive.org/download/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt), [PyJHora const.py](https://raw.githubusercontent.com/amanmavi-max/PyJHora__/main/src/jhora/const.py)

### Inferences
- [DERIVED] Shadbala depends on vargas (Saptavargaja), on aspects (Drik, using the Ch.26 curve), on Sripati-type cusps (Dig bala, Bhava bala) and on astronomy (cheshta kendra, declination). An app should state its ayanamsa and house-cusp choices because they change the result.

### Gaps
- Ayana bala formula details and the Abda/Masa lord determination are OCR-heavy; I did not transcribe them in full.
- B.V. Raman's *Graha and Bhava Balas* was not accessible; differences between it and Santhanam (e.g., the ojayugma 15 vs "35") are unchecked.

---

## 9. Ashtakavarga: BAV tables, SAV 337, interpretation, shodhana, transits, kakshya (with worked examples)

### Takeaway
BPHS Ch.66 gives each planet's benefic places (rekhaprada) and malefic places (karanaprada). Note: in BPHS/Santhanam, *rekhas (lines) = benefic* and *dots (bindus) = malefic*, the opposite of common modern usage. The standard tables total 48, 49, 39, 54, 56, 52, 39 = 337.
- BPHS Ch.72: SAV >30 good, 25–30 medium, <25 bad.
- Phaladeepika XXIII.20: SAV >28 good.
- Trikona shodhana (BPHS Ch.67) and ekadhipatya shodhana (Ch.68) reduce the BAVs.
- Kakshya: PD XXIII.18-19 gives eight 3°45′ divisions, Saturn first … Lagna last.
- PVR's Example 110 (Indira Gandhi) shows a kakshya transit reading.

### Cited Findings
- **Rekha vs bindu convention**: BPHS-S Ch.66 v.13-19 names "Karanaprada (dot significators)" as inauspicious places. v.43 onwards lists the auspicious (rekha) places, e.g. Sun's AV: "Saturn, Mars and the Sun in the 2nd, the 8th and the 1st …".
  - The Vol 2 note says the dot-marked houses are unfavourable in transit.
  - BPHS-S Ch.72 counts "rekhas" in the SAV. — [BPHS-S Vol2](https://archive.org/download/BPHSEnglish/BPHS%20-%202%20RSanthanam_djvu.txt)
  - PVR [MODERN] says this is "merely a problem of different naming conventions" (p.161). — [PVR textbook](https://www.vedicastrologer.org/articles/vedic_astro_textbook.pdf)
- **BAV benefic places** (houses counted from each contributor). Cross-checked against PyJHora `ashtaka_varga_dict`, which follows Parashara (see the Moon/Venus check below).

| BAV of ↓ / from → | Sun | Moon | Mars | Mercury | Jupiter | Venus | Saturn | Lagna | Total |
|---|---|---|---|---|---|---|---|---|---|
| Sun | 1,2,4,7,8,9,10,11 | 3,6,10,11 | 1,2,4,7,8,9,10,11 | 3,5,6,9,10,11,12 | 5,6,9,11 | 6,7,12 | 1,2,4,7,8,9,10,11 | 3,4,6,10,11,12 | **48** |
| Moon | 3,6,7,8,10,11 | 1,3,6,7,9,10,11 | 2,3,5,6,10,11 | 1,3,4,5,7,8,10,11 | 1,2,4,7,8,10,11 | 3,4,5,7,9,10,11 | 3,5,6,11 | 3,6,10,11 | **49** |
| Mars | 3,5,6,10,11 | 3,6,11 | 1,2,4,7,8,10,11 | 3,5,6,11 | 6,10,11,12 | 6,8,11,12 | 1,4,7,8,9,10,11 | 1,3,6,10,11 | **39** |
| Mercury | 5,6,9,11,12 | 2,4,6,8,10,11 | 1,2,4,7,8,9,10,11 | 1,3,5,6,9,10,11,12 | 6,8,11,12 | 1,2,3,4,5,8,9,11 | 1,2,4,7,8,9,10,11 | 1,2,4,6,8,10,11 | **54** |
| Jupiter | 1,2,3,4,7,8,9,10,11 | 2,5,7,9,11 | 1,2,4,7,8,10,11 | 1,2,4,5,6,9,10,11 | 1,2,3,4,7,8,10,11 | 2,5,6,9,10,11 | 3,5,6,12 | 1,2,4,5,6,7,9,10,11 | **56** |
| Venus | 8,11,12 | 1,2,3,4,5,8,9,11,12 | 3,4,6,9,11,12 | 3,5,6,9,11 | 5,8,9,10,11 | 1,2,3,4,5,8,9,10,11 | 3,4,5,8,9,10,11 | 1,2,3,4,5,8,9,11 | **52** |
| Saturn | 1,2,4,7,8,10,11 | 3,6,11 | 3,5,6,10,11,12 | 6,8,9,10,11,12 | 5,6,11,12 | 6,11,12 | 3,5,6,11 | 1,3,4,6,10,11 | **39** |

- Source: [PyJHora const.py](https://raw.githubusercontent.com/amanmavi-max/PyJHora__/main/src/jhora/const.py). [DERIVED] I summed the row totals myself; they total 337. The rule text is in BPHS-S Ch.66 — [BPHS-S Vol2](https://archive.org/download/BPHSEnglish/BPHS%20-%202%20RSanthanam_djvu.txt).
- PyJHora also has a Lagna BAV row (key "7"), which totals 49 by my count. [MODERN]
- **Parashara vs Varahamihira** (PVR, pp.161-162) [MODERN, summarising the classics]:
  1. Moon's AV: Parashara puts a benefic place in the 9th from the Moon and a malefic one in the 9th from Mars. Varahamihira reverses this.
  2. Moon's AV: Parashara puts a benefic place in the 2nd from Jupiter and a malefic one in the 12th from Jupiter. Varahamihira reverses this.
  3. Venus's AV: Parashara puts a benefic place in the 4th from Mars and a malefic one in the 5th from Mars. Varahamihira reverses this.
  - PVR follows Parashara. His reason: Parashara lists malefic counts, malefic references and benefic references, which works as a corruption-resistant "checksum". — [PVR textbook](https://www.vedicastrologer.org/articles/vedic_astro_textbook.pdf)
  - [DERIVED] The table above has Moon-from-Moon including 9, Moon-from-Mars excluding 9, Moon-from-Jupiter including 2 and excluding 12, and Venus-from-Mars including 4 and excluding 5. So it follows Parashara.
- **SAV interpretation, BPHS** (BPHS-S Ch.72 v.1-10):
  - SAV = sum of the 7 planets' rekhas per sign.
  - "more than 30 rekhas gives favourable effects, … between 25 and 30 … medium … less than 25 … adverse".
  - Do auspicious work when the relevant planet (e.g., the Moon) is in a high-rekha sign.
  - 11th > 10th, 12th < 11th, and the lagna highest = wealthy (v.7-8).
  - Thirds of the chart: houses 1–4 = childhood, 5–8 = youth, 9–12 = old age (v.9-10).
  - The translator's note says fewer than 25 in the 6th, 8th or 12th is favourable. — [BPHS-S Vol2](https://archive.org/download/BPHSEnglish/BPHS%20-%202%20RSanthanam_djvu.txt)
- **SAV interpretation, Phaladeepika** (PD XXIII.20): when a sign's SAV figure exceeds 28, planets transiting it give good effects, and "any number falling short of that particular figure produces danger, or sorrow proportionately".
  - XXIII.21 applies 28 as the threshold to the sum of benefic dots in houses counted from the Moon.
  - **Disagreement:** BPHS uses 25/30 and PD uses 28. [DERIVED] 28 ≈ 337/12 = 28.08. — [PD](https://archive.org/details/phaladeepika-2nd-ed.-1950-by-v-subrahmanya-sastri)
- **BAV transit rule (PVR, pp.330-331)** [MODERN]:
  - "A planet with 6 or 7 rekhas in its transit rasi in its BAV invariably brings excellent results. A planet with 1 or 0 rekhas … very poor results."
  - "SAV will dominate over the BAVs if it has too many or too few rekhas". In his scheme, 25 or fewer in SAV is unfavourable.
  - He applies the method to divisional-chart BAVs too (D-10 for career). — [PVR textbook](https://www.vedicastrologer.org/articles/vedic_astro_textbook.pdf)
- **Trikona shodhana** (BPHS-S Ch.67 v.1-5):
  - Trines = {Ar, Le, Sg}, {Ta, Vi, Cp}, {Ge, Li, Aq}, {Cn, Sc, Pi}.
  - Reduce by the smallest of the three. The OCR wording is garbled: "the rasi which has lesser number of rekhas…".
  - "No trikona-shodhana is necessary if any of the trikona rasi has no rekha". If all three are equal, write zero in all.
  - Ekadhipatya follows. — [BPHS-S Vol2](https://archive.org/download/BPHSEnglish/BPHS%20-%202%20RSanthanam_djvu.txt)
- **Ekadhipatya shodhana** (BPHS-S Ch.68 v.1-5): applied to the two signs of one planet, and only if both are non-zero after trikona shodhana.
  1. Both empty of planets with unequal numbers: both get the smaller number.
  2. Both occupied: no reduction.
  3. Occupied sign smaller, unoccupied sign larger: the larger is reduced by the smaller, and the occupied sign stays unchanged.
  4. Occupied sign larger: the unoccupied sign is reduced. The OCR is truncated, so further sub-rules are not captured.
  - Sun and Moon own one sign each, so they are exempt [DERIVED].
  - PVR [MODERN] notes "controversies in the exact definitions of the reductions" (p.339). — [BPHS-S Vol2](https://archive.org/download/BPHSEnglish/BPHS%20-%202%20RSanthanam_djvu.txt), [PVR textbook](https://www.vedicastrologer.org/articles/vedic_astro_textbook.pdf)
- **Kakshya**:
  - PD XXIII.18 lists "The Lagna, the Moon, Mercury, Venus, the Sun, Mars, Jupiter and Saturn" as the lords of the eight rows (the table layout).
  - XXIII.19: "Divide the Rasi into 8 equal divisions. The first division belongs to Saturn; the 2nd to Jupiter … During a planet's transit over the last division, any benefic dot put forth by the Lagna attains its fruition."
  - So the kakshya order is Saturn, Jupiter, Mars, Sun, Venus, Mercury, Moon, Lagna, each 3°45′. — [PD](https://archive.org/details/phaladeepika-2nd-ed.-1950-by-v-subrahmanya-sastri)
  - PVR Table 60 (p.333) [MODERN] gives the same: 0–3°45′ Saturn; 3°45′–7°30′ Jupiter; 7°30′–11°15′ Mars; 11°15′–15° Sun; 15°–18°45′ Venus; 18°45′–22°30′ Mercury; 22°30′–26°15′ Moon; 26°15′–30° Lagna.
  - PVR: "When a planet is in Saturn's kakshya, its placement with respect to Saturn is the most important." A kakshya "has a rekha in a planet's PAV [prastara AV] if that planet is benefic in that rasi with respect to the kakshya lord." — [PVR textbook](https://www.vedicastrologer.org/articles/vedic_astro_textbook.pdf)

**Published worked examples [MODERN, PVR]**
- **Example 109 (pp.334-335):**
  - Mercury at 16° Cancer is in Venus's kakshya. Jupiter at 24° Virgo is in the Moon's kakshya. Venus at 4° Scorpio is in Jupiter's kakshya.
  - Suppose Venus has 5 rekhas in Scorpio. If Jupiter is not one of the 5 contributors, then "Venusian transit between 3°45′ and 7°30′ in Sc will not be favorable". — [PVR textbook](https://www.vedicastrologer.org/articles/vedic_astro_textbook.pdf)
- **Example 110: Indira Gandhi's assassination (pp.335-337; chart on p.336):**
  - Transit Sun at 14°24′ Libra is in its own (Sun) kakshya. "Sun is benefic in Li only with respect to lagna, Moon, Mercury, Jupiter and Saturn", so the Sun kakshya there has no rekha.
  - Kakshyas of the other transit planets: Moon in Sun's, Mars in Moon's, Mercury in Lagna's, Jupiter in Venus's, Venus in Mercury's, Saturn in Moon's.
  - "Only Moon and Mercury are in kakshyas with rekhas. With 5 out of 7 planets transiting in kakshyas without rekhas, including Vimsottari dasa lord Saturn, it is not a favorable time".
  - PVR cautions that the technique is only for fine-tuning alongside dasas and other methods. — [PVR textbook](https://www.vedicastrologer.org/articles/vedic_astro_textbook.pdf)
- **Example 108: A.B. Vajpayee's D-10 ashtakavarga and transit of March 19, 1998 (pp.331-333)** — full table as published:

| | Ar | Ta | Ge | Cn | Le | Vi | Li | Sc | Sg | Cp | Aq | Pi |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Sun | 5 | 3 | 6 | 2 | 3 | 4 | 7 | 6 | 3 | 3 | 2 | 4 |
| Moon | 2 | 4 | 2 | 3 | 6 | 6 | 4 | 4 | 4 | 6 | 3 | 5 |
| Mars | 3 | 4 | 4 | 3 | 4 | 2 | 2 | 5 | 3 | 4 | 1 | 4 |
| Merc | 4 | 4 | 6 | 4 | 6 | 5 | 3 | 6 | 4 | 5 | 4 | 3 |
| Jup | 4 | 6 | 4 | 2 | 3 | 8 | 3 | 6 | 4 | 3 | 7 | 6 |
| Ven | 2 | 4 | 6 | 4 | 3 | 5 | 3 | 5 | 5 | 6 | 5 | 4 |
| Sat | 3 | 1 | 5 | 2 | 3 | 3 | 4 | 3 | 5 | 4 | 2 | 4 |
| **SAV** | 23 | 26 | 33 | 20 | 28 | 33 | 26 | 35 | 28 | 31 | 24 | 30 |

  - PVR's reading: Sun, Mars, Mercury and Saturn transit Pisces (SAV 30). Venus, the natal D-10 GL lord, transits Capricorn (SAV 31; Venus's BAV 6). The Moon is in Scorpio (35). Jupiter, the dasa lord, is in Aquarius (SAV 24 but BAV 7). So "6 out of 7 planets are in rasis that are very strong in D-10 SAV". He became PM (p.332). — [PVR textbook](https://www.vedicastrologer.org/articles/vedic_astro_textbook.pdf)
  - [DERIVED] The SAV row sums to 337, as every SAV must.

**Constructed illustration [DERIVED]: reading one transit through BAV, SAV and kakshya**
- Suppose natal Mercury is in Aries and Saturn transits Scorpio at 20°.
- Step 1, kakshya: 20° lies in 18°45′–22°30′, which is Mercury's kakshya (PD XXIII.19).
- Step 2, kakshya lord's contribution: in Saturn's BAV, Mercury contributes in houses 6, 8, 9, 10, 11, 12 from Mercury (table above). Scorpio is the 8th from Aries, so Mercury gives Saturn a rekha there. The kakshya "has a rekha" (PVR's PAV definition), which favours this 3°45′ stretch.
  - If natal Mercury were in Taurus, Scorpio would be the 7th from Mercury. That is not a Saturn-BAV place from Mercury, so the stretch would have no rekha.
- Step 3, Saturn's total BAV in Scorpio: sum the contributions from all 8 references (0–8). By PVR's rule, 6–7 = excellent and 0–1 = very poor.
- Step 4, SAV of Scorpio: compare with BPHS 72 (>30 good, <25 bad) or PD XXIII.20 (>28 good). Per PVR, an extreme SAV dominates.
- Step 5: present the four facts together (kakshya lord, rekha present or not, BAV count, SAV count). Do not merge them into one verdict.

### Inferences
- [DERIVED] Data model for an app: a PAV/prastara matrix `contrib[planet][reference][sign] ∈ {0,1}`. BAV = sum over references. SAV = sum over the 7 planets (Lagna BAV excluded). Kakshya lookup = `kakshya_lord[floor(d/3.75)]` with the order [Sa, Ju, Ma, Su, Ve, Me, Mo, Lagna]. Kakshya rekha = `contrib[transiting_planet][kakshya_lord][sign]`.
- [DERIVED] Keep two SAV interpretation presets: "BPHS 72" (25/30) and "Phaladeepika 23" (28). Display "rekha (benefic)" terminology with a note on the bindu naming conventions.

### Gaps
- BPHS's own kakshya verses (if any) were not located; the kakshya order is cited from Phaladeepika.
- Shodhya pinda (rashi/graha gunakara) numeric multipliers were not extracted. PVR summarises the timing use (pp.337-339) but warns that results are inconsistent.
- Full text of the Ch.68 ekadhipatya sub-rules beyond rule 4 is OCR-truncated.
