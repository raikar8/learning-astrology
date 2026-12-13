# Muhurta (Electional Astrology) and Ashtakoota (Guna Milan): Basics for a Learner Syllabus and Calculation-Explainer App

**Labels used throughout (the app should show them too):**
- **[CLASSICAL-cited]**: a rule tied to a classical text plus chapter/verse, as reported by a source I read this session.
- **[MODERN/SECONDARY]**: modern software or practitioner convention, with the source named.
- **[DERIVED]**: worked out arithmetically from a cited formula. Not a quote from any source.
- **[UNVERIFIED]**: standard tables I included because an app needs them, but which I did **not** check against a classical text or translation this session. Check them against Muhurta Chintamani (MC) translations (e.g., G.C. Sharma, Sagar 1996), B.V. Raman's *Muhurtha*, and BPHS before shipping.

**Source limits (read first):** I could not reach the primary translations named in the brief: Kalaprakashika (N.P. Subramania Iyer), B.V. Raman's *Muhurtha*, and the Sharma translation of MC. The main source for MC verse numbers is a secondary library site, Jatakaveda (three pages on Rama Daivajna's MC). It cites the Venkateshwar Press edition (c. 1928) and the Pramitakshara commentary. I treated it as a secondary report of the classical text: it is not the text itself. The Brihat Samhita material comes from N. Chidambaram Iyer's 1884 translation on wisdomlib. Panchanga formulas come from open-source code documentation.

---

## 1. Panchanga (the five limbs) as the basis of Muhurta: formulas, names and classical nature

### Takeaway
All five limbs are simple functions of the Sun's and Moon's longitudes plus the sunrise weekday:
- Tithi = floor((Moon − Sun) mod 360 / 12°)
- Nakshatra = floor(sidereal Moon / 13°20′)
- Yoga = floor((Sun + Moon) sidereal mod 360 / 13°20′)
- Karana = floor((Moon − Sun) mod 360 / 6°), mapped onto 11 names
- Vara runs from sunrise to sunrise.

The formulas are well confirmed. The classical "nature" groupings (Nanda/Bhadra/Jaya/Rikta/Purna tithis, inauspicious yogas, Vishti) I mostly could not check against a primary text this session.

