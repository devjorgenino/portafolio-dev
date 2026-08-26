<script setup lang="ts">
import { Code2, Lightbulb, Rocket, Users } from "lucide-vue-next";
import { useI18n } from "vue-i18n";

const { t } = useI18n();
const tm = useTm();
const highlights = computed(
  () =>
    tm("about.highlights") as unknown as {
      title: string;
      description: string;
    }[]
);
const paragraphs = computed(
  () => tm("about.paragraphs") as unknown as string[]
);
</script>

<template>
  <section id="about" class="py-32 relative overflow-hidden">
    <div class="container mx-auto px-6 relative z-10">
      <div class="grid lg:grid-cols-2 gap-16 items-center">
        <!-- Left Column -->
        <div class="space-y-8">
          <div class="animate-fade-in">
            <span
              class="text-secondary-foreground text-sm font-medium tracking-wider uppercase"
            >
              {{ t("about.title") }}
            </span>
          </div>

          <h2
            class="text-4xl md:text-5xl font-bold leading-tight animate-fade-in animation-delay-100 text-secondary-foreground"
          >
            {{ t("about.headline.0") }}
            <span class="font-serif italic font-normal text-white">
              {{ t("about.headline.1") }}
            </span>
          </h2>

          <div
            class="space-y-4 text-muted-foreground animate-fade-in animation-delay-200"
          >
            <p v-for="(paragraph, idx) in paragraphs" :key="idx">
              {{ paragraph }}
            </p>
          </div>

          <div class="glass rounded-2xl p-6 glow-border animate-fade-in animation-delay-300">
            <p class="text-lg font-medium italic text-foreground">
              "{{ t("about.mission") }}"
            </p>
          </div>
        </div>

        <!-- Right Column - Highlights -->
        <div class="grid sm:grid-cols-2 gap-6">
          <div
            v-for="(item, idx) in highlights"
            :key="idx"
            class="glass p-6 rounded-2xl animate-fade-in"
            :style="{ animationDelay: `${(idx + 1) * 100}ms` }"
          >
            <div
              class="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 hover:bg-primary/20"
            >
              <Code2 v-if="idx === 0" class="w-6 h-6 text-primary" />
              <Rocket v-else-if="idx === 1" class="w-6 h-6 text-primary" />
              <Users v-else-if="idx === 2" class="w-6 h-6 text-primary" />
              <Lightbulb v-else-if="idx === 3" class="w-6 h-6 text-primary" />
            </div>
            <h3 class="text-lg font-semibold mb-2">{{ item.title }}</h3>
            <p class="text-sm text-muted-foreground">{{ item.description }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>