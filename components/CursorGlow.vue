<script setup lang="ts">
import { onMounted, onUnmounted, ref } from "vue";

const glow = ref<HTMLElement | null>(null);
let targetX = 0;
let targetY = 0;
let x = 0;
let y = 0;
let raf = 0;

function onMove(e: MouseEvent) {
  targetX = e.clientX;
  targetY = e.clientY;
}

function loop() {
  x += (targetX - x) * 0.12;
  y += (targetY - y) * 0.12;
  if (glow.value) {
    glow.value.style.transform = `translate3d(${x - 300}px, ${y - 300}px, 0)`;
  }
  raf = requestAnimationFrame(loop);
}

onMounted(() => {
  if (import.meta.server) return;
  const fine = window.matchMedia("(pointer: fine)").matches;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!fine || reduced) return;
  window.addEventListener("mousemove", onMove, { passive: true });
  raf = requestAnimationFrame(loop);
});

onUnmounted(() => {
  window.removeEventListener("mousemove", onMove);
  cancelAnimationFrame(raf);
});
</script>

<template>
  <div
    ref="glow"
    class="pointer-events-none fixed left-0 top-0 z-[1] hidden h-[600px] w-[600px] rounded-full md:block"
    style="
      background: radial-gradient(
        circle,
        rgba(201, 242, 78, 0.07),
        rgba(201, 242, 78, 0.02) 40%,
        transparent 62%
      );
      mix-blend-mode: screen;
    "
    aria-hidden="true"
  />
</template>
