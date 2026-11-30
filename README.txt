VEDIC SVARA TUTOR — NEXT REVISION

What changed:
- Added a compact course map / index.
- Corrected “Navapadasayyā” to “Navapadaśayyā”.
- Removed the separate “Check answer” button.
- Udātta selection now gives immediate feedback.
- A correct udātta answer flows directly into a second exercise:
  derive the remaining anudātta and svarita values from the same pada.
- Added one-click RUN-VEDIC-SVARA.bat.
- Preserved the acknowledgment to Śrī Venkita Krishnan Mama.

Replace:
- website/src/App.tsx
- website/src/App.css
- website/src/index.css
- website/src/lesson1Exercises.ts

Then double-click RUN-VEDIC-SVARA.bat from the repo root.

Consolidated revision adds:
- Upcoming labels for lessons 3–5.
- Traditional accent marks on derivation tiles.
- Combined marked form after successful derivation.
- Real Rudram U–A–U visual example using शिवेन वचसा.

SOURCE-FAITHFUL REVISION
- Traditional marked forms are no longer generated mechanically.
- Each exercise now stores the actual curated Rudram Pada-pāṭha form.
- The guided Lesson 1 drill excludes dīrgha-svarita, pragṛhya, upasarga, and unresolved visarga-display cases.
- Added the key teaching point: “An unmarked syllable is not automatically an udātta.”
- धन्व॑ने now explicitly explains: ध = unmarked udātta, न्व॑ = svarita, ने = unmarked anudātta.

VISARGA NORMALIZATION REVISION
- Preserves the exact curated source form separately from the learner-facing display form.
- Normalizes known final-visarga cases such as नम॑ः -> नमः॑ for display.
- Simple normalized visarga examples are returned to Lesson 1 practice.
- The site shows a short note whenever a learner-facing form differs from the preserved source form.

VISARGA RENDERING FIX
- No longer relies on a Unicode Vedic combining mark after visarga in the browser.
- Visarga accents are drawn with CSS, so the dotted-circle artifact disappears.
- Original source text remains preserved.
- Added rudram-padapatha-display-safe.txt, which uses explicit labels such as
  ः{स्वरित} rather than problematic combining sequences.
- Removed the multiword शिवेन वचसा example from Lesson 1.
- Replaced Section 02 with the single-word धन्व॑ने notation lesson.

BARAHA CANONICAL-SOURCE REVISION
- Added website/src/data/rudram-padapatha-baraha.txt
- Added website/src/data/rudramBaraha.ts
- Baraha source now drives visarga accent semantics.
- Browser-safe visarga rendering uses CSS, so no dotted circle appears.
- धन्वने remains the single-word worked example.
- Multiword U-A-U material remains postponed to a later lesson.

FINAL VISARGA RENDERING FIX
- The visarga is never rendered as a standalone span.
- The preceding akṣara + visarga stay in one text cluster.
- CSS draws only the accent mark.
- This removes the dotted-circle artifact caused by isolated ः.
