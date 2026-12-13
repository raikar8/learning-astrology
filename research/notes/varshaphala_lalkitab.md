# Varshaphala (Tajika annual horoscopy) and Lal Kitab: sources, calculation rules, and relation to Parashari astrology

Scope note for the report writer: these notes are for a learner syllabus and an app that shows calculations and the reasoning behind traditional statements. They do not make predictions or recommend remedies. The most authoritative source I could read in full online is Martin Gansten's critical edition and translation of Balabhadra's *Hāyanaratna* (1649 CE; Brill, 2020, open access; also free on WisdomLib). It quotes verse-numbered rules from Nīlakaṇṭha's *Saṃjñātantra* and *Varṣatantra*, Samarasiṃha, Yādava's *Tājikayogasudhānidhi*, Tejaḥsiṃha's *Daivajñālaṃkṛti* and others. When a rule below is cited "via Hayanaratna", the verse number belongs to the text it quotes, as given by Gansten. I did not read Nīlakaṇṭha's text directly in translation.

Source labels used below:
- Classical rules are cited as text plus verse.
- PyJHora is open-source Python, v5.0.6. I downloaded the wheel and read its code, so those findings are direct code reading. It is labelled "modern/secondary (PyJHora / P.V.R. Narasimha Rao's JHora lineage)".
- OnlineJyotish, AstroSage and similar sites are labelled "modern/secondary".

---

## Q1. Varshaphala / Tajika: origin, authentic source texts, reliable translations

### Takeaway
Tājika is Hellenistic astrology as reshaped in the Perso-Arabic world, brought into Sanskrit in western India around the 13th century. It stayed a separate school next to the indigenous (Parāśarī) system. For the last six or seven centuries it has been almost the same thing as *varṣaphala*, annual (solar-return) prediction. Nīlakaṇṭha's *Tājikanīlakaṇṭhī* (*Saṃjñātantra* + *Varṣatantra*, 16th c.) is the standard text in practice. The best scholarly entry point is Gansten's translation of Balabhadra's *Hāyanaratna* (1649).

