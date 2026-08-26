<script setup lang="ts">
import { ChevronLeft, ChevronRight } from "lucide-vue-next";
import { computed, ref } from "vue";
import { useI18n } from "vue-i18n";
import type { TestimonialItem, WordItem } from "~/types/content";

const { t } = useI18n();
const tm = useTm();

const headline = computed(() => tm("testimonials.headline") as unknown as WordItem[]);
const testimonials = computed(
  () => tm("testimonials.items") as unknown as TestimonialItem[]
);

const activeIdx = ref(0);

const current = computed(() => testimonials.value[activeIdx.value]!);

function next() {
  activeIdx.value = (activeIdx.value + 1) % testimonials.value.length;
}

function previous() {
  activeIdx.value =
    (activeIdx.value - 1 + testimonials.value.length) % testimonials.value.length;
}

function goTo(idx: number) {
  activeIdx.value = idx;
}

const tabRefs = ref<(HTMLButtonElement | null)[]>([]);

function onTabsKeydown(e: KeyboardEvent) {
  const count = testimonials.value.length;
  let nextIdx: number | null = null;
  if (e.key === "ArrowRight") nextIdx = (activeIdx.value + 1) % count;
  else if (e.key === "ArrowLeft")
    nextIdx = (activeIdx.value - 1 + count) % count;
  else if (e.key === "Home") nextIdx = 0;
  else if (e.key === "End") nextIdx = count - 1;
  if (nextIdx === null) return;
  e.preventDefault();
  goTo(nextIdx);
  tabRefs.value[nextIdx]?.focus();
}

function onCarouselKeydown(e: KeyboardEvent) {
  if (e.key === "ArrowLeft") previous();
  else if (e.key === "ArrowRight") next();
  else return;
  e.preventDefault();
}
</script>

<template>
  <section
    id="testimonials"
    class="relative overflow-hidden py-24 sm:py-32"
    :aria-label="t('testimonials.label')"
  >
    <div
      class="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      <div
        class="absolute -right-1/3 bottom-0 h-[600px] w-[600px] rounded-full"
        style="background: radial-gradient(circle, rgba(201,242,78,0.035), transparent 60%)"
      />
    </div>

    <div class="container-site relative z-10">
      <SectionHeading
        index="04"
        :label="t('testimonials.label')"
        :headline="headline"
        align="center"
      />

      <div class="mx-auto max-w-3xl" data-reveal>
        <div
          class="card-surface-strong relative p-8 sm:p-12"
          role="region"
          aria-roledescription="carousel"
          :aria-label="t('testimonials.label')"
          tabindex="0"
          @keydown="onCarouselKeydown"
        >
          <!-- Big quote mark -->
          <span
            class="pointer-events-none absolute right-8 top-6 font-display text-7xl leading-none text-acid/10"
            aria-hidden="true"
          >"</span>

          <!-- Quote -->
          <div aria-live="polite">
            <Transition
              name="quote"
              mode="out-in"
            >
              <div :key="activeIdx">
                <blockquote
                  class="relative text-lg font-medium leading-relaxed sm:text-2xl sm:leading-snug"
                >
                  “{{ current.quote }}”
                </blockquote>

                <div class="mt-8 flex items-center gap-4">
                  <img
                    :src="current.avatar"
                    :alt="current.author"
                    class="h-12 w-12 rounded-full border border-line object-cover"
                    loading="lazy"
                  />
                  <div>
                    <p class="font-display font-bold">{{ current.author }}</p>
                    <p class="label-mono text-faint">{{ current.role }}</p>
                  </div>
                </div>
              </div>
            </Transition>
          </div>

          <!-- Controls -->
          <div class="mt-10 flex items-center justify-center gap-4 sm:justify-start">
            <button
              class="grid h-11 w-11 place-items-center rounded-full border border-line bg-ink-2 text-muted transition-all duration-300 hover:border-acid/60 hover:text-acid"
              :aria-label="t('testimonials.prev')"
              @click="previous"
            >
              <ChevronLeft class="h-5 w-5" aria-hidden="true" />
            </button>

            <div
              class="flex gap-1"
              role="tablist"
              :aria-label="t('testimonials.label')"
              @keydown="onTabsKeydown"
            >
              <button
                v-for="(_, idx) in testimonials"
                :key="idx"
                :ref="(el) => (tabRefs[idx] = el as HTMLButtonElement | null)"
                class="grid h-8 w-8 place-items-center rounded-full transition-colors hover:bg-white/[0.05]"
                :aria-label="`${t('testimonials.goTo')} ${idx + 1}`"
                :aria-selected="idx === activeIdx"
                :tabindex="idx === activeIdx ? 0 : -1"
                role="tab"
                @click="goTo(idx)"
              >
                <span
                  class="block h-2 rounded-full transition-all duration-300"
                  :class="
                    idx === activeIdx
                      ? 'w-5 bg-acid'
                      : 'w-2 bg-line-strong group-hover:bg-muted'
                  "
                />
              </button>
            </div>

            <button
              class="grid h-11 w-11 place-items-center rounded-full border border-line bg-ink-2 text-muted transition-all duration-300 hover:border-acid/60 hover:text-acid"
              :aria-label="t('testimonials.next')"
              @click="next"
            >
              <ChevronRight class="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.quote-enter-active,
.quote-leave-active {
  transition:
    opacity 0.35s ease,
    transform 0.35s ease;
}
.quote-enter-from {
  opacity: 0;
  transform: translateY(12px);
}
.quote-leave-to {
  opacity: 0;
  transform: translateY(-12px);
}
</style>