### Cited Findings
- **Tithi formula** [MODERN/SECONDARY, code]: `elongation = (moonLong − sunLong + 360) mod 360`, `tithiIndex = floor(elongation / 12) + 1` (1..30). Shukla paksha if index ≤ 15, otherwise Krishna. Tropical longitudes are fine here because the ayanamsa cancels in the subtraction. — [surendrajat/panchang METHODOLOGY.md](https://github.com/surendrajat/panchang/blob/main/docs/METHODOLOGY.md)
- **Nakshatra formula**: `moonSidereal = (moonLong − ayanamsa + 360) mod 360`, `nakshatraIndex = floor(moonSidereal / 13°20′) + 1` (1..27), `pada = floor((moonSidereal mod 13°20′) / 3°20′) + 1`. — [surendrajat/panchang METHODOLOGY.md](https://github.com/surendrajat/panchang/blob/main/docs/METHODOLOGY.md)
- **Yoga formula**: `sumSidereal = (sunLong + moonLong − 2 × ayanamsa) mod 360`, `yogaIndex = floor(sumSidereal / 13°20′) + 1`. Note the ayanamsa does **not** cancel for yoga: it is subtracted twice. — [surendrajat/panchang METHODOLOGY.md](https://github.com/surendrajat/panchang/blob/main/docs/METHODOLOGY.md)
- **Ayanamsa convention**: Lahiri, with a J2000 base value of 23.85709° and annual drift of about 50.29″. Lahiri was adopted after the 1955 Calendar Reform Committee (Meghnad Saha). The Rashtriya Panchang (Positional Astronomy Centre, IMD) is the Government of India standard. — [surendrajat/panchang METHODOLOGY.md](https://github.com/surendrajat/panchang/blob/main/docs/METHODOLOGY.md)
- **Vara**: the Hindu day runs sunrise to sunrise. Sunrise is taken with the apparent horizon at 0°50′ below the true horizon (about 34′ refraction plus about 16′ solar semi-diameter). Above |lat| ≈ 66.5° sunrise can be undefined, and the code falls back to local noon. — [surendrajat/panchang METHODOLOGY.md](https://github.com/surendrajat/panchang/blob/main/docs/METHODOLOGY.md)
- **Karana structure**: 60 karanas per synodic month, about 12 hours each, 2–3 per civil day.
  - 7 movable karanas: Bava, Balava, Kaulava, Taitila, Garaja (Gara), Vanija, Vishti. They repeat 8 times over positions 1–56.
  - 4 fixed karanas: Shakuni, Chatushpada, Naga, Kimstughna, at positions 57–60.
  - Source: [surendrajat/panchang METHODOLOGY.md](https://github.com/surendrajat/panchang/blob/main/docs/METHODOLOGY.md)
- **Karana computation** [MODERN/SECONDARY, blog]: take (Moon − Sun), adding 360° if negative, and divide by 6° to get K.
  - K = 57 → Shakuni, 58 → Chatushpada, 59 → Naga, 60 (≡ 0) → Kimstughna.
  - Movable karanas are counted from Bava.
  - Kimstughna falls in the first half of Shukla Pratipada. Shakuni falls in the second half of Krishna Chaturdashi. Chatushpada and Naga fill the two halves of Amavasya.
  - The page cites no classical text and is internally inconsistent about K = 0 versus 60.
  - Source: [Hindu Blog, "Karana in Hindu Astrology"](https://www.hindu-blog.com/2018/11/karana-in-hindu-astrology-and-panchang.html)
- **Disagreement on fixed-karana order**: the arXiv paper "Calendars of India" was reported (in search-result summary only) to place Naga in the first half of Amavasya and Chatushpada in the second, the reverse of most sources. I could not open the PDF text to confirm. — [arXiv 1007.0062](https://arxiv.org/pdf/1007.0062) (unconfirmed); compare [Hindu Blog](https://www.hindu-blog.com/2018/11/karana-in-hindu-astrology-and-panchang.html)
- **Bad karanas** [MODERN/SECONDARY]: Vishti, together with the four fixed karanas, is listed as a karana on which "no auspicious events" should be held. — [Hindu Blog](https://www.hindu-blog.com/2018/11/karana-in-hindu-astrology-and-panchang.html)
- **Vishti = Bhadra** [MODERN/SECONDARY]: the Vishti karana is called "Bhadra". Dharmashastra digests (Nirnaya Sindhu, Dharmasindhu) are used to bar Holika Dahan and Raksha Bandhan during Bhadra. There are cut-off rules if Bhadra extends past sunset, past the 1st prahara of the night, or past the 4th. — [surendrajat/panchang METHODOLOGY.md](https://github.com/surendrajat/panchang/blob/main/docs/METHODOLOGY.md)
- **Classical location of Bhadra and tithi qualities** [CLASSICAL-cited, pointer only]: Brihat Samhita ch. 99 is "On lunar days and half lunar days (tithi-karmaguna)", which is the classical tithi/karana chapter. The wisdomlib summary of ch. 98 mentions the Bhadra karana in verse 13 of ch. 98. I did not read the content of ch. 99 this session. — [Brihat Samhita ch. 98, Chidambaram Iyer tr., wisdomlib](https://www.wisdomlib.org/hinduism/book/brihat-samhita/d/doc229361.html) (next-chapter link: `/hinduism/book/brihat-samhita/d/doc229362.html`)
- **MC scope**: MC covers the panchanga and its faults, life-cycle ceremonies, journeys and house-building. Chapter 6 is Vivaha-prakarana (marriage). — [Jatakaveda, MC: the book and its author](https://jatakaveda.com/library/teachers/rama-daivajna/the-book-and-its-author/)

### Inferences
- **[DERIVED] Karana index for code:** let `k = floor(elongation / 6)`, with k in 0..59.
  - k = 0 → Kimstughna
  - k = 1..56 → `movable[(k − 1) mod 7]`, where movable = [Bava, Balava, Kaulava, Taitila, Gara, Vanija, Vishti]
  - k = 57 → Shakuni, 58 → Chatushpada, 59 → Naga (subject to the Naga/Chatushpada order dispute)
  - Check: this puts Bava in the second half of Shukla Pratipada.
- **[DERIVED] Where Vishti/Bhadra falls:** Vishti occurs at k = 7, 14, 21, 28, 35, 42, 49, 56. That is:
  - Shukla 4th (second half), 8th (first half), 11th (second half), Purnima (first half)
  - Krishna 3rd (second half), 7th (first half), 10th (second half), 14th (first half)
  - These follow arithmetically from the formula above. An app can show them as a computed table rather than a memorised one.
- The app should store tropical Sun and Moon positions plus a named ayanamsa, and expose the ayanamsa choice. Nakshatra and yoga change with the ayanamsa; tithi and karana do not.

### Gaps
- **Tithi names and five-fold groups [UNVERIFIED].** The 15 tithi names per paksha are Pratipada, Dvitiya, Tritiya, Chaturthi, Panchami, Shashthi, Saptami, Ashtami, Navami, Dashami, Ekadashi, Dvadashi, Trayodashi, Chaturdashi, Purnima/Amavasya. The groups are:
  - Nanda: 1, 6, 11
  - Bhadra: 2, 7, 12
  - Jaya: 3, 8, 13
  - Rikta: 4, 9, 14
  - Purna: 5, 10, 15

  I did not check this against MC ch. 1 or Brihat Samhita ch. 99 this session.
- **Yoga names [UNVERIFIED].** The 27 yogas are Vishkambha, Priti, Ayushman, Saubhagya, Shobhana, Atiganda, Sukarma, Dhriti, Shula, Ganda, Vriddhi, Dhruva, Vyaghata, Harshana, Vajra, Siddhi, Vyatipata, Variyan, Parigha, Shiva, Siddha, Sadhya, Shubha, Shukla, Brahma, Indra, Vaidhriti. Vyatipata and Vaidhriti are conventionally the most avoided. Not checked against a classical text this session.
- I found no primary-text verse for the nature of each karana.
- I could not reach the Kalaprakashika (Subramania Iyer) panchanga chapters.

---

## 2. Muhurta rules: Tarabala, Chandrabala, Lagna shuddhi, nakshatra classes, Abhijit, Rahu Kalam etc., Panchaka, Choghadiya/Hora, the 30 muhurtas, key ceremonies

### Takeaway
The firmest classical rule found is the Brihat Samhita ch. 98 grouping of nakshatras by nature, with the activities suited to each. Tarabala's nine-tara counting is consistent across sources but was only found in secondary sources.

On the daily periods: MC (1.37–39) gives short daily periods called Kulika, Kalavela, Yamaghanta and Kantaka. It does **not** mention Rahu Kalam. The eighth-of-day scheme (Rahu Kalam, Yamaganda, Gulika) is linked to BPHS and Kalaprakashika, and is most common in South Indian panchangas. I found no classical source for Choghadiya.

### Cited Findings

**Nakshatra classification (classical)**
- **Brihat Samhita ch. 98 (nakshatra-karmaguna), vv. 6–11** [CLASSICAL-cited, Chidambaram Iyer tr. 1884]:

  | Group | Verse | Nakshatras | Activities |
  |---|---|---|---|
  | Dhruva (stable) | v. 6 | Uttaraphalguni, Uttarashadha, Uttarabhadrapada, Rohini | Coronations, expiatory rites, tree planting, town building, public works, sowing seeds, lasting acts |
  | Tikshna (sharp) | v. 7 | Mula, Ardra, Jyeshtha, Ashlesha | Punishment, incantations, imprisonment, separation or union |
  | Ugra (severe) | v. 8 | Purvaphalguni, Purvashadha, Purvabhadrapada, Bharani, Magha | Destruction, deceit, poisoning, burning, weapons |
  | Laghu (light) | v. 9 | Hasta, Ashvini, Pushya | Sales, love, learning, ornaments, arts, medicine, buying vehicles |
  | Mridu (soft) | v. 10 | Anuradha, Chitra, Revati, Mrigashirsha | Friendship, buying clothes, ornaments, auspicious deeds, music |
  | Mixed (mridu-tikshna) | v. 11 | Krittika, Vishakha | Mixed effects |

  Verse 11 also lists Shravana, Dhanishtha, Shatabhishaj, Hasta and Svati for "works of a moving character". The translation's mapping is ambiguous: Hasta appears twice, and Punarvasu is not listed.

  Source: [wisdomlib, Brihat Samhita ch. 98](https://www.wisdomlib.org/hinduism/book/brihat-samhita/d/doc229361.html)
- **Modern seven-fold scheme** [MODERN/SECONDARY, Drik Panchang]:
  - Fixed/Dhruva: Rohini, the 3 Uttaras. Used for foundation-laying, house construction, Upanayana, agriculture.
  - Movable/Chara: **Punarvasu**, Swati, Shravana, Dhanishtha, Shatabhisha. Used for travel and vehicles.
  - Ugra/Krura: Bharani, Magha, the 3 Purvas.
  - Mishra/Sadharana: Krittika, Vishakha.
  - Kshipra/Laghu: Ashvini, Pushya, Hasta, **Abhijit**.
  - Mridu/Maitra: Mrigashira, Chitra, Anuradha, Revati.
  - Tikshna/Daruna: Ardra, Ashlesha, Mula, Jyeshtha.

  Substitution rules on the page: fixed-nakshatra activities can also be done in gentle ones, movable in short ones, and cruel in ferocious ones. The page also says Pushya is not considered good for marriage ceremonies.

  Source: [Drik Panchang, seven categories](https://www.drikpanchang.com/panchang/nakshatra/classification/nakshatra-seven-category.html)
- **Weekday link** [MODERN/SECONDARY, attribution unverified]: one site claims MC links each class to a weekday: Dhruva–Sunday, Chara–Monday, Ugra–Tuesday, Mishra–Wednesday, Kshipra–Thursday, Mridu–Friday, Tikshna–Saturday. I did not confirm this against a verse. — via search summary of [Cosmic Insights](https://blog.cosmicinsights.net/the-7-qualities-of-nakshatras/) / [astroarpitanath](https://astroarpitanath.com/7-types-of-nakshatras/)

**Tarabala**
- [MODERN/SECONDARY]: count from the birth nakshatra to the day's nakshatra, inclusive, and take the remainder mod 9. Each tara therefore covers three nakshatras nine apart:

  | Remainder | Tara |
  |---|---|
  | 1 | Janma |
  | 2 | Sampat |
  | 3 | Vipat |
  | 4 | Kshema |
  | 5 | Pratyak (Pratyari) |
  | 6 | Sadhaka |
  | 7 | Vadha (Naidhana) |
  | 8 | Mitra |
  | 0 | Parama Mitra (Ati-mitra) |

  - Favourable: Sampat, Kshema, Sadhaka, Mitra, Parama Mitra.
  - Avoided for beginnings: Vipat, Pratyak, Vadha.
  - Janma is treated as mixed, and sources disagree on it.
  - A claimed Brihat Samhita verse listing Janma, Vipat, Naidhana and Pratyari as taras to avoid was **not verified**.
  - No critical edition of the MC tarabala verses was found.
  - Sources: [Hindu Blog, Tarabalam](https://www.hindu-blog.com/2014/10/tarabalam-what-is-tarabalam-in-hindu.html); [Jagannath Hora, Tara Bala & Chandra Bala](https://jagannathhora.com/tara-bala-chandra-bala/)
- **Tara in matching** [CLASSICAL-cited, via secondary]: MC 6.24 counts from each partner's nakshatra to the other's. Remainders 3, 5 and 7 are bad. The same three taras are bad in tarabala. — [Jatakaveda, The eight parts](https://jatakaveda.com/library/teachers/rama-daivajna/the-eight-parts/)

**Daily periods: classical versus later**
- **MC 1.37–39** [CLASSICAL-cited, via secondary]: Rama treats Kulika, Kalavela, Yamaghanta and Kantaka as single short units of the day.
  - Method: count from the weekday to Saturn, Mercury, Jupiter and Mars respectively, double the count, and take that numbered unit of the day.
  - The Pramitakshara commentary makes each unit 1/16 of the day.
  - BPHS and Kalaprakashika use a 1/8-of-day rule instead. The editor's note in the 1928 edition quotes the eighth-part rule.
  - **Rahu Kalam "does not appear" in MC.**
  - Source: [Jatakaveda, Exceptions, widowhood and the daily periods](https://jatakaveda.com/library/teachers/rama-daivajna/exceptions-widowhood-and-the-daily-periods/)
- **Rahu Kalam, Yamaganda, Gulika** [MODERN/SECONDARY]: each is 1/8 of the daylight period, picked from a weekday table. — [surendrajat/panchang METHODOLOGY.md](https://github.com/surendrajat/panchang/blob/main/docs/METHODOLOGY.md)
  - Practitioner sites say these periods are most common in South Indian calendars. One says BPHS "does not directly mention Rahu Kaal". Another says Yamagandam falls on Jupiter's portion, the classical "Yama Ghantaka". All of these sites are low-authority. — via search summaries of [shubhpanchang](https://shubhpanchang.com/blog/rahu-kaal-gulika-kaal-and-yamaganda-timings-explained), [msastrology](https://msastrology.com/articles/rahu-kalam-yamagandam-gulika-kalam-explained), [paramarsh](https://paramarsh.app/patrika/muhurta-timing/rahu-kalam-guide)

**Other fixed windows**
- **Abhijit and related windows** [MODERN/SECONDARY, code]:
  - Abhijit Muhurta: 48 minutes centred on solar noon. **Skipped on Wednesday** in this implementation.
  - Brahma Muhurta: 96 to 48 minutes before sunrise.
  - Vijaya: the 11th of 15 daytime muhurtas.
  - Godhuli: 48 minutes centred on sunset.
  - Nishita: the 8th of 15 night muhurtas.
  - Source: [surendrajat/panchang METHODOLOGY.md](https://github.com/surendrajat/panchang/blob/main/docs/METHODOLOGY.md)
- **The 30 muhurtas**: the windows above imply 15 day and 15 night muhurtas, each 1/15 of the daytime or night (48 minutes at the equinox). That makes 30 per day. Abhijit is the 8th day muhurta (the noon-centred one). — [DERIVED] from [surendrajat/panchang](https://github.com/surendrajat/panchang/blob/main/docs/METHODOLOGY.md)
- **Abhijit as a nakshatra**: Drik Panchang treats Abhijit as nakshatra "21-a" (within Uttarashadha) in the Kshipra group. — [Drik Panchang](https://www.drikpanchang.com/panchang/nakshatra/classification/nakshatra-seven-category.html)

### Inferences
- **[DERIVED] MC's periods map onto the modern eighth-part tables.** Counting to Saturn and doubling (MC's Kulika) gives:
  - Sunday: Sun→Sat = 7, doubled 14, so the 14th sixteenth = the second half of the 7th eighth.
  - Monday: Mon→Sat = 6, doubled 12, so the second half of the 6th eighth.

  These match the modern Gulika segments (Sunday 7th, Monday 6th; table below). Counting to Jupiter (Yamaghanta) on Sunday gives 5, doubled 10, so the second half of the 5th eighth. This matches modern Yamaganda on Sunday (5th).

  This suggests the modern Gulika and Yamaganda eighth-segments are a coarsened form of MC's Kulika and Yamaghanta 1/16 units. Rahu Kalam has no MC counterpart. **This is my own arithmetic, not a sourced claim.**
- An app should label Rahu Kalam, Yamaganda and Gulika as "later/regional (South Indian panchanga convention), not in Muhurta Chintamani". It should present MC's Kulika, Kalavela, Yamaghanta and Kantaka separately as the classical North Indian units.

### Gaps
- **Rahu, Yamaganda and Gulika weekday tables [UNVERIFIED].** Segment numbers are 1-based eighths of daylight from sunrise:

  | Period | Sun | Mon | Tue | Wed | Thu | Fri | Sat |
  |---|---|---|---|---|---|---|---|
  | Rahu Kalam | 8 | 2 | 7 | 5 | 6 | 4 | 3 |
  | Yamaganda | 5 | 4 | 3 | 2 | 1 | 7 | 6 |
  | Gulika | 7 | 6 | 5 | 4 | 3 | 2 | 1 |

  These are the common modern tables. I did not find a sourced copy this session. The code above keeps them in `muhurta.ts`, which I did not read.
- **Chandrabala [UNVERIFIED].** Count the transit Moon's sign from the natal Moon sign. Commonly 1, 3, 6, 7, 10 and 11 are favourable, and 4, 8 and 12 unfavourable. I found no sourced verse; a candidate source is [cteindia.org](https://www.cteindia.org/?p=6603), which I did not read.
- **Lagna shuddhi.** MC's lagna-purity rules (e.g., for marriage: a clean 7th and 8th, benefics in kendras) were not reached. Not in my notes.
- **Panchaka [UNVERIFIED].** The Moon in the five nakshatras from the second half of Dhanishtha through Revati, i.e. the Moon in Aquarius and Pisces. Activities avoided include southward travel, roofing, gathering wood and making a bed. No source was read.
- **Hora [UNVERIFIED].** 24 planetary hours per day in the order Saturn, Jupiter, Mars, Sun, Venus, Mercury, Moon. The first hora of the day belongs to the weekday lord.
- **Choghadiya [UNVERIFIED, regional].** 8 day and 8 night divisions named Udveg, Char, Labh, Amrit, Kaal, Shubh, Rog. Commonly described as Gujarati/Rajasthani/North Indian practice. I found no classical source; label it "modern/regional, unsourced".
- **Names of the 30 muhurtas and the weekday Durmuhurta table:** not found this session.
- **Doshas to avoid, and the Kalaprakashika, Muhurta Martanda, Jyotirnibandha and Narada Samhita rules:** I could not reach these texts.
- **Ceremony muhurtas (marriage, griha pravesha, upanayana, travel):** only fragments were found.
  - Drik Panchang: fixed nakshatras for Upanayana and house construction; Pushya is not used for marriage.
  - Brihat Samhita ch. 98: fixed nakshatras for lasting acts, and the "moving" list for travel.
  - [UNVERIFIED] The commonly cited marriage nakshatras are Rohini, Mrigashira, Magha, Uttaraphalguni, Hasta, Swati, Anuradha, Mula, Uttarashadha, Uttarabhadrapada, Revati.
  - [UNVERIFIED] Directional travel bars by weekday (disha-shula).

  Check all of these against MC ch. 6 (vivaha), the samskara chapter (upanayana), the yatra chapter, and the vastu/griha-pravesha chapter.

---

## 3. Ashtakoota: the eight kootas, assignment tables, scoring, thresholds, cancellations

### Takeaway
MC 6.21 lists the eight kootas with points 1 to 8, totalling 36. Rama's own Pramitakshara commentary assigns the points.

Several tables used in today's software are **later**:
- The 5×5 vashya table and the asymmetric gana table were first printed in a 1939 Hindi commentary.
- The full 14×14 yoni table was not found in any classical text by the secondary source.

MC states **no** pass threshold. "Above 18" comes from Narayana's Muhurta Martanda (1571). Classical cancellations (MC 6.32–37) cover bhakoot, gana and nadi.

### Cited Findings
- **The eight kootas (MC 6.21)** [CLASSICAL-cited, via Jatakaveda]:

  | # | Koota | Points |
  |---|---|---|
  | 1 | Varna | 1 |
  | 2 | Vashya | 2 |
  | 3 | Tara | 3 |
  | 4 | Yoni | 4 |
  | 5 | Graha maitri | 5 |
  | 6 | Gana | 6 |
  | 7 | Bhakoot | 7 |
  | 8 | Nadi | 8 |
  | | **Total** | **36** |

  Muhurta Martanda v. 1 says each koota is stronger than the one before. — [Jatakaveda, The eight parts](https://jatakaveda.com/library/teachers/rama-daivajna/the-eight-parts/)
- **Varna (MC 6.22)**: water signs (Cancer, Scorpio, Pisces) are Brahmin, fire signs Kshatriya, earth signs Vaishya, air signs Shudra. Scores 1 if the groom's varna is equal to or higher than the bride's, otherwise 0. — [Jatakaveda](https://jatakaveda.com/library/teachers/rama-daivajna/the-eight-parts/)
- **Vashya (MC 6.23)**: signs are grouped by which are "amenable" to which. Scores: amenable 2, "food" (bhakshya) 1, enmity 0. The 5×5 tables used in software first appear in a 1939 Hindi commentary. — [Jatakaveda](https://jatakaveda.com/library/teachers/rama-daivajna/the-eight-parts/)
- **Tara (MC 6.24)**: count from each partner's nakshatra to the other's. Remainders 3, 5 and 7 are bad. Scores 3 if both counts are good, 1½ if one is bad. — [Jatakaveda](https://jatakaveda.com/library/teachers/rama-daivajna/the-eight-parts/)
- **Yoni (MC 6.25–26)**: each nakshatra has an animal, and **seven pairs** are named great enemies. Scores: same animal 4, friends 3, neutral 2, enemies 1, great enemies 0. The full 14×14 software table "is not in any classical text" the source read. — [Jatakaveda](https://jatakaveda.com/library/teachers/rama-daivajna/the-eight-parts/)
- **Graha maitri (MC 6.27–28)**: based on natural friendship of the two Moon-sign lords.

  | Lords' relationship | Points |
  |---|---|
  | Same lord, or mutual friends | 5 |
  | Friend + neutral | 4 |
  | Both neutral | 3 |
  | Friend + enemy | 2 |
  | Neutral + enemy | 1 |
  | Mutual enemies | 0 |

  Source: [Jatakaveda](https://jatakaveda.com/library/teachers/rama-daivajna/the-eight-parts/)
- **Gana (MC 6.29–30)**: nakshatras are Deva, Manushya or Rakshasa (6.29).
  - Scores: same gana 6, Deva–Manushya 4, all other pairs 0.
  - Rakshasa–Manushya is called "death" and Deva–Rakshasa "enmity" (6.30).
  - Software uses an asymmetric table first printed in 1939.
  - Source: [Jatakaveda](https://jatakaveda.com/library/teachers/rama-daivajna/the-eight-parts/)
- **Bhakoot (MC 6.31)**: based on the distance between the two Moon signs.
  - Bad distances: 6/8 ("death"), 9/5 ("loss of children"), 2/12 ("poverty"). All others are good.
  - Scores: good 7, bad 0, bad but cancelled 4.
  - Source: [Jatakaveda](https://jatakaveda.com/library/teachers/rama-daivajna/the-eight-parts/)
- **Nadi (MC 6.34)**: three nadis (Adi, Madhya, Antya) of nine nakshatras each. Same nadi is inauspicious, and the middle nadi is called "death". Scores: different nadi 8, same nadi 0. — [Jatakaveda](https://jatakaveda.com/library/teachers/rama-daivajna/the-eight-parts/)
- **Rama's scores versus software**: Rama's own scores differ from modern software for vashya, yoni, graha maitri and gana. — [Jatakaveda](https://jatakaveda.com/library/teachers/rama-daivajna/the-eight-parts/)
- **Thresholds**: MC states none. Muhurta Martanda (Narayana, c. 1571) says a total above 18 is auspicious. The modern bands (18–24, 24–32, above 32) do not appear in any text the source read. — [Jatakaveda, The eight parts](https://jatakaveda.com/library/teachers/rama-daivajna/the-eight-parts/); [Jatakaveda, book and author](https://jatakaveda.com/library/teachers/rama-daivajna/the-book-and-its-author/)
- **Cancellations (parihara)** [CLASSICAL-cited, via Jatakaveda]:
  - **Bhakoot, MC 6.32**: cancelled if both Moon signs have the same lord (e.g., Aries and Scorpio), provided the nadis differ. Also cancelled if the sign lords are friends, again with different nadis. Failing both, it can be cancelled when the navamsa lords are strong and friendly.
  - **Lords and bhakoot, MC 6.33**: good bhakoot removes enmity between the lords, and friendship of the lords removes a bad bhakoot.
  - **Gana, MC 6.33**: removed by friendship of the sign lords or of the navamsa lords.
  - **Nadi, MC 6.37**: there is no nadi or gana fault when the partners are in the **same sign with different nakshatras**, or the **same nakshatra with different signs**. The same nakshatra in a different pada (quarter) is auspicious.
  - Source: [Jatakaveda, Exceptions…](https://jatakaveda.com/library/teachers/rama-daivajna/exceptions-widowhood-and-the-daily-periods/)
- **Later commentarial cancellations** [later commentary, via Jatakaveda]:
  - Pramitakshara on 6.37, quoting Garga: same sign with different nakshatras is "very auspicious" if the man's nakshatra comes first.
  - Pramitakshara on 6.30: a Rakshasa groom with a Manushya bride is acceptable when bhakoot and graha maitri are good.
  - Muhurta Martanda v. 8: with graha maitri, the 2/12 and 5/9 faults are good; with six good kootas, even 6/8 is acceptable.
  - Martanda commentary: **south of the Godavari**, a side-nadi match may be allowed when no other bride is available (regional).
  - The source notes that modern calculators usually ignore these exceptions, and that 4- and 5-nadi schemes exist as regional variants.
  - Source: [Jatakaveda](https://jatakaveda.com/library/teachers/rama-daivajna/exceptions-widowhood-and-the-daily-periods/)

### Inferences
- **[DERIVED] Bhakoot distance:** `d = ((signB − signA) mod 12) + 1`, an inclusive count. The pair is bad if {d, 14 − d} is {2, 12}, {5, 9} or {6, 8}. Good pairs are 1/1, 3/11, 4/10 and 7/7.
- **[DERIVED] Tara koota:** `r1 = ((nakB − nakA) mod 27 + 1) mod 9`, and likewise r2 counted the other way. A count is bad if r ∈ {3, 5, 7}.
  - Score = 3 if neither count is bad, 1.5 if exactly one is bad, and presumably 0 if both are bad. The source did not explicitly state the "both bad" case.
- **[DERIVED] Nadi from nakshatra index** (i = 0 for Ashvini … 26 for Revati): `nadi = [0, 1, 2, 2, 1, 0][i mod 6]`, where 0 = Adi, 1 = Madhya, 2 = Antya. This reproduces the standard zig-zag table in the Gaps section, which is itself unverified.
- The app should show two scorings side by side: "MC/Pramitakshara scoring" (e.g., gana 6/4/0, symmetric) and "modern software scoring" (asymmetric). The cancellation step should be a separate, explained layer, not silently folded into the total.

### Gaps
The standard modern tables below are included for the app but are **[UNVERIFIED]** against MC this session.

- **Gana**:
  - Deva: Ashvini, Mrigashira, Punarvasu, Pushya, Hasta, Swati, Anuradha, Shravana, Revati.
  - Manushya: Bharani, Rohini, Ardra, Purvaphalguni, Uttaraphalguni, Purvashadha, Uttarashadha, Purvabhadrapada, Uttarabhadrapada.
  - Rakshasa: Krittika, Ashlesha, Magha, Chitra, Vishakha, Jyeshtha, Mula, Dhanishtha, Shatabhisha.
  - Modern asymmetric scores (rows = groom, columns = bride) vary by software, e.g., D/D 6, D/M 6, D/R 0(or 1), M/D 5, M/M 6, M/R 0, R/D 1(or 0), R/M 0, R/R 6. Not sourced.
- **Nadi**:
  - Adi: Ashvini, Ardra, Punarvasu, Uttaraphalguni, Hasta, Jyeshtha, Mula, Shatabhisha, Purvabhadrapada.
  - Madhya: Bharani, Mrigashira, Pushya, Purvaphalguni, Chitra, Anuradha, Purvashadha, Dhanishtha, Uttarabhadrapada.
  - Antya: Krittika, Rohini, Ashlesha, Magha, Swati, Vishakha, Uttarashadha, Shravana, Revati.
- **Yoni animals**:

  | Animal | Nakshatras |
  |---|---|
  | Horse | Ashvini, Shatabhisha |
  | Elephant | Bharani, Revati |
  | Sheep | Krittika, Pushya |
  | Serpent | Rohini, Mrigashira |
  | Dog | Ardra, Mula |
  | Cat | Punarvasu, Ashlesha |
  | Rat | Magha, Purvaphalguni |
  | Cow | Uttaraphalguni, Uttarabhadrapada |
  | Buffalo | Hasta, Swati |
  | Tiger | Chitra, Vishakha |
  | Deer | Anuradha, Jyeshtha |
  | Monkey | Purvashadha, Shravana |
  | Mongoose | Uttarashadha (and Abhijit) |
  | Lion | Dhanishtha, Purvabhadrapada |

  The seven great-enemy pairs are Cow–Tiger, Elephant–Lion, Horse–Buffalo, Dog–Deer, Serpent–Mongoose, Monkey–Sheep, Cat–Rat. This is consistent with the seven pairs reported for MC 6.25–26, but the specific pairs are unverified.
- **Vashya groups**:
  - Modern 5-class scheme: Chatushpada (Aries, Taurus, second half of Sagittarius, first half of Capricorn); Manava (Gemini, Virgo, Libra, first half of Sagittarius, Aquarius); Jalachara (Cancer, Pisces, second half of Capricorn); Vanachara (Leo); Keeta (Scorpio).
  - Older pair-list form commonly given, e.g. in Raman's tradition: Aries→Leo, Scorpio; Taurus→Cancer, Libra; Gemini→Virgo; Cancer→Scorpio, Sagittarius; Leo→Libra; Virgo→Pisces, Gemini; Libra→Capricorn, Virgo; Scorpio→Cancer; Sagittarius→Pisces; Capricorn→Aries, Aquarius; Aquarius→Aries; Pisces→Capricorn.
  - Both are unverified. Jatakaveda says the 5×5 table dates to 1939.
- **Natural friendships for graha maitri** (BPHS naisargika maitri; I did not read the verse):

  | Planet | Friends | Neutral | Enemies |
  |---|---|---|---|
  | Sun | Moon, Mars, Jupiter | Mercury | Venus, Saturn |
  | Moon | Sun, Mercury | Mars, Jupiter, Venus, Saturn | none |
  | Mars | Sun, Moon, Jupiter | Venus, Saturn | Mercury |
  | Mercury | Sun, Venus | Mars, Jupiter, Saturn | Moon |
  | Jupiter | Sun, Moon, Mars | Saturn | Mercury, Venus |
  | Venus | Mercury, Saturn | Mars, Jupiter | Sun, Moon |
  | Saturn | Mercury, Venus | Jupiter | Sun, Moon, Mars |

- **Not reached:** B.V. Raman's and Kalaprakashika's versions of these tables, and the Sharma translation of MC ch. 6.

---

## 4. Dashakoota / Porutham (South Indian 10-fold system) and how it differs

### Takeaway
Porutham uses ten checks: Dina, Gana, Mahendra, Stree Deergha, Yoni, Rasi, Rasyadhipati, Vasya, Rajju, Vedha. They are usually pass/fail rather than points. Rajju and Vedha are treated as vetoes. All sources found were secondary, and they disagree on thresholds (e.g., the Stree Deergha distance) and on Kerala versus Tamil details.

### Cited Findings
- **The ten checks** [MODERN/SECONDARY]: Dina, Gana, Mahendra, Stree Deergha, Yoni, Rasi, Rasyadhipathi, Vasya, Rajju, Vedha.
  - Usually pass/fail.
  - Minimum passes cited as "at least five of ten" or "six or more", with Dina, Gana, Yoni, Rasi and Rajju weighted heavier.
  - Rajju or Vedha failing is decisive "in most traditions".
  - Source: [RoxyAPI, Porutham vs Gun Milan](https://roxyapi.com/blogs/porutham-vs-gun-milan-rajju-vedha-papasamyam) (via search summary); [pyastro Porutham](https://pyastro.com/tools/porutham)
- **Rajju**: checks whether both stars fall in the same body-part group. One source states that **153 of 729** possible star combinations share a rajju. — via search summary of [RoxyAPI](https://roxyapi.com/blogs/porutham-vs-gun-milan-rajju-vedha-papasamyam)
- **Kerala versus Tamil**: Kerala uses a strict Rajju rule, 13 Vedha pairs, and a Stree Deergha count above 15. Its Gana and Rasi grades also differ. Stree Deergha thresholds cited by school are 7, 9, 13 or 15. — via search summary of [pyastro](https://pyastro.com/tools/porutham) / [astrosight](https://astrosight.ai/kundli/stree-deergha-significance-marital-bliss)

### Inferences
- **[DERIVED] The 153/729 figure fits the standard rajju grouping.** If Siro (head) has 3 stars and the other four groups have 6 each, same-rajju ordered pairs = 3² + 4×6² = 9 + 144 = 153 out of 27² = 729. This supports the unverified 5-group table below.
- **Structural differences from Ashtakoota:**
  - Porutham is nakshatra-centric and pass/fail with vetoes; Ashtakoota is Moon-sign plus nakshatra with a 36-point additive score.
  - Porutham adds Mahendra, Stree Deergha, Rajju and Vedha.
  - Porutham has no Nadi or Varna (Kerala and some Tamil practice is said to use Rajju where the North uses Nadi; unsourced).

### Gaps
- **Rajju groups [UNVERIFIED]:**
  - Siro: Mrigashira, Chitra, Dhanishtha
  - Kantha: Rohini, Ardra, Hasta, Swati, Shravana, Shatabhisha
  - Nabhi: Krittika, Punarvasu, Uttaraphalguni, Vishakha, Uttarashadha, Purvabhadrapada
  - Kati: Bharani, Pushya, Purvaphalguni, Anuradha, Purvashadha, Uttarabhadrapada
  - Pada: Ashvini, Ashlesha, Magha, Jyeshtha, Mula, Revati
- **Vedha pairs [UNVERIFIED]:** Ashvini–Jyeshtha, Bharani–Anuradha, Krittika–Vishakha, Rohini–Swati, Ardra–Shravana, Punarvasu–Uttarashadha, Pushya–Purvashadha, Ashlesha–Mula, Magha–Revati, Purvaphalguni–Uttarabhadrapada, Uttaraphalguni–Purvabhadrapada, Hasta–Shatabhisha, and the triple Mrigashira–Chitra–Dhanishtha.
- **Mahendra and Dina [UNVERIFIED]:** Mahendra passes when the boy's star is the 4th, 7th, 10th, 13th, 16th, 19th, 22nd or 25th from the girl's. Dina passes on certain counts mod 9.
- I found no classical text citation (e.g., Kalaprakashika chapter) for any porutham rule. Kalaprakashika is the expected South Indian classical source but was not reached.

---

## 5. Mangal (Kuja) dosha: houses, reference points, cancellations, classical versus later

### Takeaway
The earliest muhurta-text attestation found is in Rama's own commentary on MC 6.7, not in the root verse. It quotes an unnamed jataka work listing Mars in the **2nd, 4th, 7th, 8th or 12th**.

A BPHS verse is widely quoted (by secondary sites, with inconsistent chapter numbers) listing the **1st, 4th, 7th, 8th and 12th**. The modern six-house set (1, 2, 4, 7, 8, 12) and the extension of counting from the Moon and Venus as well as the lagna look like later combinations. Cancellation rules are poorly sourced.

### Cited Findings
- **MC 6.7 root verse** [CLASSICAL-cited, via Jatakaveda]: deals with widowhood yogas in a girl's chart. The remedy: the father performs the Savitri vow, or secretly marries the girl, at an auspicious moment, to an image of Vishnu, a pippala tree or a pot. She is then given to a long-lived groom. Jatakaveda calls this the earliest textual source for kumbha-vivaha. — [Jatakaveda, Exceptions…](https://jatakaveda.com/library/teachers/rama-daivajna/exceptions-widowhood-and-the-daily-periods/)
- **Pramitakshara on MC 6.7** [commentary, via Jatakaveda]: quotes an unnamed jataka work. Mars in the **2, 4, 7, 8 or 12** house makes the girl harm the husband and vice versa. This list is in the commentary, not the root verse. The source says it is a root of the modern "Mangala dosha". It does not say whether the houses are counted from the lagna, Moon or Venus, and gives no cancellations. — [Jatakaveda](https://jatakaveda.com/library/teachers/rama-daivajna/exceptions-widowhood-and-the-daily-periods/)
- **BPHS attribution** [MODERN/SECONDARY]: several sites attribute a Mars rule to BPHS, citing either ch. 80 or ch. 81, v. 47. It lists **lagna, 4, 7, 8, 12** (no 2nd). A "Dhane vyaye…" verse variant adds the 2nd. One blog quotes "Lagne vyaye sukhe vaapi saptame vaa ashtame kujo". — via search summary of [Vivek E Paras](https://vivekeparas.blogspot.com/2018/09/what-is-mangal-dosha.html), [sreenivasdesabhatla](https://sreenivasdesabhatla.wordpress.com/2013/07/02/kuja-dosha-or-mangalik-or-mangala-dosha/), [brihaspatiword](https://brihaspatiword.wordpress.com/kuja-dosha/)
- **Cancellations** [MODERN/SECONDARY, weakly sourced]: sites cite Jataka Parijata ("Chara raasi gatow…", Mars in movable signs), Saravali and Phaladeepika, without verse numbers. One site's 100% weighting for counting from Venus has no classical attribution. — via search summary of [Jagannath Hora, cancellation rules](https://jagannathhora.com/mangal-dosha-cancellation-rules/) and [neelastro](https://neelastro.in/resource/Mangal_Dosha.aspx)

### Inferences
- The quoted half-line "lagne vyaye sukhe … saptame … ashtame" names houses 1, 12, 4, 7, 8. The "dhane vyaye" variant substitutes the 2nd for the 1st, giving 2, 12, 4, 7, 8, which matches the Pramitakshara's list. The popular six-house set (1, 2, 4, 7, 8, 12) is therefore plausibly the **union of two five-house readings**. This is my inference, not a sourced claim.
- The app should present Kuja dosha as a separate check outside the 36-point Ashtakoota, with three switches: house set (5-house BPHS-type / 5-house Pramitakshara-type / 6-house modern) and reference point (lagna / Moon / Venus). Each switch should carry a provenance label.

### Gaps
- I could not check the BPHS chapter/verse against a printed translation (e.g., R. Santhanam or G.C. Sharma); chapter numbering differs between editions.
- I found no classical source for counting from the Moon and Venus. Treat this as modern/secondary.
- Cancellation rules in common use have no verified classical verses. These include: both partners being Manglik; Mars in its own or exaltation sign; specific sign/house exemptions (e.g., Mars in the 2nd in Gemini/Virgo); Jupiter's aspect; and age over 28. Label them all "unverified/modern".
- North versus South: South Indian practice (e.g., Kerala "chovva dosham") is reported to weigh Mars-from-Venus and Moon. I found no reliable source this session.

---

### Overall source-quality notes for the report writer
- **Strongest:**
  - Brihat Samhita ch. 98 (primary text in translation, wisdomlib).
  - Open-source panchanga methodology for the formulas.
  - Jatakaveda's MC chapter/verse map, a careful secondary source that explicitly separates root text, commentary (Pramitakshara), Muhurta Martanda and the 1939 Hindi commentary.
- **Weakest:** practitioner and calculator sites for tarabala, porutham, Rahu Kalam and Kuja dosha. These mostly quote each other.
- **Primary sources still needed:** MC (Sharma tr. or the Venkateshwar edition), Kalaprakashika (Subramania Iyer), B.V. Raman's *Muhurtha*, Muhurta Martanda, Brihat Samhita ch. 99 (tithi/karana), BPHS (strijataka and naisargika maitri chapters).
