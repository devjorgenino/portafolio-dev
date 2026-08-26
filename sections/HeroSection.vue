<script setup lang="ts">
import { ArrowRight, Download } from "lucide-vue-next";
import { useI18n } from "vue-i18n";
import type { WordItem } from "~/types/content";

const { t, locale } = useI18n();
const tm = useTm();

const headline = computed(
  () => tm("hero.headline") as unknown as WordItem[]
);

const skills = computed(
  () => tm("hero.skills") as unknown as { name: string; slug: string }[]
);

const stats = computed(
  () =>
    tm("hero.stats") as unknown as { value: string; label: string }[]
);

const cvLink = computed(() =>
  locale.value === "es" ? "/cv-jorgenino.pdf" : "/jorgenino-cv.pdf"
);

function scrollToProjects() {
  document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
}


</script>

<template>
  <section
    class="relative min-h-screen overflow-hidden pt-28 sm:pt-32"
    aria-label="Hero"
  >
    <!-- Ambient atmosphere -->
    <div class="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div
        class="absolute -top-1/3 right-0 h-[800px] w-[800px] rounded-full"
        style="background: radial-gradient(circle, rgba(201,242,78,0.045), transparent 60%)"
      />
      <div
        class="absolute -bottom-1/3 left-0 h-[600px] w-[600px] rounded-full"
        style="background: radial-gradient(circle, rgba(232,176,75,0.04), transparent 60%)"
      />
      <!-- Shooting stars -->
      <div
        v-for="n in 5"
        :key="n"
        class="streak"
        :style="{ top: `${10 + n * 17}%`, '--streak-delay': `${n * 2.4}s` }"
      />
    </div>

    <div class="container-site relative z-10">
      <div
        class="grid min-h-[75vh] items-center gap-12 lg:grid-cols-12 lg:gap-16"
      >
        <!-- Left column: text content -->
        <div class="space-y-10 lg:col-span-8 xl:col-span-7" data-reveal>
          <AvailabilityBadge :text="t('hero.availability')" />

          <RevealText
            as="h1"
            :items="headline"
            class="font-display text-4xl font-bold leading-[1.04] tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl"
            :stagger="50"
          />

          <p
            class="max-w-xl text-base leading-relaxed text-muted sm:text-lg"
          >
            {{ t("hero.description") }}
          </p>

          <div class="flex flex-wrap gap-4">
            <Button size="lg" @click="scrollToProjects">
              {{ t("hero.ctaWork") }}
              <ArrowRight class="h-5 w-5" aria-hidden="true" />
            </Button>
            <a :href="cvLink" download class="inline-flex">
              <Button variant="outline" size="lg">
                <Download class="h-5 w-5" aria-hidden="true" />
                {{ t("hero.ctaCv") }}
              </Button>
            </a>
          </div>
        </div>

        <!-- Right column: live terminal card -->
        <div
          class="flex justify-center lg:col-span-4 xl:col-span-5 lg:justify-end"
          data-reveal
        >
          <TerminalCard />
        </div>
      </div>

      <!-- Stats row -->
      <div
        class="my-14 grid grid-cols-3 divide-x divide-line border-x border-line sm:my-20"
        data-reveal
      >
        <div
          v-for="(stat, idx) in stats"
          :key="idx"
          class="flex flex-col items-center gap-1 px-4 py-6 text-center"
        >
          <span class="font-display text-2xl font-bold text-fg sm:text-3xl">{{
            stat.value
          }}</span>
          <span class="label-mono text-faint">{{ stat.label }}</span>
        </div>
      </div>

      <!-- Tech marquee -->
      <div class="border-t border-line py-8 sm:py-10" data-reveal>
        <p class="label-mono mb-5 text-center text-faint">
          <span class="text-acid">*</span> {{ t("hero.techLabel") }}
        </p>
        <Marquee :items="skills" />
      </div>

      <!-- Scroll indicator -->
      <div
        class="mt-16 flex flex-col items-center gap-2 sm:mt-20"
        data-reveal
      >
        <span class="label-mono text-faint">{{ t("hero.scroll") }}</span>
        <div class="relative h-8 w-px bg-line-strong">
          <div
            class="animate-scroll-hint absolute left-1/2 h-3 w-[3px] -translate-x-1/2 rounded-full bg-acid"
          />
        </div>
      </div>
    </div>
  </section>
</template>