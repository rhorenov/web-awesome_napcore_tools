<script setup lang="ts">
import { onMounted, onUnmounted, nextTick } from 'vue';

let injected: HTMLElement | null = null;

onMounted(async () => {
  if (typeof window === 'undefined') return;
  await nextTick();

  const searchBtn = document.querySelector('.VPNavBarSearchButton');
  if (!searchBtn || document.querySelector('.vp-shortcuts-btn')) return;

  const btn = document.createElement('a');
  btn.href = '/about#keyboard-shortcuts';
  btn.className = 'vp-shortcuts-btn';
  btn.setAttribute('aria-label', 'Keyboard shortcuts');
  btn.setAttribute('title', 'Keyboard shortcuts');
  btn.innerHTML =
    '<span class="vp-shortcuts-btn-label">shortcuts</span>' +
    '<span class="vp-shortcuts-btn-keys"><kbd class="vp-shortcuts-btn-key">?</kbd></span>';

  searchBtn.insertAdjacentElement('afterend', btn);
  injected = btn;
});

onUnmounted(() => {
  injected?.remove();
  injected = null;
});
</script>
