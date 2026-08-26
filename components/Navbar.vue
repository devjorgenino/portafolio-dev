<script setup lang="ts">
import { Menu, X } from "lucide-vue-next";
import { nextTick, onMounted, onUnmounted, ref } from "vue";
import { useI18n } from "vue-i18n";

const { t, locale } = useI18n();
const tm = useTm();
const navLinks = computed(() => {
  const raw = tm("navbar.links") as unknown as { href: string; label: string }[];
  const prefix = locale.value === "es" ? "" : `/${locale.value}/`;
  return raw.map((l) => ({
    ...l,
    href: l.href.startsWith("#") ? `${prefix}${l.href}` : l.href,
  }));
});
const brandHref = computed(() =>
  locale.value === "es" ? "#top" : `/${locale.value}/#top`
);

const isMobileMenuOpen = ref(false);
const isScrolled = ref(false);
const menuButton = ref<HTMLButtonElement | null>(null);
const menuPanel = ref<HTMLElement | null>(null);

function handleScroll() {
  isScrolled.value = window.scrollY > 24;
}

function toggleMenu() {
  isMobileMenuOpen.value = !isMobileMenuOpen.value;
  if (isMobileMenuOpen.value) {
    nextTick(() =>
      menuPanel.value?.querySelector<HTMLAnchorElement>("a")?.focus()
    );
  }
}

function closeMenu() {
  isMobileMenuOpen.value = false;
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === "Escape" && isMobileMenuOpen.value) {
    closeMenu();
    menuButton.value?.focus();
  }
}

function scrollToContact() {
  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
}

onMounted(() => {
  window.addEventListener("scroll", handleScroll, { passive: true });
  window.addEventListener("keydown", onKeydown);
  handleScroll();
});

onUnmounted(() => {
  window.removeEventListener("scroll", handleScroll);
  window.removeEventListener("keydown", onKeydown);
});
</script>

<template>
  <header class="fixed inset-x-0 top-3 z-50 px-4 sm:top-5 sm:px-6">
    <nav
      class="mx-auto max-w-4xl rounded-pill border border-line bg-ink/80 backdrop-blur-xl transition-all duration-500"
      :class="isScrolled ? 'shadow-card' : ''"
      aria-label="Main"
    >
      <div class="flex items-center justify-between gap-2 py-2.5 pl-5 pr-2.5 sm:py-2">
        <!-- Brand -->
        <a
          :href="brandHref"
          class="font-display text-xl font-bold tracking-tight text-fg transition-colors hover:text-acid"
          :aria-label="t('a11y.brand')"
        >
          JN<span class="text-acid">.</span>
        </a>

        <!-- Desktop links -->
        <div class="hidden items-center gap-1 md:flex">
          <a
            v-for="(link, index) in navLinks"
            :key="index"
            :href="link.href"
            class="rounded-pill px-4 py-2 text-sm text-muted transition-colors duration-300 hover:bg-white/[0.05] hover:text-fg"
          >
            {{ link.label }}
          </a>
        </div>

        <div class="hidden items-center gap-2 md:flex">
          <LanguageSelector />
          <Button size="sm" @click="scrollToContact">
            {{ t("navbar.contactButton") }}
          </Button>
        </div>

        <!-- Mobile toggle -->
        <button
          ref="menuButton"
          class="grid h-11 w-11 place-items-center rounded-pill text-fg transition-colors hover:bg-white/[0.06] md:hidden"
          :aria-expanded="isMobileMenuOpen"
          aria-controls="mobile-menu"
          :aria-label="t('a11y.menu')"
          @click="toggleMenu"
        >
          <X v-if="isMobileMenuOpen" :size="22" />
          <Menu v-else :size="22" />
        </button>
      </div>

      <!-- Mobile menu -->
      <div
        id="mobile-menu"
        ref="menuPanel"
        v-show="isMobileMenuOpen"
        class="border-t border-line px-5 pb-5 pt-3 md:hidden"
      >
        <div class="flex flex-col gap-1">
          <a
            v-for="(link, index) in navLinks"
            :key="index"
            :href="link.href"
            class="rounded-xl px-4 py-3 font-display text-lg font-semibold text-fg transition-colors hover:bg-white/[0.05] hover:text-acid"
            @click="closeMenu"
          >
            {{ link.label }}
          </a>
        </div>
        <div class="mt-4 flex items-center justify-between gap-3">
          <LanguageSelector />
          <Button
            class="flex-1"
            @click="
              scrollToContact();
              closeMenu();
            "
          >
            {{ t("navbar.contactButton") }}
          </Button>
        </div>
      </div>
    </nav>
  </header>
</template>
