# Keyboard Shortcuts Hint — Options for Review

Four approaches have been prototyped to promote the `?` keyboard shortcut (navigates to `/about#keyboard-shortcuts`).
All four are currently **active simultaneously** for comparison. Once a decision is made, remove the unwanted ones using the guide below.

---

## Option A — Real button injected next to the Search box

**What it looks like:** A `shortcuts [?]` button styled identically to the VitePress search button (`Search [Ctrl K]`), inserted directly after it inside the navbar. Shows label + key badge on wide screens, key badge only on medium screens, hidden on mobile.

**How it works:** `NavShortcutsButton.vue` is a renderless Vue component mounted via the `layout-top` slot. On mount it uses `document.querySelector('.VPNavBarSearchButton')` + `insertAdjacentElement('afterend', ...)` to inject a real `<a>` element into the DOM — no CSS tricks, no slot ordering hacks. Styles live in `custom.css` using public VitePress CSS variables. Links to `/about#keyboard-shortcuts`.

**Hidden below:** 768 px (label hidden below 960 px).

**To remove:**

1. Delete `docs/.vitepress/theme/components/NavShortcutsButton.vue`
2. In `docs/.vitepress/theme/index.ts`:
   - Remove the import: `import NavShortcutsButton from './components/NavShortcutsButton.vue';`
   - Change `'layout-top': () => [h(KeyboardNav), h(NavShortcutsButton)]` back to `'layout-top': () => h(KeyboardNav)`
3. Delete the `.vp-shortcuts-btn` block from `docs/.vitepress/theme/custom.css`.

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

| File                                                       | Change                                                     |
| ---------------------------------------------------------- | ---------------------------------------------------------- |
| `docs/.vitepress/theme/components/NavShortcutsButton.vue`  | Option A — new renderless component (JS DOM injection)     |
| `docs/.vitepress/theme/custom.css`                         | Option A — `.vp-shortcuts-btn` styles added at end of file |
| `docs/.vitepress/theme/components/NavShortcutsHint.vue`    | Option B — new component                                   |
| `docs/.vitepress/theme/components/ShortcutsHelpButton.vue` | Option C — new component                                   |
| `docs/.vitepress/theme/index.ts`                           | Options A, B & C — imports + layout slots added            |
| `docs/.vitepress/config.ts`                                | Option D — `?` nav item added                              |
