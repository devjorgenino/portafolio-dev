<script setup lang="ts">
import { ref } from "vue";

const props = defineProps<{
  slug: string;
  name: string;
}>();

const failed = ref(false);
</script>

<template>
  <span
    class="grid h-8 w-8 shrink-0 place-items-center overflow-hidden rounded-lg border border-line bg-ink-2 p-1.5"
    aria-hidden="true"
  >
    <img
      v-if="!failed"
      :src="`/logos/${slug}.svg`"
      :alt="`${name} logo`"
      loading="lazy"
      decoding="async"
      class="h-full w-full object-contain"
      @error="failed = true"
    />
    <span v-else class="font-display text-sm font-bold text-faint">
      {{ name.charAt(0) }}
    </span>
  </span>
</template>
