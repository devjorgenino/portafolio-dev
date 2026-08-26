<script setup lang="ts">
import HeroSection from "~/sections/HeroSection.vue";
import AboutSection from "~/sections/AboutSection.vue";
import ProjectsSection from "~/sections/ProjectsSection.vue";
import ExperienceSection from "~/sections/ExperienceSection.vue";
import TestimonialsSection from "~/sections/TestimonialsSection.vue";
import ContactSection from "~/sections/ContactSection.vue";
import { useI18n } from "vue-i18n";

const { t } = useI18n();

useHead({
  title: computed(() => t("meta.title") as string),
  meta: [
    { name: "description", content: computed(() => t("hero.description") as string) },
    { property: "og:image", content: "/og-image.png" },
  ],
});
</script>

<template>
  <main>
    <HeroSection />
    <AboutSection />
    <ProjectsSection />
    <ExperienceSection />
    <TestimonialsSection />
    <ContactSection />
  </main>
</template>