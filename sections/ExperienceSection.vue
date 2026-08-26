<script setup lang="ts">
import { useI18n } from "vue-i18n";

const { t } = useI18n();
const tm = useTm();
const experiences = computed(
  () =>
    tm("experience.items") as unknown as {
      period: string;
      role: string;
      company: string;
      description: string;
      technologies: string[];
      current?: boolean;
    }[]
);
</script>

<template>
  <section id="experience" class="py-32 relative overflow-hidden">
    <div
      class="absolute top-1/2 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2"
    />

    <div class="container mx-auto px-6 relative z-10">
      <!-- Section Header -->
      <div class="max-w-3xl mb-16">
        <span
          class="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in"
        >
          {{ t("experience.title") }}
        </span>
        <h2
          class="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground"
        >
          {{ t("experience.headline.0") }}
          <span class="font-serif italic font-normal text-white">
            {{ t("experience.headline.1") }}
          </span>
        </h2>
        <p class="text-muted-foreground animate-fade-in animation-delay-200">
          {{ t("experience.description") }}
        </p>
      </div>

      <!-- Timeline -->
      <div class="relative">
        <div
          class="timeline-glow absolute left-0 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-primary/70 via-primary/30 to-transparent md:-translate-x-1/2"
        />

        <!-- Experience Items -->
        <div class="space-y-12">
          <div
            v-for="(exp, idx) in experiences"
            :key="idx"
            class="relative grid md:grid-cols-2 gap-8 animate-fade-in"
            :style="{ animationDelay: `${(idx + 1) * 150}ms` }"
          >
            <!-- Timeline Dot -->
            <div
              class="absolute left-0 md:left-1/2 top-0 w-3 h-3 bg-primary rounded-full -translate-x-1/2 ring-4 ring-background z-10"
            >
              <span
                v-if="exp.current"
                class="absolute inset-0 rounded-full bg-primary animate-ping opacity-75"
              />
            </div>

            <!-- Content -->
            <div
              :class="[
                'pl-8 md:pl-0',
                idx % 2 === 0 ? 'md:pr-16 md:text-right' : 'md:col-start-2 md:pl-16',
              ]"
            >
              <div
                class="glass p-6 rounded-2xl border border-primary/30 hover:border-primary/50 transition-all duration-500"
              >
                <span class="text-sm text-primary font-medium">
                  {{ exp.period }}
                </span>
                <h3 class="text-xl font-semibold mt-2">{{ exp.role }}</h3>
                <p class="text-muted-foreground">{{ exp.company }}</p>
                <p class="text-sm text-muted-foreground mt-4">
                  {{ exp.description }}
                </p>
                <div
                  :class="[
                    'flex flex-wrap gap-2 mt-4',
                    idx % 2 === 0 ? 'md:justify-end' : '',
                  ]"
                >
                  <span
                    v-for="(tech, techIdx) in exp.technologies"
                    :key="techIdx"
                    class="px-3 py-1 bg-surface text-xs rounded-full text-muted-foreground"
                  >
                    {{ tech }}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>