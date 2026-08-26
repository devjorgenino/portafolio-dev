<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from "vue";
import type { WordItem, WordStyle } from "~/types/content";

const props = withDefaults(
  defineProps<{
    items: WordItem[];
    as?: string;
    className?: string;
    stagger?: number;
  }>(),
  { as: "div", className: "", stagger: 55 }
);

const rootEl = ref<HTMLElement | null>(null);
const visible = ref(false);
let observer: IntersectionObserver | null = null;

const words = computed(() =>
  props.items.map((item) =>
    typeof item === "string"
      ? { text: item, style: "plain" as WordStyle }
      : { text: item.text, style: item.style ?? ("plain" as WordStyle) }
  )
);

const styleClass: Record<WordStyle, string> = {
  plain: "",
  accent: "text-acid",
  italic: "accent-italic",
  outline: "text-outline",
  muted: "text-faint",
};

function onIntersect(entries: IntersectionObserverEntry[]) {
  if (entries.some((entry) => entry.isIntersecting)) {
    visible.value = true;
    observer?.disconnect();
  }
}

onMounted(() => {
  if (import.meta.server || !rootEl.value) return;
  observer = new IntersectionObserver(onIntersect, { threshold: 0.2 });
  observer.observe(rootEl.value);
});

onUnmounted(() => observer?.disconnect());
</script>

<template>
  <component
    :is="as"
    ref="rootEl"
    :class="className"
  >
    <template v-for="(word, i) in words" :key="i">
      <span
        :class="['reveal-word', styleClass[word.style], { 'is-in': visible }]"
        :style="{ transitionDelay: visible ? `${i * stagger}ms` : '0ms' }"
        >{{ word.text }}</span
      >{{ i < words.length - 1 ? " " : "" }}
    </template>
  </component>
</template>

<style scoped>
.reveal-word {
  display: inline-block;
  opacity: 0;
  transform: translateY(0.55em) rotate(1.5deg);
  filter: blur(6px);
  transition:
    opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1),
    transform 0.7s cubic-bezier(0.16, 1, 0.3, 1),
    filter 0.7s cubic-bezier(0.16, 1, 0.3, 1);
}

.reveal-word.is-in {
  opacity: 1;
  transform: none;
  filter: blur(0);
}

@media (prefers-reduced-motion: reduce) {
  .reveal-word {
    opacity: 1;
    transform: none;
    filter: none;
    transition: none;
  }
}
</style>
