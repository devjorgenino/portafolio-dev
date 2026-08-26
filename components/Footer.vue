<script setup lang="ts">
import { Github, Linkedin, Twitter } from "lucide-vue-next";
import type { Component } from "vue";
import { useI18n } from "vue-i18n";

const { t, locale } = useI18n();
const tm = useTm();
const currentYear = new Date().getFullYear();

const footerLinks = computed(() => {
  const raw = tm("footer.links") as unknown as { href: string; label: string }[];
  const prefix = locale.value === "es" ? "" : `/${locale.value}/`;
  return raw.map((l) => ({
    ...l,
    href: l.href.startsWith("#") ? `${prefix}${l.href}` : l.href,
  }));
});
const brandHref = computed(() =>
  locale.value === "es" ? "#top" : `/${locale.value}/#top`
);

const socialLinks = computed(
  () =>
    tm("footer.social") as unknown as {
      icon: string;
      href: string;
      label: string;
    }[]
);

const socialIcons: Record<string, Component> = {
  Github,
  Linkedin,
  Twitter,
};

function backToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}
</script>

<template>
  <footer class="relative z-[2] border-t border-line">
    <div class="container-site pb-10 pt-16 sm:pt-20">
      <!-- Big editorial wordmark -->
      <div class="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
        <div data-reveal>
          <p class="label-mono mb-4 flex items-center gap-3 text-faint">
            <span class="text-acid">//</span>
            {{ t("footer.tagline") }}
          </p>
          <a
            :href="brandHref"
            class="font-display text-5xl font-bold tracking-tight text-fg transition-colors hover:text-acid sm:text-7xl"
            :aria-label="t('a11y.brand')"
          >
            JN<span class="text-acid">.</span>
          </a>
        </div>

        <!-- Links + socials -->
        <div class="flex flex-col gap-8 sm:flex-row sm:items-center sm:gap-12" data-reveal>
          <nav :aria-label="t('a11y.footerNav')">
            <ul class="flex flex-wrap gap-x-7 gap-y-3">
              <li v-for="link in footerLinks" :key="link.href">
                <a
                  :href="link.href"
                  class="text-sm text-muted transition-colors hover:text-acid"
                >
                  {{ link.label }}
                </a>
              </li>
            </ul>
          </nav>

          <div class="flex items-center gap-3">
            <a
              v-for="social in socialLinks"
              :key="social.label"
              :href="social.href"
              target="_blank"
              rel="noopener noreferrer"
              :aria-label="social.label"
              class="grid h-11 w-11 place-items-center rounded-full border border-line bg-card text-muted transition-all duration-300 hover:border-acid/60 hover:text-acid"
            >
              <component :is="socialIcons[social.icon]" class="h-[18px] w-[18px]" />
            </a>
          </div>
        </div>
      </div>

      <!-- Bottom row -->
      <div
        class="mt-14 flex flex-col items-center justify-between gap-5 border-t border-line pt-6 sm:flex-row"
      >
        <p class="label-mono text-faint">
          {{ t("footer.copyright").replace("{year}", String(currentYear)) }}
        </p>
        <p class="label-mono text-faint">
          {{ t("footer.madeWith") }}
          <span class="text-amber" aria-hidden="true">♥</span>
        </p>
        <button
          class="label-mono flex items-center gap-2 rounded-pill border border-line px-4 py-2 text-muted transition-all duration-300 hover:border-acid/60 hover:text-acid"
          @click="backToTop"
        >
          <span aria-hidden="true">↑</span>
          {{ t("footer.backToTop") }}
        </button>
      </div>
    </div>
  </footer>
</template>
