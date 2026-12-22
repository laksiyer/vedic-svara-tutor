# Change log

## H20b · 2026-12-21

Updated website/public/varnakrama.html and website/tests/varnakrama.cjs for the Rudram accents, joined श्श spelling, compatible partial accent input, consonant affiliation and separate review notes. Updated PROJECT_STATUS.md, CHANGELOG.md and SCHOLARLY_REVIEW.md. Original source readings and the generated index are unchanged.

## H20a · 2026-12-21

- Added a 25-stop pronunciation chart, contact and breath exercises, and shared explanations on sound cards. Tests exercise each cell. SCHOLARLY_REVIEW.md records the teaching terminology.

- website/public/varnakrama.html introduces the purpose of Varṇakrama, two guided examples, a question with feedback and a five-step reading guide. A shortcut goes directly to the analyzer.
- website/tests/varnakrama.cjs checks both examples and all three answers. PROJECT_STATUS.md and CHANGELOG.md record the handover. The source index, pronunciation rules and SVR-021 review status are unchanged.

## H20 · 2026-12-21

- website/public/varnakrama.html adds proposed duration, cluster comparisons, pause selection, nine review excerpts and rule cards.
- website/public/rudram-index.js restores the first five vowel records and divider in TS 4.5.10.3. The three H19 review locations in that section move forward by five vowels.
- website/tests/varnakrama.cjs checks the 2,903 links, the recovered line, substitutions, insertions, pauses, both readings and the nine review passages.
- PROJECT_STATUS.md, CHANGELOG.md and SCHOLARLY_REVIEW.md document the update, source correction and limits.

## H19a · 2026-12-21

Standardized American English in navigation, lessons, practice questions and Varṇakrama. Kept the plural noun “analyses” and existing internal identifiers. No change to Sanskrit, source readings or teaching rules.

Files changed in H19a

- CHANGELOG.md
- PROJECT_STATUS.md
- website/public/varnakrama.html
- website/src/AccentIntroduction.tsx
- website/src/App.tsx
- website/src/NasalLesson.tsx
- website/src/PracticeCenter.tsx
- website/src/RecoveryLesson.tsx
- website/src/RigCourse.tsx
- website/src/RigMap.tsx
- website/src/RigRuleCheck.tsx
- website/src/RigTraining.tsx
- website/src/Svarankusha.tsx
- website/src/sutraReadings.ts
- website/src/svarankushaData.ts

## H19 · 2026-12-20

- Added 32 source-linked Rudram examples in website/public/varnakrama.html. Shared analysis handles both pasted text and the review panel.
- Updated website/tools/rudram-index.cjs and regenerated website/public/rudram-index.js for prefix restoration and final vowel length. No changes to original readings.
- Expanded website/tests/varnakrama.cjs for the 32 locations, sign placement and optional full witness checks.
- Updated PROJECT_STATUS.md, CHANGELOG.md and SCHOLARLY_REVIEW.md. No change to Śākala or coverage beyond TS 4.5.

## H18 · 2026-12-20

- website/tools/rudram-index.cjs and website/public/rudram-index.js handle
  coalescence, visarga, iti apparatus, length and consonant contexts.
- website/public/varnakrama.html adds per-vowel evidence, nasal context
  and a seven-kāṇḍa directory of 44 VedaVMS PDFs.
- website/tests/varnakrama.cjs checks source cards, both contributors
  to coalescence and five output modes when the witness is supplied.
- website/src/AdvancedLessons.tsx shows all ten existing opening patterns
  as grouped numbers synchronized with playback and prediction.
- PROJECT_STATUS.md, SCHOLARLY_REVIEW.md and this log record the handover.

## H17 · 2026-12-20

- website/public/varnakrama.html uses a common analysis for all five
  readings. Added source selection, three illustrated introductory lessons
  and a naming drill that follows the student's input.
- website/public/rudram-index.js and website/tools/rudram-index.cjs
  provide the offline TS 4.5 index and its generator.
- website/tests/varnakrama.cjs checks data integrity, examples outside
  the original exercise, conflicts, ambiguity and the interactive drill.
- PROJECT_STATUS.md, SCHOLARLY_REVIEW.md and this log record the handover.

## H16 · 2026-12-20

- website/public/varnakrama.html adds a worked TS 4.5.8.1 excerpt, five
  readings, source comparisons, twelve syllable cards and a naming note.
  Generic profiles now have a spoken draft before the study cards.
- website/tests/varnakrama.cjs checks the Baraha excerpt, both च readings,
  all five modes, input isolation and the इषे त्वोर्जे त्वा profile.
- PROJECT_STATUS.md, SCHOLARLY_REVIEW.md and this log record the handover.

## H15 · 2026-12-20

- website/public/varnakrama.html adds सर्वम्, copyable पाठवाक्यम् and six
  sound profiles for शिवा॑य with separate highlighted accent descriptions.
- website/tests/varnakrama.cjs checks the combined view, spoken lines and isolation.
- PROJECT_STATUS.md, SCHOLARLY_REVIEW.md and this log record the handover.

## H14 · 2026-12-20

- website/public/varnakrama.html adds शिवा॑य, a five-reading comparison,
  Sanskrit study lines, a pause explanation and grouped profiles.
- website/tests/varnakrama.cjs checks the isolated form, citations,
  pause sequence and exclusions for different text.
- PROJECT_STATUS.md and SCHOLARLY_REVIEW.md record the checkpoint.

## H13 · 2026-12-20

