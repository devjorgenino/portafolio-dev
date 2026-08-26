<script setup lang="ts">
import { useI18n } from "vue-i18n";
import type { ProjectItem, WordItem } from "~/types/content";

const { t } = useI18n();
const tm = useTm();

const headline = computed(() => tm("projects.headline") as unknown as WordItem[]);
const projects = computed(() => tm("projects.items") as unknown as ProjectItem[]);
</script>

<template>
  <section
    id="projects"
    class="relative overflow-hidden py-24 sm:py-32"
    :aria-label="t('projects.label')"
  >
    <div
      class="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      <div
        class="absolute -right-1/3 top-0 h-[600px] w-[600px] rounded-full"
        style="background: radial-gradient(circle, rgba(201,242,78,0.035), transparent 60%)"
      />
    </div>

    <div class="container-site relative z-10">
      <SectionHeading
        index="02"
        :label="t('projects.label')"
        :headline="headline"
        :description="t('projects.description')"
      />

      <!-- Bento grid -->
      <div class="grid gap-5 md:grid-cols-6">
        <ProjectCard
          v-for="(project, idx) in projects"
          :key="idx"
          :project="project"
          :index="`0${idx + 1}`.slice(-2)"
          :featured="idx === 0"
        />
      </div>

      <!-- Full-bleed CTA -->
      <div class="mt-12 text-center" data-reveal>
        <a
          href="https://github.com/devjorgenino"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Button variant="outline" size="lg">
            {{ t("projects.viewAllButton") }}
            <span aria-hidden="true" class="ml-1">→</span>
          </Button>
        </a>
      </div>
    </div>
  </section>
</template>