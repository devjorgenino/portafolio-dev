<script setup lang="ts">
import { ChevronLeft, ChevronRight, Quote } from "lucide-vue-next";
import { ref } from "vue";
import { useI18n } from "vue-i18n";

const { t } = useI18n();
const tm = useTm();
const testimonials = computed(
  () =>
    tm("testimonials.items") as unknown as {
      quote: string;
      avatar: string;
      author: string;
      role: string;
    }[]
);

const activeIdx = ref(0);

const currentTestimonial = computed(
  () => testimonials.value[activeIdx.value]!
);

function next() {
  activeIdx.value = (activeIdx.value + 1) % testimonials.value.length;
}

function previous() {
  activeIdx.value =
    (activeIdx.value - 1 + testimonials.value.length) %
    testimonials.value.length;
}
</script>

<template>
  <section id="testimonials" class="py-32 relative overflow-hidden">
    <div
      class="absolute top-1/2 left-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"
    />
    <div class="container mx-auto px-6 relative z-10">
      <!-- Section Header -->
      <div class="text-center max-w-3xl mx-auto mb-16">
        <span
          class="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in"
        >
          {{ t("testimonials.title") }}
        </span>
        <h2
          class="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground"
        >
          {{ t("testimonials.headline.0") }}
          <span class="font-serif italic font-normal text-white">
            {{ t("testimonials.headline.1") }}
          </span>
        </h2>
      </div>

      <!-- Testimonial Carousel -->
      <div class="max-w-4xl mx-auto">
        <div class="relative">
          <!-- Main Testimonial -->
          <div
            class="glass p-8 rounded-3xl md:p-12 glow-border animate-fade-in animation-delay-200"
          >
            <div
              class="absolute -top-4 left-8 w-12 h-12 rounded-full bg-primary flex items-center justify-center"
            >
              <Quote class="w-6 h-6 text-primary-foreground" />
            </div>

            <blockquote
              class="text-xl md:text-2xl font-medium leading-relaxed mb-8 pt-4"
            >
              "{{ currentTestimonial.quote }}"
            </blockquote>

            <div class="flex items-center gap-4">
              <img
                :src="currentTestimonial.avatar"
                :alt="currentTestimonial.author"
                class="w-14 h-14 rounded-full object-cover ring-2 ring-primary/20"
              />
              <div>
                <div class="font-semibold">
                  {{ currentTestimonial.author }}
                </div>
                <div class="text-sm text-muted-foreground">
                  {{ currentTestimonial.role }}
                </div>
              </div>
            </div>
          </div>

          <!-- Testimonials Navigation -->
          <div class="flex items-center justify-center gap-4 mt-8">
            <button
              class="p-3 rounded-full glass hover:bg-primary/10 hover:text-primary transition-all"
              @click="previous"
            >
              <ChevronLeft />
            </button>

            <div class="flex gap-2">
              <button
                v-for="(_, idx) in testimonials"
                :key="idx"
                @click="activeIdx = idx"
                :class="[
                  'rounded-full transition-all duration-300',
                  idx === activeIdx
                    ? 'w-8 bg-primary h-2'
                    : 'w-2 h-2 bg-muted-foreground/30 hover:bg-muted-foreground/50',
                ]"
              />
            </div>

            <button
              class="p-3 rounded-full glass hover:bg-primary/10 hover:text-primary transition-all"
              @click="next"
            >
              <ChevronRight />
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>