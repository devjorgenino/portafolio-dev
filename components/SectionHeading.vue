<script setup lang="ts">
import type { WordItem } from "~/types/content";

withDefaults(
  defineProps<{
    index: string;
    label: string;
    headline: WordItem[];
    description?: string;
    align?: "left" | "center";
  }>(),
  { align: "left" }
);
</script>

<template>
  <div
    class="mb-14 sm:mb-16"
    :class="align === 'center' ? 'mx-auto max-w-2xl text-center' : ''"
    data-reveal
  >
    <p
      class="label-mono flex items-center gap-3 text-faint"
      :class="align === 'center' ? 'justify-center' : ''"
    >
      <span class="text-acid">{{ index }}</span>
      <span class="h-px w-8 bg-line-strong" aria-hidden="true" />
      {{ label }}
    </p>

    <RevealText
      :items="headline"
      as="h2"
      class="mt-5 font-display text-4xl font-bold leading-[1.04] tracking-tight text-fg sm:text-5xl lg:text-[3.4rem]"
    />

    <p
      v-if="description"
      class="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
      :class="align === 'center' ? 'mx-auto' : ''"
    >
      {{ description }}
    </p>
  </div>
</template>
