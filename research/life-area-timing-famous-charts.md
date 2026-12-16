# Sequence Four Life Areas, Then Open Timing Windows

No classical text gives a numbered procedure for judging career, education, travel or marriage. Each verse does test things in a fixed order, though: the sign and its occupants, then aspects, then the lord's strength and associations, then the karaka, then a navamsa qualifier. So every step the app needs can be built as a computed check tied to a text and verse, even though the overall order is the app's own reconstruction (`DERIVED`). In all four areas the classical judgement is **D1 with the navamsa used as a qualifier**. Reading D10, D24, D9 or D4 as a stand-alone chart that "confirms or overrides" D1 is **modern** (PVR, Rath, K.N. Rao), and no verse lets any varga override D1. Phaladeepika 3.3 even gives D10 only a quarter of the rasi's weight. Four findings correct the earlier reports:
- **The Amatyakaraka–10th-lord link is classical.** BPHS-S 40.1–5 ties it to royal office.
- **The 4th house as "acquisition of learning" has verses after all:** Jataka Parijata 12.59–61 and Uttara Kalamrita V.
- **Phaladeepika 10.12 times marriage by a trine to the *Lagna lord's* rasi or navamsa,** not the 7th lord's.
- **BPHS-S 74.11–13 states a majority rule** for houses that both benefics and malefics influence.

Timing is better supplied than the earlier reports showed:
- **Phaladeepika 10.12–14 with Jataka Parijata 14.27–30** make a complete classical marriage-timing engine.
- **Jataka Parijata 18.23** is the only classical rule found that reads the *dasha lord's own nakshatra*. It times when a dasha's effects appear. "A planet gives its star lord's results" remains KP.
- **Phaladeepika 26 and 23** together make a computable transit pipeline with numeric Ashtakavarga thresholds.

The Jupiter–Saturn double transit is K.N. Rao's. Only a book listing and a student's blog were available, so its exact definition is still unverified. For case studies, the compiled dataset holds **86 charts and 653 dated events**. **55 are AA/A and safe for timing, 13 are B (use with caution), 13 are C/DD (unsafe for timing), and 5 have no usable time.** The commonest traps are pre-1955 Indian clock bases (Calcutta, Madras and Bombay time, war time, princely-state local time), the Hindu sunrise-to-sunrise day, and Julian dates.

