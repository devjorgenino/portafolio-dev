<script setup lang="ts">
import { Github, Heart, Linkedin, Twitter } from "lucide-vue-next";
import type { Component } from "vue";
import { useI18n } from "vue-i18n";

const { t } = useI18n();
const tm = useTm();
const currentYear = new Date().getFullYear();
const footerLinks = computed(
  () => tm("footer.links") as unknown as { href: string; label: string }[]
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
</script>

<template>
  <footer class="py-12 border-t border-border">
    <div class="container mx-auto px-6">
      <div
        class="flex flex-col md:flex-row items-center justify-between gap-8"
      >
        <!-- Logo & Copyright -->
        <div class="text-center md:text-left">
          <a href="#" class="text-xl font-bold tracking-tight">
            JN<span class="text-primary">.</span>
          </a>
          <p class="text-sm text-muted-foreground mt-2">
            {{ t("footer.copyright").replace("{year}", String(currentYear)) }}
          </p>
        </div>

        <!-- Links -->
        <nav class="flex flex-wrap justify-center gap-6">
          <a
            v-for="link in footerLinks"
            :key="link.href"
            :href="link.href"
            class="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            {{ link.label }}
          </a>
        </nav>

        <!-- Social Links -->
        <div class="flex items-center gap-4">
          <a
            v-for="social in socialLinks"
            :key="social.label"
            :href="social.href"
            :aria-label="social.label"
            class="p-2 rounded-full glass hover:bg-primary/10 hover:text-primary transition-all"
          >
            <component :is="socialIcons[social.icon]" class="w-5 h-5" />
          </a>
        </div>

        <!-- Heart decoration (kept for parity with original layout) -->
        <span class="hidden">
          <Heart class="w-5 h-5" />
        </span>
      </div>
    </div>
  </footer>
</template>