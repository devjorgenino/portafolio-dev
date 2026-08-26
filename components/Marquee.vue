<script setup lang="ts">
import { computed } from "vue";

interface SkillItem {
  name: string;
  slug: string;
}

const props = defineProps<{
  items: SkillItem[];
}>();

const doubled = computed(() => [...props.items, ...props.items]);
</script>

<template>
  <div class="marquee-mask overflow-hidden" role="presentation">
    <div class="flex w-max animate-marquee">
      <div
        v-for="half in 2"
        :key="half"
        class="flex items-center"
        :aria-hidden="half === 2 ? 'true' : undefined"
      >
        <span
          v-for="(item, i) in items"
          :key="i"
          class="flex items-center whitespace-nowrap px-6"
        >
          <TechLogo :slug="item.slug" :name="item.name" />
          <span
            class="ml-2.5 font-display text-base font-semibold text-faint transition-colors duration-300 hover:text-fg sm:text-lg"
          >
            {{ item.name }}
          </span>
          <span class="ml-6 text-acid" aria-hidden="true">✦</span>
        </span>
      </div>
    </div>
  </div>
</template>
