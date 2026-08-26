<script setup lang="ts">
import HeroSection from "~/sections/HeroSection.vue";
import AboutSection from "~/sections/AboutSection.vue";
import ProjectsSection from "~/sections/ProjectsSection.vue";
import ExperienceSection from "~/sections/ExperienceSection.vue";
import TestimonialsSection from "~/sections/TestimonialsSection.vue";
import ContactSection from "~/sections/ContactSection.vue";
import { nextTick, onMounted } from "vue";
import { useI18n } from "vue-i18n";

const { t, locale } = useI18n();
const { scanReveals } = useReveal();

const siteUrl = "https://devjorgenino.github.io";
const currentPath = computed(() => (locale.value === "es" ? "/" : "/en"));

const title = computed(() => t("meta.title") as string);
const description = computed(() => t("meta.description") as string);
const keywords = computed(() => t("meta.keywords") as string);

const jsonLd = computed(() => ({
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${siteUrl}/#person`,
  name: "Jorge Niño",
  givenName: "Jorge",
  familyName: "Niño",
  url: siteUrl,
  image: `${siteUrl}/profile.png`,
  jobTitle: "Senior Frontend Engineer",
  description: description.value,
  email: "mailto:jorgenino.dev@gmail.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Isla de Margarita",
    addressCountry: "VE",
  },
  alumniOf: [
    { "@type": "Organization", name: "Servicepad" },
    { "@type": "Organization", name: "geekHACK" },
    { "@type": "CollegeOrUniversity", name: "Universidad de Oriente" },
  ],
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
    "Software Architecture",
    "Design Systems",
    "Micro-frontends",
    "Core Web Vitals",
    "AI Integration",
    "CI/CD",
    "AWS",
    "GraphQL",
    "UI Engineering",
    "Performance Optimization",
  ],
}));

useHead({
  title,
  meta: [
    { name: "description", content: description },
    { name: "keywords", content: keywords },
    { name: "author", content: "Jorge Niño" },
    { name: "robots", content: "index, follow, max-image-preview:large" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { property: "og:url", content: `${siteUrl}${currentPath.value}` },
    { property: "og:image", content: `${siteUrl}/og-image.png` },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:site_name", content: "Jorge Niño — Frontend Engineer" },
    { property: "og:locale", content: locale.value === "es" ? "es_VE" : "en_US" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: `${siteUrl}/og-image.png` },
    { name: "twitter:creator", content: "@jorgenino" },
  ],
  link: [
    { rel: "canonical", href: `${siteUrl}${currentPath.value}` },
    { rel: "alternate", hreflang: "es", href: `${siteUrl}/` },
    { rel: "alternate", hreflang: "en", href: `${siteUrl}/en` },
    { rel: "alternate", hreflang: "x-default", href: `${siteUrl}/` },
  ],
  script: [
    { type: "application/ld+json", innerHTML: JSON.stringify(jsonLd.value) },
  ],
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
