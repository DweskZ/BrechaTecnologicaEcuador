# Institutional Technology Visual Identity Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the generic violet accents with a coherent, accessible visual identity derived from the Analítica Ecuador logo and suitable for an academic thesis dashboard.

**Architecture:** Centralize brand and navigation colors in `theme.js`, consume those tokens from `Layout.jsx`, and use CSS custom properties for global states and atmospheric details. Preserve the existing routes, data visualization semantics, and component APIs.

**Tech Stack:** React 19, React Router, Vite, CSS, Lucide React, ESLint

---

### Task 1: Centralize the Ecuador brand palette

**Files:**
- Modify: `frontend/src/theme.js`

- [ ] **Step 1: Add semantic brand tokens**

Add tokens for deep navy navigation, technological blue, Ecuador yellow, Ecuador red, navigation text, navigation borders, and focus rings. Replace the old rose danger color with the logo-derived red while preserving green for positive values.

- [ ] **Step 2: Keep chart meaning stable**

Update negative and gap series to the new red, keep access and national series blue, keep positive indicators green, and retain neutral comparison tones.

- [ ] **Step 3: Verify syntax**

Run: `npm run lint -- src/theme.js`

Expected: no ESLint errors in `theme.js`.

### Task 2: Restyle global surfaces and interaction states

**Files:**
- Modify: `frontend/src/index.css`

- [ ] **Step 1: Define global CSS brand variables**

Expose navy, blue, yellow, red, light background, surface, border, and text colors in `:root` so non-JavaScript states use the same palette.

- [ ] **Step 2: Replace generic purple states**

Use technological blue with a yellow offset accent for keyboard focus and use a light yellow selection background with navy text.

- [ ] **Step 3: Add restrained project atmosphere**

Add a subtle network-grid background to the application shell and refine KPI hover borders and shadows. Add `prefers-reduced-motion` rules that disable the KPI transform.

- [ ] **Step 4: Preserve responsive navigation**

Keep the current mobile horizontal navigation while adapting spacing, border treatment, and brand header behavior to the new visual system.

### Task 3: Rebuild the navbar identity

**Files:**
- Modify: `frontend/src/components/Layout.jsx`

- [ ] **Step 1: Consume semantic navigation tokens**

Replace hardcoded violet and charcoal colors with `colors.navBg`, `colors.navText`, `colors.navMuted`, `colors.brand`, and `colors.accent`.

- [ ] **Step 2: Strengthen the thesis brand block**

Place the logo on a restrained light plate, add a small Ecuador-colored signature line, and render the brand title in white with the subtitle in accessible muted blue-gray.

- [ ] **Step 3: Refine navigation states**

Use a blue active surface, yellow inset indicator, distinct hover styling through CSS classes, and explicit transitions for color, background, and box-shadow. Mark decorative Lucide icons with `aria-hidden="true"`.

- [ ] **Step 4: Refine the language control**

Use yellow with navy text for the selected language and a transparent navy control for the unselected language. Keep `aria-pressed` and visible keyboard focus.

### Task 4: Match browser chrome and verify the result

**Files:**
- Modify: `frontend/index.html`
- Verify: `frontend/src/theme.js`
- Verify: `frontend/src/index.css`
- Verify: `frontend/src/components/Layout.jsx`

- [ ] **Step 1: Add the browser theme color**

Add `<meta name="theme-color" content="#062b52" />` next to the viewport metadata.

- [ ] **Step 2: Run static checks**

Run: `npm run lint`

Expected: ESLint exits successfully.

- [ ] **Step 3: Build the production bundle**

Run: `npm run build`

Expected: Vite builds the production bundle without errors.

- [ ] **Step 4: Review desktop and mobile**

Open the dashboard at desktop width and near 390 px. Confirm that the logo, navy navigation, yellow active indicator, blue interactions, red semantic alerts, and light reading surfaces remain coherent and legible.

- [ ] **Step 5: Commit implementation files**

Run:

```bash
git add frontend/src/theme.js frontend/src/index.css frontend/src/components/Layout.jsx frontend/index.html
git commit -m "Aplicar identidad visual de Analítica Ecuador"
```

Expected: only the four visual implementation files are included in the commit.
