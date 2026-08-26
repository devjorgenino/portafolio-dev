<script setup lang="ts">
import { Languages } from "lucide-vue-next";
import { ref } from "vue";
import { useI18n } from "vue-i18n";

const { locale, t, setLocale } = useI18n();
const isOpen = ref(false);

function handleLanguageChange(lang: "es" | "en") {
  setLocale(lang);
  isOpen.value = false;
}
</script>

<template>
  <div class="relative group">
    <button
      class="flex items-center gap-2 p-2 rounded-full glass hover:bg-primary/10 hover:text-primary transition-all duration-300"
      @click="isOpen = !isOpen"
      aria-label="Select language"
    >
      <Languages class="w-4 h-4" />
      <span class="text-xs font-medium uppercase">{{ locale }}</span>
    </button>

    <!-- Mobile Dropdown -->
    <div
      v-if="isOpen"
      class="md:hidden absolute top-full left-1/2 transform -translate-x-1/2 mt-2 glass rounded-xl p-2 min-w-[100px] border border-primary/20 z-50"
    >
      <button
        @click="handleLanguageChange('es')"
        :class="[
          'w-full text-left px-3 py-2 rounded-lg text-sm transition-colors',
          locale === 'es'
            ? 'bg-primary/20 text-primary'
            : 'hover:bg-surface hover:text-foreground',
        ]"
      >
        {{ t("language.spanish") }}
      </button>
      <button
        @click="handleLanguageChange('en')"
        :class="[
          'w-full text-left px-3 py-2 rounded-lg text-sm transition-colors',
          locale === 'en'
            ? 'bg-primary/20 text-primary'
            : 'hover:bg-surface hover:text-foreground',
        ]"
      >
        {{ t("language.english") }}
      </button>
    </div>

    <!-- Desktop Dropdown -->
    <div
      class="hidden md:block absolute top-full left-1/2 transform -translate-x-1/2 mt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50"
    >
      <div class="glass rounded-xl p-2 min-w-[120px] border border-primary/20">
        <button
          @click="handleLanguageChange('es')"
          :class="[
            'w-full text-left px-3 py-2 rounded-lg text-sm transition-colors',
            locale === 'es'
              ? 'bg-primary/20 text-primary'
              : 'hover:bg-surface hover:text-foreground',
          ]"
        >
          {{ t("language.spanish") }}
        </button>
        <button
          @click="handleLanguageChange('en')"
          :class="[
            'w-full text-left px-3 py-2 rounded-lg text-sm transition-colors',
            locale === 'en'
              ? 'bg-primary/20 text-primary'
              : 'hover:bg-surface hover:text-foreground',
          ]"
        >
          {{ t("language.english") }}
        </button>
      </div>
    </div>
  </div>
</template>