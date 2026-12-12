# Experiment Dossier: Cadence Folio

- **Status:** Prototype Built & Browser-Verified (Isolated via `?experiment=cadence-folio` + footer lab trigger)
- **Disciplines:** Computational Typography · Information Aesthetics (Data Humanism) · Digital Materiality · Sound Visualization & Sonification
- **Primary Sources / Inspirations:** DIA Studio (time & rhythm as typographic rules), Stefanie Posavec & Giorgia Lupi (*Writing Without Words* / *Dear Data* — custom visual encodings + explicit reading keys), Obsidian's *Pentiment* (archival paper substrate & visible ink), The Pudding (interactive audio + speech-rhythm storytelling).

---

## 1. Core Metaphor & Purpose

Language learners rarely struggle only with words—they struggle with **spoken cadence**: where pitch rises or drops, which syllables carry weight, where phrases link seamlessly (*liaison*), and where natural breath pauses land.

**Cadence Folio** treats a spoken phrase as a tactile **typographic broadsheet score**:
- **Vertical height** of each syllable on a 5-line linguistic staff encodes normalized pitch ($F_0$).
- **Optical weight & scale** (`Newsreader` serif) encode syllabic stress.
- **SVG Bezier ink ribbons** trace the continuous melodic contour beneath the type.
- **Curved liaison ligaments** & **breath ticks** mark connected speech and natural phrasing breaks.
- **Data-Humanist Specimen Stamp (`ProsodyStamp`)** encodes the learner's vocal attempt (pitch trajectory, stress spokes, pauses, and alignment match) into a collectible radial glyph paired with an explicit 4-symbol Reading Key.

---

## 2. Architecture (`src/experiments/cadenceFolio/`)

- `cadenceData.ts` — 16 linguistically curated phrases (2 per language across `es`, `fr`, `ja`, `de`, `it`, `zh`, `ko`, `pt`) with authentic rhythm archetypes, syllable-level pitch/stress/duration/tone metadata, deterministic `computeAlignmentScore`, `generateDemoImprint`, and `deriveStampSpec`.
- `prosodyAudio.ts` — Pure Web Audio API harmonic melody synthesizer (`190–390 Hz` warm sine+triangle pluck synced to syllable durations), native browser TTS sweep fallback, and live microphone autocorrelation pitch ($F_0$) + RMS sampler (`startMicImprintSession`) with automatic graceful teardown.
- `ProsodyStamp.tsx` — Pure SVG Data-Humanist radial specimen stamp + explicit 4-item visual legend.
- `CadenceFolioExperiment.tsx` — Full broadsheet interface with **Archival Cotton Paper** (default) and **Nocturne Ink** modes, 8-language specimen tabs, interactive hover/drag/keyboard vernier conducting, live mic or instant demo vocal imprint tracing, and clickable Margin Specimen Archive.

---

## 3. Live Browser QA, Visual Critique & Refinements

Verified against production build (`CadenceFolioExperiment-GWDwjH4a.js`, `50.98 kB` / `15.17 kB` gzip) on desktop (`1440×900`, Archival Paper & Nocturne Ink) and mobile (`390×844`) with **0 console or uncaught page errors** and **0 horizontal page overflow** (`html`/`body` width `383.77px <= 390px` on mobile).

### Weaknesses Found & Fixed During Visual Critique
1. **`ProsodyStamp` radial angle convention & baseline bug:** `deriveStampSpec` already outputs `-90°` for 12 o'clock and swaps `spokes` when given an `imprint`; fixed `ProsodyStamp.tsx` so `polarToCartesian` does not subtract `90°` twice and always anchors the solid native polygon to baseline phrase syllables while dashing the overlaid learner curve.
2. **Inner ring typography clearance & compact folio legibility:** Expanded `innerRadius` from `28` to `31`, lowered the inner `"ALIGNMENT"` subtitle to `6.2px` with `0.1em` tracking on full stamps, and switched compact `Stamped Imprint Folio` thumbnails to display a clean centered percentage (`19px`) without unreadable micro-subtitles.
3. **Desktop 8-language row clipping:** Converted the language specimen rail from horizontal scroll to a responsive 8-column desktop grid (`lg:grid-cols-8`) so Portuguese fits flush with zero desktop scrollbar, while auto-centering selected cards smoothly on `< lg` viewports.
4. **Desktop Prosodic Score fitting (10–13 syllables):** Replaced the fixed `84px` column width with `ResizeObserver`-measured responsive column math (`minCol: 54px` on `>= 640px`, `78px` on `< 640px`), fitting all 11 Spanish syllables and 10 Japanese morae edge-to-edge on desktop without clipping while keeping mobile comfortably scrollable.
5. **Pinned Mobile `HIGH / MID / LOW` Y-Axis Rail:** Extracted register labels into a pinned left `32px` SVG rail beside the horizontally scrollable score so learners never lose pitch-height orientation mid-phrase on `390px` viewports.
6. **Mandarin Mobile Tone Label Stacking:** Separated `reading` (`kuǎn`) and `toneLabel` (`T3 ↘↗`) onto individual stacked lines instead of joining them into one truncating row, plus softened active syllable scale (`1.07` → `1.03`) so wider Latin syllables (`Cuan-`) maintain clear column margins.

### Strengths
- Zero external libraries added; zero WebGL overhead; cleanly code-split (`15.17 kB` gzip) behind `?experiment=cadence-folio` and the Studio footer link.
- Every visual mark directly encodes real prosodic, stress, tonal, liaison, or breath metadata rather than generic decoration.
- Verified keyboard arrow navigation (`ArrowLeft` / `ArrowRight`), instant acoustic feedback (`Hear Melody`, `Hear Voice`, `Demo Vocal Imprint`), and light/dark paper polarity (`Archival Paper` / `Nocturne Ink`).

### Known Limitations & Verification Boundaries
- **Physical microphone capture:** Live microphone $F_0$ autocorrelation and RMS envelope sampling in `prosodyAudio.ts` rely on browser `getUserMedia` hardware access and were **not** exercised with a physical microphone inside headless QA; comparison plotting, stamp generation, and telemetry were verified using `Demo Vocal Imprint`.
- **Browser TTS (`speechSynthesis`):** `Hear Voice` sweeps using native OS voices whose cadence varies by platform; `Hear Melody` gives deterministic timing synchronized with the SVG staff cursor.
- **Mobile far-right scroll bleed under rail:** On narrow `390px` viewports (~`278.5px` track beside the pinned `32px` Y-axis rail), `78px` columns allow ~3.5 columns cleanly; scrolling to the absolute right end partially clips the leftmost visible column (`款`) behind the fixed Y-axis edge while `热`, `茶`, and `吗？` sit cleanly in view.

## 4. Recommended Integration Path Into Parlo

When ready to graduate mechanics from this isolated prototype into main Parlo:
1. Embed **`ProsodyStamp` (compact mode)** beside saved cards inside `PhrasebookView.tsx` so learners collect visual acoustic signatures for mastered phrases.
2. Promote the **Phonetic Score strip** as an expandable drawer inside `ReviewView.tsx` or pre-session `WarmupCardDeck.tsx` for phrases flagged with recurring cadence or tonal drift.
3. Keep the `Archival Paper` vs. `Nocturne Ink` cotton-grain surface discipline as Parlo's typography benchmark across editorial cards.
