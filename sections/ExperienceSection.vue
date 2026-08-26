<script setup lang="ts">
import { useI18n } from "vue-i18n";
import type { ExperienceItem, WordItem } from "~/types/content";

const { t } = useI18n();
const tm = useTm();

const headline = computed(
  () => tm("experience.headline") as unknown as WordItem[]
);
const experiences = computed(
  () => tm("experience.items") as unknown as ExperienceItem[]
);

interface TextSegment {
  text: string;
  isNumber: boolean;
}

const NUM = String.raw`\d+(?:[.,]\d+)?`;
const UNIT = String.raw`(?:%|\+|ms|s|MB|KB)`;
// Before → after result ranges: "82% a 93%", "4.2s a 1.8s", "45 a 8 minutos",
// "8 a 3 por release", "62 to 85"
const RANGE = String.raw`${NUM}${UNIT}?\s*(?:a|to)\s*${NUM}${UNIT}?(?:\s*(?:por|per)\s+release|\s+(?:minutos|minutes|días|dias|days|puntos|points))?`;
// Dollar savings: $50K+
const DOLLAR = String.raw`\$\d+(?:[.,]\d+)?[KM]?\+?`;
// Result metrics: percentages, growth counts, times and sizes
// (-80%, 150+, 99.5%, 2,000+, 4.2s, 800ms, 2.1MB, 950KB)
const METRIC = String.raw`[+-]?\d+(?:[.,]\d+)?(?:%|\+|ms|s|MB|KB)`;
// "10 puntos" / "10 points" (cart abandonment drop)
const POINTS = String.raw`\d+\s+(?:puntos|points)`;

// Highlights ONLY result metrics. Context numbers (team size, # of
// integrations, countries, sprints, features…) are intentionally left plain.
const RESULT_RE = new RegExp(
  `(?<![\d:.])(${RANGE}|${DOLLAR}|${METRIC}|${POINTS})`,
  "g"
);

function highlightResults(text: string): TextSegment[] {
  const segments: TextSegment[] = [];
  let lastIndex = 0;
  RESULT_RE.lastIndex = 0;
  let match: RegExpExecArray | null;
  while ((match = RESULT_RE.exec(text)) !== null) {
    if (match.index > lastIndex) {
      segments.push({ text: text.slice(lastIndex, match.index), isNumber: false });
    }
    segments.push({ text: match[0], isNumber: true });
    lastIndex = match.index + match[0].length;
  }
  if (lastIndex < text.length) {
    segments.push({ text: text.slice(lastIndex), isNumber: false });
  }
  return segments;
}
</script>

<template>
  <section
    id="experience"
    class="relative overflow-hidden py-24 sm:py-32"
    :aria-label="t('experience.label')"
  >
    <div
      class="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      <div
        class="absolute -left-1/3 bottom-1/4 h-[500px] w-[500px] rounded-full"
        style="background: radial-gradient(circle, rgba(232,176,75,0.04), transparent 60%)"
      />
    </div>

    <div class="container-site relative z-10">
      <SectionHeading
        index="03"
        :label="t('experience.label')"
        :headline="headline"
        :description="t('experience.description')"
      />

      <div class="relative">
        <!-- Vertical hairline -->
        <div
          class="absolute left-0 top-0 h-full w-px bg-gradient-to-b from-acid/50 via-line to-transparent"
          aria-hidden="true"
        />

        <div class="space-y-12 pl-8 sm:pl-12">
          <div
            v-for="(exp, idx) in experiences"
            :key="idx"
            class="relative"
            data-reveal
            :style="{ '--reveal-delay': `${idx * 120}ms` }"
          >
            <!-- Timeline dot -->
            <div
              class="absolute -left-[calc(1rem+1px)] top-1.5 z-10 grid h-5 w-5 place-items-center rounded-full border-2 border-acid bg-ink sm:-left-[calc(1.5rem+1px)]"
            >
              <span class="h-2 w-2 rounded-full bg-acid" />
            </div>
            <span
              v-if="exp.current"
              class="animate-pulse-dot absolute -left-[calc(1rem+5px)] top-0.5 h-7 w-7 rounded-full sm:-left-[calc(1.5rem+5px)]"
              aria-hidden="true"
            />

            <!-- Card -->
            <div
              class="card-surface p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-line-strong hover:shadow-card-hover sm:p-8"
            >
              <div class="flex flex-wrap items-start justify-between gap-3">
                <div class="space-y-1">
                  <h3 class="font-display text-xl font-bold sm:text-2xl">
                    {{ exp.role }}
                  </h3>
                  <p class="text-sm text-muted">{{ exp.company }}</p>
                </div>

                <div class="flex shrink-0 items-center gap-2">
                  <span v-if="exp.current" class="label-mono rounded-full bg-acid-soft px-3 py-1 text-acid">
                    {{ t("experience.currentTag") }}
                  </span>
                  <span class="label-mono text-faint">{{ exp.period }}</span>
                </div>
              </div>

              <p
                v-if="exp.summary"
                class="mt-4 text-sm font-medium leading-relaxed text-fg/90 sm:text-base"
              >
                {{ exp.summary }}
              </p>

              <ul class="mt-4 space-y-3">
                <li
                  v-for="(bullet, bulletIdx) in exp.bullets"
                  :key="bulletIdx"
                  class="flex gap-3 text-sm leading-relaxed text-muted"
                >
                  <span
                    class="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-acid"
                    aria-hidden="true"
                  />
                  <span>
                    <template
                      v-for="(seg, segIdx) in highlightResults(bullet)"
                      :key="segIdx"
                    >
                      <span v-if="seg.isNumber" class="font-semibold text-acid">
                        {{ seg.text }}
                      </span>
                      <template v-else>{{ seg.text }}</template>
                    </template>
                  </span>
                </li>
              </ul>

              <div class="mt-5 flex flex-wrap gap-2">
                <span
                  v-for="(tech, techIdx) in exp.technologies"
                  :key="techIdx"
                  class="rounded-full border border-line bg-ink-2 px-2.5 py-1 font-mono text-[0.6rem] tracking-wide text-faint"
                >
                  {{ tech }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>