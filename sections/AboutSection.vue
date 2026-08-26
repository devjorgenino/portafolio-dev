<script setup lang="ts">
import { Code2, Lightbulb, Rocket, Users } from "lucide-vue-next";
import { useI18n } from "vue-i18n";
import type { WordItem } from "~/types/content";

const { t } = useI18n();
const tm = useTm();

const headline = computed(() => tm("about.headline") as unknown as WordItem[]);
const paragraphs = computed(() => tm("about.paragraphs") as unknown as string[]);
const highlights = computed(
  () =>
    tm("about.highlights") as unknown as {
      title: string;
      description: string;
    }[]
);

const icons = [Code2, Rocket, Users, Lightbulb];
</script>

<template>
  <section
    id="about"
    class="relative overflow-hidden py-24 sm:py-32"
    :aria-label="t('about.label')"
  >
    <div
      class="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      <div
        class="absolute -left-1/3 top-1/3 h-[500px] w-[500px] rounded-full"
        style="background: radial-gradient(circle, rgba(232, 176, 75, 0.04), transparent 60%)"
      />
    </div>

    <div class="container-site relative z-10">
      <SectionHeading
        index="01"
        :label="t('about.label')"
        :headline="headline"
        :description="t('about.description')"
      />

      <div class="grid gap-10 lg:grid-cols-5 lg:gap-14">
        <!-- Profile + Bio -->
        <div class="space-y-8 lg:col-span-3" data-reveal>
          <div class="flex flex-col gap-6 sm:flex-row sm:items-center">
            <div class="card-surface w-fit shrink-0 overflow-hidden p-2">
              <img
                src="/profile.png"
                alt="Jorge Niño"
                class="aspect-[3/4] w-40 rounded-xl object-cover sm:w-44"
                loading="lazy"
              />
            </div>
            <div class="space-y-3">
              <p class="font-display text-3xl font-bold sm:text-4xl">
                Jorge Niño
              </p>
              <p class="label-mono text-faint">
                <span class="text-acid">Senior Frontend Engineer</span> · Software
                Architecture · Design Systems
              </p>
              <p class="max-w-sm text-sm leading-relaxed text-muted">
                {{ t("about.roleTag") }}
              </p>
            </div>
          </div>

          <div
            class="space-y-4 text-sm leading-relaxed text-muted sm:text-base"
          >
            <p v-for="(p, idx) in paragraphs" :key="idx">{{ p }}</p>
          </div>
        </div>

        <!-- Highlights + Mission -->
        <div class="flex flex-col gap-5 lg:col-span-2">
          <div
            v-for="(item, idx) in highlights"
            :key="idx"
            class="card-surface group flex items-start gap-4 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-line-strong hover:shadow-card-hover"
            data-reveal
            :style="{ '--reveal-delay': `${idx * 100}ms` }"
          >
            <div
              class="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-acid/20 bg-acid-soft transition-transform duration-300 group-hover:scale-105"
            >
              <component
                :is="icons[idx % icons.length]"
                class="h-5 w-5 text-acid"
              />
            </div>
            <div class="min-w-0">
              <div class="flex items-baseline gap-2">
                <span class="label-mono text-faint">0{{ idx + 1 }}</span>
                <h3 class="font-display text-lg font-bold leading-tight">
                  {{ item.title }}
                </h3>
              </div>
              <p class="mt-1 text-sm leading-relaxed text-muted">
                {{ item.description }}
              </p>
            </div>
          </div>

          <!-- Mission quote -->
          <div
            class="card-surface-strong relative p-6"
            data-reveal
            :style="{ '--reveal-delay': '400ms' }"
          >
            <span
              class="pointer-events-none absolute -top-2 left-5 font-display text-5xl leading-none text-acid/20"
              aria-hidden="true"
            >"</span>
            <p
              class="relative text-sm font-medium italic leading-relaxed text-fg sm:text-base"
            >
              {{ t("about.mission") }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
