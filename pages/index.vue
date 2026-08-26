<script setup lang="ts">
import HeroSection from "~/sections/HeroSection.vue";
import AboutSection from "~/sections/AboutSection.vue";
import ProjectsSection from "~/sections/ProjectsSection.vue";
import ExperienceSection from "~/sections/ExperienceSection.vue";
import TestimonialsSection from "~/sections/TestimonialsSection.vue";
import ContactSection from "~/sections/ContactSection.vue";
import { nextTick, onMounted } from "vue";
import { useI18n } from "vue-i18n";

const { t } = useI18n();
const { scanReveals } = useReveal();

const title = computed(() => t("meta.title") as string);
const description = computed(() => t("meta.description") as string);

const jsonLd = computed(() => ({
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Jorge Niño",
  url: "https://devjorgenino.github.io",
  image: "/profile.png",
  jobTitle: "Frontend Engineer",
  worksFor: { "@type": "Organization", name: "Servicepad" },
  sameAs: [
    "https://github.com/devjorgenino",
    "https://www.linkedin.com/in/jorgeninor21/",
  ],
  knowsAbout: [
    "React",
    "Next.js",
    "TypeScript",
    "Vue.js",
    "Nuxt",
    "Node.js",
    "UI Engineering",
    "Design Systems",
  ],
}));

useHead({
  title,
  meta: [
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { property: "og:image", content: "/og-image.png" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
  ],
  script: [{ type: "application/ld+json", innerHTML: JSON.stringify(jsonLd.value) }],
});

onMounted(() => {
  // re-scan in case layout's scan ran before the page finished rendering
  nextTick(() => scanReveals());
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