- website/public/varnakrama.html adds five study views, separate sound
  and source views, sign entry, two guided readings, three exercises,
  a continuous reading and 28 source topics for Taittirīya.
- website/tests/varnakrama.cjs checks the standalone script in Node.
- PROJECT_STATUS.md and SCHOLARLY_REVIEW.md document the handover.

## H12 working draft · 2026-12-19

- website/src/App.tsx links from Taittirīya to website/public/varnakrama.html.
- Added a standalone, local Devanāgarī analysis with separate source,
  proposed sounds and recitation names. No change to Śākala.
- PROJECT_STATUS.md and SCHOLARLY_REVIEW.md record scope and sources.

## H11 · 2026-12-18

- AccentIntroduction.tsx and RigCourse.tsx give the Śākala walkthrough
  its own labels, conditions and reference to III.9.
- rigMarks.ts, rigPractice.ts and rigFoundations.ts scope teaching marks
  to reviewed readings and annotate foundation answers explicitly.
- SutraIndex.tsx and RigRuleCheck.tsx distinguish the two classifications
  and add 19 verse-specific checks with feedback.
- PROJECT_STATUS.md and SCHOLARLY_REVIEW.md record tests and limitations.

## H10 · 2026-12-18

- website/src/RigMap.tsx adds 11 course cards, chapter links and two
  classification drills using existing RV excerpts.
- website/src/RigCourse.tsx and RigCourse.css bring readings and exercises
  into their numbered lessons. References and mixed practice follow the course.
- website/src/RigTraining.tsx shares the 120-item practice history.
  website/src/App.tsx supports direct links to lessons and drills.
- Updated PROJECT_STATUS.md, CHANGELOG.md and SCHOLARLY_REVIEW.md.
  Apply the Update ZIP to H09 only. Full includes all prior releases.

## H09 · 2026-12-18

- website/src/Svarankusha.tsx, Svarankusha.css and svarankushaData.ts add a
  guide to 21 teaching passages and the attribution with 22 self-checks,
  source links, optional transcription, recall mode and review.
- website/src/RigCourse.tsx, App.tsx and SutraIndex.tsx connect the guide
  to the Śākala course, including return links from RP 3.10 and 3.19.
- Updated PROJECT_STATUS.md, SCHOLARLY_REVIEW.md and CHANGELOG.md.

## H08 · 2026-12-17

- website/src/rigFoundations.ts, RigTraining.tsx and RigTraining.css introduce
  six ordered lessons, 120 tasks, independent progress and two prakampa drills.
- App.tsx and RigCourse.tsx add links and preserve the 11 paired questions.
  rigMarks.ts adds teaching marks for selected long vowels from RV 1.1.
- Updated PROJECT_STATUS.md, SCHOLARLY_REVIEW.md and CHANGELOG.md.
- Type checks and programmatic exercise tests passed. The local Windows
  dependencies lack the Linux Rolldown binding. The browser launcher has
  no Chromium binary. Check production build and visual layout on Windows.

## H07 · 2026-12-17

- website/src/rigMarks.ts and RigCourse.tsx distinguish isolated final म्
  in RV 1.7.1 and 1.114.7. rigPractice.ts and SutraIndex.tsx explain duration.
- Updated PROJECT_STATUS.md, SCHOLARLY_REVIEW.md and CHANGELOG.md.

## H06 · 2026-12-17

- website/src/rigMarks.ts adds the Śākala teaching convention.
- website/src/RigCourse.tsx and RigCourse.css add the explanation and source
  disclosures. rigPractice.ts updates two teaching prompts only.
- website/src/SutraIndex.tsx updates RV 1.1.1 and opt-in comparison.
- Updated PROJECT_STATUS.md, SCHOLARLY_REVIEW.md and CHANGELOG.md.

## H05 · 2026-12-17

- Shared the three accent cards and four-step exercise between schools.
- Illustrated the Śākala opening with ग॒णानां॑ and distinguished the unmarked
  णा from त्वा. Matched the accent colours across courses.

## H04 · 2026-12-17

- Added a separate Śākala learning view, four guided lessons, 11 source
  excerpts and mixed practice with retry. Added reference links both ways.
- The Agni example in the reader now shares the lesson data. Retained
  independent school navigation and explicit comparison.


## H03 · 2026-12-17

- Added remembered Veda choice and isolated reading, search and navigation.
- Expanded RP III to 19 verses with Sanskrit questions and Uvaṭa unit numbers.
- Added explicit side-by-side comparison that closes on passage change.
- Reviewed variant readings and documented the scope in SVR-004.

## 2026-12-17 · H02 · Selected Prātiśākhya passages

- Added 70 TP entries, five RP verses, search, source links, related passages,
  one relative-pitch diagram and a worked Śākala example.
- Linked Lesson 8 and pracaya to the index. Updated lesson count labels.
- Recorded sources, open readings and the Ṛgveda-first study sequence.

## 2026-12-16 · H01 · Source checkpoint based on 1928d8b

- Lesson 8, TP 20.3. Replaced the incomplete gloss with a technical definition,
  explained या ते॑ and added an expandable provisional derivation. See SVR-001.
- Added the project status, review register and change log. Updated AGENTS.md
  with ZIP handover guidance. Removed the root exclusion for AGENTS.md and
  ignored locally stored tutor ZIPs.

## Earlier checkpoints in the supplied history

- 1928d8b · Font upgrade
- 53c2911 · Lessons 14–15
- 85f42aa · Semivowels
