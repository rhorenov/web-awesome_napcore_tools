# Keyboard Shortcuts Hint — Options for Review

Four approaches have been prototyped to promote the `?` keyboard shortcut (navigates to `/about#keyboard-shortcuts`).
All four are currently **active simultaneously** for comparison. Once a decision is made, remove the unwanted ones using the guide below.

---

## Option A — CSS pseudo-element next to Ctrl K

**What it looks like:** A muted `? shortcuts` badge injected directly after the VitePress search button, sitting inline with "Search / Ctrl K" in the navbar.

**How it works:** Pure CSS `::after` on `.VPNavBarSearch` in `custom.css`. No component, no JavaScript. Non-interactive (no click / link).

**Hidden below:** 960 px.

**To remove:**
Delete the `Option A` block from `docs/.vitepress/theme/custom.css` (the section between the `Option A` comments at the bottom of the file).

---

## Option B — NavShortcutsHint component (nav-bar-content-after slot)

**What it looks like:** A clickable `? shortcuts` hint with a `kbd`-styled `?` badge, injected into the VitePress navbar via the `nav-bar-content-after` layout slot. Appears to the right of social links. Shows label "shortcuts" on wide screens, just `?` badge on medium screens. Hidden on mobile.

**How it works:** `NavShortcutsHint.vue` component, wired into the layout in `index.ts`. Links to `/about#keyboard-shortcuts`.

**To remove:**

1. Delete `docs/.vitepress/theme/components/NavShortcutsHint.vue`
2. In `docs/.vitepress/theme/index.ts`:
   - Remove the import: `import NavShortcutsHint from './components/NavShortcutsHint.vue';`
   - Remove the slot: `'nav-bar-content-after': () => h(NavShortcutsHint),`

---

## Option C — Floating help button (bottom-right FAB)

**What it looks like:** A fixed circular `?` button in the bottom-right corner of every page. On hover: turns brand-blue and reveals a "Keyboard shortcuts" tooltip to the left.

**How it works:** `ShortcutsHelpButton.vue` component, injected via the `layout-bottom` layout slot in `index.ts`. Links to `/about#keyboard-shortcuts`.

**To remove:**

1. Delete `docs/.vitepress/theme/components/ShortcutsHelpButton.vue`
2. In `docs/.vitepress/theme/index.ts`:
   - Remove the import: `import ShortcutsHelpButton from './components/ShortcutsHelpButton.vue';`
   - Remove the slot: `'layout-bottom': () => h(ShortcutsHelpButton),`

---

## Option D — Nav menu item `?`

**What it looks like:** A `?` link at the right end of the top navigation bar, styled identically to "About", "Blog" etc. Also appears in the mobile hamburger menu.

**How it works:** A single entry in the `nav` array in `docs/.vitepress/config.ts`.

**To remove:**
Delete the line `{ text: '?', link: '/about#keyboard-shortcuts' },` from the `nav` array in `docs/.vitepress/config.ts`.

---

## Files changed in this branch

| File                                                       | Change                                              |
| ---------------------------------------------------------- | --------------------------------------------------- |
| `docs/.vitepress/theme/custom.css`                         | Option A — `::after` CSS block added at end of file |
| `docs/.vitepress/theme/components/NavShortcutsHint.vue`    | Option B — new component                            |
| `docs/.vitepress/theme/components/ShortcutsHelpButton.vue` | Option C — new component                            |
| `docs/.vitepress/theme/index.ts`                           | Options B & C — imports + layout slots added        |
| `docs/.vitepress/config.ts`                                | Option D — `?` nav item added                       |
