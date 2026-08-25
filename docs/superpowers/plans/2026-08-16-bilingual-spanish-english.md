# Bilingual Spanish-English Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a complete Spanish/English presentation for the web app and parallel English sources for the thesis and public documentation.

**Architecture:** Add a small React language provider with centralized Spanish and English catalogs, then migrate visible UI strings and dynamic labels to translation keys. Preserve the current Spanish sources and create `-en` counterparts for textual thesis/documentation files, using the source Markdown as the editable reference for generated artifacts.

**Tech Stack:** React 19, React Router, Vite, Recharts, JavaScript, Markdown, existing thesis generation scripts.

---

### Task 1: Add language state and translation catalogs

**Files:**
- Create: `frontend/src/i18n/translations.js`
- Create: `frontend/src/i18n/LanguageContext.jsx`
- Create: `frontend/src/i18n/useTranslation.js`
- Test: `frontend/src/i18n/translation.test.js`

- [ ] **Step 1: Write the failing tests** for catalog parity, interpolation, language persistence, and root `lang` updates.
- [ ] **Step 2: Run the focused test and verify it fails because the i18n modules do not exist.**
- [ ] **Step 3: Implement the two catalogs, `LanguageProvider`, `useLanguage`, and `useTranslation` with `es` fallback and `localStorage` key `brecha-language`.
- [ ] **Step 4: Run the focused test and verify it passes.**

### Task 2: Add the language selector to the shared layout

**Files:**
- Modify: `frontend/src/main.jsx`
- Modify: `frontend/src/components/Layout.jsx`
- Modify: `frontend/index.html`
- Test: `frontend/src/components/Layout.test.jsx`

- [ ] **Step 1: Write a failing test** asserting that `ES` and `EN` controls are rendered and selecting `EN` updates the visible navigation and `document.documentElement.lang`.
- [ ] **Step 2: Run the test and verify the expected missing-provider/selector failure.**
- [ ] **Step 3: Wrap the app with `LanguageProvider`, translate the shared navigation and branding, add an accessible selector, and change the static HTML language to `es` with an appropriate title.
- [ ] **Step 4: Run the test and verify it passes.**

### Task 3: Translate shared UI components and every application page

**Files:**
- Modify: `frontend/src/components/ui.jsx`
- Modify: `frontend/src/pages/Dashboard.jsx`
- Modify: `frontend/src/pages/Brechas.jsx`
- Modify: `frontend/src/pages/Correlaciones.jsx`
- Modify: `frontend/src/pages/Tendencias.jsx`
- Modify: `frontend/src/pages/Provincias.jsx`
- Modify: `frontend/src/pages/Proyecciones.jsx`
- Modify: `frontend/src/pages/ModeloIA.jsx`
- Modify: `frontend/src/pages/Microdatos.jsx`
- Modify: `frontend/src/pages/Comparativo.jsx`

- [ ] **Step 1: Extend the failing translation-coverage test** with every visible key used by shared components and pages.
- [ ] **Step 2: Run the test to confirm missing keys are reported.**
- [ ] **Step 3: Replace visible literals with translation keys, including chart legends, tooltip labels, table headings, dynamic explanatory text, loading/error messages, and accented Spanish copy.
- [ ] **Step 4: Add English mappings for all keys and stable mappings for backend labels where the frontend currently creates display text.
- [ ] **Step 5: Run the translation-coverage test and verify it passes.**

### Task 4: Verify frontend behavior in both languages

**Files:**
- Modify: `frontend/package.json` only if the existing test script needs to expose the test runner.

- [ ] **Step 1: Run `npm run lint` from `frontend` and fix only language-related lint errors.**
- [ ] **Step 2: Run `npm run build` from `frontend` and verify a production build succeeds.**
- [ ] **Step 3: Launch the app and inspect the dashboard and each route in both languages, checking long English strings for clipping or overflow.**
- [ ] **Step 4: Search the English-rendered source paths for visible Spanish literals and translate any remaining user-facing text.**

### Task 5: Create English thesis and documentation sources

**Files:**
- Create: English counterparts for textual files in `tesis/`, including chapters, README, plans, objectives, and annexes.
- Create: English counterparts for `README.md` and `PRODUCT.md`.

- [ ] **Step 1: Build a parity inventory of every textual source file and its Spanish section headings, figures, tables, and references.**
- [ ] **Step 2: Translate each source into English while preserving chapter numbering, citations, figure/table identifiers, formulas, data values, and technical source names.**
- [ ] **Step 3: Name counterparts consistently with `-en.md` and add an index explaining Spanish/English source pairing.**
- [ ] **Step 4: Compare headings and reference identifiers between each pair and correct omissions.**

### Task 6: Regenerate and validate thesis artifacts where supported

**Files:**
- Modify: thesis generation scripts only if they cannot accept the English source set.
- Create or regenerate: English Word/PDF artifacts when the existing workflow supports them.

- [ ] **Step 1: Run the existing thesis generation workflow against the English sources in a separate output location.**
- [ ] **Step 2: Inspect generated files for missing glyphs, untranslated headings, broken references, and layout overflow.**
- [ ] **Step 3: Run the final parity check across application catalogs and document pairs.**
- [ ] **Step 4: Report any generated binary that cannot be safely regenerated rather than overwriting the Spanish artifact.**

### Task 7: Final validation without committing

**Files:**
- No new files; validate all working-tree changes.

- [ ] **Step 1: Run frontend lint, build, and focused i18n tests.**
- [ ] **Step 2: Run `git diff --check` and inspect the complete diff for accidental data or generated-file changes.**
- [ ] **Step 3: Leave all changes in the working tree and ask the user before any commit.**

