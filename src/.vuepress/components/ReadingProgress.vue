<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from "vue";
import { usePageFrontmatter } from "vuepress/client";

const frontmatter = usePageFrontmatter();
const progress = ref(0);
const visible = ref(false);
let rafId: number | null = null;

const isHome = computed(() => Boolean(frontmatter.value.home));

function updateProgress(): void {
  rafId = null;
  if (isHome.value) {
    progress.value = 0;
    visible.value = false;
    return;
  }
  const docEl = document.documentElement;
  const scrollTop = window.scrollY || docEl.scrollTop;
  const scrollable = docEl.scrollHeight - window.innerHeight;
  if (scrollTop <= 100 || scrollable <= 0) {
    visible.value = false;
    progress.value = 0;
    return;
  }
  visible.value = true;
  progress.value = Math.min(1, Math.max(0, scrollTop / scrollable));
}

function onScroll(): void {
  if (rafId !== null) return;
  rafId = window.requestAnimationFrame(updateProgress);
}

onMounted(() => {
  updateProgress();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
});

onUnmounted(() => {
  if (rafId !== null) window.cancelAnimationFrame(rafId);
  window.removeEventListener("scroll", onScroll);
  window.removeEventListener("resize", onScroll);
});

watch(isHome, () => {
  updateProgress();
});
</script>

<template>
  <div
    v-if="!isHome"
    class="reading-progress-bar"
    :class="{ 'is-visible': visible }"
    :style="{ transform: `scaleX(${progress})` }"
    aria-hidden="true"
  />
</template>

<style scoped lang="scss">
.reading-progress-bar {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 200;
  width: 100%;
  height: 2px;
  background: var(--vp-c-accent);
  transform-origin: left center;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.2s ease;

  &.is-visible {
    opacity: 0.9;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
}
</style>
