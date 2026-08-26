<script setup lang="ts">
defineProps<{
  text: string;
}>();
</script>

<template>
  <span
    class="label-mono inline-flex items-center gap-2.5 rounded-pill border border-line bg-card px-4 py-2 text-muted"
  >
    <span class="h-2 w-2 rounded-full bg-acid animate-pulse-dot" aria-hidden="true" />
    {{ text }}
  </span>
</template>
