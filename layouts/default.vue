<script setup lang="ts">
import { onMounted } from "vue";
import { useI18n } from "vue-i18n";

const { t } = useI18n();
const { scanReveals } = useReveal();

onMounted(() => {
  // observe [data-reveal] elements once the page has mounted
  scanReveals();
});
</script>

<template>
  <div id="top" class="relative min-h-screen overflow-x-clip bg-ink text-fg">
    <a href="#main-content" class="skip-link">{{ t("a11y.skipLink") }}</a>

    <!-- Atmosphere layers -->
    <div class="grain-overlay" aria-hidden="true" />
    <CursorGlow />
    <ScrollProgress />

    <Navbar />

    <main id="main-content" class="relative z-[2]">
      <slot />
    </main>

    <Footer />
  </div>
</template>