Labels used throughout: `CLASSICAL` (read in a named translation, cited by chapter:verse), `MODERN: author` (including translators' notes), `DERIVED` (ordering, arithmetic or policy built here, with no new astrological claim) and `UNVERIFIED` (circulates, but no checkable primary source was read). Every classical source was read as un-proofread OCR or e-text, so **every verse number must be checked against the printed edition before release**. The editions are:
- BPHS-S: R. Santhanam (Ranjan), Vol. 1 ([B1][b1]) and Vol. 2 ([B2][b2]). An English e-text that follows Santhanam's numbering ([BPHS-E][bphse]) and an online Ch. 74 ([BPHS74][bphs74]) were also used.
- Phaladeepika: V. Subrahmanya Sastri, 2nd ed. 1950 ([Phal.][phal]), checked against G.S. Kapoor's translation for Ch. 5 ([Phal.-K][phalk]).
- Jataka Parijata: V. Subrahmanya Sastri, 1932, Vol. II ([JP][jp]).
- Saravali: translator unnamed ([SAR][sar]).
- Uttara Kalamrita: P.S. Sastri ([UK][uk]) and S.S. Sareen ([UK-S][uks]).
- Jaimini Sutras: B. Suryanarain Rao, 1955 ([BSR][bsr]), plus a second English edition ([JS][js]).
- Prasna Marga: B.V. Raman ([PM][pm1]).
- Modern authors: PVR's textbook ([PVR][pvr]), B.V. Raman's *How to Judge a Horoscope* ([HJH][hjh]) and Sanjay Rath's *Crux of Vedic Astrology* ([Rath][crux]).

## Every area runs on one skeleton the texts never number

The texts contain only a handful of explicit "do this first" rules:
- **Phaladeepika 15.13** says to note bhava-sandhi "first", because even an exalted planet strong in six ways is ineffective on a cusp junction ([Phal.][phal]).
- **BPHS-S 45.19–23** judges avasthas only after strength.
- **BPHS-S 74.17** says results "should be declared only after assessing the auspiciousness and inauspiciousness of all the houses" ([B2][b2]).
- **BPHS-S Ch. 11**, often taken as the master procedure, holds only a list of significations and one prosperity test (11.14–16), with no ordering ([B1][b1]).

What the classics do supply is a reference frame. **BPHS-S 74.4–9 draws three concentric rings, with houses counted from the Ascendant, the Moon and the Sun, and says the houses from the Moon and Sun "deal with the same subject"**. Phaladeepika 26.1 makes the Moon's lagna "most important" for transits. Phal. 15.20–21 treats any bhava or karaka sign as a lagna. Phal. 15.25 says a strong bhava, lord and karaka together give good results. Phal. 15.28 adds an Ashtakavarga gate: bhavas with many dots in the Lagna lord's Ashtakavarga prosper ([Phal.][phal]; [B2][b2]).

The ordered checklists students learn are modern and should be credited to the teacher who wrote them:
- **Raman's eight factors.** The lord's strength and placement come first, the navamsa of the lord and its dispositor sixth, and functional nature last, with the warning that "all these must be properly weighed" ([HJH][hjh]).
- **K.N. Rao's dasha order,** as summarised by his publisher: check the promise in D1, D9 and D4, then MD/AD/PD, and transits last. This comes from the publisher's description, not from Rao's text ([publisher][extim]).

The app's common pre-steps follow from this. First comes a birth-time and sandhi gate. Then the Lagna and its lord. Then the three-ring overlay. Then bhava, lord and karaka strength. Then the prosperity tests and the Ashtakavarga gate. Vargas follow, and timing comes last. The order is `DERIVED`; each step carries its own verse.

Much of the timing apparatus works from D1 alone, but strength grading does not. The matrix below is `DERIVED`: it sorts the rules by whether they name an amsa. It tells the app what to grey out when the birth time is too loose for vargas.

| Question | D1 alone? | Basis |
|---|---|---|
| Running MD/AD/PD and their dates | Yes | Phal. 19.2–4, 21.2; BPHS 51, 61.1 |
| AD-from-MD count, dasha lord's lordship, house, dignity, yogas | Yes | Phal. 20.29; UK VI; BPHS 47–48 |
| Dasha lord's nakshatra (JP 18.23) and tara bhuktis (JP 18.25; Phal. 20.23) | Yes | JP 18; Phal. 20 |
| Gochara from the Moon, vedha, Lattas, Ashtakavarga thresholds and kakshya | Yes | Phal. 23–26; BPHS 66–72 |
| Vimshopaka dasha grading, vargottama dasha, amsa-based Adhama/Arohini | **No** | BPHS 7.26–32; Phal. 20.22, 20.56–57; SAR 41.8 |
| PD "benefic varga" aversion (BPHS 61.2); varga-majority nature flip (BPHS 74.15–16) | **No** | [B2][b2] |
| Navamsa marriage rules (Phal. 10.14), profession planet (Phal. 5.1), D16/D60 lord checks (BPHS 7.6–8) | **No** | [Phal.][phal]; [B1][b1] |

Vargas have **three classical jobs**, and the app should keep them apart:
- **A strength score.** BPHS 7's Vimshopaka, with dasha grades from <5 to >15.
- **The dignity of a dasha or PD lord.** BPHS 61.2; Phal. 20.22 and 20.56–57; SAR 41.8.
- **A majority modifier.** BPHS-S 74.15–16: "A natural benefic loses his benevolence if he is in more malefic vargas", and the converse holds for malefics ([B2][b2]).

Phaladeepika 3.3 fixes the relative weights: **the rasi gives full effect; D2, D3, D7, D9, D12 and D30 give half; D10, D16 and D60 give a quarter.** Phal. 3.2 records a minority view that the navamsa equals the rasi ([Phal.][phal]). PVR, by contrast, calls D1-only prediction "unscientific" and reads each matter in its own divisional chart as a full chart ([PVR][pvr]). That is a modern position, and the app should offer it as a mode, not a rule.

The **nakshatra step comes up empty in every area's classical chapters.** No verse in BPHS-S 21, Saravali 33, Phaladeepika 5, Jataka Parijata XV, the education verses, the travel verses, or BPHS-S 18 / Phal. 10 / JP 14 reads the nakshatra of the house lord or occupants. The one marriage exception is JP 14.27, which adds a star lord into a Jupiter-transit sum. Reading houses through the 10th, 7th or 12th cusp sub-lord is **K.S. Krishnamurti's KP**. Its usual rules (2-6-10-11 for a job, 2-7-11 for marriage, 3-9-12 for foreign settlement) were found only in practitioner blogs, with no Reader volume or page cited ([AjmeraAstro][kpcar]; [JagannathHora 2-7-11][kpmar]; [JagannathHora 3-9-12][kptrv]). KP also needs Placidus cusps and a 249-sub table, so it must be a separate engine with its own badge. The app should show the lords' and occupants' nakshatras as plain data.

## Four life areas, four delineation chains

### Career: three engines name the calling, and the Amatyakaraka is classical after all

The three texts give the same order inside their verses:
- **Saravali 33.1** examines the sign on the 10th, then the planets in it, then the planets aspecting it. **33.2** makes the strength of the 10th lord, counted from the stronger of Lagna and Moon, the master condition.
- **Phaladeepika 5.1** runs: stronger of Lagna and Moon → the planet in the 10th as the *source* of income (father, mother, foe, friend, brother, wife or servant, for Sun to Saturn) → the 10th lord → **the lord of the navamsa sign the 10th lord occupies, which names the *profession*.** That lord is reckoned from the Lagna, the Moon and the Sun, "whichever is strongest". **5.9** adds that its strength sets the amount of income and whether it is earned at home or abroad. Kapoor's translation confirms the Sun clause, which is garbled in Sastri's OCR ([Phal. Ch. 5][phal5]; [Phal.-K][phalk]).
- **BPHS-S 21** opens with the 10th lord's strength and own-navamsa dignity (21.1–3), lists combinations (21.4–21), and closes with "judge from the Lagna lord / 10th lord relationship" (21.22). **21.16 is its only verse that counts the 10th from the navamsa Lagna** ([B1][b1]).

Saravali reads the **10th from the Moon** as a body of results in its own right:
- Single planets there (33.8–13). Saturn there gives "diseases, poverty, grief".
- A **benefic-aspect gate** over the whole chapter (33.63).
- A calling list for each sign on the 10th, applicable if that sign holds "many of its divisions" (33.66–80). This is the only classical career verse that brings the varga set into the judgement ([SAR][sar]).

Jataka Parijata 15.1 names the karakas as the 10th lord with the Sun, Mercury, Jupiter and Saturn. BPHS-S 32.34 names Mercury alone ([JP][jp]).

The result is **three independent "profession engines"**:
- the sign on the 10th (Saravali);
- the navamsa-sign lord of the 10th lord (Phaladeepika, JP);
- planets in the Karakamsa (BPHS-S 33.13–18; BSR 1.2.14–20).

They can name different callings for the same chart, so the app should show them in parallel columns and never merge them.

**D10 is classically narrow.** BPHS-S 7.1–8 assigns it "power (and position)", BPHS 6.13–14 gives its construction and ten deities with no rule for using them, and Phal. 3.3 weights it at a quarter. No classical verse reads a D10 Lagna or D10 houses. PVR reads D10 as *the* career chart: the 10th from its Lagna for conduct in society, the 10th from AL in D10 for status, A10 for the workplace, A5 for awards, and the period of a planet exalted in the ghati lagna for power ([PVR][pvr]). The rule usually credited to Rath, "10th lord of D1 in a D10 kendra = stable career", turned up only in unattributed blogs and is `UNVERIFIED`. The app can therefore *display* agreement or disagreement between D1 and D10. It cannot rule on it: Phal. 3.3 makes D1 dominant 4:1, while PVR makes D10 primary. The D10 Lagna changes about every 12 minutes, so any step that uses it needs a birth-time sensitivity flag.

**The Jaimini supports are more classical than the earlier report allowed.**
- **BPHS-S 40.1–5, "Yogas for Royal Association":** the 10th lord conjoined with or aspected by the Amatyakaraka or its dispositor gives a chief in the king's court. A strong AmK with a benefic, or in the Lagna, 5th or 9th, gives a minister's post ([B1][b1]). PVR restates the set as Raja Sambandha yogas and warns they "are very common" ([PVR][pvr]).
- The earlier conflict-table row that labelled the career use of the AmK `MODERN` is therefore wrong in part. **The classical scope is royal office or advisory status; extending it to career in general is modern.**
- **Planets in the 10th from the Karakamsa:** a benefic gives firm riches, a malefic harms the profession (BPHS-S 33.57–60; BSR 1.2.39–41) ([BSR][bsr]).
- **The 10th from the Arudha Lagna as "career status" appears in no classical verse read.** BPHS 29, BPHS 39 and BSR 1.3 use the 11th and 12th from AL and AL's kendra or trikona position. The 10th-from-AL reading is PVR's (§7.3.4).

**Classical career timing** has four parts:
- **The 10th lord's dasha.** Phal. 20.11: strong, the native "will bring to a successful termination any business". Phal. 20.19: weak, "anything done… becomes fruitless" ([Phal. Ch. 20][phal20]). BPHS-S 48.2–8 says the 10th lord's dasha brings recognition ([B2][b2]).
- **The dasha of any planet that carries the profession signification** (Phal. 20.21). The Phal. 5.1 navamsa lord is one such planet (`DERIVED`).
- **Yogakaraka bhuktis.** "The Rajayoga begins when the Bhuktis of the Karaka planets are in progress" (Phal. 20.54).
- **A reading dispute.** Phal. 20.43's OCR says planets "do not" give the results of houses they own in their own bhuktis. Wisdomlib treats "do not" as an OCR error, which gives the opposite meaning. This decides whether, say, Saturn–Saturn delivers 10th-lord results, so it must be a toggle until the print edition is checked.

### Education: the 4th finally has its verses, and D-24 houses are modern

The texts split three ways on which house governs learning:
- **The 5th is the only house every text links to learning:** BPHS 11.6, "learning, knowledge"; Phal. 1.11–12, *dhi*, *sruti*, *smriti*; JP 13.1–3; UK V.
- **The 2nd is literally "Vidya"** in Phaladeepika 1.10 and JP 11.49. Phal. 16.5–6 uses the 2nd lord's associate to show the *kind* of learning: Jupiter for scripture and law, Mercury for politics, Venus for amorous arts, the Moon for arts. Saturn makes learning "very insignificant", and malefics in the 2nd make a "fool".
- **The 4th is "the acquisition of learning"** in JP 12.59. JP 12.60 adds that the 4th lord in a dusthana, or with or aspected by a malefic, leaves one "devoid of learning". Uttara Kalamrita's 4th-house list *opens* with "Education" ([JP][jp]; [UK][uk]).
- BPHS's own 4th-house list (11.5) and its 9th-house list (11.10) mention no learning ([BPHS-E][bphse]).

Sastri's note on JP 11.21 names the ambiguity: "Vidyadhipa here means the lord of the 2nd… and not that of the 4th." So the app can present the houses as different aspects of one topic rather than as rivals:
- the 2nd: learning held and expressed;
- the 4th: schooling acquired;
- the 5th: intellect and knowledge;
- the 9th: higher learning, found only in dasha statements (BPHS 48.5–8) and UK's "effort to learn".

**JP 12.61 gives the best computable karaka test.** Take the 4th lord, Jupiter and Mercury. If they are in the 3rd, 6th, 8th or 12th, or debilitated or in enemy signs, the result is "devoid of learning, intelligence and judgment". If they are exalted, in own sign, or in a kendra or trikona, the native is "perfect in… learning and education" ([JP][jp]). JP 12.60's "when Mercury is the strongest" needs a strength model, which no text specifies. **Saraswati yoga** (Phal. 6.26–27) and the **Vaiseshikamsa grade of the 5th lord** (BPHS 41.20–22, from "branch of learning befitting his race" up to "Vedic Knowledge"; Phal. 16.15) complete the classical set ([Phal.][phal]; [BPHS-E][bphse]).

**D-24 is classical in only three places:**
- its construction and deities (BPHS 6.22–23);
- the one line "learning from Chaturvimshamsa" (7.1–8);
- Vaiseshikamsa grading (41.20–22).

Santhanam's note, which checks the 2nd and 4th lords' dignity in D-24, is a translator's dignity method. All D-24 house reading is PVR's: the 4th and A4 for education and institution, the 5th and A5 for intelligence and distinctions, the 9th for the guru and degrees. In 2012 PVR also argued that **even signs should map in reverse (Cn, Ge, Ta…)**, calling the conventional D-24 a misreading, while admitting that software uses the conventional form ([PVR-D24][pvrd24]). His worked education cases all use this alternative D-24 and the Rohini-paksha ayanamsa: Ashutosh Mukherjee, Bill Gates's drop-out in Mercury–Moon, and Obama's Venus–Moon / Venus–Mars Harvard years. The app must say so wherever it shows them. **No classical source assigns D-4 or D-9 to learning.**

**The Jaimini learning rules agree closely** across BPHS-S 33.85–93 and JS 1.2.102–118 ([BPHS-E][bphse]; [JS][js]). Planets in the Karakamsa or the 5th from it give these subjects:
- the Moon with Jupiter: an author living by books;
- Venus: a poet;
- Jupiter: grammar and Veda, "Na vagmee" (not a good speaker);
- Mercury: Mimamsa;
- the Moon: Sankhya and music;
- the Sun: Vedanta;
- Ketu: mathematics, and Jyotish in BPHS.

The rules extend to the 2nd and 3rd from the Karakamsa. **Mars differs between translations: "justice" in BPHS, "great logician" in JS 1.2.111.** The Jupiter link also differs: "by inheritance" (BPHS, for Ketu only) against "sampradaya siddhi", traditionally grounded (JS 1.2.115, for every combination).

**Timing statements for education are classical; transit rules are not.**
- The 5th lord's dasha gives "progress in educational sphere", and the 9th lord's "improvement in the educational sphere" (BPHS-S 48.2–8).
- **The 4th lord's dasha gives land and houses, not learning.** An app that times schooling by the 4th lord is following modern or JP-derived logic and must say so ([B2][b2]).
- Mercury's dasha gives "betterment in the educational sphere" *at its commencement* (BPHS 47).
- A well-dignified Saturn's dasha gives success in the educational sphere (47.53–56).
- Kalachakra dashas of the 2nd and 5th rasis give educational progress (46.133–140).
- Mercury–Jupiter mutual periods give learning (UK).
- **No classical gochara rule for education was found.**

K.N. Rao's school (*Planets and Education*, with Naval Singh) centres on the 5th house, but its timing rules could not be read in primary form ([listing][pne]).

### Travel: six houses claim "foreign", and the most computable rule counts from the Lagna lord

The texts disagree about which house owns travel:
- **BPHS** gives journeys to the 3rd (11.4), travel to the 7th (11.8), shrines to the 9th (11.10) and **"living in foreign lands" to the 10th** (11.11). Its 12th-house list (11.13) has no travel; travel reaches the 12th only through 23.11–12, where the 12th and its lord with malefics give wandering from country to country.
- **BPHS-S 24.133–144, the 12th lord in each house, contains no foreign statement at all.** BPHS 24 assigns foreign residence through *other* lords: the 6th lord in the 2nd (24.62), the 6th in the 10th (24.70), the 11th in the 6th (24.126) and the 11th in the 12th (24.132) ([B1][b1]).
- **JP** gives any journey to the 7th (XIV.1), "wandering to a far-off place" to the 12th (XIII.1), and residence abroad to the **1st** (XI.13).
- **UK** spreads travel over the 3rd, 4th, 7th, 9th and 12th.
- **Prasna Marga's** house list names it in none of them.

"12th = foreign residence" as a master rule is therefore a modern consolidation. Rath calls the 12th "the deciding factor" ([Rath][crux]).

**JP XI.22–25 is the most computable classical travel rule** ([JP][jp]). Find the sign the Lagna lord occupies and count the 12th from it:
- A planet in that 12th that is exalted or in a friendly sign keeps the native at the birthplace (XI.22).
- If that 12th's lord (the *Vyayapa*) is the Lagna lord's enemy, debilitated or weak, the native "goes to a foreign country". He stays permanently if Venus aspects it as a friend. If the Sun combusts it, his haunt is a small township (XI.23).
- If the Vyayapa is in a kendra or trikona with benefics on both sides, he lives "in regions pleasing to the heart". If it falls 2nd from the Lagna lord and is unfriendly, he stays home (XI.24).
- If the Lagna and its lord are in movable signs and aspected from movable signs, fortune comes abroad; fixed signs give fortune at home (XI.25).

JP does not say whether friendship is natural or compound, so that is a setting. The other classical checks are:
- **Phal. 16.3:** the Lagna lord in its own house means living in one's native place; in a movable sign, "always on his legs".
- **Rajju yoga:** all planets in movable signs give one who "will earn in foreign countries" (BPHS 35.7, 35.18; SAR 21.18, 21.43).
- **Duryoga:** the 10th lord in a dusthana gives one "constantly absent from home and living abroad" (Phal. 6.57, 6.67).
- **SAR 32.4:** the 9th aspected by its own lord gives fortune at home.
- **JP XIV (verse before 72):** 9th-house planets in own or exalted navamsas give fortune at the birthplace; in "any other amsa", abroad.

The classical travel karakas are **Rahu** ("going abroad", "staying outside"), **Mars** ("going to a foreign country") and the **Moon** ("going to distant places"), all in UK 5 ([UK-S][uks]). "Water sign on the 9th or 12th = overseas" was not found as a classical natal rule.

Divisional charts follow the same pattern as career. **Classical travel rules use navamsa dignity:** Phal. 5.9 (a fixed navamsa of the 10th lord means home country) and JP XIV's amsa test. **D-4 for foreign residence is modern**: PVR uses Rahu in the 9th of D-4 and Narayana dasa of D-4 ([PVR][pvr]), and Rath uses D-4 for properties abroad. BPHS 7 gives D-4 only to "fortunes".

The Jaimini picture is a negative finding. **The 12th from the Karakamsa (BPHS-S 33.63–74) concerns expenses, moksha and the deity worshipped, not travel.** The only classical Jaimini foreign rule is in Chara dasha. The dasha of a rasi with Rahu and Ketu in its trines brings "exile to a foreign country" (BPHS-S 50.60–63), and one with Rahu in its 10th brings pilgrimage (50.64–66) ([B2][b2]).

**Classical travel timing turns on the dasha lord's condition, not its lordship.** BPHS-S 48 has no foreign verse. The antardasha chapters (BPHS 52–60) repeat four patterns ([B2][b2]):
- **An AD lord in the 6th, 8th or 12th from the MD lord, or in the 8th or 12th from the Lagna:** foreign journeys as one item in a distress list. Examples: Sun/Mercury 52.54–57, Jupiter/Mercury 56.25–26, Mercury/Saturn 58.69–70.
- **A dignified Rahu:** foreign gain or successful journeys. Mars/Rahu 54.9–10; Jupiter/Rahu 56.72–75. Venus/Rahu 60.36–41 says journeys "will bring success and the person will return safely".
- **Ketu periods:** Saturn/Ketu gives foreign journeys "even if" Ketu is dignified (57.16–18), and Phal. 19.17 gives "absence from his own country".
- **A weak 10th lord's dasha:** "absent in foreign places" (Phal. 20.19).

Saravali 41.66–68 adds that a retrograde malefic's dasha causes "wanderings, like that of a wheel" ([SAR][sar]). JP XVII.82–83 sends the native abroad for as long as a Kalachakra period from a movable sign runs, deciding mixed cases by "the balance of forces". **The texts never treat "foreign" as good in itself.** Rahu's dignity is also disputed: BPHS uses Taurus exaltation, while Phal. 19.16 favours Virgo, Pisces and Scorpio. JP XVIII.30's Badhaka rule should stay switched off until a source for the Badhaka house list is read.

### Marriage: Phaladeepika and Jataka Parijata yield a complete classical timing engine

The verse structure gives this order:
1. The 7th sign: even or odd (Phal. 10.9), and the sign for the partner's form (JP 14.10).
2. The 7th lord: BPHS-S 18.1–6 and 18.14–17; JP 14.2 and 14.21–24; Phal. 10.15.
3. Planet-by-planet occupants: BPHS-S 18.3 and 18.7–13; JP 14.11–15; Phal. 10.3, including its reversal that Saturn and Mars in a Cancer 7th give a chaste and fortunate wife.
4. Aspects. Phal. 10.7: "the effect will invariably be untoward in the case of malefic aspects".
5. The 2nd house, which UK IV justifies as the 8th from the 7th (the second wife's house). JP 14.26 counts weak dusthana-lord planets joined with the 2nd or 7th lord.
6. Venus, used as a lagna, with malefics in the 4th, 8th and 12th from it (Phal. 10.1), and the 7th from Venus (BPHS 32.22).
7. A repeat of the house steps from the Moon (SAR 34.46).

Sources: [B1][b1]; [Phal.][phal]; [JP][jp]; [UK][uk].

For a woman's chart, BPHS-S 80.2 and Phal. 10.7 add the 8th. **No classical text read names Jupiter as the husband's karaka.** Santhanam's BPHS-S 32.18–21 actually prints Venus as "husband", which looks like a corrupt reading. PVR uses the 7th from Venus for marriage in both sexes and keeps Jupiter only for timing a husband's death ([PVR][pvr]).

**The navamsa works inside D1 rules, not as a rival chart.** BPHS-S 7.1–8 does give "spouse from Navamsa". But the marriage verses use the navamsa as a qualifier:
- the 7th navamsa owned by a eunuch planet (18.19–21);
- the Lagna lord in the 7th in navamsa (18.31);
- Venus in the navamsa Lagna (18.32);
- the setting navamsa in a woman's chart (80.22–25).

BPHS-S 80.25 settles mixed rasi and navamsa signals only "on their strength". **No verse lets D9 override D1.** PVR's "D-9 is the best chart" for marriage, with the caveat that where marriage is "merely living together" the rasi chart "may be better", is a modern mode ([PVR][pvr]).

**The Upapada has three computation disputes,** and each needs a toggle:
- **The base house.** It is the arudha of "the house following the Lagna" (BPHS-S 30.1–6; JS 1.4.1). Candidates are the 12th; the 12th for odd lagnas and the 2nd for even ones (the Chaukhamba view, which Santhanam prefers); or the 7th ("labhat", a variant B.S. Rao records without resolving).
- **PVR's arudha exception:** if the count lands 1st or 7th from the house, take the 10th from it.
- **The 7- or 8-karaka scheme for the Darakaraka.** BPHS-S 32.13–17 and JS 1.1.11 ("saptanam ashtanam va") allow both. B.S. Rao lets Rahu in only to fill a tie.

The 2nd from the UL judges the marriage's continuance. **The two editions read one sutra in opposite ways.** Where the 2nd from the UL is joined by its own lord, JS 1.4.8 (Rao) gives "no wife in the latter part of his life", while BPHS-S 30.7–12 gives the wife's death "at an advanced age", which Santhanam reads as protective ([BSR][bsr]; [B1][b1]). UK IV adds the Darapada and the 8th from both arudhas for a second marriage.

**The classical marriage-timing engine is fully specifiable** ([Phal.][phal]; [JP][jp]).
- **Candidate dasha lords:**
  - planets in, aspecting or owning the 7th (Phal. 10.13);
  - the stronger of the rasi lord and the navamsa lord of the 7th lord's position, failing which the stronger of Venus and the Moon (Phal. 10.14; JP 14.28, which states the fallback order);
  - the 7th lord when joined with Venus, else the dispositor of the 2nd lord (JP 14.29, partly garbled).
- **Transit windows inside those dashas:**
  - Jupiter in a trine to the 7th lord's rasi or navamsa (Phal. 10.14; JP 14.28);
  - **Venus or the 7th lord in a trine to the Lagna lord's rasi or navamsa** (Phal. 10.12, correcting the earlier card);
  - the Lagna lord transiting the 7th sign (Phal. 10.13);
  - Jupiter over the sign found by adding the Lagna lord's and 7th lord's "figures" (JP 14.27). "Figures" is undefined, so this stays text-only for now.
- **Where in the dasha the event falls (JP 14.30):** a benefic in a benefic house at the start, a benefic in a malefic house in the middle, a malefic in a malefic house at the end.

The BPHS-S 18 age verses are history only. **Darakaraka-dasha timing was not found in any text read.**

**Kuja dosha has a thin textual core.** BPHS-S 80.47–49 names Mars in the **12th, 4th, 7th or 8th**, with no benefic aspect or association, as giving widowhood or widowerhood, and says the yoga "ceases to have any effect" if two such natives marry ([B2][b2]). Several popular elements lack any traced source: the 1st and 2nd houses, counting from the Moon and Venus, and the sign or Jupiter cancellations ([OnlineJyotish][kuja]). Sastri's JP contains no "Jupiter or Mercury cancels" verse at all. Because the core verse is a spouse-longevity claim, the app should show it as history-of-tradition text in three labelled tiers, never as a verdict.

## Dasha opens the window, gochara narrows it

**The Vimshottari machinery is classical down to the pratyantardasha.**
- **Durations.** AD = MD years × AD-lord years ÷ 120 (BPHS 51.1; Phal. 21.2). PD = AD × PD-lord years ÷ 120 (BPHS-S 61.1). The year is the solar return (Phal. 19.4).
- **The AD-from-MD count, r = ((AD sign − MD sign) mod 12) + 1, has three classical variants:**
  - Phal. 20.29: 6/8/12 unhappy, everything else good.
  - UK VI: one verse marks only 6/8 as bad; the next makes 6/8/12 "the enemy" and counts conjunction and the 7th as "equally beneficial".
  - Saravali's Moola-dasa rules make conjunction and the 7th adverse ([UK][uk]; [SAR][sar]).
- **A PD gate (BPHS-S 61.2).** The natural PD effects are "general". They are averted when the PD lord is in a trikona, rules an auspicious house, occupies one, or sits in a benefic varga, and "all other Pratyantar effects should be judged in this manner" ([B2][b2]).
- **Raman's influencing set** is the cleanest modern way to tie a dasha to a life area ([HJH][hjh]). Collect the house lord, the occupants, the planets aspecting the house, and the planets aspecting or joined with the lord. An AD of such a planet inside an MD of another gives the house's results "par excellence". AD-only relevance gives them "only to a limited extent", and MD-only relevance "to a very small extent".

**The nakshatra of the dasha lord has one classical use: timing when its effects appear.** JP 18.23 counts the dasha lord's nakshatra from the birth star in groups of nine ([JP][jp]):
- in the first nine (Janma), the effect "foreruns or inaugurates" the dasha;
- in the second nine (Karma), it comes "sometime after the dasa has set in";
- in the third nine (Adhana), it "will not take place, or… only so long as the dasa lasts".

JP 18.25 favours bhuktis of the lords of the Sampat, Sadhaka, Maitra, Parama-maitra and Kshema stars (tara 2, 6, 8, 9 and 4). Phal. 20.23 flags the 3rd, 5th and 7th stars in a malefic's dasha. The texts do not say whether "lord of the star" means the planet *occupying* the tara or its *Vimshottari ruler*, so both readings must be shown. A search of BPHS, Phaladeepika, JP, Saravali, UK and Brihat Jataka found no verse saying a planet gives its star lord's results. BPHS-S 46.73–77 lists eighteen conditions governing "Nakshatra Dasa" effects, and **none of them is the dasha lord's own nakshatra** ([B2][b2]).

**Phaladeepika 26 is a complete transit engine,** and Phaladeepika 23 adds the numbers ([Phal.][phal]; [Phal. 26][phal26]; [Phal. 23][phal23]). The engine has these parts:
- **Favourable houses from the Moon (26.2).** Sun 3, 6, 10. Moon 1, 3, 6, 7, 10. Mars and Saturn 3, 6. Mercury 2, 4, 6, 8, 10. Jupiter 2, 5, 7, 9. Venus everywhere except 6, 7 and 10. Every planet is good in the 11th, and the nodes follow the Sun.
- **Vedha (obstruction) points for every planet (26.3–8), with exemptions:** Sun and Saturn do not obstruct each other; Moon and Mercury do not. **The Venus row, which the earlier syllabus report called garbled, is legible**: Venus in 1, 2, 3, 4, 5, 8, 9, 12 and 11 is obstructed from 8, 7, 1, 10, 9, 5, 11, 6 and 3.
- **Overrides:**
  - Exaltation or own sign means no harm in a bad house; debilitation or combustion voids a good house and aggravates a bad one (26.31–32).
  - A contrary aspect voids the result (26.30).
  - Bindus outrank the house table: "Even when such Rasis happen to be the 12th, 6th or 8th, the effect will be good" (26.41).
- **Timing within a sign:** the Sun and Mars act in the first 10°, Jupiter and Venus in the middle, the Moon and Saturn in the last. Saravali 53.10 makes Mercury effective throughout and omits Rahu (26.25).
- **Ashtakavarga scales:**
  - Phal. 23.11 scores a planet's own bindus (BAV) in the sign it transits. With **1–8 bindus the effects are loss, expenditure, fear, fear, accomplishment, a damsel, wealth, kingdom.** So **five is the first favourable count and four is still "fear"**. PVR's modern "5+ good, 3 or fewer bad" agrees except at four.
  - The sign's total (SAV) has two thresholds. **"More than 28 good"** (Phal. 23.20; 337 ÷ 12 ≈ 28 is the mean) stands against **"≥30 good, 25–30 middling, <25 bad"** (Phal. 24.37; BPHS-S 72.3–6).
  - **Phal. 24.40 excludes the 6th, 8th and 12th from the SAV rule.** That stands in direct tension with 26.41.
- **Kakshya (23.16–19):** each sign is split into eight parts, ruled in order by Saturn, Jupiter, Mars, the Sun, Venus, Mercury, the Moon and the Lagna. PVR advises using kakshya "only in conjunction with dasas" ([PVR][pvr]).
- **Nakshatra-level transits:**
  - the tara-bala vedha (26.26–29);
  - the body-chakra, where certain stars fall on the "feet" and mean "going to a foreign place" (26.35–40; its counting direction is ambiguous in the OCR);
  - the Lattas, where "two or more" together raise intensity "twice or thrice" (26.42–47).

**"Sade Sati" has no classical name or verse.** The underlying material is Saturn in the 12th, 1st and 2nd from the Moon (Phal. 26.22–23) and in the 12th, 8th or 1st (26.33).

**The Jupiter–Saturn double transit is modern and only partly documented.** K.N. Rao's *Ups and Downs in Career* (Vani, 1993) says in its preface that dasha periods "have been used consistently with the double transit of Jupiter and Saturn". It reports that a seven-member team checked the method on one hundred horoscopes for marriage, with "ninety eight percent" success. That figure is self-reported, and no criteria are published ([publisher][exups]). The usual formulation comes from a student's blog, not from Rao's own page ([Light on Vedic Astrology][lova]):
- a house is double-transited when Jupiter (by sign aspects 1, 5, 7 and 9) and Saturn (1, 3, 7 and 10) both occupy or aspect it;
- houses are counted from the Lagna;
- the method fails only when Jupiter is 8th or 12th from Saturn;
- without yoga and dasha support, results "will not come to full fruition".

Rao's publisher describes *Astrology and Timing of Marriage* as also counting from the Moon and including the 7th lord. One teaching module credits the principle to Raman instead ([module][dekho]). So the app should compute the double transit from both Lagna and Moon, over both the house and its lord, and badge it `MODERN: K.N. Rao (popular formulation)`.

**The hierarchy "dasha promises, transit triggers" has no traced author, but its structure is classical.** BPHS-S 70.12–14 lets an adverse Saturn transit produce its extreme result only if an unfavourable dasha is running; under a favourable dasha it produces a lesser one ([B2][b2]). Phal. 20.34–38 and 20.60 time bhukti results by the dasha lord's transits. SAR 41.9 calls the Sun "the ripener" and the Moon "the sustaining agent" of a dasha, so the Moon's transit at the dasha's start counts. Raman puts "primary importance" on natal positions and dasha. PVR says death-transits act only where "dasas and Tajaka charts also show" it ([HJH][hjh]; [PVR][pvr]).

The **timing visualisation** should therefore draw three layers on a timeline:
- **Gate A, natal promise,** shaded as background;
- **Gate B, period,** as bars for MD/AD/PD lords in the area's planet set, with the JP 18.23 manifestation phase and the r-count classes;
- **Gate C, transit,** as markers: the Phal. 26 pipeline result, Ashtakavarga bands, kakshya slices, the area's own trigger transits and the optional double transit.

A window is where B and C overlap. **Transits without dasha support appear as low-intensity markers, not hidden**, because both BPHS 70 and Raman reduce such results rather than cancel them.

## Weighing uses counts, gates and toggles, never one verdict

**The texts give qualitative operators, and the app can apply only those automatically:**
- **Majority, then strength, then mixed** for a house that both benefics and malefics influence. BPHS-S 74.11–13: results "depend on the majority… If there are equal number… those with greater strength… Mixed results should be declared if there be no difference in the strength" ([B2][b2]; [BPHS74][bphs74]). **This corrects the earlier "no majority rule exists"**. The rule sits inside the Sudarshana chapter, though, so whether it applies to natal judgement generally is an open reading.
- **"Stronger prevails"** between two named systems: Sudarshana against Ashtakavarga (74.27–28), Lagna against Moon (Saravali), Arudha against its lord (PM 16.4).
- **Void or cancel:** vedha, contrary aspect (Phal. 26.30), and contradictory dual lordship (BPHS 24.145–148).
- **A conjunctive AND:** Phal. 26.34, "if all the conditions exist".
- **Multiplicative intensity** for Lattas (26.47).
- **Threshold bands:** Phal. 23.11, 23.20 and 24.37; BPHS 72.
- **Two ratio scales:** full, half or quarter by strength (BPHS 24.145–148), and full, half or quarter by varga (Phal. 3.3).

**Any weighted sum, such as "dasha 50%, transit 30%", is not in the texts.** It must be labelled `DERIVED` and be user-adjustable. Even "strong", the master gate in Saravali 33.2 and BPHS 21.3, has no defined metric. Shadbala, Vimshopaka or the Phal. 20.30 dignity fraction are the student's choice.

The new precedence rows extend the earlier 31-row table:

| # | Conflict | Rule | Source | Label |
|---|---|---|---|---|
| 32 | Benefic and malefic influence on one house | Majority → strength → mixed | BPHS-S 74.11–13 | `CLASSICAL` (scope open) |
| 33 | Sudarshana vs Ashtakavarga | Agree: full; differ: stronger | BPHS-S 74.27–28 | `CLASSICAL` |
| 34 | Adverse transit vs favourable dasha | Dasha softens the transit | BPHS-S 70.12–14 | `CLASSICAL` (structure only) |
| 35 | Transit house table vs bindus | Bindus prevail even in 6/8/12 (26.41) — but the SAV rule excludes 6/8/12 (24.40) | Phal. 26.41 vs 24.40 | `CLASSICAL`, in-text tension |
| 36 | Transit house table vs dignity | Dignity prevails | Phal. 26.31–32 | `CLASSICAL` |
| 37 | Transit result vs contrary aspect | Voided | Phal. 26.30 | `CLASSICAL` |
| 38 | Several Lattas | Intensity ×2 or ×3 | Phal. 26.47 | `CLASSICAL` |
| 39 | Natural benefic in a malefic-varga majority | Benevolence lost | BPHS-S 74.15–16 | `CLASSICAL` |
| 40 | Natal and dasha vs transit | Natal and dasha primary | HJH | `MODERN: Raman` |
| 41 | Malefic aspect vs malefic occupation (marriage) | Aspect "invariably" worse | Phal. 10.7 | `CLASSICAL` |
| 42 | Benefic aspect on UL, 2nd from UL or Mars | Cancels the affliction | BPHS-S 30.1–6; JS 1.4.4; BPHS-S 80.47 | `CLASSICAL` |

The new notes change the earlier reports in nine places:

| Earlier claim | Now | Source |
|---|---|---|
| Amatyakaraka as career karaka is `MODERN` (conflict row 14) | AmK + 10th lord = royal office is `CLASSICAL`; general-career use stays `MODERN` | BPHS-S 40.1–5 |
| No verse ties the 4th house to schooling | JP 12.59–61 and UK V do; the 2nd is "Vidya" in Phal. 1.10 and JP 11.49 | [JP][jp]; [Phal.][phal] |
| Phal. 10.12 is a trine to the 7th lord | A trine to the **Lagna lord's** rasi or navamsa; Phal. 10.13 adds the Lagna lord transiting the 7th sign | [Phal.][phal] |
| Phal. 20.43 read literally ("do not" give owned-bhava results in own bhukti) | Reading disputed; make it a toggle | [Phal. Ch. 20][phal20] |
| Phal. 26.8 (Venus vedha) garbled | Legible: 1→8, 2→7, 3→1, 4→10, 5→9, 8→5, 9→11, 12→6, 11→3 | [Phal.][phal] |
| ">4 bindus favourable" unsourced | Phal. 23.11's 1–8 scale; 5 is the first favourable count | [Phal. 23][phal23] |
| No classical majority rule | BPHS-S 74.11–13 | [B2][b2] |
| Classical nakshatra step = Phal. 20.23 tara only | Add JP 18.23 (manifestation timing) and JP 18.25 (favoured taras); AD-from-MD gains UK VI variants | [JP][jp]; [UK][uk] |
| BPHS 61 PD verses not transcribed | 61.2 read: the PD aversion gate | [B2][b2] |

Disagreements stay side by side. The new conflict rows continue the earlier report's numbering, which ended at row 34:

| # | Topic | Position A | Position B | Treatment |
|---|---|---|---|---|
| 35 | What names the calling | Phal. 5.1–8 / JP XV: navamsa-sign lord of the 10th lord | SAR 33.66–80: sign on the 10th; BPHS 33.13–18 / BSR 1.2.14–20: planets in Karakamsa | Three columns |
| 36 | Reference for the profession planet | Phal. 5.1: strongest of Lagna, Moon, Sun | SAR 33.65, JP: Lagna or Moon; BPHS 12.11: Lagna, Moon "also" | Show all |
| 37 | Saturn in the 10th from the Moon | SAR 33.8–13, JP 15.55: grief, sorrow | Phal. 15.17, JP 15.1: Saturn is a 10th karaka | Side by side |
| 38 | D10 weight | Phal. 3.3: ¼ | PVR §6.5: the career chart | Toggle |
| 39 | 10th from AL | Not in BPHS 29/39 or BSR 1.3 | PVR §7.3.4 | Modern overlay |
| 40 | Saturn in Karakamsa | BPHS 33: family occupation | BSR 1.2.20: famous in own line | Side by side |
| 41 | Vidya house | Phal. 1.10, JP 11.49: 2nd | JP 12.59, UK V: 4th; BPHS 11.6: 5th | Aspects, not rivals |
| 42 | Mars in or 5th from Karakamsa | BPHS 33: "justice" | JS 1.2.111: "great logician" | Translation note |
| 43 | D-24 even signs | Conventional: forward from Cancer | PVR 2012: reverse from Cancer | Toggle, conventional default |
| 44 | Owner of foreign residence | BPHS 11.11: 10th; 23.11–12: 12th | JP XI: 1st and the 12th from Lagna lord; SAR 32: 9th; Rath: 12th decisive | Column per text |
| 45 | Rahu's dignity | BPHS: Taurus exaltation | Phal. 19.16: Virgo, Pisces, Scorpio | Both |
| 46 | Husband's karaka | BPHS-S 32.18–21 (as printed): Venus; BPHS 80.2: 7th/8th houses | PVR: Jupiter, for death-timing only | Toggle |
| 47 | UL base house | 12th (JS, UK note) | 12th/2nd by parity (Santhanam); 7th ("labhat") | Toggle |
| 48 | Own lord with the 2nd from UL | JS 1.4.8: no wife late in life | BPHS-S 30.7–12: wife's death at advanced age | Side by side |
| 49 | AD-from-MD adverse set | Phal. 20.29: 6/8/12 | UK VI: 6/8, or 6/8/12 with 1 and 7 good; SAR Moola: 1, 7, 8 adverse | Three-way toggle |
| 50 | SAV threshold | Phal. 23.20: >28 | Phal. 24.37 / BPHS 72: 30/25 | Toggle |
| 51 | Double-transit reference | Lagna (blog) | Moon; house or lord (Rao publisher summary) | Compute all, label |

## Fifty-five charts are safe for timing; thirty-one carry traps

The compiled file `learning-astrology/app/data/cases.json` holds 86 people across eight categories: spiritual teachers, scientists, politicians, rose-then-fell, fell-then-rose, singers, actors and painters. Together they have 653 dated events. Each record carries a `trust` tier derived from its rating:
- **timing**: 55 records, AA or A;
- **caution**: 13 records, B;
- **unsafe**: 13 records, C or DD;
- **untimed**: 5 records, X or unrated.

Most birth data was read directly from live Astro-Databank pages. **The painters and "fell then rose" figures were checked only on Astrotheme's mirror of the Rodden data.** Astro-Databank blocked automated access during that pass, and Dalí's AA rating was seen only in a search snippet. Those records need a manual Astro-Databank check before release.

**The strongest teaching charts are documentary AA.** Each of these has a birth certificate or record and many sharply dated events:
- Einstein, from the birth certificate: "vormittag um elf ein halb Uhr" ([ADB][adb-einstein]).
- Curie, from the baptism certificate, 12:00 Warsaw time.
- Vivekananda, 06:33 Calcutta time, from a 1908 quotation of the birth record ([ADB][adb-viv]).
- Rajiv Gandhi, from the birth record.
- Nixon, FDR, Obama and de Gaulle.
- Jobs, Malcolm X and Muhammad Ali.
- Presley, Dylan, Houston, Monroe, Brando, Hepburn, Taylor, Streep and Hanks.
- Picasso, Van Gogh, Kahlo and the French painters, from civil registers.

**Several A ratings are weaker than the letter suggests:**
- Sinatra and De Niro are round hours relayed second-hand.
- Shah Rukh Khan's own "i think 6.25 am" falls near sunrise, so his lagna depends on the minute.
- Rahman's time is self-quoted.
- Churchill is A, not the AA many textbooks claim ([ADB][adb-churchill]).
- Indira Gandhi's 23:11 comes from a secretary's ghati reckoning ("41 Ghatis 52 Phals and 23 Viphas"), against an alternative 23:39 ([ADB][adb-indira]).

**AA records can still carry an alternative that matters for vargas:**
- **Rajiv Gandhi's** record gives both 06:34 Bombay time and 08:11:13 war time ("NST"). The two differ by about 1.5 minutes in UT ([ADB][adb-rajiv]).
- **Berlusconi:** birth certificate 06:30, against 05:40 "from Berlusconi himself".
- **Joplin:** 09:45 on the certificate, against 09:30 in hospital notes.
- **Elvis:** his twin was born 35 minutes earlier.
- **Hitler:** AA, but kept as a historical case only.

**Clock basis is the most common trap, and it bites hardest in India before 1955** ([Wikipedia: Time in India][tii]):

| Trap | Who | What to do |
|---|---|---|
| Calcutta time (UTC+5:53:20) before 1870, and kept locally in Bengal | Vivekananda 1863; Aurobindo 1872; Anandamayi Ma 1896 | Aurobindo: 05:00 MMT vs 05:16 local (04:52 IST), about 16 min apart. Anandamayi Ma: Calcutta time vs Kheora LMT, about 11 min. Offer a toggle |
| Madras time (UTC+5:21:10) about 1870–1906 | Nehru, Meher Baba, Krishnamurti, Ramanujan, C.V. Raman, Yogananda | Never apply IST to these. Astro-Databank applies Madras time automatically ([ADB][adb-nehru]) |
| Bombay time (UTC+4:51) until 1955; war time UTC+6:30 from 1 Sep 1942 to 15 Oct 1945 | Rajiv Gandhi 1944; Amitabh Bachchan 1942 | A user who enters "IST" is an hour off for war-time births |
| Princely-state local time | Lata Mangeshkar (Indore), Kishore Kumar (Khandwa), Vajpayee (Gwalior), Ambani (Junagadh) | Lata's 22:30 spans up to 39 minutes of UT depending on basis. Flag the lagna |
| Hindu sunrise-to-sunrise day; ghatikas from sunrise or sunset | Ramakrishna (18 Feb civil, 17 Feb Bengali); C.V. Raman (8 Nov civil, 7 Nov Tamil; 27 naligais after sunset); Krishnamurti (00:30 vs a ghatika count implying 00:54; Foundation says 11 May) | Store the civil date; show the Hindu date as an alternative ([ADB][adb-ramakrishna]; [ADB][adb-raman]) |
| Local mean time / national mean time in Europe | French painters before 1891; Mussolini on Rome mean time, not Predappio LMT | Cast in LMT or Rome time, never CET |
| US war and summer time | Joplin and Ken Lay (CWT), De Niro (EWT); Ali born before War Time began; Warhol 1928, King 1947 and Schwarzenegger 1947 daylight status unverified | Use the recorded zone; verify the three open cases |
| Julian calendar | Newton and Kepler (+10 days); Tesla (+12, Orthodox record); Leonardo (+9, and Italian hours counted from sunset: 21:40 vs about 22:30); Mother Teresa's OS/NS question | Store Gregorian with the Julian date as an alternative |

One small discrepancy should be recorded too. Astro-Databank uses UTC+5:21:10 for Madras time, while Wikipedia gives +5:21:14.

**Thirteen charts are unsafe for timing, each for a specific reason:**
- **Yogananda (C):** the displayed 20:59 conflicts with the arithmetic in Astro-Databank's own notes, which implies about 20:38.
- **Dalai Lama (C):** the stored 04:38 is a rectification; sources range from "middle of the night" to 05:30–06:30.
- **Mother Teresa (DD):** 26 or 27 August, an OS/NS question, and times of 14:25 or 04:58.
- **Newton (C):** "an hour or two after midnight", rectified.
- **Bohr, Darwin and Oppenheimer (DD).**
- **Mahatma Gandhi (C):** 07:08:12 is rectified. Circulating times run from 07:02 to 08:36, all with a Libra ascendant ([ADB][adb-gandhi]).
- **Vajpayee (C):** 04:00 is Astro-Databank's "speculative mid-range" between unsourced 02:30 and 05:45 ([ADB][adb-vajpayee]).
- **Modi (DD):** 09:35, 11:00 and 12:09 give three different ascendants ([ADB][adb-modi]).
- **Lennon (DD):** 18:30 vs 07:00.
- **Amitabh Bachchan (DD):** 15:00 vs 03:30 war time.
- **J.K. Rowling (C):** rectified.

These are best used as data-quality lessons. Hawking, Feynman, Chandrasekhar and Monet have no birth time. Dhirubhai Ambani's 06:37 traces only to astrology sites and an unclear clock basis, with the birthplace given as Chorwad or Veraval. All five should be limited to date-level work: transits to the Sun and a Moon band. The Moon moves about 13° a day, so even the Vimshottari balance is uncertain for them.

**Several event dates are wrong in Astro-Databank's prose,** and the dataset already uses the corrected dates:
- Ramanujan sailed in **1914**, not 1913.
- Pierre Curie died on 19 April 1906, and Marie Curie's 1903 Nobel came in December ([Wikipedia][wp-curie]).
- Hitler became Chancellor in 1933, not 1930.
- Yogananda arrived in America in September, not August.
- Tesla's Westinghouse deal was in 1888.
- Nehru's death time is internally inconsistent: 1:44 PM in one place, 01:44 AM in another.

A further rule follows from event precision. **Events known only to the year support dasha-level correlation only.** Day-level events support transit work. **Events with a clock time support event charts.** Examples are Monroe's marriages (14 Jan 1954 at 12:00; 29 Jun 1956 at 19:21), Presley's wedding (1 May 1967 at 09:41), Clinton's oath (11:59 EST) and impeachment vote (13:25 EST), and Rajiv Gandhi's assassination (22:20).

## Conclusion

Laid out as checks, the classical record leaves less room for any "secret method" than students expect. Most of what students treat as modern intuition comes from three verse families:
- the strength of the house lord (Saravali 33.2, BPHS 21.3, JP 12.60);
- the navamsa dispositor as a second opinion (Phaladeepika 5.1, 10.14);
- the Moon-based transit chapter with its Ashtakavarga numbers (Phaladeepika 23 and 26).

Most of what is taught as classical is modern: D10 and D24 houses, D4 for emigration, the 10th from AL, Jupiter as the husband's karaka, star-lord borrowing, the double transit, "Sade Sati" and the wider Kuja dosha. Building the app as parallel labelled columns, rather than one score, therefore does more than make a cautious interface. It *is* the honest representation of the tradition, because its sources disagree in fixed, citable places: what names the calling, which house owns "foreign", how the Upapada is counted, and which antardashas are adverse.

The case-study set turns those columns into something a student can test. With 55 timing-safe charts and 653 dated events, the app can tally, for every check, how often it was active when a known event happened. That gives the base rates the texts never supply. PVR's own warning that royal-association yogas "are very common" shows why the tally is needed. The tally should run only on the `timing` tier, with event precision matched to technique (years for dashas, days for transits, clock times for event charts). Otherwise the app will reproduce the circular "confirmations" that rectified and conflicting charts have always produced.

## Specification for the app

### S0. Conventions

**Labels** are as defined above. **Weight classes:**

| Code | Meaning | Value | Weight label |
|---|---|---|---|
| G | Gate: shown as a headline badge, never summed | — | `CLASSICAL` where a verse makes it the master condition |
| W1 | D1 factor | 1 | `CLASSICAL` (Phal. 3.3: rasi = full) |
| W½ | D9 or another Phal. 3.3 "half" varga | 0.5 (toggle 1.0 per Phal. 3.2) | `CLASSICAL` (Phal. 3.3) |
| W¼ | D10, D16, D60 | 0.25 | `CLASSICAL` (Phal. 3.3) |
| W¼d | D24 or D4 when used classically (dignity only) | 0.25 | `DERIVED` (not named in Phal. 3.3) |
| J1 | Jaimini factor, summed only in the Jaimini column | 1 | `DERIVED` |
| M0 | Modern overlay, own column, never added to the classical tally | 0 | `DERIVED` policy |
| T | Text-only (history or longevity); never computed as a verdict | — | `DERIVED` policy |
| ×S | Multiply by the strength band of the relevant lord: 1 / 0.5 / 0.25 | — | `CLASSICAL` (BPHS-S 24.145–148); strength model = user's choice, `DERIVED` |

**Output rule (`DERIVED`):**
- Every check returns {met / not met / not applicable, polarity, verse, label, weight, inputs}.
- Columns: Parashari-classical, Jaimini-classical, Modern.
- Within a column the app may apply only the classical operators: majority → strength → mixed (BPHS-S 74.11–13); stronger-prevails; void; AND; Latta multiplier; threshold bands.
- An optional weighted sum is shown only with its formula visible, and is never presented as a verdict.

**Global settings:**

| Setting | Options | Default |
|---|---|---|
| Reference point | Lagna, Moon, Sun, all | All |
| "Stronger" comparator | Shadbala, Vimshopaka, Phal. 20.30 fraction | Shadbala |
| Karaka scheme | 7, 8, or 7 with Rahu only on a tie | 8 (PVR, Santhanam) |
| Arudha exception | on, off | on |
| UL base house | 12th; 12th/2nd by parity; 7th | 12th |
| D-24 construction | conventional, PVR 2012 | conventional |
| Navamsa weight | 0.5, 1 | 0.5 |
| AD-from-MD variant | Phal. 20.29, UK VI-a, UK VI-b, SAR Moola | Phal. 20.29 |
| Phal. 20.43 reading | literal, emended | Show both |
| SAV threshold | 28, 30/25 | Show both bands |
| Tara reading | occupant, Vimshottari lord | Show both |
| Friendship type for JP XI | natural, compound | natural (`UNVERIFIED`) |
| Woman's-chart mode | on, off | — |
| KP engine | on, off | off |

**Common pre-checks** (run before every area):

| id | Computed | Rule | Source | Label | Weight |
|---|---|---|---|---|---|
| COM-01 | Planets within a bhava-sandhi; birth-time uncertainty window → which varga lagnas can change (D9 ≈13 min, D10 ≈12 min, D24 ≈5 min average) | Note sandhi "first"; grey out amsa-dependent rows | Phal. 15.13; D1-only matrix | `CLASSICAL` + `DERIVED` | G |
| COM-02 | Lagna lord's dignity, house and associations | The Lagna lord produces the results of the bhava it joins | Phal. 15.27 | `CLASSICAL` | W1 |
| COM-03 | Three-ring houses from Lagna, Moon and Sun | Houses from the Moon and Sun "deal with the same subject" | BPHS-S 74.4–9 | `CLASSICAL` | display |
| COM-04 | Bhava, lord and karaka strength together | All strong → good | Phal. 15.25 | `CLASSICAL` | G |
| COM-05 | Prosperity and destruction tests | Benefic aspect, lord's avastha, lord with 3/6/8/11/12 lords | BPHS-S 11.14–16 | `CLASSICAL` | W1 |
| COM-06 | Bindus in the Lagna lord's BAV per bhava | Many dots + strong owner → happy effects | Phal. 15.28 | `CLASSICAL` | W1 |
| COM-07 | Saptavarga benefic vs malefic count per planet | Natural benefic loses benevolence in a malefic majority, and vice versa | BPHS-S 74.15–16 | `CLASSICAL` | modifier |
| COM-08 | Vimshopaka of each lord | Strength-band input; <5 … >15 | BPHS-S 7.26–32 | `CLASSICAL` | feeds ×S |
| COM-09 | Nakshatra and star lord of every lord and occupant | Data only; no classical area rule | — | `DERIVED` | none |

### S1. Career (10th house)

| id | Computed | Rule | Source | Label | Weight |
|---|---|---|---|---|---|
| CAR-01 | 10th lord's strength (from Lagna and Moon) | Strong → karma prospers; weak → obstruction, fickleness | SAR 33.2; BPHS-S 21.1–3; JP 15.2 | `CLASSICAL` | G |
| CAR-02 | Sign on the 10th; its nature; count of vargas placing the 10th cusp in the same sign | Sign-by-sign calling list applies if the sign holds "many of its divisions" | SAR 33.3–6, 33.66–80 | `CLASSICAL` (count method `DERIVED`) | W1 |
| CAR-03 | Occupants of the 10th from Lagna and from Moon | Source of income by planet; planets in the 10th from the Moon; benefic → beneficent, malefic → evil deeds | Phal. 5.1; SAR 33.8–13, 33.81; JP 15.53, 15.55–56 | `CLASSICAL` | W1 |
| CAR-04 | Malefics in both the 10th and 11th; Rahu, Sun, Saturn and Mars all in the 11th | Bad deeds; "cessation of duties" | BPHS-S 21.5, 21.11 | `CLASSICAL` | W1 |
| CAR-05 | Aspects on the 10th from the Moon | Benefic aspect → results show; malefic → may not come | SAR 33.63 | `CLASSICAL` | G |
| CAR-06 | Benefic 10th lord or one with benefics; malefic occupation + aspect + weak lord | Authority vs ill repute | JP 15.60–61; BPHS-S 21.4 | `CLASSICAL` | W1 |
| CAR-07 | House of the 10th lord | Lord-in-house text, verse 108 + house | BPHS-S 24.109–120 | `CLASSICAL` | W1 ×S |
| CAR-08 | BPHS 21 combinations (8↔10 exchange; lord in fall with malefics in the 10th and 7th; fame yogas) | As verse | BPHS-S 21.6–21 | `CLASSICAL` | W1 each |
| CAR-09 | Lagna lord ↔ 10th lord relationship | Residual rule | BPHS-S 21.22 | `CLASSICAL` | W1 |
| CAR-10 | 10th lord's navamsa: own navamsa; **navamsa-sign lord = profession planet**, from Lagna, Moon and Sun | Callings per planet; three columns | BPHS-S 21.1–2; Phal. 5.1–8; JP XV (~43–46) | `CLASSICAL` | W½ |
| CAR-11 | Strength of the profession planet | Strong → income without exertion; weak → little | Phal. 5.9 | `CLASSICAL` | G |
| CAR-12 | Place of earning | Own country if the sign is occupied or aspected by its own lord, or the navamsa is fixed; else elsewhere | Phal. 5.9 | `CLASSICAL` | W½ |
| CAR-13 | Saturn in the 10th with a debilitated planet + a malefic in the 10th from the D9 Lagna | Bereft of virtuous acts | BPHS-S 21.16 | `CLASSICAL` | W½ |
| CAR-14 | Karaka dignity: Mercury; Jupiter, Sun, Mercury, Saturn | Both lists side by side | BPHS-S 32.34; Phal. 15.17; JP 15.1 | `CLASSICAL` | W1 |
| CAR-15 | 10th lord's D10 sign and dignity | Power and position | BPHS-S 7.1–8 | `CLASSICAL` | W¼ |
| CAR-16 | 10th lord's D60 class and D16 lord | Malefic D60 → bhava diminishes; benefic D16 → flourishes | BPHS-S 7.6–8 | `CLASSICAL` | W¼ |
| CAR-17 | Yogas involving the 10th lord or the 9–10 pair (link to the yoga detector) | Kendra–trikona lord yogas; 4th/10th lord with the 5th/9th lord | BPHS-S 34.11–14, 39.35–38, 31.18 | `CLASSICAL` | W1 each |
| CAR-18 | AmK (karaka-scheme setting) with the 10th lord, AK or its dispositor; AmK strong or in Lagna/5th/9th | Royal-association yogas (scope: office or status) | BPHS-S 40.1–5 | `CLASSICAL` | J1 |
| CAR-19 | Planets in the Karakamsa | Occupation by planet | BSR 1.2.14–20; BPHS-S 33.13–18 | `CLASSICAL` | J1 |
| CAR-20 | 10th from the Karakamsa | Benefic → steady riches; malefic → harms profession | BSR 1.2.39–41; BPHS-S 33.57–60 | `CLASSICAL` | J1 |
| CAR-21 | 11th from AL; AL's house class; AL–A7 relation | Gains by planets on the 11th from AL | BPHS-S 29.8–15, 39.23, 39.26–27; BSR 1.3 | `CLASSICAL` | J1 |
| CAR-M1 | D10 Lagna, 10th, AL/A10/A5 in D10, ghati lagna | D10 as the career chart | PVR §6.5, §9.3, §16.5.1 | `MODERN: PVR` | M0 |
| CAR-M2 | 10th from AL; A10 | Professional status | PVR §7.3.4 | `MODERN: PVR` | M0 |
| CAR-M3 | 10th-cusp sub-lord → houses 2, 6, 10, 11 | Job or service | KP practitioners | `MODERN: K.S. Krishnamurti` (secondary) | M0 |

### S2. Education (2nd, 4th, 5th, 9th)

| id | Computed | Rule | Source | Label | Weight |
|---|---|---|---|---|---|
| EDU-01 | Mercury or the 2nd lord in the Lagna, or the Lagna lord in the 2nd, bhava strong and free of malefic aspect | Famous for learning | JP 11.21; BPHS 11.2 | `CLASSICAL` | W1 |
| EDU-02 | 2nd: occupants; 2nd lord's associate → type of learning; Dhenu yoga | Jupiter scripture, Mercury politics…; malefics → "fool" | Phal. 1.10, 16.5–6, 6.44/6.46; JP 11.49 | `CLASSICAL` | W1 |
| EDU-03 | 4th occupied by its lord or benefic-aspected; 4th lord in a dusthana, with a malefic, or in a malefic sign | Amiable for learning vs devoid of learning | JP 12.59–60 | `CLASSICAL` | W1 |
| EDU-04 | House of the 4th lord | 1st, 4th, 7th → learned | BPHS-S 24.37, 24.40, 24.43 | `CLASSICAL` | W1 ×S |
| EDU-05 | 5th: Jupiter, Mercury or Venus occupying or aspecting + strong lord; malefic + weak lord in a malefic portion; 5th in Mercury's sign or amsa; Chhatra yoga | Learning and favour vs void of learning | JP 13.3; Phal. 16.15, 6.49 | `CLASSICAL` | W1 |
| EDU-06 | House of the 5th lord; 10th lord in the 5th; 12th lord in the 1st, 5th or 7th | Scholarly, author of treatises; bereft of learning | BPHS-S 24.49–60, 24.113, 24.133, 24.137, 24.139 | `CLASSICAL` | W1 ×S |
| EDU-07 | 4th lord, Jupiter, Mercury: count in 3/6/8/12 or debilitated/inimical vs exalted/own/kendra/trikona; "Mercury strongest"; Mercury malefic by association | Two counts, never blended | JP 12.60–61; BPHS 3.11 | `CLASSICAL` | W1 |
| EDU-08 | Saraswati yoga | Venus, Jupiter, Mercury in a kendra, trikona or the 2nd; Jupiter strong | Phal. 6.26–27 | `CLASSICAL` | W1 |
| EDU-09 | 5th lord's Vaiseshikamsa grade | Parijata → … Iravata: grade of learning | BPHS 41.20–22; Phal. 16.15 | `CLASSICAL` | W½ (`DERIVED` class) |
| EDU-10 | D24 dignity of each lord (construction per setting) | Learning from Chaturvimshamsa | BPHS 6.22–23, 7.1–8 | `CLASSICAL` (assignment) | W¼d |
| EDU-11 | Planets in the Karakamsa and the 5th, 2nd, 3rd from it → subject; Jupiter link | Planet → subject table; Jupiter → traditionally grounded | BPHS-S 33.85–92; JS 1.2.102–117 | `CLASSICAL` | J1 |
| EDU-12 | Ketu 2nd or 3rd from the KK; two malefics in a trine from the KK; Mercury alone 4th or 5th from the KK | Speech defect; mantra knowledge; ascetic | BPHS-S 33.75–84, 33.93; JS 1.2.118 | `CLASSICAL` | J1 |
| EDU-M1 | 2nd and 4th lords' D24 dignity | Education progresses | Santhanam's note to BPHS 7 | `MODERN: Santhanam` | M0 |
| EDU-M2 | D24 houses 4/5/9, A4/A5, Lagna-lord strength; occupant > aspect > lord | D24 as the education chart | PVR-T; PVR-D24 | `MODERN: PVR` | M0 |
| EDU-M3 | 4th = school, 5th = college, 9th = postgraduate | School ladder | blog | `MODERN` / `UNVERIFIED` | M0 |

### S3. Travel and foreign residence

| id | Computed | Rule | Source | Label | Weight |
|---|---|---|---|---|---|
| TRV-01 | Lagna lord's sign: own, movable, fixed, dual | Native place / always on the move / stationary | Phal. 16.3 | `CLASSICAL` | W1 |
| TRV-02 | 12th from the Lagna lord's sign: occupant dignity; Vyayapa's friendship (setting), dignity, combustion, Venus/Jupiter/Moon aspect, kendra/trikona, kartari; 2nd-from-Lagna-lord exception | Stay vs abroad; permanent if Venus aspects | JP XI.22–24 | `CLASSICAL` | W1 |
| TRV-03 | Lagna and its lord movable + aspected from movable signs (and the fixed counterpart) | Fortune abroad vs at home | JP XI.25 | `CLASSICAL` | W1 |
| TRV-04 | All planets in movable signs | Rajju: earns abroad | BPHS-S 35.7, 35.18; SAR 21.18, 21.43 | `CLASSICAL` | W1 |
| TRV-05 | 12th and its lord with malefics vs benefics | Wanders country to country vs own country | BPHS-S 23.11–12 | `CLASSICAL` | W1 |
| TRV-06 | 3rd, 7th, 9th, 12th: occupants, aspects, lords (one column per text) | House assignments as each text gives them | BPHS 11.4, 11.8, 11.10; JP XIII.1, XIV.1; UK 5 | `CLASSICAL` | display |
| TRV-07 | 9th aspected or occupied by its lord; 9th-occupant amsa dignity; Jupiter or Venus combinations in the 9th | Fortune at home vs elsewhere | SAR 32.4, 32.17–22; JP XIV (~71–72) | `CLASSICAL` | W1 / W½ |
| TRV-08 | 10th lord in 6/8/12 (Duryoga); Sun + Saturn in the 10th; Mars + Venus in the 10th from the Moon | Absent from home, abroad | Phal. 6.57, 6.67; SAR 31.22–25; JP XV.57; BPHS 11.11 | `CLASSICAL` | W1 |
| TRV-09 | Place of earning | = CAR-12 | Phal. 5.9 | `CLASSICAL` | W½ |
| TRV-10 | 6th lord in the 2nd or 10th; 11th lord in the 6th or 12th | Alien countries; foreigners | BPHS-S 24.62, 24.70, 24.126, 24.132 | `CLASSICAL` | W1 ×S |
| TRV-11 | Ketu in the 4th; Saturn in the 2nd | Leaves native country; later abroad | Phal. 8.29, 8.21 | `CLASSICAL` | W1 |
| TRV-12 | Rahu, Mars, Moon dignity; Shayanadi avasthas (optional) | Travel karakas; foreign-residence avasthas | UK 5; BPHS-S 45 | `CLASSICAL` | W1 / optional |
| TRV-13 | 12th from the KK, with its BPHS content | Expenses, moksha (not travel) | BPHS-S 33.63–74 | `CLASSICAL` | display |
| TRV-M1 | D4: Rahu in the 9th, 12th lord links; Narayana dasa of D4 | Foreign residence | PVR; Rath | `MODERN: PVR` / `Rath` | M0 |
| TRV-M2 | Paradesa and Jalapatana sahams (PVR vs Rath night formula) | Transit trigger points | PVR; Rath | `MODERN` | M0 |
| TRV-M3 | 12th-cusp sub-lord → 3, 9, 12 | Foreign settlement | KP practitioner | `MODERN` (secondary) | M0 |
| TRV-M4 | Water sign on the 9th or 12th; Raman's 7th-sign rule | Overseas; distant vs foreign | Raman HJH; none classical | `MODERN` / `UNVERIFIED` | M0 |

### S4. Marriage

| id | Computed | Rule | Source | Label | Weight |
|---|---|---|---|---|---|
| MAR-01 | 7th sign: even/odd; Moon's sign parity; 7th sign for the partner's form | Phal. 10.9 conditions; form | Phal. 10.9; JP 14.6, 14.10 | `CLASSICAL` | W1 |
| MAR-02 | 7th lord: dignity, 6/8/12, kendra/kona, combustion, aspects | BPHS-S 18 and JP 14 lord verses | BPHS-S 18.1–6, 18.14–15; JP 14.2, 14.21–24; Phal. 10.4, 10.15 | `CLASSICAL` | W1 ×S |
| MAR-03 | Occupants of the 7th, planet by planet; sign reversals; count of planets; own-sign exception | Partner type; Saturn and Mars in a Cancer 7th → chaste wife; an owner-malefic does good | BPHS-S 18.3, 18.7–13; JP 14.1, 14.11–15; Phal. 10.3, 10.6 | `CLASSICAL` | W1 |
| MAR-04 | Malefic aspect vs occupation on the 7th and 2nd; hemming | Aspect "invariably" worse (precedence 41) | Phal. 10.1, 10.4, 10.7 | `CLASSICAL` | W1 |
| MAR-05 | 2nd house occupants; weak dusthana-lord planets with the 2nd or 7th lord (count) | 2nd = 8th from the 7th; count of partners | Phal. 10.7, 10.10; JP 14.26, 14.36; UK IV | `CLASSICAL` | W1 |
| MAR-06 | Venus: dignity, malefic conjunction, hemming, malefics 4/8/12 from Venus; Venus in a Mars or Saturn varga; 7th from Venus | Venus as lagna | BPHS-S 18.3, 18.10–13, 32.22; Phal. 10.1, 10.4 | `CLASSICAL` | W1 (varga items W½) |
| MAR-07 | Benefics 2nd, 7th, 11th from the 7th lord; 2nd/7th/12th lords Jupiter-aspected in a kendra or trikona | Spouse happy, with children | Phal. 10.10 | `CLASSICAL` | W1 |
| MAR-08 | Navamsa qualifiers: eunuch lord of the 7th navamsa; Lagna lord 7th in D9; Venus in the D9 Lagna; 7th lord's and Venus's navamsa class; vargottama | D1 + D9 mixed "by strength" | BPHS-S 18.19–21, 18.31–32, 80.22–25; JP 14.7–8, 14.24 | `CLASSICAL` | W½ |
| MAR-09 | Woman's-chart mode: add the 8th | Husband's fortune 7th, continuance 8th | BPHS-S 80.2; Phal. 10.7 | `CLASSICAL` | W1 |
| MAR-10 | UL per settings; benefic vs malefic on UL (Sun malefic only if debilitated or in an enemy sign) | Happiness vs renunciation | BPHS-S 30.1–6; JS 1.4.1–4; UK IV | `CLASSICAL` | J1 |
| MAR-11 | 2nd from UL: debilitated/exalted sign or planet, Gemini, own lord, benefic, Saturn + Rahu | Continuance and quality (conflict 48) | BPHS-S 30.7–16; JS 1.4.2–12 | `CLASSICAL` | J1 |
| MAR-12 | A7; 8th from A7 and from UL | First vs second marriage | UK IV | `CLASSICAL` | J1 |
| MAR-13 | DK per scheme; planets 7th from the KK | Spouse by planet (medical items excluded) | BPHS-S 32.13–17; JS 1.1.11, 1.1.18, 1.2.57–62 | `CLASSICAL` | J1 |
| MAR-14 | Mars in 12/4/7/8 without benefic aspect; mutual presence in both charts; popular extensions | Kuja: three tiers | BPHS-S 80.47–49; popular verses | `CLASSICAL` / `UNVERIFIED` | T |
| MAR-15 | Age verses | Early or late marriage | BPHS-S 18.22–41 | `CLASSICAL` | T |
| MAR-M1 | D9 as a full chart; 7th lord of D9 | D9 "best chart" | PVR | `MODERN: PVR` | M0 |
| MAR-M2 | 2nd and 7th from UL as "end" houses | End of marriage | PVR | `MODERN: PVR` | M0 |
| MAR-M3 | Jupiter as husband's karaka | Death-timing only | PVR §8.3 | `MODERN: PVR` | M0 |
| MAR-M4 | 7th-cusp sub-lord → 2, 7, 11 | Promise | KP practitioner | `MODERN` (secondary) | M0 |

### S5. Timing rules

| id | Computed | Rule | Source | Label |
|---|---|---|---|---|
| TIM-01 | MD/AD/PD dates on the solar-return year | AD = MD×AD/120; PD = AD×PD/120 | BPHS 51.1, 61.1; Phal. 19.4, 21.2 | `CLASSICAL` |
| TIM-02 | Area planet set S(H) | Lord, occupants, aspecters, planets aspecting or joined with the lord (+ lord from the Moon, karaka) | HJH | `MODERN: Raman` |
| TIM-03 | MD/AD grade for S(H) | Both → "par excellence"; AD only → limited; MD only → very small | HJH | `MODERN: Raman` |
| TIM-04 | Career period planets | 10th lord strong/weak; occupants of the 10th; navamsa lord of the 10th lord ×3; karakas; AmK; yogakaraka bhuktis | Phal. 20.11, 20.19, 20.21, 20.54; BPHS-S 48.2–8, 40 | `CLASSICAL` (set `DERIVED`) |
| TIM-05 | Education period planets | 5th and 9th lords (not the 4th); Mercury first third (adverse if in 6/8/12); dignified Saturn; Mercury–Jupiter pair; Kalachakra 2nd/5th rasi | BPHS-S 48.2–8, 47, 47.53–56, 46.133–140; UK | `CLASSICAL` |
| TIM-06 | Travel period flags | AD in 6/8/12 from the MD lord, or 8/12 from the Lagna; Rahu dignified (BPHS and Phal. 19.16 both shown); Ketu periods; weak 10th lord; retrograde malefic; Kalachakra movable; Chara dasha nodes in trines | BPHS-S 47, 52–60, 50.60–66; Phal. 19.17, 20.19; SAR 41.66–73; JP XVII.82–83 | `CLASSICAL` (JP XVIII.30 off) |
| TIM-07 | Marriage period planets and phase | Phal. 10.13 set; stronger rasi/navamsa dispositor of the 7th lord, else stronger of Venus and Moon; 7th lord + Venus; phase start/middle/end | Phal. 10.13–14; JP 14.28–30 | `CLASSICAL` |
| TIM-08 | r and r′ per AD (and PD from AD, `DERIVED`) | Per variant setting | Phal. 20.29; UK VI; SAR 42 | `CLASSICAL` |
| TIM-09 | Own-bhukti flag | Phal. 20.43, literal vs emended | Phal. 20.43; UK VI | `CLASSICAL`, reading `UNVERIFIED` |
| TIM-10 | n = nakshatra of the dasha lord from the Moon's star | 1–9 at start; 10–18 after onset; 19–27 may not manifest | JP 18.23 | `CLASSICAL` (number inferred) |
| TIM-11 | Tara of the bhukti lord | 2/4/6/8/9 favoured; 3/5/7 trouble in a malefic's dasha | JP 18.25; Phal. 20.23; BPHS-S 46.207–209 | `CLASSICAL` |
| TIM-12 | Sirshodaya/prishtodaya fruition | Start / end / throughout | JP 18.24; Phal. 20.33 | `CLASSICAL` |
| TIM-13 | PD aversion gate | Trikona, good lordship, good house, benefic varga | BPHS-S 61.2 | `CLASSICAL` |
| TIM-14 | Dasha- and bhukti-lord transits | Own or exaltation sign promotes; Sun or Jupiter over the bhukti lord's exaltation sign; house from the Moon | Phal. 20.34–38, 20.60 | `CLASSICAL` |
| TIM-15 | Gochara base from the Moon | Favourable-house table | Phal. 26.1–2 | `CLASSICAL` |
| TIM-16 | Vedha | Pairs per planet with exemptions | Phal. 26.3–8 | `CLASSICAL` |
| TIM-17 | Dignity and aspect overrides | 26.31–32; 26.30 voids | Phal. 26 | `CLASSICAL` |
| TIM-18 | Decanate of effect | Phal. 26.25 vs SAR 53.10 | Phal.; SAR | `CLASSICAL` |
| TIM-19 | BAV score of the transiting planet | 1–8 scale; 5 first favourable | Phal. 23.10–11 (PVR 5+/≤3 as an overlay) | `CLASSICAL` |
| TIM-20 | SAV of the transited sign | >28, or 30/25 bands; 6/8/12 tension | Phal. 23.20, 24.37, 24.40, 26.41; BPHS-S 72.3–6 | `CLASSICAL` |
| TIM-21 | Kakshya slice and contributor | Dot fructifies in the contributor's eighth | Phal. 23.16–19 | `CLASSICAL` |
| TIM-22 | Natal-return; karaka-counted bindus | Same rasi and navamsa as birth; high-dot bhava from the karaka | Phal. 23.13–15 | `CLASSICAL` |
| TIM-23 | Tara vedha, limb chakra, Lattas | Danger/failure; "going to a foreign place"; ×2–3 | Phal. 26.26–29, 26.35–47 | `CLASSICAL` (direction flag) |
| TIM-24 | Saturn in 12/1/2 and 8 from the Moon | Underlying "Sade Sati" verses; the name is `UNVERIFIED` | Phal. 26.22–23, 26.33 | `CLASSICAL` |
| TIM-25 | Area trigger transits | Marriage: Phal. 10.12–14, JP 14.27 (text-only). Travel: Sun 1st/7th, Jupiter 7th, Saturn 7th from the Moon (Phal. 26.9–22). Career and education: none classical | as cited | `CLASSICAL` |
| TIM-26 | Double transit on house H and its lord, from Lagna and from Moon | Jupiter and Saturn both occupy or aspect; not when Jupiter is 8/12 from Saturn; requires an active period flag | Rao listing; blog | `MODERN: K.N. Rao (popular formulation)` |
| TIM-27 | Window = Gate B ∩ Gate C over Gate A | Period outranks transit; unsupported transits drawn faint | BPHS-S 70.12–14; HJH; PVR | `CLASSICAL` structure + `DERIVED` |
| TIM-28 | Sudarshana year house vs Ashtakavarga | Agree → full; differ → stronger | BPHS-S 74.24–28 | `CLASSICAL` |
| TIM-M1 | Vimshottari from the D24 Moon; Narayana dasa of D10, D24, D4, D9; D-SAV ≥30 with Kalachakra; GL antardashas | Area-varga timing | PVR | `MODERN: PVR` |
| TIM-M2 | KP significator dashas (2-6-10-11; 2-7-11; 3-9-12) | Event timing | KP practitioners | `MODERN` (secondary) |

### S6. Case-study charts

**File:** `C:/Users/Aditya/OneDrive/Documents/Personal-Projects/learning-astrology/app/data/cases.json`, built 2026-12-13. It is an object with `built`, `note` and `cases` (86 records). The record fields are:
- `id`, `name`, `category`;
- `date`, `time`, `timeBasis` (zone or LMT), `utcOffset`, `tzName`;
- `place`, `lat`, `lon`;
- `rodden`, `trust`, `source`;
- `alternatives`, `flaggedNote`;
- `events[]` of {`date` (YYYY, YYYY-MM or YYYY-MM-DD), `event`, `source`}.

The individual records are not repeated here.

**App rules (`DERIVED`):**
- `trust: timing` records may drive dasha, transit and varga demonstrations.
- `caution` records may drive D1 dasha work with a visible uncertainty band. Vargas finer than D9 are greyed.
- `unsafe` and `untimed` records are limited to date-level techniques and data-quality lessons.
- Event precision gates the technique: year → dasha; day → transit; clock time → event chart.
- Painter and fell-then-rose ratings came via Astrotheme and must be confirmed on Astro-Databank before release.

**Recommended timing set (AA first, then A):**

| Category | AA | A |
|---|---|---|
| Spiritual | Vivekananda | Osho, Meher Baba |
| Scientists | Einstein, Marie Curie | — |
| Politicians | Rajiv Gandhi, Franklin D. Roosevelt, Barack Obama, Charles de Gaulle | Nehru, Indira Gandhi, Churchill, John F. Kennedy, Margaret Thatcher |
| Rose then fell | Nixon, Mussolini, Berlusconi (alt 05:40), Tiger Woods, O.J. Simpson, Martha Stewart, Bernie Madoff, Ken Lay, Hitler (historical only) | Bill Clinton |
| Fell then rose | Steve Jobs, Malcolm X, Muhammad Ali | Walt Disney, Oprah Winfrey, Stephen King, Robert Downey Jr., Arnold Schwarzenegger |
| Singers | Elvis Presley, Madonna, Bob Dylan, Whitney Houston, Janis Joplin (alt 09:30) | Frank Sinatra (round hour), A.R. Rahman (self-quoted) |
| Actors | Marilyn Monroe, Marlon Brando, Audrey Hepburn, Elizabeth Taylor, Meryl Streep, Tom Hanks | Robert De Niro (round hour), Shah Rukh Khan (hedged, near sunrise) |
| Painters | Picasso, Van Gogh, Frida Kahlo, Matisse, Gauguin, Toulouse-Lautrec, Leonardo (two readings), Dalí (rating from a snippet) | — |

**Suggested starter correlations per life area** (all `timing` tier):
- **Career:** Jobs (1985 resignation, 1997 return), Nixon (1968 election, 1974 resignation), de Gaulle, Churchill, Thatcher, Rajiv Gandhi (PM 31 Oct 1984), Einstein (1902 patent office), Curie (1906 chair).
- **Education:** Einstein (1900 graduation), Curie (June 1903 doctorate), Osho (1957 MA), Vivekananda (1884 BA).
- **Travel and foreign residence:** Vivekananda (31 May 1893 departure), Einstein (1933 emigration), Gauguin (1 Apr 1891 Tahiti), Picasso (1904 Paris), Schwarzenegger (1968), Kahlo (1930–33 USA).
- **Marriage:** Monroe and Presley (clock-timed weddings), Kahlo (1929; remarried 8 Dec 1940), Einstein (1903 marriage, 1919 divorce and remarriage), Curie (26 Jul 1895), Jobs (18 Mar 1991).

**Caution set (B), with the reason to show alongside each chart:**
- Krishnamurti: date and ghatika conflict.
- Ramakrishna: Bengali vs civil date.
- Ramana Maharshi: coordinates for Aruppukkottai, not Tiruchuzhi; LMT vs railway time, about 9 min.
- Sri Aurobindo: 16-min alternative.
- Anandamayi Ma: "around 3.45", and the clock basis.
- Tesla: "midnight between 9/10 July".
- Ramanujan: 18:00 vs "just after sunset", 17:48.
- C.V. Raman: Madras time vs local solar time, about 6 min; 7 vs 8 Nov.
- Kepler: his own rectification 14:37 vs 13:07.
- Lata Mangeshkar and Kishore Kumar: clock basis in a princely state, up to 39 min.
- Chaplin: 15 vs 16 April.
- Warhol: biography source; DST unresolved.

**Unsafe for timing (C/DD), with the reason:**
- Yogananda: internal arithmetic conflict.
- Dalai Lama XIV: rectified; sources span six hours.
- Mother Teresa: date, calendar and time all disputed.
- Newton: rectified.
- Bohr, Darwin, Oppenheimer: conflicting times.
- Mahatma Gandhi: rectified; 07:02–08:36 in circulation.
- Vajpayee: placeholder 04:00.
- Modi: three times, three ascendants.
- Lennon: 18:30 vs 07:00.
- Amitabh Bachchan: 15:00 vs 03:30 war time.
- J.K. Rowling: rectified.

**Untimed:** Hawking, Feynman, Chandrasekhar, Monet, and Dhirubhai Ambani (unrated; unclear clock basis and place).

**Excluded from the file, not verified:** Mike Tyson and Lance Armstrong (X), Elizabeth Holmes (no entry), Harvey Weinstein and Napoleon (unverified; Napoleon possibly confused with his brother Joseph), Lincoln and Mandela (not checked), Freddie Mercury (X).

[b1]: https://archive.org/stream/BPHSEnglish/BPHS%20-%201%20RSanthanam_djvu.txt
[b2]: https://archive.org/stream/BPHSEnglish/BPHS%20-%202%20RSanthanam_djvu.txt
[bphse]: https://archive.org/stream/ParasharaHoraSastra/BrihatParasharaHoraSastraVedicAstrologyEbook_djvu.txt
[bphs74]: https://enjoylearningsanskrit.com/scriptures/parashara/chapter-74
[phal]: https://archive.org/stream/Phaladeepika2ndEd.1950ByVSubrahmanyaSastri/Phaladeepika%202nd%20Ed.%201950%20by%20V%20Subrahmanya%20Sastri_djvu.txt
[phal5]: https://www.wisdomlib.org/hinduism/book/phaladeepika-by-mantreswara-text-and-translation/d/doc1621577.html
[phal20]: https://www.wisdomlib.org/hinduism/book/phaladeepika-by-mantreswara-text-and-translation/d/doc1621592.html
[phal23]: https://www.wisdomlib.org/hinduism/book/phaladeepika-by-mantreswara-text-and-translation/d/doc1621595.html
[phal26]: https://www.wisdomlib.org/hinduism/book/phaladeepika-by-mantreswara-text-and-translation/d/doc1621598.html
[phalk]: https://www.barbarapijan.com/bpa/Vocation/bVocation_phaladeepika_Livelihood.htm
[jp]: https://archive.org/stream/JatakaParijata1932/Jataka%20Parijata%20Vol%20II%20of%20II%20by%20V%20Subrahmanya%20Sastri_djvu.txt
[sar]: https://lakshminarayanlenasia.com/wp-content/uploads/2022/10/docs2/LakshmiNarayanLenasia.com/Astrology%20%28Jyotish%29%20collection/Saravali%20%28Kalyana%20Varma%29.pdf
[uk]: https://archive.org/stream/kupdf.net_uttkalamrita-kalidas-ps-sastri/kupdf.net_uttkalamrita-kalidas-ps-sastri_djvu.txt
[uks]: https://archive.org/stream/uttara-kalamrita-kalidas/uttara-kalamrita-kalidas_djvu.txt
[bsr]: https://archive.org/stream/Jaiminisutras1955EditionByBSRao/Jaiminisutras%201955%20Edition%20by%20B%20S%20Rao_djvu.txt
[js]: https://lakshminarayanlenasia.com/wp-content/uploads/2022/10/docs2/LakshmiNarayanLenasia.com/Astrology%20(Jyotish)%20collection/Jaimini%20Sutras.pdf
[pm1]: https://archive.org/stream/PrasnaMargaBVR/Prasna%20Marga%201_djvu.txt
[pvr]: https://www.vedicastrologer.org/articles/vedic_astro_textbook.pdf
[pvrd24]: https://www.vedicastrologer.org/articles/para_d24.pdf
[hjh]: https://archive.org/stream/how-to-judge-a-horoscope-r.-santhanam/How%20to%20Judge%20a%20Horoscope%20-%20R.%20Santhanam_djvu.txt
[crux]: https://archive.org/stream/how-to-judge-a-horoscope-r.-santhanam/Crux%20Of%20Vedic%20Astrology%20-%20Timing%20Of%20Events%20-%20Sanjay%20Rath_djvu.txt
[exups]: https://www.exoticindiaart.com/book/details/ups-and-downs-in-career-replicable-astrological-techniques-using-transits-of-saturn-and-jupiter-nae715/
[extim]: https://www.exoticindia.com/book/details/timing-events-through-vimshottary-dasha-nae586/
[lova]: https://www.lightonvedicastrology.com/blog/the-double-transit-effect-of-jupiter-and-saturn
[dekho]: https://dekhopanchang.com/learn/modules/11-3
[pne]: https://www.exoticindiaart.com/book/details/planets-and-education-nae174
[kpcar]: https://www.ajmerastro.com/blog/kp-career-job-prediction-10th-cusp
[kpmar]: https://jagannathhora.com/timing-marriage-2-7-11-formula/
[kptrv]: https://jagannathhora.com/foreign-settlement-travel-indicators/
[kuja]: https://www.onlinejyotish.com/articles/marriage-matching/english/kuja-dosha-nivarana.php
[tii]: https://en.wikipedia.org/wiki/Time_in_India
[wp-curie]: https://en.wikipedia.org/wiki/Marie_Curie
[adb-einstein]: https://www.astro.com/astro-databank/Einstein,_Albert
[adb-viv]: https://www.astro.com/astro-databank/Vivekananda,_Swami
[adb-churchill]: https://www.astro.com/astro-databank/Churchill,_Winston
[adb-indira]: https://www.astro.com/astro-databank/Gandhi,_Indira
[adb-rajiv]: https://www.astro.com/astro-databank/Gandhi,_Rajiv
[adb-nehru]: https://www.astro.com/astro-databank/Nehru,_Jawaharlal
[adb-ramakrishna]: https://www.astro.com/astro-databank/Ramakrishna
[adb-raman]: https://www.astro.com/astro-databank/Raman,_C_V
[adb-gandhi]: https://www.astro.com/astro-databank/Gandhi,_Mohandas
[adb-vajpayee]: https://www.astro.com/astro-databank/Vajpayee,_Atal_Bihari
[adb-modi]: https://www.astro.com/astro-databank/Modi,_Narendra
