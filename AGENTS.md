# Project purpose

This is a scholarly Vedic Svara learning application intended for serious students of the Kṛṣṇa Yajurveda and Vedic Sanskrit.

Scholarly accuracy, source fidelity and pedagogical clarity take precedence over convenience.

# Source integrity

- Preserve original source files without modification.
- Treat the original Baraha Pada-pāṭha notation as the authoritative source for accent semantics according to the existing source policy.
- Distinguish source readings, Unicode representations, visual rendering, accent interpretation and recitation.
- Never silently correct or reconstruct a Vedic reading.
- Identify uncertain readings and examples requiring scholarly verification.
- Preserve Vedic accents and special characters.
- Do not disclose private source-provider identities or private communications.
- Do not introduce private source materials into the public repository.

# Sanskrit and editorial conventions

- Use Sanskrit and English, not Hindi.
- Use accurate Sanskrit grammatical terminology.
- Avoid em dashes in newly authored prose.
- Distinguish akṣara segmentation from morphological segmentation.
- Distinguish lexical entries from individual textual occurrences.
- Clearly identify preliminary and teacher-reviewed analyses.

# Technical architecture

- Prefer a single authoritative representation of each textual occurrence.
- Avoid duplication of source readings and accent-processing logic.
- Separate textual data, accent interpretation, visual rendering, grammatical analysis and exercise generation.
- Design reusable components that could later be integrated into other Vedic study websites.
- Use stable identifiers rather than array positions.
- Maintain compatibility with GitHub Pages.

# Safety and permissions

- Work only within the selected repository.
- Do not access external directories without explicit approval.
- Do not install dependencies without approval.
- Do not delete or overwrite primary source materials.
- Do not commit, push or deploy changes without explicit approval.
- Preserve unrelated files and functionality.

# Testing and reporting

- Test affected functionality after each implementation.
- Check representative Vedic rendering examples across relevant application components.
- Distinguish computational validation from scholarly validation.
- Report all modified files, unresolved issues and editorial decisions.
- Make changes incrementally so that the repository owner can review them through GitHub Desktop.

# ZIP handover

Start with PROJECT_STATUS.md. Use the latest full source ZIP supplied by the owner.
Read only the relevant files and review entries. Ask before expanding a small fix into
a project-wide audit. Work from source, never from generated dist files.
At each handover update PROJECT_STATUS.md and CHANGELOG.md. Record scholarly
decisions and uncertainties in SCHOLARLY_REVIEW.md without reviewer identities.
Return a fresh, self-contained source ZIP with one vedic-svara-tutor/ root and
a small update ZIP for existing installations. Check that applying the update
to the named baseline reproduces the new source. Exclude Git internals, dependencies,
build output, local archives, personal notes and private materials.

# Veda selection

Students normally study one Veda. Scope content, navigation, syllable processing,
exercises, references and searches to their selected tradition. Display material
from both traditions only after an explicit comparison request. Close comparison
on passage change. Never infer a cross-tradition equivalence from a shared name.
