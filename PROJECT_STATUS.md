# Vedic Svara Tutor · H03 · 2026-12-17

Resume with SvaraTutor-H03-Full.zip or a newer owner-supplied source snapshot.
The original course is Taittirīya. The separate Śākala reader contains all
19 stanzas of Ṛgveda Prātiśākhya III. See SVR-004 for witness choices.
The user requires strict separation except when a student requests comparison.
The Study selector stores only the chosen school. Explicit passage links open
the corresponding school. Comparison is local to the open passage.

## Next priority · Ṛgvedic svaras before varṇakrama

Check the digital text against print and Uvaṭa. Build a Śākala-only practice
sequence from checked pada and saṃhitā examples. Start at #rp-3-9, then 3.4,
3.10–13 and 3.18–19. Distinguish jātya from the five sandhi names. Keep
metrical reconstructions separate. Defer varṇakrama (SVR-003).
App.tsx handles the school choice. SutraIndex.tsx and SutraIndex.css serve
both readers. rigveda.ts holds RP and sutraReadings.ts holds TP.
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


## Apply H03

Merge H03-Update contents into the existing checkout at the root containing
AGENTS.md. Check for local edits first. The update is cumulative from 1928d8b,
H01 or H02. The full archive already includes the update. Nothing was pushed.

TypeScript and 89 static reader cases passed. Check the selector, return visits,
#tp-20-3, #rp-3-9, independent search and opt-in comparison at desktop and
phone widths. Run npm run build and npm run dev from website using the existing
Windows dependencies. Full Vite and visual browser checks remain pending here.
