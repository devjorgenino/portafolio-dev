<script setup lang="ts">
import { Menu, X } from "lucide-vue-next";
import { onMounted, onUnmounted, ref } from "vue";
import { useI18n } from "vue-i18n";

const { t } = useI18n();
const tm = useTm();
const navLinks = computed(
  () => tm("navbar.links") as unknown as { href: string; label: string }[]
);

const isMobileMenuOpen = ref(false);
const isScrolled = ref(false);

function handleScroll() {
  isScrolled.value = window.scrollY > 50;
}

function scrollToContact() {
  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
}

onMounted(() => window.addEventListener("scroll", handleScroll));
onUnmounted(() => window.removeEventListener("scroll", handleScroll));
</script>

<template>
  <header
    :class="[
      'fixed top-0 left-0 right-0 transition-all duration-500 z-50',
      isScrolled ? 'glass-strong py-3' : 'bg-transparent py-5',
    ]"
  >
    <nav class="container mx-auto px-6 flex items-center justify-between">
      <a href="#" class="text-xl font-bold tracking-tight hover:text-primary">
        JN<span class="text-primary">.</span>
      </a>

      <!-- Desktop Nav -->
      <nav class="hidden md:flex items-center gap-8">
        <a
          v-for="(link, index) in navLinks"
          :key="index"
          :href="link.href"
          class="text-muted-foreground hover:text-foreground transition-colors"
        >
          {{ link.label }}
        </a>
      </nav>

      <!-- CTA Button -->
      <div class="hidden md:flex items-center gap-3">
        <LanguageSelector />
        <Button size="sm" @click="scrollToContact">
          {{ t("navbar.contactButton") }}
        </Button>
      </div>

      <!-- Mobile Menu Button -->
      <button
        class="md:hidden p-2 text-foreground cursor-pointer"
        @click="isMobileMenuOpen = !isMobileMenuOpen"
      >
        <X v-if="isMobileMenuOpen" :size="24" />
        <Menu v-else :size="24" />
      </button>
    </nav>

    <!-- Mobile Menu -->
    <div v-if="isMobileMenuOpen" class="md:hidden glass-strong animate-fade-in">
      <div class="container mx-auto px-6 py-6 flex flex-col gap-4">
        <a
          v-for="(link, index) in navLinks"
          :key="index"
          :href="link.href"
          @click="isMobileMenuOpen = false"
          class="text-lg text-muted-foreground hover:text-foreground py-2"
        >
          {{ link.label }}
        </a>

        <div class="flex items-center justify-between pt-2">
          <LanguageSelector class="ml-4" />
          <Button
            class="ml-3"
            @click="
              scrollToContact();
              isMobileMenuOpen = false;
            "
          >
            {{ t("navbar.contactButton") }}
          </Button>
        </div>
      </div>
    </div>
  </header>
</template>