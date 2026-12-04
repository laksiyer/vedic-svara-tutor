VEDIC SVARA TUTOR — KRISHNA SANSKRIT FONT-ONLY PATCH

1. Extract this patch ZIP outside the repository. Keep your original
   KrishnaSanskrit.zip available. This patch does not redistribute font files.
2. Double-click INSTALL-KRISHNA.bat (requires Python 3 installed on Windows).
3. Accept F:\github\vedic-svara-tutor or enter your actual repo location.
   When prompted, enter or drag in the original KrishnaSanskrit.zip path.
4. The installer edits recognized font-family declarations in website/src CSS
   in place, imports krishna-sanskrit.css, and extracts the original WOFF2
   and OFL.txt into website/src/fonts. It does not edit TypeScript, JSX,
   exercise data, source text or encoding. It prints a backup path outside
   the repository. Unrecognized CSS declarations are left alone.
5. Run your existing RUN-VEDIC-SVARA.bat, then refresh Chrome (Ctrl+F5).
   Check Lesson 1 नमः॑ and the interactive examples, Lesson 6 dīrghasvarita,
   Lesson 9 kampa and Lesson 12 nasal signs. Check small buttons and tall
   accent stacks for clipping. If a mark is in a separate span, changing the
   font alone may not solve a dotted-circle problem.
6. Review GitHub Desktop Changes. Only CSS and the font/licence assets should
   appear from this installer. Commit and push after local review.

COMPARISON
Double-click FONT-TEST.html, then choose the WOFF2 file from the extracted
original font archive. This test is separate from the app and stays outside
its repo. It compares identical strings with both font stacks, including
an intentional standalone combining-mark control and split-span control.
To temporarily switch the tutor to the old font in Chrome, open Developer
Tools > Console and enter:
  document.documentElement.dataset.vedicFont = 'legacy'
To restore Krishna Sanskrit:
  delete document.documentElement.dataset.vedicFont
These change only the temporary DOM attribute, not the files. Alternatively,
change the CSS variable --vedic-font-prefix to an empty value (a space before
its semicolon) in website/src/krishna-sanskrit.css. No JSX changes are needed.

TEST STATUS
Installer was tested on an earlier archived tutor source tree; existing TS/TSX
files were byte-for-byte unchanged and repeat installation made no further
changes. The current local Windows checkout was not accessible. Browser
navigation was blocked by the environment, so test in the user's own Chrome.
Independent HarfBuzz-based rendering of contiguous samples was inspected.
Krishna Sanskrit lacks private-use U+F184/U+F185; those remain untouched.
Credit: https://github.com/iamsridhar/krishna-sanskrit (SIL OFL 1.1).
