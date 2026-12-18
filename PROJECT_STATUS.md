# Vedic Svara Tutor · H08 · 2026-12-17

Resume with SvaraTutor-H08-Full.zip or a newer owner-supplied source snapshot.
The original course is Taittirīya. The separate Śākala reader contains all
19 stanzas of Ṛgveda Prātiśākhya III. See SVR-004 for witness choices.
The user requires strict separation except when a student requests comparison.
The Study selector stores only the chosen school. Explicit passage links open
the corresponding school. Comparison is local to the open passage.

## Current Śākala course

H07 baseline · See #rp-dirgha and SVR-007/008. Review new excerpts before extending
rigMarks.ts. Confirmed 15 double strokes across 22 teaching excerpts.
Check नां᳚ and मी᳚ on mobile and desktop alongside Source notation.
Check इन्द्र᳚म् and म॒हान्त᳚म् against their connected forms. Keep other nasal and visarga cases under review with the intended recitation school.

AccentIntroduction.tsx supplies both sets of cards and four-step exercises.
RigCourse.tsx uses RV 2.23.1. The Taittirīya defaults remain in the shared
component. Both walkthroughs passed stage, badge, result and reset checks.
Review the three cards on narrow screens and check the marks on ग॒णानां᳚.

Open #rp-practice for 6 × 20 exercises in RigTraining.tsx and rigFoundations.ts.
#rp-kampa adds two numeral drills. #rp-lessons contains four guided topics,
#rp-passages the 11 paired questions, #rp-index the scholarly reader.
Only Śākala foundation results persist under svara.rp.foundations.1 when
storage is available. Quiz rounds reset on reload. See SVR-009 for sources.
App.tsx selects the school. RigCourse.tsx and RigCourse.css provide the
student interface. rigPractice.ts holds both passage readings and targeted
questions. SutraIndex.tsx, rigveda.ts and sutraReadings.ts cover the references.
See SVR-005 for source scope. Readings are excerpts, not whole hymns.

## Next priority

H09 · Teach independent svaritas before full prakampa derivation. Check additional
Śākala passages for jātya, the sandhi names in RP 3.10 and prakampa in 3.19.
Continue collation with print and Uvaṭa. Keep cross-Veda study opt-in.
Defer varṇakrama (SVR-003).

## Next session

Upload the newest Full ZIP and paste this request with the task appended:

> Read PROJECT_STATUS.md and AGENTS.md first. Use this ZIP as the baseline.
> Read only the relevant source and review entries. Preserve the source readings.
> Return the next numbered full source ZIP and a small update with test results.

Keep the newest Full ZIP and one previous copy outside the repository. If you
make local edits, supply the current project source instead of the older snapshot.
Include the root documents, website/src, public assets, package files, build
configuration and workflow. Omit .git, node_modules, dist and private material.
A source snapshot does not back up Git history. Keep the working repository.

## Where to look

- Lessons 1–15 are present. Navigation and lesson wiring live in website/src/App.tsx.
- Lesson 8 uses website/src/VarietiesLesson.tsx for the cards and questions.
  practiceBank.ts reuses those exports. Keep answer indexes aligned.
- SOURCE_POLICY.txt governs accent semantics. See website/src/data/rudramBaraha.ts
  and the accompanying Baraha text. Font rules live in src/krishna-sanskrit.css
  under website. Treat rendering and source interpretation separately.
- SCHOLARLY_REVIEW.md records SVR-001. Next scholarly task is to verify the
  proposed suffix against a traditional commentary. Other rare examples still
  need accented pada collation as flagged in the lesson.
- CHANGELOG.md records the changes since the supplied baseline.


## Apply H08

Merge the extracted H08-Update contents into the checkout at the root
containing AGENTS.md, after checking for newer edits. The cumulative update
works against 1928d8b or H01–H07. The full archive includes the update.
No commit or deployment was made.

Both outcomes of 120 foundation tasks, two numeral drills, mixed mode,
retry and shuffle passed. TypeScript, 89 reader cases, school isolation, 11 quiz items, review, restart
and opening reveal passed programmatic checks. All 22 excerpts matched their
digital sources. Verify browser layout and the production build locally.
Use RUN-VEDIC-SVARA.bat for preview and select ऋग्वेदः. Check opening accents,
lesson selection, mixed practice, the lower mark on ये॒, #rp-3-9 and return.
Run npm run build inside website with the existing Windows dependencies.
