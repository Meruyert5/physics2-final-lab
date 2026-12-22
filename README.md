# Final Lab — Physics II Exam Trainer

**Live app:** https://meruyert5.github.io/physics2-final-lab/

A small study app for the CSS 251 Physics II final exam. No install, no account, and all progress stays in the browser.

## What it does

### Learn — 33 fixed theory answers
- **Recall flow:** 1) read the answer, background and memory hook → 2) hide it, tap each point to reveal it from memory → 3) mark each point Knew it / Missed, then rate the whole card.
- **Short bullets by default:** every answer shows one compact memory cue per part of the question (~8–15 words, keyword + formula). The longer exam-ready sentences stay available under a collapsed **Full wording** toggle (in study, browse, recall after revealing and the mock grading model answer), so you can memorise the tiny cues first and check the complete phrasing when writing.
- No summary sentence: just short bullets, one per part of the question (2, 3 or 4 as needed), with real inline math. A short **Background** panel below the formula gives the core idea behind the answer in 1–3 sentences (no historical experiment examples).
- **Write what you recall** box: right below the theory answer (and on the hidden-answer test card) you can type your recall from memory, with a live word counter and Clear. Notes are saved per card in this browser, survive reloads, and are included in backup export/import (but do not affect mastery).
- **Quiz tab:** auto-graded active recall for any of the 33 topics, in addition to point-reveal. Each quiz mixes one **term cloze** MCQ per point, one **formula cloze** MCQ (longest formula from the point text, distractors from other topics), one **typed recall** question (type the missing term, tolerant of case, punctuation and ё/е) and one **PBQ-style pick-the-points** multi-select (all points of the topic mixed with 3 points from other topics, exact set required). Results screen shows score and missed items; **Try again** reshuffles, **Next topic** moves on. Quizzes work in both English and Russian theory modes.
- Fixed order: **Electricity 1–15, then Magnetism 1–18**.
- **All answers** tab lets you browse every topic; **Recall this card** starts the 2-step study → tap-reveal flow at that topic, and **Quiz this card** / **Quiz me** jumps straight into a quiz on the current card.
- **Language toggle (English / Русский)** in the Theory toolbar switches the 33 theory cards (titles, short bullets, full wording, Background and memory hook) to Russian for easier understanding. The rest of the site stays in English, formulas stay the same, and the choice is remembered.
- **Listen** buttons read the answer, background or a single question aloud (see Read aloud below).

### Tickets — summarized answers for the 33 exam topics
- A separate **Tickets** tab lists all 33 topics from lists **1.1 Electricity (15)** and **1.2 Magnetism (18)**, numbered like the official list.
- Each ticket expands to a compact answer summary (short cue points), key formulas and the memory hook — a concise summary of the source site's written ticket answers. **Open in Learn** opens the full card; **Quiz me** starts the topic quiz.
- Search box filters tickets by keyword (title, summary, hook), section chips filter Electricity / Magnetism, and **Expand all** opens all visible tickets. Ticket summaries follow the chosen theory language (English / Русский).

### Formulas — flashcards in ticket order
- A separate **Formulas** tab has **122 formula flashcards**, ordered exactly by the tickets: **1.1 Electricity 1–15**, then **1.2 Magnetism 1–18**.
- Each card shows a short formula name (English or Russian, following the theory language) and hides the formula behind a “Tap to reveal” cover; tap the card to flip it and check with KaTeX-rendered math.
- **Show formulas / Hide formulas** reveals or hides all visible cards; **All 122 / Electricity / Magnetism** filters the list; a counter shows how many cards are currently shown.
- `data/formulas.js` holds the cards (`id`, `ticket`, `name`, `nameRu`, `latex`); `ru/validate.js` checks that card order and ticket coverage match the 33 tickets.

### Practice — 29 problem types
- Same fixed order: **EP1–EP15 (Electricity), then MP1–MP14 (Magnetism)**.
- **Next problem** card + full ordered list, plus a **Next problem** button after each worked example and practice attempt.
- **Learn** tab: the exact exam problem, formula, and a full step-by-step solution with the numbers written in.
- **Practice** tab: guided solving of the **exact exam problem** by default, one field at a time with Hint, Check answer, retry and Show answer. Only first-try answers count toward the score, so retries never inflate it. **New numbers** is an optional toggle for fresh variants.
- Wrong answers go into the mistake journal automatically.

