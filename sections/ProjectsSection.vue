<script setup lang="ts">
import { ArrowUpRight, Github } from "lucide-vue-next";
import { useI18n } from "vue-i18n";

const { t } = useI18n();
const tm = useTm();
const projects = computed(
  () =>
    tm("projects.items") as unknown as {
      image: string;
      title: string;
      description: string;
      link: string;
      github: string;
      tags: string[];
    }[]
);
</script>

<template>
  <section id="projects" class="py-32 relative overflow-hidden">
    <!-- Bg glows -->
    <div
      class="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl"
    />
    <div
      class="absolute bottom-1/4 left-0 w-64 h-64 bg-highlight/5 rounded-full blur-3xl"
    />
    <div class="container mx-auto px-6 relative z-10">
      <!-- Section Header -->
      <div class="text-center mx-auto max-w-3xl mb-16">
        <span
          class="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in"
        >
          {{ t("projects.title") }}
        </span>
        <h2
          class="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground"
        >
          {{ t("projects.headline.0") }}
          <span class="font-serif italic font-normal text-white">
            {{ t("projects.headline.1") }}
          </span>
        </h2>
        <p class="text-muted-foreground animate-fade-in animation-delay-200">
          {{ t("projects.description") }}
        </p>
      </div>

      <!-- Projects Grid -->
      <div class="grid md:grid-cols-2 gap-8">
        <div
          v-for="(project, idx) in projects"
          :key="idx"
          class="group glass rounded-2xl overflow-hidden animate-fade-in"
          :style="{ animationDelay: `${(idx + 1) * 100}ms` }"
        >
          <!-- Image -->
          <div class="relative overflow-hidden aspect-video">
            <img
              :src="project.image"
              :alt="project.title"
              class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div
              class="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent opacity-60"
            />
            <!-- Overlay Links -->
            <div
              class="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            >
              <a
                :href="project.link"
                target="_blank"
                rel="noopener noreferrer"
                class="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all"
              >
                <ArrowUpRight class="w-5 h-5" />
              </a>
              <a
                :href="project.github"
                target="_blank"
                rel="noopener noreferrer"
                class="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all"
              >
                <Github class="w-5 h-5" />
              </a>
            </div>
          </div>

          <!-- Content -->
          <div class="p-6 space-y-4">
            <div class="flex items-start justify-between">
              <h3
                class="text-xl font-semibold group-hover:text-primary transition-colors"
              >
                {{ project.title }}
              </h3>
              <a :href="project.link" target="_blank" rel="noopener noreferrer">
                <ArrowUpRight
                  class="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 group-hover:-translate-y-1 transition-all"
                />
              </a>
            </div>
            <p class="text-muted-foreground text-sm">
              {{ project.description }}
            </p>
            <div class="flex flex-wrap gap-2">
              <span
                v-for="(tag, tagIdx) in project.tags"
                :key="tagIdx"
                class="px-4 py-1.5 rounded-full bg-surface text-xs font-medium border border-border/50 text-muted-foreground hover:border-primary/50 hover:text-primary transition-all duration-300"
              >
                {{ tag }}
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- View All CTA -->
      <div class="text-center mt-12 animate-fade-in animation-delay-500">
        <a
          href="https://github.com/devjorgenino"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-block"
        >
          <AnimatedBorderButton>
            {{ t("projects.viewAllButton") }}
            <ArrowUpRight class="w-5 h-5" />
          </AnimatedBorderButton>
        </a>
      </div>
    </div>
  </section>
</template>