### Cited Findings
**Origin and transmission**
- Gansten describes three strata of Indian astrology: (1) pre-Hellenistic astral divination based on lunar phases and nakṣatras; (2) Hellenistic horoscopy in the early centuries CE; (3) a Perso-Arabic transmission about a millennium later. The third began in Saurāṣṭra (Gujarat) "between the tenth and the thirteenth century CE, probably closer to the latter" — [Gansten, Hāyanaratna intro §1](https://www.wisdomlib.org/hinduism/book/hayanaratna-the-jewel-of-annual-astrology/d/doc1500866.html)
- "Tājika/Tājaka" comes from Persian *tāzīg* ("Arab"), itself from the Arabic tribal name Ṭayyiʾ. Gansten calls Tājika an amalgam drawn from Persia, Byzantium, Syria and India. It formed a separate school next to the existing Indian system rather than merging with it. It took root in India between the 13th and 16th centuries. For "the past six or seven centuries" it has been largely synonymous with *varṣaphala*, a procedure not known in India before Tājika — [Gansten intro §1](https://www.wisdomlib.org/hinduism/book/hayanaratna-the-jewel-of-annual-astrology/d/doc1500866.html)
- David Pingree (1933–2005) is credited with most Western knowledge of Tājika — [Gansten intro §1](https://www.wisdomlib.org/hinduism/book/hayanaratna-the-jewel-of-annual-astrology/d/doc1500866.html)
- Wikipedia calls Tājika one of three systems of Indian astrology, alongside Parāśarī and Jaimini. It says "tājika" means Persian, and that the system's 16 yogas have Persian/Arabic names — [Wikipedia: Tajika Jyotish](https://en.wikipedia.org/wiki/Tajika_Jyotish)

**Texts and authors**
- *Tājikanīlakaṇṭhī* by Nīlakaṇṭha Daivajña has two parts: *Saṃjñā-tantra* (fundamentals and terminology) and *Varṣa-tantra* (annual techniques) — [Wikipedia: Tajika Neelakanthi](https://en.wikipedia.org/wiki/Tajika_Neelakanthi)
- Sources disagree on the date. English Wikipedia gives Śaka 1509 = 1587 CE ([Tajika Neelakanthi](https://en.wikipedia.org/wiki/Tajika_Neelakanthi)). The Tajika Jyotish article gives 1544 CE ([Tajika Jyotish](https://en.wikipedia.org/wiki/Tajika_Jyotish)).
- Verses from Nīlakaṇṭha that Gansten cites include *Saṃjñātantra* 1.16, 1.30, 1.33–38, 1.40, 1.66, 2.14, 2.17 and 3.5, and *Varṣatantra* 1.3–5, 2.1 and 17.1–4. See the sections linked in Q2. A Prashna Tantra appears in the brief's framing. An Exotic India listing describes the Saxena translation as covering "annual horoscopy and horary astrology", but I could not confirm that a separate Praśna-tantra is part of the work — [Exotic India listing](https://www.exoticindia.com/book/details/tajik-neelkanthi-classic-on-annual-horoscopy-and-horary-astrology-IDK093/)
- Samarasiṃha's *Tājikaśāstra* (the *Tājikatantrasāra* of the brief) is cited throughout the Hāyanaratna as an early authority: year length, muntha, aspects, puṇya saham, the lord of the year, and periods — [Gansten ch.1.6](https://www.wisdomlib.org/hinduism/book/hayanaratna-the-jewel-of-annual-astrology/d/doc1500887.html); [ch.5.8](https://www.wisdomlib.org/hinduism/book/hayanaratna-the-jewel-of-annual-astrology/d/doc1500936.html)
- Other Tājika authorities Gansten cites: Tejaḥsiṃha (*Daivajñālaṃkṛti*), Yādava (*Tājikayogasudhānidhi*), Vāmana, Maṇittha (*Varṣaphala*), Haribhaṭṭa (*Tājikasāra*), Gaṇeśa Daivajña (*Tājikabhūṣaṇa*), Keśava (*Paddhati*), *Tājikamuktāvalī*, *Tājikālaṃkāra*, *Tājikakaustubha* and *Tājikatilaka* — [Gansten ch.5.8](https://www.wisdomlib.org/hinduism/book/hayanaratna-the-jewel-of-annual-astrology/d/doc1500936.html); [ch.4.2](https://www.wisdomlib.org/hinduism/book/hayanaratna-the-jewel-of-annual-astrology/d/doc1500922.html). A full list of works cited is in [intro §6.1](https://www.wisdomlib.org/hinduism/book/hayanaratna-the-jewel-of-annual-astrology/d/doc1500871.html).
- Balabhadra Daivajña wrote the *Hāyanaratna* in 1649 CE as court astrologer to Shāh Shujāʿ, governor of Bengal. Gansten's edition is a parallel Sanskrit-English critical edition, Sir Henry Wellcome Asian Series vol. 19 (Brill 2020) — [DOAB record](https://directory.doabooks.org/handle/20.500.12854/26878); [OAPEN](https://library.oapen.org/handle/20.500.12657/42540)

**Translations and modern books (by reliability)**
- Scholarly: Gansten (2020), *The Jewel of Annual Astrology* (Hāyanaratna). Open access, with critical apparatus and verse numbers — [OAPEN](https://library.oapen.org/handle/20.500.12657/42540); [WisdomLib full text](https://www.wisdomlib.org/hinduism/book/hayanaratna-the-jewel-of-annual-astrology)
- Tājikanīlakaṇṭhī, Hindi: an edition with translation by Pt. Mahidhar Sharma is digitized on the Internet Archive — [archive.org](https://archive.org/details/tajika_nilakanthi/page/n0). Wikipedia also cites a Chaukhamba (Varanasi) 1976 edition with translation and commentary — [Wikipedia](https://en.wikipedia.org/wiki/Tajika_Neelakanthi)
- Tājikanīlakaṇṭhī, English: D.P. Saxena (Ranjan Publications, 2007). The translator says it is not verbatim but "a translation of ideas contained in the Sanskrit Slokas", so it is less suitable for verse-level citation — [Exotic India](https://exoticindiaart.com/book/details/tajik-neelkanthi-classic-on-annual-horoscopy-and-horary-astrology-idk093)
- B.V. Raman, *Varshaphal or the Hindu Progressed Horoscope* (modern/secondary). The idea dates from 1931, at the urging of his grandfather B. Suryanarain Rao. Ch.1 covers Parasari, Jaimini, Tajaka, "Nilakanta and Kesava" and their differences. Ch.2 covers erecting the progressed horoscope (Methods A and B, a Tajaka table for the year). The 13th edition (1992) added a chapter on Muntha, all 35 Sahams, a chapter on Yogas, and "Hints for Judgment" — [Exotic India listing](https://www.exoticindiaart.com/book/details/varshaphal-or-hindu-progressed-horoscope-NAE041/)
- K.S. Charak, *A Textbook of Varshaphala* (UMA Publications, 1996), and Shankar Adawal, *Tajik Shastra and Annual Horoscopy* (Sagar, 2013). Both are modern/secondary; Wikipedia cites them — [Wikipedia: Tajika Jyotish](https://en.wikipedia.org/wiki/Tajika_Jyotish)

### Inferences
- For an app that must cite verse numbers, Gansten's Hāyanaratna is the best reference layer. It cites Nīlakaṇṭha by verse and openly records disagreements among authorities. Saxena's paraphrase and Raman's manual work better as pedagogical secondary sources.
- The "Tajika = Persian-influenced" framing is solid. The specific Arabic sources (Sahl ibn Bishr is named in Gansten's notes on aspects; see Q2) are discussed in Gansten intro §2, which I did not fetch.

### Gaps
- Exact dates of Samarasiṃha's *Tājikaśāstra/Tājikatantrasāra* and of Keśava's *Varṣaphala-paddhati* were not found in the sections I read (likely in Gansten intro §2 and §6.1: [§2](https://www.wisdomlib.org/hinduism/book/hayanaratna-the-jewel-of-annual-astrology/d/doc1500867.html), [§6.1](https://www.wisdomlib.org/hinduism/book/hayanaratna-the-jewel-of-annual-astrology/d/doc1500871.html)). Marked unverified.
- The 1544 vs 1587 date conflict for the Tājikanīlakaṇṭhī is unresolved.
- I found no writing by K.N. Rao on Varshaphala itself. His only appearance is indirect (see Q2, year length).

---

## Q2. Varshaphala calculation rules an app could demonstrate

### Takeaway
Every core step can be computed and has a citable rule:
- year start (solar return)
- Muntha (natal lagna + completed years, mod 12)
- the five candidates for Lord of the Year, then selection by aspect to the Varṣa-lagna, then strength
- sign-based aspects with orbs (Sun 15, Moon 12, Mars 8, Mercury 7, Venus 7, Jupiter 9, Saturn 9)
- the 16 yogas
- sahams (Puṇya = Asc + Moon − Sun by day, reversed at night, with a disputed +30° correction)
- Pātyāṃśa/Pātyāyinī periods
- harṣa bala and pañcavargīya bala

Several of these steps have well-documented disagreements among classical authors. The app should show them as alternatives rather than pick one silently.

### Cited Findings

**1. Year start (varṣa-praveśa)**
- The revolution is the moment the Sun's longitude equals its natal longitude (*Siddhāntaśiromaṇi* 1.19; Samarasiṃha; Nīlakaṇṭha *Varṣatantra* 1.5). It uses the solar year; lunar, lunisolar, nakṣatra and Jovian years are rejected — [Gansten ch.1.6](https://www.wisdomlib.org/hinduism/book/hayanaratna-the-jewel-of-annual-astrology/d/doc1500887.html)
- The traditional year constant is 365 days 15 ghaṭī 31 pala 30 vipala. Gansten gives this as 365.25875 days, within about 3½ minutes of the modern average (sidereal) value — [Gansten ch.1.6, n.2](https://www.wisdomlib.org/hinduism/book/hayanaratna-the-jewel-of-annual-astrology/d/doc1500887.html)
- Nīlakaṇṭha's shortcut (*Saṃjñātantra* 1.16; *Varṣatantra* 1.3–4): for each completed year add 1¼ days plus 21/40 ghaṭī (= 31 pala 30 vipala) to the weekday and time of birth, then reduce by 7 to get the weekday and time of the revolution. Yādava (*Tājikayogasudhānidhi* 1.9–10) multiplies elapsed years by 1;15,31,30 to the same effect — [Gansten ch.1.6](https://www.wisdomlib.org/hinduism/book/hayanaratna-the-jewel-of-annual-astrology/d/doc1500887.html)
- Disagreement over correcting the computed time:
  - Haribhaṭṭa (*Tājikasāra*) and Gaṇeśa (*Tājikabhūṣaṇa* 1.8–9) correct it when the Sun's longitudes don't match.
  - Balabhadra rejects this, except for a precession correction (he uses 1′ per year).
  - Gansten (n.16) notes that the true return interval varies by up to about 25 minutes because of perturbations, and that the Tājika authors' small misestimate of the sidereal year explains the discrepancies they saw.
  — [Gansten ch.1.6](https://www.wisdomlib.org/hinduism/book/hayanaratna-the-jewel-of-annual-astrology/d/doc1500887.html)
- Modern/secondary (PyJHora): the annual chart is found by computing the true moment the Sun returns to its natal sidereal longitude (`drik.next_solar_date`). An "approximate" table method is also provided. The year constant is `sidereal_year = 365.256364` ("From JHora"), alongside `tropical_year = 365.242190` — PyJHora 5.0.6 `jhora/horoscope/transit/tajaka.py` and `jhora/const.py` ([PyPI](https://pypi.org/project/pyjhora/); source read locally from the published wheel)
- Tropical vs sidereal disagreement (modern/secondary): P.V.R. Narasimha Rao (2014, "Re-defining Tajaka Varshaphal Charts") says astrologers "now-a-days use sidereal solar year". He proposes instead casting the chart "when Sun is exactly at the same tropical longitude as at birth", citing Parāśara's teaching on ayanas and seasons in *Viṣṇu Purāṇa* 2.8. He pairs this with Pushya-paksha ayanamsa and reports that divisional charts of the traditional varshaphal "never worked with any consistency" for him with Lahiri. He credits the inspiration to K.N. Rao, whom he found "using mean tropical solar year (365.242 days)" for dasa calculations (a different context, not varshaphala) — [PVR Rao, pp_tajaka.pdf](https://www.vedicastrologer.org/articles/pp_tajaka.pdf); see also [Saptarishis article](https://saptarishisshop.com/?p=25775)

**2. Muntha (munthahā / inthihā)**
- Rule: Muntha moves one sign per year from the natal ascendant. Samarasiṃha: divide the elapsed years by 12 and count the remainder from the natal ascendant. Nīlakaṇṭha states it in signs (*Saṃjñātantra* 1.66; *Varṣatantra* 2.1). Tejaḥsiṃha (*Daivajñālaṃkṛti* 13.1), Maṇittha (*Varṣaphala* 6–7) and Vāmana agree on one house per year — [Gansten ch.5.1](https://www.wisdomlib.org/hinduism/book/hayanaratna-the-jewel-of-annual-astrology/d/doc1500929.html)
- Variants:
  - *Tājikasāra* 126 adds the natal ascendant's degrees, giving Muntha a degree position.
  - *Tājikamuktāvalī-ṭippaṇī* 4.1–2 adds monthly and daily increments: a house's degrees ÷ 12 per month (2.5° for a 30° house is my arithmetic, not stated in the text), then ÷ days for the daily increment.
  — [Gansten ch.5.1](https://www.wisdomlib.org/hinduism/book/hayanaratna-the-jewel-of-annual-astrology/d/doc1500929.html)
- Modern/secondary (PyJHora): `muntha_house = (ascendant_house + years) % 12`, with years = completed years (0-indexed signs). Its comment reads: "at 51th year, 50th house … from lagna" — PyJHora `tajaka.py`
- Results of Muntha in each of the 12 houses are given in [Gansten ch.5.3](https://www.wisdomlib.org/hinduism/book/hayanaratna-the-jewel-of-annual-astrology/d/doc1500931.html). Not extracted, since the app should show reasoning rather than predictions.

**3. Lord of the Year (varṣeśa): the five candidates (pañcādhikārin) and selection**
- The five candidates (Samarasiṃha; Tejaḥsiṃha *Daivajñālaṃkṛti* 14.1; Maṇittha *Varṣaphala* 7–8; Vāmana; Yādava *Tājikayogasudhānidhi* 7.3–4):
  1. ruler of the natal ascendant
  2. ruler of the year's ascendant
  3. ruler of the Muntha sign
  4. the triplicity ruler (trairāśika)
  5. by a day revolution, the ruler of the sign the Sun occupies; by a night revolution, the ruler of the Moon's sign
  — [Gansten ch.5.8](https://www.wisdomlib.org/hinduism/book/hayanaratna-the-jewel-of-annual-astrology/d/doc1500936.html)
- Selection rules:
  - Primary test: the candidate must aspect the year's ascendant. Yādava 7.3–4: a strong planet that does not aspect it is not ruler, while even a weak planet that does aspect it is.
  - Tie-break 1: greater strength (Vāmana; *Tājikakaustubha*).
  - Tie-break 2: more claims among the five offices (Samarasiṃha; Yādava 7.4; *Tājikasāra* 99).
  - Tie-break 3: a fallback order that varies by text (Yādava 7.5–6, *Tājikakaustubha*, *Tājikatilaka*).
  - Strength thresholds (Yādava's commentary): "greater" means more than 10 units in the general five-dignity scheme and more than 5 in the detailed scheme.
  — [Gansten ch.5.8](https://www.wisdomlib.org/hinduism/book/hayanaratna-the-jewel-of-annual-astrology/d/doc1500936.html)
- If no candidate aspects the ascendant, the authorities disagree:
  - Yādava: the Muntha ruler.
  - Tuka Jyotirvid and *Tājikamuktāvalī-ṭippaṇī* 4.9: the year-ascendant ruler.
  - Gaṇeśa (*Tājikabhūṣaṇa* 1.37): the planet that aspected the year-ascendant's sign in the nativity.
  - Resolution: compare these by ṣaḍbala; on a tie, the Muntha ruler.
  — [Gansten ch.5.8](https://www.wisdomlib.org/hinduism/book/hayanaratna-the-jewel-of-annual-astrology/d/doc1500936.html)
- Triplicity rulers: two different tables appear in Gansten.
  - (a) Maṇittha/Tejaḥsiṃha (*Daivajñālaṃkṛti* 5.1), day/night: Ar Sun/Jup; Ta Ven/Moon; Ge Sat/Mer; Cn Ven/Mar; Le Jup/Sun; Vi Moon/Ven; Li Mer/Sat; Sc Mar/Ven; Sg Sat/Sat; Cp Mar/Mar; Aq Jup/Jup; Pi Moon/Moon.
  - (b) *Tājikamuktāvalī-ṭippaṇī* 1.12: a day/night/constant scheme by element (fire: Sun/Jup/Sat; earth: Ven/Moon/Mars; air: Sat/Mer/Jup; water: Ven/Mars/Moon). The stronger of the day/night ruler and the constant ruler is chosen (1.13).
  — [Gansten ch.5.7](https://www.wisdomlib.org/hinduism/book/hayanaratna-the-jewel-of-annual-astrology/d/doc1500935.html)
- Modern/secondary (PyJHora):
  - `tri_rasi_daytime_lords = [0,5,6,5,4,1,3,2,6,2,4,1]` and `tri_rasi_nighttime_lords = [4,1,3,2,0,5,6,5,6,2,4,1]` (0 = Sun … 6 = Saturn). These match table (a) exactly.
  - Its selection logic is its own simplification: first keep candidates with a *benefic* (3/5/9/11) aspect on the year-lagna, then a malefic aspect, then the highest pañca-vargīya bala above a threshold, and finally fall back to the Sun/Moon-sign lord. Rahu and Ketu are excluded.
  — PyJHora `tajaka.py` `_get_lord_candidates`, `_get_the_lord_of_tajaka_chart`; `const.py`

**4. Tājika aspects (dṛṣṭi): by sign distance**
- From Gansten ch.2.1 (Samarasiṃha; Vāmana; Haribhaṭṭa *Tājikasāra* 57; *Tājikayogasudhānidhi* 5.1):

  | Houses apart | Nature | Strength (Samarasiṃha) | Strength (Vāmana / Haribhaṭṭa) |
  |---|---|---|---|
  | 5/9 | open friendly | ¾ | ¾ |
  | 3/11 | secret friendly | ⅔ (3rd), ⅙ (11th) | ¼ |
  | 4/10 | secret enemy | ¼ | ½ |
  | 1/7 | open enemy | full | full |
  | same sign | inimical | full | — |

  Houses 2/6/8/12 are not listed at all, so they carry no aspect by omission. Gansten records that Balabhadra does not follow Nīlakaṇṭha's ratios. He also cites Sahl ibn Bishr as a related Arabic source — [Gansten ch.2.1](https://www.wisdomlib.org/hinduism/book/hayanaratna-the-jewel-of-annual-astrology/d/doc1500892.html)
- Aspects within 12° (or within the orb) give full results, with middling results beyond (Samarasiṃha, Vāmana, *Saṃjñātantra* 2.14) — [Gansten ch.2.1](https://www.wisdomlib.org/hinduism/book/hayanaratna-the-jewel-of-annual-astrology/d/doc1500892.html)
- Modern/secondary (PyJHora): benefic = 3/11 ("sextile", weak) and 5/9 ("trinal", strong); malefic = 4/10 ("square") and 1/7 ("opposition"); "neutral" = 2/12 only ("semi-sextile"). The brief's "neutral 2/6/8/12" classification is not confirmed by Gansten, who gives 2/6/8/12 no aspect, nor by PyJHora, which treats only 2/12 as neutral. Mark it unverified — PyJHora `tajaka.py`

**5. Orbs (dīptāṃśa)**
- Sun 15°, Moon 12°, Mars 8°, Mercury 7°, Venus 7°, Jupiter 9°, Saturn 9° (Tejaḥsiṃha *Daivajñālaṃkṛti* 8.9; Haribhaṭṭa *Tājikasāra* 88). Rāhu 12° per *Praśnavaiṣṇava*. They apply to the yogas from Itthaśāla onward — [Gansten ch.3.1](https://www.wisdomlib.org/hinduism/book/hayanaratna-the-jewel-of-annual-astrology/d/doc1500903.html)
- How two orbs combine: Gansten's text gives no "half the sum" rule. *Tājikatilaka* says to consider configurations "within their own orbs of light or within twelve degrees". The half-sum rule common in modern teaching is unverified from classical sources here — [Gansten ch.3.3](https://www.wisdomlib.org/hinduism/book/hayanaratna-the-jewel-of-annual-astrology/d/doc1500905.html)
- Modern/secondary (PyJHora): `deeptaamsa_of_planets=[15,12,8,7,9,7,9]` (Sun, Moon, Mars, Mercury, Jupiter, Venus, Saturn), the same values. Its Itthaśāla test requires each planet's within-sign degree to fall inside the *other* planet's orb range, which in effect means a distance ≤ the smaller orb. It also labels "Varthamana / Bhavishya / Poorna" types, with Poorna at ≤1°. Rahu and Ketu are excluded — PyJHora `tajaka.py` `both_planets_within_their_deeptamsa`; `utils.deeptaamsa_range_of_planet`

**6. The 16 yogas (configurations)**
- Order per *Tājikabhūṣaṇa* 4.4–6: ikkavāla, induvāra, itthaśāla, īsarāpha, nakta, yamayā, maṇaū, kambūla, gairikambūla, khallāsara, radda, duḥphālikuttha, dutthotthadabīra, tambīra, kuttha, duruḥpha. Spellings vary across manuscripts — [Gansten ch.3.1](https://www.wisdomlib.org/hinduism/book/hayanaratna-the-jewel-of-annual-astrology/d/doc1500903.html)
- Ikkavāla: all planets in angles or succedent houses (*Saṃjñātantra* 2.17). Induvāra: all planets in cadent houses (*Saṃjñātantra* 2.17). Yādava (*Tājikayogasudhānidhi* 6.5) instead defines them as aspects between two planets in angle/angle and cadent/angle positions respectively — [Gansten ch.3.2](https://www.wisdomlib.org/hinduism/book/hayanaratna-the-jewel-of-annual-astrology/d/doc1500904.html)
- Itthaśāla (muthaśila): two planets in aspect within orb, with the swifter planet behind the slower in degrees (applying) (*Tājikālaṃkāra*). Varieties:
  - "perfected": the gap is ≤ ½ arc-minute or zero (*Tājikayogasudhānidhi* 6.7)
  - "future": the swifter planet is at a sign's end and about to enter orb in the next sign (Vāmana)
  - A retrograde swifter planet behind gives no Itthaśāla.
  Itthaśāla can occur across different signs (*Daivajñālaṃkṛti* 9.10).
  - Strength in points = (orb of the swifter planet − separation) ÷ orb × 20. Worked example: Mars 16°, Sun 2°, Sun's orb 15 → 1;20 points.
  - Days until perfection = degree gap × 12 (*Tājikayogasudhānidhi* 6.35).
  — [Gansten ch.3.3](https://www.wisdomlib.org/hinduism/book/hayanaratna-the-jewel-of-annual-astrology/d/doc1500905.html)
- Īsarāpha (mūsariḥpha): the swifter planet has moved ahead of (separated from) the slower by one full degree (*Tājikabhūṣaṇa* 4.10). If it is less than a full degree ahead, it still counts as Itthaśāla (an ancient commentator). Strength = (swifter − slower) × 20 ÷ the swifter planet's orb (v.47) — [Gansten ch.3.4](https://www.wisdomlib.org/hinduism/book/hayanaratna-the-jewel-of-annual-astrology/d/doc1500906.html)
- Definitions of the remaining 12 yogas are in Gansten ch.3 §§5–16 ([Nakta](https://www.wisdomlib.org/hinduism/book/hayanaratna-the-jewel-of-annual-astrology/d/doc1500907.html) through [Duruḥpha](https://www.wisdomlib.org/hinduism/book/hayanaratna-the-jewel-of-annual-astrology/d/doc1500918.html)). Not extracted; see Gaps.
- Modern/secondary: PyJHora has a separate `tajaka_yoga.py` module (not inspected in detail).

**7. Sahams (sahamas, "lots")**
- Puṇya (Fortune), *Saṃjñātantra* 3.5:
  - by day: Ascendant + Moon − Sun
  - by night: Ascendant + Sun − Moon
  - correction: if the Ascendant does not lie between the subtrahend and the minuend, add one sign (30°)
  — [Gansten ch.4.2](https://www.wisdomlib.org/hinduism/book/hayanaratna-the-jewel-of-annual-astrology/d/doc1500922.html)
- The +30° correction is disputed:
  - Supported by Samarasiṃha (as Balabhadra reads him), Tejaḥsiṃha (*Daivajñālaṃkṛti* 256–259), Vāmana and Balabhadra.
  - Omitted by Haribhaṭṭa (*Tājikasāra* 233), Keśava and Gaṇeśa.
  - Viśvanātha's commentary on *Saṃjñātantra* rejects it.
  - Gansten (n.3) notes that with a variant reading, Samarasiṃha's procedure matches the Graeco-Arabic Lot of Fortune.
  — [Gansten ch.4.2](https://www.wisdomlib.org/hinduism/book/hayanaratna-the-jewel-of-annual-astrology/d/doc1500922.html)
- The other sahams follow the same A − B + C pattern ([ch.4.3](https://www.wisdomlib.org/hinduism/book/hayanaratna-the-jewel-of-annual-astrology/d/doc1500923.html); names in [ch.4.1](https://www.wisdomlib.org/hinduism/book/hayanaratna-the-jewel-of-annual-astrology/d/doc1500921.html)). Raman's 13th edition covers 35 sahams — [Exotic India](https://www.exoticindiaart.com/book/details/varshaphal-or-hindu-progressed-horoscope-NAE041/)
- Modern/secondary (PyJHora): `punya_saham` = Moon − Sun + Lagna, adding 30 if Lagna is not between; at night Sun − Moon + Lagna, with the same correction. Day/night is decided by sunrise/sunset at the revolution moment. Vidya saham = Sun − Moon + Lagna (reversed at night) — PyJHora `jhora/horoscope/transit/saham.py`

**8. Periods (daśā) within the year**
- Pātyāṃśa (= "Pātyāyinī") periods, *Varṣatantra* 17.1–3:
  1. Take each planet's and the Ascendant's degrees within its sign.
  2. Sort them in ascending order and subtract each from the next. The remainders are the "deducted degrees", and they sum to the largest value.
  3. Constant = year length (360 solar days, or 365;15,31,30 civil days) ÷ that sum.
  4. Period = deducted degrees × constant.
  Ties are covered in 17.4 (stronger planet, then slower — Hillāja). Vāmana includes the Muntha. Worked example (Varanasi 1623): sum 28;16,31 → constant 12;43,55 days — [Gansten ch.7.1](https://www.wisdomlib.org/hinduism/book/hayanaratna-the-jewel-of-annual-astrology/d/doc1500965.html)
- Other Tājika period systems in the Hāyanaratna: Tāsīra (three varieties), kālahorā, haddā, natural (nisarga) periods, and the schools of Gaurī/Mahādeva and Balarāma — [Gansten ch.7 TOC](https://www.wisdomlib.org/hinduism/book/hayanaratna-the-jewel-of-annual-astrology)
- Mudda daśā does not appear in the Hāyanaratna period sections I read. Modern/secondary (PyJHora): "Mudda dasa is the annual (Tajaka) form of Vimshottari dasa… the entire 120 unit lifespan is compressed into a single solar year." The starting lord is the natal Moon-nakshatra lord, progressed by completed years mod 9. The elapsed balance is proportional to how far the Moon has traversed its natal nakshatra — PyJHora `jhora/horoscope/dhasa/annual/mudda.py` (docstring). Web sources disagree on whether the year is 365.25 or 360 days — [search summary sources incl. ishvaram.com](https://ishvaram.com/varshphal)
- PyJHora also implements Pātyāyinī (`dhasa/annual/patyayini.py`; not inspected in detail).

**9. Strength: harṣa bala and pañcavargīya bala**
- Harṣa (joys), four kinds — [Gansten ch.2.9](https://www.wisdomlib.org/hinduism/book/hayanaratna-the-jewel-of-annual-astrology/d/doc1500901.html):
  1. House of joy (Tejaḥsiṃha *Daivajñālaṃkṛti* 7.1–2; Yādava 4.36–37): houses 9, 3, 6, 1, 11, 5, 12 for Sun, Moon, Mars, Mercury, Jupiter, Venus, Saturn respectively.
  2. Own sign: Samarasiṃha counts domicile only; Tejaḥsiṃha and Yādava add exaltation.
  3. Day for male planets, night for female planets.
  4. Gender-matched houses: the first group of three houses from the ascendant is feminine, the next three masculine, and so on. Yādava also uses male/female signs.
  Points are disputed: 5 per place (*Paddhatibhūṣaṇa* 20), 4 (Yādava) or 1 (Tuka Jyotirvid).
- Modern/secondary (PyJHora): `harsha_bala_houses = [8,2,5,0,10,11,11]` (0-indexed = houses 9, 3, 6, 1, 11, 12, 12). This gives Venus the 12th, where Tejaḥsiṃha/Yādava give the 5th. That is a discrepancy, and possibly a code error worth checking before reuse. Feminine houses `[0,1,2,6,7,8]` (1–3, 7–9) and masculine `[3,4,5,9,10,11]` are consistent with Gansten — PyJHora `const.py`
- Pañcavargī (five dignities), from *Grahajñābharaṇa* (same values in *Paddhatibhūṣaṇa* 30, *Tājikasāra* 74–75):
  - domicile 30
  - exaltation up to 20: distance from the fall point ÷ 9 (Vāmana)
  - haddā 15 (terms per *Saṃjñātantra* 1.33–38)
  - decan 10 (*Saṃjñātantra* 1.30)
  - navāṃśa 5
  The total of 80 is divided by 4 to give a 20-point scale. *Saṃjñātantra* 1.40 adjusts for a friend's, neutral or enemy sign. A total below 5 counts as weak — [Gansten ch.2.5](https://www.wisdomlib.org/hinduism/book/hayanaratna-the-jewel-of-annual-astrology/d/doc1500896.html)
- The haddā (terms) table per *Saṃjñātantra* 1.33–38 is in the same section. The rows I extracted (e.g., Aries Jup 6, Ven 6, Mer 8, Mar 5, Sat 5) came through a summarizer and contain at least one internal inconsistency that Gansten himself footnotes (Virgo/Mercury). Verify against the page before coding — [Gansten ch.2.5](https://www.wisdomlib.org/hinduism/book/hayanaratna-the-jewel-of-annual-astrology/d/doc1500896.html)

### Inferences
- An app can treat each step as a "rule card" with several selectable authorities: year length (Tājika constant 365.25875, true sidereal return, PVR Rao's tropical return), the Muntha with or without degrees, the Puṇya saham with or without the +30°, and the Varṣeśa fallback rule.
- PyJHora is a useful cross-check for the ephemeris parts (true solar return, orb values, triplicity table (a), the Puṇya formula). Its Varṣeśa selection order and harṣa house for Venus differ from the classical sources Gansten quotes, so they should not be treated as canonical.
- Gansten's own arithmetic confirms that the classical year constant (365.25875 d) is close to the sidereal year (about 365.2564 d) and not the tropical year (about 365.2422 d). That supports "sidereal return" as the classical intent. The tropical-return idea is a modern proposal (PVR Rao, 2014).

### Gaps
- Definitions of yogas 5–16 (Nakta through Duruḥpha) were not extracted. The source pages are linked above for direct reading.
- Nīlakaṇṭha's own aspect-strength ratios (which Balabhadra notes but does not follow) were not obtained.
- I found no classical source for Mudda daśā's starting rule. It is documented only in modern software and secondary sites, so it is unverified as a classical rule. K.N. Rao's own Varshaphala methods were not found.
- The exact "half-sum of orbs" rule is unverified.

---

## Q3. Lal Kitab: authorship, principles, remedies (as cultural content), status, editions

### Takeaway
Lal Kitab is a set of five Urdu/Hindustani volumes published in Punjab in 1939–1952, attributed to Pandit Roop Chand Joshi (1898–1982). It is a 20th-century work, not a classical Sanskrit text. It blends palmistry with a simplified, house-only horoscopy:
- a fixed Aries-1st chart in which signs are ignored
- permanent houses (pakka ghar) for each planet
- "sleeping" planets and houses, and the "blind horoscope"
- karmic "debts" (ṛṇa)
- "artificial" (masnui) planets formed by pairs of planets
- an annual chart read off a 120-row table
- its own 35-year planetary cycle

Online expositions disagree on details such as pakka ghar lists and masnui pairings, and almost none cite a specific edition or page. No serious academic study turned up.

### Cited Findings
**Authorship and editions**
- Wikipedia credits Pandit Roop Chand Joshi (1898–1982) of Pharwala village, Jalandhar district, Punjab with the available version in five volumes, 1939–1952. "Some regard him as the originator," and the author of the original verses is disputed — [Wikipedia: Lal Kitab](https://en.wikipedia.org/wiki/Lal_Kitab)
- The five editions per Wikipedia:
  1. *Lal Kitab Ke Farman* (1939, 383 pp.)
  2. *Lal Kitab Ke Arman* (1940, 280 pp.)
  3. *Gutka* (third part, 1941, 428 pp.)
  4. *Lal Kitab Ke Farman* (revised, *tarmeem shuda*, 1942, 384 pp.)
  5. *Ilm-e Samudrik ki buniyad par ki Lal Kitab* (1952, 1,173 pp.)
  The claim that a 1939 copy is preserved in the Lahore Museum is marked "citation needed" — [Wikipedia](https://en.wikipedia.org/wiki/Lal_Kitab)
- The books were reportedly published under Pt. Girdhari Lal Sharma's name with his photograph, while the actual writer was Roop Chand Joshi (a Scribd-hosted article, low reliability) — [search result: Scribd "The Mystic Red Book"](https://www.scribd.com/doc/80107343/29-TheMysticRedBook). A bookseller listing instead says the original "was written by Shri. Girdhari Lal Sharma in Urdu language" (unverified; seen only in a search summary). So the attribution is contested.
- Language: Wikipedia says the books were "written in Hindi and later, in the Urdu script too". Other sources (Grokipedia) describe them as originally in Urdu script, with later Hindi versions. Wikipedia says the text is in poetic verses called *farmān* — [Wikipedia](https://en.wikipedia.org/wiki/Lal_Kitab); [Grokipedia](https://grokipedia.com/page/Lal_Kitab)
- Wikipedia cites a 1941 vol. 3 scan on the Internet Archive (Joshi, *Lal Kitab, Volume 3*) — [Wikipedia references](https://en.wikipedia.org/wiki/Lal_Kitab)
- Wikipedia also says the book combines palmistry (*sāmudrika*) and jyotiṣa, holding that the planetary positions in a horoscope should appear in the lines of the palm — [Wikipedia](https://en.wikipedia.org/wiki/Lal_Kitab)

**Distinctive principles (modern/secondary sources, none citing edition or page)**
- Fixed chart: the 1st house is always Aries, the 2nd Taurus … the 12th Pisces, whatever the lagna. The lagna is treated as house 1 and the sign numbers are dropped. House lordships are fixed (Mars rules the 1st, Moon the 4th, Jupiter the 9th) — modern/secondary, S.K.S. Gollapalli, [OnlineJyotish Lal Kitab Lesson 1](https://www.onlinejyotish.com/articles/lal-kitab-lessons/english/lal-kitab-lesson-1-introduction.php)
- Pakka ghar (permanent houses) per Gollapalli: Sun 1; Moon 4; Mars 3 and 8; Mercury 7; Venus 7; Jupiter 2, 5, 9 and 11; Saturn 8 and 10; Rahu 12; Ketu 6 — [OnlineJyotish Lesson 1](https://www.onlinejyotish.com/articles/lal-kitab-lessons/english/lal-kitab-lesson-1-introduction.php). Other sites give conflicting assignments (e.g., AstroSage's general-principles page) — [AstroSage](https://astrosage.com/lalkitab/LKgeneral_principals.asp); [AstroMitra](https://www.astromitra.com/lal-kitab/lal-kitab-kundli.php)
- Sleeping planets and houses (modern/secondary, AstroSage): a planet in its own pakka ghar is not "asleep". A house with no planet and no aspect from any planet is a sleeping house. "Blind planets" and the "blind teva" (blind horoscope) are described as planets seen by day but blind at night, and the chart containing them — [AstroSage Lal Kitab principles](https://astrosage.com/lalkitab/LKgeneral_principals.asp)
- Masnui (artificial) planets: two conjunct planets "give birth" to a third. Per Gollapalli:
  - Jup + Sun = Moon
  - Jup + Ven = Saturn (Ketu-like)
  - Jup + Rahu = Mercury
  - Sun + Ven = Jupiter
  - Sun + Mer = Mars (benefic)
  - Sun + Sat = Mars (malefic) / Rahu
  - Ven + Mars = Moon
  - Ven + Mer = Sun
  - Ven + Sat = Ketu (exalted)
  - Mars + Mer = Saturn (Rahu-like)
  - Moon + Sat = Ketu (debilitated)
  - Rahu + Ketu = Venus (malefic)
  — modern/secondary, [OnlineJyotish Lesson 2](https://www.onlinejyotish.com/articles/lal-kitab-lessons/english/lal-kitab-lesson-2-friendship-masnui.php). Other sites give different pairings (e.g., AstroBix says Sun + Venus produce Jupiter but also lists Mercury + Venus for Sun) — [AstroBix](https://astrobix.com/lalkitabblog/9-lal-kitab-banavati-grah-artificial-planets.html)
- Lal Kitab has its own planetary friendship table, distinct from Parāśarī naisargika maitrī (e.g., Jupiter's friends are Sun, Mars and Moon, its enemies Venus and Mercury) — modern/secondary, [OnlineJyotish Lesson 2](https://www.onlinejyotish.com/articles/lal-kitab-lessons/english/lal-kitab-lesson-2-friendship-masnui.php)
- Ṛṇa (karmic debts), nine types per Gollapalli. They form only with an afflicted condition in houses 2, 5, 9 or 12:
  - Pitṛ ṛṇa (Jupiter): Saturn in 2, Venus in 5, Mercury in 9, or Rahu in 12, etc.
  - Self (Sun)
  - Mother (Moon)
  - Woman (Venus)
  - Brother/kin (Mars)
  - Sister/daughter (Mercury)
  - Cruelty (Saturn)
  - Unknown (Rahu)
  - "Divine" (Ketu)
  — modern/secondary, [OnlineJyotish Lesson 8](https://www.onlinejyotish.com/articles/lal-kitab-lessons/english/lal-kitab-lesson-8-karmic-debts-rin.php). A different site gives Pitṛ ṛṇa as Venus, Mercury or Rahu in the 2nd, 5th, 9th or 12th — [IndAstro](https://www.indastro.com/astrology-articles/pitru-dosha). The definitions conflict.
- Annual chart (varṣaphal): a fixed table for years 1–120 gives, for each year of life, the house each natal-house occupant moves to. Planets in the same natal house move together. Example: Mars in house 1 at birth goes to house 3 in the 16th year. The first year runs from birth to the first birthday, so someone in their 44th year reads row 44 — modern/secondary, R.N. Bhandari, [Saptarishis Astrology](https://saptarishisastrology.com/?p=10498); S.K.S. Gollapalli, [OnlineJyotish Lesson 9](https://www.onlinejyotish.com/articles/lal-kitab-lessons/english/lal-kitab-lesson-9-varshaphal-35cycle-mahadasha.php)
- A simple formula, ((natal house − 1) + age) mod 12 + 1, appears on a commercial calculator page. It is not the table. Gollapalli and others describe a fixed, non-uniform table, so the formula should be treated as unverified/incorrect — [search summary; PanchangBodh/AstroMitra calculator pages](https://panchangbodh.com/lal-kitab-varshphal)
- 35-year cycle (Lal Kitab's own period system, a substitute for a nakshatra dasha): Saturn 6, Rahu 6, Ketu 3, Jupiter 6, Sun 2, Moon 1, Venus 3, Mars 6, Mercury 2 = 35 years, repeated for ages 1–35, 36–70 and 71–105 — modern/secondary, [OnlineJyotish Lesson 9](https://www.onlinejyotish.com/articles/lal-kitab-lessons/english/lal-kitab-lesson-9-varshaphal-35cycle-mahadasha.php)

**Remedies (upāya): described as cultural and historical content only**
- Per Wikipedia, the text's remedies leave out pūjā and gemstones, which other branches commonly recommend. They have entered North Indian and Pakistani folk practice: throwing coins into a river while crossing it, feeding grass to a cow, feeding bread to a dog, giving meals to unmarried girls. Some *farmān* lines have become Multani proverbs — [Wikipedia](https://en.wikipedia.org/wiki/Lal_Kitab)
- Commercial blurbs describe the text as "very difficult to understand due to its mysterious and Talismatic language". Some note that the market "was flooded with Lal Kitabs and its numerous versions after 1983" — [search summary: Exotic India listings](https://exoticindiaart.com/book/details/lal-kitab-tested-remedies-of-famous-and-unique-urdu-astrological-treasure-lal-kitab-nad932/)
- Some Lal Kitab teaching distinguishes "grahphal" (fixed results, for a planet in its pakka ghar) from "rashiphal" (results said to be changeable) — modern/secondary, search-result summaries of AstroSage/AstroBix. Unverified against the original text.

**Editions and translations**
- Wikipedia's references include U.C. Mahajan, *Lal Kitab – a Rare Book on Astrology* (2004); R.S. Chillar, *Lal Kitab: System of Progression and Curative Measure* (2004); and Radhakrishan Shrimali, *Lal Kitab* (2007) — [Wikipedia](https://en.wikipedia.org/wiki/Lal_Kitab); Mahajan listing at [Exotic India](https://www.exoticindiaart.com/book/details/lal-kitab-rare-book-on-astrology-IDF177/)
- A Sagar Publications English book describes itself as "based on the 1952 Edition of Lal Kitab (Urdu Version)" (search summary; URL not isolated). Rekhta holds an Urdu edition from Maktaba Gulkar, Karachi, with no date shown — [Rekhta](https://www.rekhta.org/ebooks/detail/lal-kitab-ebooks/)
- I found no catalogue confirmation of an "Arun Publishing" facsimile of the original Urdu. Unverified.

**Status and mainstream view**
- Wikipedia flags its own article as relying on texts from within the tradition, "without referring to secondary sources that critically analyze them". It has no criticism section — [Wikipedia](https://en.wikipedia.org/wiki/Lal_Kitab)
- I found no published statement by a named mainstream Parāśarī authority (K.N. Rao, B.V. Raman, etc.) assessing Lal Kitab. A search for K.N. Rao's view turned up only promotional blurbs — [search results](https://exoticindiaart.com/book/details/lal-kitab-tested-remedies-of-famous-and-unique-urdu-astrological-treasure-lal-kitab-nad932/)

### Inferences
- The 1939–1952 publication dates, the Urdu/Hindustani medium, and the absence of Sanskrit verses together place Lal Kitab as a modern (20th-century) Punjabi text. The app should label it plainly as "20th-century, non-classical", in contrast to Tājika (Sanskrit, 13th–17th c.) and Parāśarī texts.
- The computable parts for an app are: fixed-house chart conversion (drop signs, Aries = house 1), pakka ghar lookup, masnui pair detection, the ṛṇa condition checks, the 35-year cycle lookup, and the 120-year table. Every lookup table circulating online is from secondary sources, and they disagree. Each table should carry a source label and a "versions differ" warning until it is checked against a scan of the 1952 edition.
- The app should describe remedies only as historical and cultural content, if at all, consistent with its no-prescription constraint.

### Gaps
- No primary-source (edition + page/farmān number) verification of pakka ghar, sleeping/blind rules, masnui pairs, ṛṇa definitions, or the 120-year table. The full table itself was not obtained.
- No serious academic or secondary study of Lal Kitab was found. No documented mainstream Parāśarī critique was found.
- The reliability of the Mahajan, Chillar and Shrimali translations relative to the 1952 Urdu was not assessed in any source I found. The Arun Publishing reprint is unverified.
- The authorship dispute (Joshi vs Girdhari Lal Sharma) is unresolved.

---

## Q4. Relationship of each system to Parashari natal astrology and to Vimshottari daśā

### Takeaway
- **Tājika** is a distinct, Perso-Arabic-derived school with its own aspects, orbs, yogas, lots, dignities and annual periods. Classical Tājika largely lacks Parāśarī yogas, daśās, aṣṭakavarga and vargas. In practice it is layered onto a sidereal natal chart. The one bridge to Vimshottari, Mudda daśā (Vimshottari compressed into a year), is documented here only from modern sources.
- **Lal Kitab** departs from Parāśarī astrology even more: it ignores signs, uses fixed houses, and replaces Vimshottari with its own 35-year cycle.

### Cited Findings
- Gansten: classical Indian elements (yogas, daśās, aṣṭakavarga, varga divisions, indigenous nakṣatras) are "largely absent" from Tājika, whose core is Hellenistic/Perso-Arabic. He partly accepts Minkowski's description of Tājika as "a Persianized version of Indian astrology" — [Gansten intro §1](https://www.wisdomlib.org/hinduism/book/hayanaratna-the-jewel-of-annual-astrology/d/doc1500866.html)
- Tājika formed a separate school next to the existing Indian system — [Gansten intro §1](https://www.wisdomlib.org/hinduism/book/hayanaratna-the-jewel-of-annual-astrology/d/doc1500866.html). Wikipedia notes that Tājika's aspects and planetary genders differ from Parāśarī — [Wikipedia: Tajika Jyotish](https://en.wikipedia.org/wiki/Tajika_Jyotish)
- Raman's *Varshaphal* opens by comparing Parasari, Jaimini, Tajaka and the Nilakanta/Kesava schools, under a section headed "Differences" — [Exotic India TOC](https://www.exoticindiaart.com/book/details/varshaphal-or-hindu-progressed-horoscope-NAE041/)
- Tājika does use Indian astronomical canons for the year (*Siddhāntaśiromaṇi* 1.19, 1.31 are cited for the solar return and year constant), and a sidereal frame (Balabhadra's precession correction) — [Gansten ch.1.6](https://www.wisdomlib.org/hinduism/book/hayanaratna-the-jewel-of-annual-astrology/d/doc1500887.html)
- Tājika's dignity system (pañcavargī: domicile, exaltation, haddā/terms, decan, navāṃśa) uses Hellenistic-style terms (haddā), not Parāśarī ṣaḍvarga — [Gansten ch.2.5](https://www.wisdomlib.org/hinduism/book/hayanaratna-the-jewel-of-annual-astrology/d/doc1500896.html). Balabhadra also invokes ṣaḍbala for tie-breaking the Varṣeśa — [Gansten ch.5.8](https://www.wisdomlib.org/hinduism/book/hayanaratna-the-jewel-of-annual-astrology/d/doc1500936.html)
- Mudda daśā as a Vimshottari bridge (modern/secondary): PyJHora calls it "the annual (Tajaka) form of Vimshottari dasa", which uses the same nine lords, order and proportions compressed into one solar year. PyJHora's constants note "Star positions are as per birth star even for tajaka charts" — PyJHora `dhasa/annual/mudda.py`, `const.py`
- PVR Rao (modern/secondary) argues from Parāśara (*Viṣṇu Purāṇa* 2.8) that the varshaphal year should be tropical. His argument shows that modern Jyotiṣa practitioners treat Tājika annual charts as part of one Parāśarī-framed system — [PVR Rao, pp_tajaka.pdf](https://www.vedicastrologer.org/articles/pp_tajaka.pdf)
- Lal Kitab: signs are ignored and houses are fixed with Aries as the 1st. Lordships are fixed by house, not by lagna, and the system has its own friendship table and its own 35-year period cycle — modern/secondary, [OnlineJyotish Lessons 1, 2, 9](https://www.onlinejyotish.com/articles/lal-kitab-lessons/english/lal-kitab-lesson-1-introduction.php). It also brings in palmistry and avoids the pūjā and gemstone remedies common in other branches — [Wikipedia](https://en.wikipedia.org/wiki/Lal_Kitab)

### Inferences
- For a syllabus, Tājika fits as an "annual-chart module" built on the Parāśarī natal chart (sidereal positions, natal lagna for Muntha, Moon nakshatra if Mudda is taught). The app should still state that its interpretive machinery is a different, Perso-Arabic-derived lineage.
- Lal Kitab is best presented as a separate, modern folk-astrological system that reuses Jyotiṣa vocabulary (grahas, bhāvas). Its rules (sign-less charts, fixed lordships, the 35-year cycle) are incompatible with Parāśarī house lordship and Vimshottari, and the app should not mix it into Parāśarī calculations.

### Gaps
- No classical text was found that explicitly ties Tājika annual periods to Vimshottari. Mudda's classical source is unverified.
- No documented Parāśarī critique of Lal Kitab by a named authority was found.
