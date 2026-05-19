<template>
  <a href="/about#keyboard-shortcuts" class="nav-shortcuts-hint" title="Keyboard shortcuts">
    <kbd>?</kbd>
    <span class="hint-label">shortcuts</span>
  </a>
</template>

<style scoped>
.nav-shortcuts-hint {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0 0.5rem;
  color: var(--vp-c-text-3);
  text-decoration: none;
  font-size: 0.8rem;
  white-space: nowrap;
  transition: color 0.2s;
}

.nav-shortcuts-hint:hover {
  color: var(--vp-c-brand-1);
}

.nav-shortcuts-hint:hover kbd {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

kbd {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.15rem 0.45rem;
  font-size: 0.75rem;
  font-family: inherit;
  font-weight: 600;
  line-height: 1;
  border: 1px solid var(--vp-c-divider);
  border-radius: 4px;
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-3);
  transition:
    color 0.2s,
    border-color 0.2s;
}

@media (max-width: 960px) {
  .hint-label {
    display: none;
  }
}

@media (max-width: 768px) {
  .nav-shortcuts-hint {
    display: none;
  }
}
</style>
