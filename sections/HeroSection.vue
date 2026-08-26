<script setup lang="ts">
import {
  ArrowRight,
  ChevronDown,
  Github,
  Linkedin,
  Twitter,
  Download,
} from "lucide-vue-next";
import { useI18n } from "vue-i18n";

const { t, locale } = useI18n();
const tm = useTm();
const skills = computed(() => tm("hero.skills") as unknown as string[]);

const socialLinks = [
  { icon: Github, href: "https://github.com/devjorgenino" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/jorgeninor21/" },
  { icon: Twitter, href: "#" },
];

// Generate 30 random dots (evaluated once at mount)
const dots = Array.from({ length: 30 }, (_, i) => ({
  id: i,
  left: `${Math.random() * 100}%`,
  top: `${Math.random() * 100}%`,
  duration: `${15 + Math.random() * 20}s`,
  delay: `${Math.random() * 5}s`,
}));

function scrollToContact() {
  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
}
</script>

<template>
  <section class="relative min-h-screen flex items-center overflow-hidden">
    <!-- Bg -->
    <div class="absolute inset-0">
      <img
        src="/hero-bg.jpg"
        alt="Hero image"
        class="w-full h-full object-cover opacity-40"
      />
      <div
        class="absolute inset-0 bg-gradient-to-b from-background/20 via-background/80 to-background"
      />
    </div>

    <!-- Green Dots -->
    <div class="absolute inset-0 overflow-hidden pointer-events-none">
      <div
        v-for="dot in dots"
        :key="dot.id"
        class="absolute w-1.5 h-1.5 rounded-full opacity-60"
        :style="{
          backgroundColor: '#20B2A6',
          left: dot.left,
          top: dot.top,
          animation: `slow-drift ${dot.duration} ease-in-out infinite`,
          animationDelay: dot.delay,
        }"
      />
    </div>

    <!-- Content -->
    <div class="container mx-auto px-6 pt-32 pb-20 relative z-10">
      <div class="grid lg:grid-cols-2 gap-12 items-center">
        <!-- Left Column - Text Content -->
        <div class="space-y-8">
          <div class="animate-fade-in">
            <span
              class="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-primary"
            >
              <span class="w-2 h-2 bg-primary rounded-full animate-pulse" />
              {{ t("hero.badge") }}
            </span>
          </div>

          <!-- Headline -->
          <div class="space-y-4">
            <h1
              class="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight animate-fade-in animation-delay-100"
            >
              {{ t("hero.title.0") }}
              <span class="text-primary glow-text">{{ t("hero.title.1") }}</span>
              <br />
              {{ t("hero.title.2") }}
              <br />
              <span class="font-serif italic font-normal text-white">
                {{ t("hero.title.3") }}
              </span>
            </h1>
            <p
              class="text-lg text-muted-foreground max-w-lg animate-fade-in animation-delay-200"
            >
              {{ t("hero.description") }}
            </p>
          </div>

          <!-- CTAs -->
          <div class="flex flex-wrap gap-4 animate-fade-in animation-delay-300">
            <Button size="lg" @click="scrollToContact">
              {{ t("hero.contactButton") }}
              <ArrowRight class="w-5 h-5" />
            </Button>
            <a
              :href="locale === 'es' ? '/cv-jorgenino.pdf' : '/jorgenino-cv.pdf'"
              download
              class="inline-flex"
            >
              <AnimatedBorderButton>
                <Download class="w-5 h-5" />
                {{ t("hero.downloadCV") }}
              </AnimatedBorderButton>
            </a>
          </div>

          <!-- Social Links -->
          <div class="flex items-center gap-4 animate-fade-in animation-delay-400">
            <span class="text-sm text-muted-foreground">
              {{ t("hero.followMe") }}
            </span>
            <a
              v-for="(social, idx) in socialLinks"
              :key="idx"
              :href="social.href"
              class="p-2 rounded-full glass hover:bg-primary/10 hover:text-primary transition-all duration-300"
            >
              <component :is="social.icon" class="w-5 h-5" />
            </a>
          </div>
        </div>

        <!-- Right Column - Profile Image -->
        <div class="relative animate-fade-in animation-delay-300">
          <div class="relative max-w-md mx-auto">
            <div
              class="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/30 via-transparent to-primary/10 blur-2xl animate-pulse"
            />
            <div class="relative glass rounded-3xl p-2 glow-border">
              <img
                src="/profile.png"
                alt="Jorge Niño"
                class="w-full aspect-[4/5] object-cover rounded-2xl"
              />

              <!-- Floating Badge -->
              <div
                class="absolute -bottom-4 -right-4 glass rounded-xl px-4 py-3 animate-float"
              >
                <div class="flex items-center gap-3">
                  <div class="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                  <span class="text-sm font-medium">
                    {{ t("hero.availableForWork") }}
                  </span>
                </div>
              </div>

              <!-- Stats Badge -->
              <div
                class="absolute -top-4 -left-4 glass rounded-xl px-4 py-3 animate-float animation-delay-500"
              >
                <div class="text-2xl font-bold text-primary">6+</div>
                <div class="text-xs text-muted-foreground">
                  {{ t("hero.yearsExperience") }}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Skills Section -->
      <div class="mt-20 animate-fade-in animation-delay-600">
        <p class="text-sm text-muted-foreground mb-6 text-center">
          {{ t("hero.technologiesTitle") }}
        </p>
        <div class="relative overflow-hidden">
          <div
            class="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10"
          />
          <div
            class="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10"
          />
          <div class="flex animate-marquee">
            <div
              v-for="(skill, idx) in [...skills, ...skills]"
              :key="idx"
              class="flex-shrink-0 px-8 py-4"
            >
              <span
                class="text-xl font-semibold text-muted-foreground/50 hover:text-muted-foreground transition-colors"
              >
                {{ skill }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div
      class="absolute bottom-8 left-1/2 -translate-x-1/2 animate-fade-in animation-delay-800"
    >
      <a
        href="#about"
        class="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors group"
      >
        <span class="text-xs uppercase tracking-wider">
          {{ t("hero.scroll") }}
        </span>
        <ChevronDown class="w-6 h-6 animate-bounce" />
      </a>
    </div>
  </section>
</template>