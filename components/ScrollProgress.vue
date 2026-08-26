<script setup lang="ts">
import { onMounted, onUnmounted, ref } from "vue";

const progress = ref(0);
let ticking = false;

function update() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.value = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
  ticking = false;
}

function onScroll() {
  if (!ticking) {
    ticking = true;
    requestAnimationFrame(update);
  }
}

onMounted(() => {
  update();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
});

onUnmounted(() => {
  window.removeEventListener("scroll", onScroll);
  window.removeEventListener("resize", onScroll);
});
</script>

<template>
  <div class="fixed inset-x-0 top-0 z-[80] h-[3px] bg-transparent" aria-hidden="true">
    <div
      class="h-full origin-left bg-gradient-to-r from-acid via-acid to-amber transition-transform duration-150 ease-out"
      :style="{ transform: `scaleX(${progress})` }"
    />
  </div>
</template>
