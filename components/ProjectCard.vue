<script setup lang="ts">
import { ArrowUpRight, Github } from "lucide-vue-next";
import { useI18n } from "vue-i18n";
import type { ProjectItem } from "~/types/content";

const props = defineProps<{
  project: ProjectItem;
  index: string;
  featured?: boolean;
}>();

const { t } = useI18n();
</script>

<template>
  <article
    class="group card-surface relative flex flex-col overflow-hidden transition-all duration-500 hover:-translate-y-1.5 hover:border-line-strong hover:shadow-card-hover"
    :class="featured ? 'md:col-span-6' : 'md:col-span-3 lg:col-span-2'"
    data-reveal
  >
    <!-- Image -->
    <div class="relative m-3 overflow-hidden rounded-2xl" :class="featured ? 'lg:min-h-[340px]' : ''">
      <a
        :href="project.link"
        target="_blank"
        rel="noopener noreferrer"
        :aria-label="project.title"
        class="block"
        :class="featured ? 'lg:h-full' : ''"
      >
        <img
          :src="project.image"
          :alt="project.title"
          loading="lazy"
          decoding="async"
          class="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
          :class="featured ? 'lg:aspect-auto lg:h-full lg:absolute lg:inset-0' : ''"
        />
      </a>
      <div
        class="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-40"
        aria-hidden="true"
      />

      <!-- Floating actions -->
      <div
        class="absolute right-4 top-4 flex items-center gap-2 opacity-100 transition-all duration-500 sm:translate-y-1 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100"
      >
        <a
          :href="project.github"
          target="_blank"
          rel="noopener noreferrer"
          :aria-label="`${project.title} — GitHub`"
          class="grid h-11 w-11 place-items-center rounded-full border border-line bg-ink/70 text-fg backdrop-blur-md transition-all duration-300 hover:border-acid/60 hover:text-acid"
        >
          <Github class="h-[18px] w-[18px]" />
        </a>
        <a
          :href="project.link"
          target="_blank"
          rel="noopener noreferrer"
          :aria-label="`${project.title} — ${t('projects.openProject')}`"
          class="grid h-11 w-11 place-items-center rounded-full border border-line bg-ink/70 text-fg backdrop-blur-md transition-all duration-300 hover:border-acid hover:bg-acid hover:text-ink"
        >
          <ArrowUpRight class="h-[18px] w-[18px]" />
        </a>
      </div>
    </div>

    <!-- Content -->
    <div class="flex flex-1 flex-col gap-3 p-6 pt-4">
      <div class="flex items-center justify-between gap-3">
        <span class="label-mono text-faint">/{{ index }}</span>
        <span
          v-if="featured"
          class="label-mono rounded-full border border-amber/30 bg-amber-soft px-3 py-1 text-amber"
        >
          {{ t("projects.featured") }}
        </span>
      </div>

      <h3 class="font-display text-xl font-bold leading-snug text-fg sm:text-2xl">
        <a
          :href="project.link"
          target="_blank"
          rel="noopener noreferrer"
          class="transition-colors duration-300 group-hover:text-acid"
        >
          {{ project.title }}
        </a>
      </h3>

      <p class="text-sm leading-relaxed text-muted">
        {{ project.description }}
      </p>

      <div class="mt-auto flex flex-wrap gap-2 pt-3">
        <span
          v-for="(tag, tagIdx) in project.tags"
          :key="tagIdx"
          class="rounded-full border border-line bg-ink-2 px-3 py-1 font-mono text-[0.65rem] tracking-wide text-muted transition-colors duration-300 group-hover:border-line-strong"
        >
          {{ tag }}
        </span>
      </div>
    </div>
  </article>
</template>
