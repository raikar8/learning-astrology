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

## Repository layout

```
research/
  report.md                          Combined syllabus, concept map, math reference and app spec
  bhava-lords-rashis-nakshatras.md   Companion: 144 lord-in-house placements, rashis and Lagnas,
                                     Lagna vs Moon, 27 nakshatras, house systems, karakas
  life-areas-dasha-analysis.md       Life-area "what to check" cards; 10-step mahadasha /
                                     antardasha examination with worked calculations
  notes/     Research notes per topic, with sources
```

Start with [research/report.md](research/report.md): the three direct answers (D1 vs vargas, Lagna/Moon/Sun, bhavat bhavam), the concept map, the four-level syllabus, the mathematics reference, the 81-item "where the texts disagree" table, and the app spec.

## Status

Research phase complete for the main syllabus. The companion study and the life-areas and dasha study are complete. Next: build the app from these specs.