### Test — MCQs with fast-way guidance
- **Midterm Quiz** (variant 0: 11 questions, including Q5 and Q11 typo warnings) and **Actual Midterm Quiz** (7 questions Q3–Q9 from the real midterm, original options, worked solutions) both stay in Test. **Gurumuda Practice** adds 12 similar five-capacitor network and energy problems adapted from <https://gurumuda.net/physics/electric-charge-stored-in-capacitor-problems-and-solutions.htm> and its related capacitor pages. Also **Card №0 Quiz** (5), **Mixed Quiz** (20 random), and **Topic Quiz** (160 questions, 5 per topic). Final-exam questions are adapted from <https://physics-final-site.pages.dev/>, linked from the Test page.
- One question at a time: click an answer → read **Why** and **Fast way** → next.
- Keyboard: `1–5` to answer, `Enter` to go next.
- Result screen with review of misses.

### Read aloud
- **Listen** buttons appear on theory cards, recall questions, worked examples and practice problems.
- **Voice settings** (speaker icon in the top bar) chooses the voice engine: browser speech or ElevenLabs with your own API key and voice ID.
- Browser mode prefers natural / neural voices (Microsoft Natural/Online, Google) automatically and skips the old robotic desktop voices when better ones exist. No API key is needed: Microsoft Edge provides the free natural Microsoft voices and Chrome provides Google voices.
- **Speech speed** slider in Voice settings runs from 0.5× to 2× with presets (1×, 1.25×, 1.5×, 1.75×, 2×); the default is 1.25× and the same speed applies to browser and ElevenLabs playback. Russian theory picks a Russian voice (e.g. Microsoft Svetlana/Dariya, Google Russian) and reads the math in Russian.
- The ElevenLabs key is stored only in this browser under a separate storage key and is never included in a progress backup.

### Mock — Card №0 blueprint
- **Examination Card №0** baseline plus unlimited **random mocks**.
- Each mock: 2 theory × 10 pts, 2 problems × 7.5 pts, 5 MCQs × 1 pt = 40 pts.
- 60-minute timer (or untimed). Theory is self-graded on the 4 key points; problems and MCQs are graded automatically with full steps and explanations.
- Target: 32+ / 40 (80%).

### Progress — readiness and mistakes
Readiness = 35% theory + 30% problems + 35% last-3 mock average.

Exam-ready requires all four gates:
1. Theory mastery ≥ 90%
2. Problem score ≥ 80% with ≥ 80% of types practised
3. At least 3 mocks with a last-3 average ≥ 80%
4. At most 2 unresolved mistakes

The Progress page shows the next best actions, weak theory cards, problem types to practise, the mistake journal, and mock history. Backup export/import is included.

## Notes

- **Card №0 Q3 typo:** the printed `C = 100 µF` gives 224 rad/s, which is not among the options. The intended value is `C = 10 µF`, giving 707 rad/s (D). The baseline mock uses the intended value; random mocks never contain unanswerable MCQs.
- **EP8 sign:** the app asks for signed external work. For the printed values, external work is −0.0270 J and the field does +0.0270 J.
- **EP10 wording:** “accelerated to point A” would make r → 0 and U → −∞. The intended answer is the pair's potential energy, U = kq_Aq_B/r ≈ −3.24 J; the practice variant asks well-posed questions.
- **Earth-field assumptions:** where a problem needs Earth's magnetic field but the source item does not give it, the prompt states the value explicitly.
- Formulas use `k = 8.99×10⁹ N·m²/C²`; using `9×10⁹` gives answers within tolerance.

## Run locally

Open `index.html` directly in a browser, or serve the folder:

```bash
python -m http.server 8765
```

then open `http://localhost:8765/`.

Math is rendered with a local copy of [KaTeX](https://katex.org/) (MIT license), so formulas work offline.
