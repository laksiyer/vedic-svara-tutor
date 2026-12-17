# Vedic Svara Tutor · H01 · 2026-12-16

**Resume here.** Use SvaraTutor-H01-Full.zip for a fresh session. It contains
the project source as of local main 1928d8b plus H01. This is an uncommitted
source snapshot. The live deployment and remote branch were not checked.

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

## Apply and check H01

For an existing checkout at 1928d8b, extract SvaraTutor-H01-Update.zip separately.
Copy its contents, including .gitignore and website, into the folder containing
AGENTS.md. Merge folders. Review any newer edits before replacing files.
The full archive already includes the update. Keep both ZIPs outside the checkout.

From website with the existing Windows dependencies, run npm run build and
npm run dev. For a fresh checkout the workflow uses Node 24 and npm ci.
Open Lesson 8, find प्रातिहतः and expand व्युत्पत्तिः. Check the long आ,
the svarita on ते॑ in या ते॑ रुद्र and the accents at phone width. Check the
quiz answer for या ते॑ and इ॒षे त्वा॑. Review the six H01 files in GitHub Desktop.
A push to main triggers the Pages workflow.

**Validation here.** TypeScript passed. React static rendering checked the new
note and representative accented examples. Seven categories and 15 answer
references passed structural checks. Full Vite build blocked by the missing
Linux Rolldown binding in the supplied Windows dependencies. Browser layout,
recitation and traditional derivation remain open checks.
