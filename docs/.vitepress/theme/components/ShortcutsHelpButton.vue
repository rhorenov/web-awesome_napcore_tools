<template>
  <a href="/about#keyboard-shortcuts" class="shortcuts-fab" aria-label="Keyboard shortcuts">
    <span class="shortcuts-fab-key">?</span>
    <span class="shortcuts-fab-tooltip">Keyboard shortcuts</span>
  </a>
</template>

<style scoped>
.shortcuts-fab {
  position: fixed;
  bottom: 1.75rem;
  right: 1.75rem;
  z-index: 30;
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 50%;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  display: flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition:
    background 0.2s,
    border-color 0.2s,
    box-shadow 0.2s,
    transform 0.2s;
}

.shortcuts-fab:hover {
  background: var(--vp-c-brand-soft);
  border-color: var(--vp-c-brand-1);
  box-shadow: 0 4px 16px rgba(0, 102, 204, 0.2);
  transform: scale(1.08);
}

.shortcuts-fab-key {
  font-size: 1rem;
  font-weight: 700;
  color: var(--vp-c-text-2);
  line-height: 1;
  transition: color 0.2s;
}

.shortcuts-fab:hover .shortcuts-fab-key {
  color: var(--vp-c-brand-1);
}

.shortcuts-fab-tooltip {
  position: absolute;
  right: calc(100% + 0.6rem);
  top: 50%;
  transform: translateY(-50%);
  background: var(--vp-c-bg-elv);
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  padding: 0.3rem 0.65rem;
  font-size: 0.8rem;
  white-space: nowrap;
  color: var(--vp-c-text-1);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.15s;
}

.shortcuts-fab:hover .shortcuts-fab-tooltip {
  opacity: 1;
}
</style>
