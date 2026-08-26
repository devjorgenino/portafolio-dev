<script setup lang="ts">
import { Check, Languages } from "lucide-vue-next";
import { nextTick, onMounted, onUnmounted, ref } from "vue";
import { useI18n } from "vue-i18n";

const { locale, t, setLocale } = useI18n();
const isOpen = ref(false);
const rootEl = ref<HTMLElement | null>(null);
const triggerEl = ref<HTMLButtonElement | null>(null);
const optionEls = ref<(HTMLButtonElement | null)[]>([]);
const activeOption = ref(0);

const options = computed(() => [
  { code: "es" as const, label: t("language.spanish") as string },
  { code: "en" as const, label: t("language.english") as string },
]);

function handleLanguageChange(lang: "es" | "en") {
  setLocale(lang);
  isOpen.value = false;
  activeOption.value = options.value.findIndex((o) => o.code === lang);
}

function openAndFocus() {
  activeOption.value = Math.max(
    0,
    options.value.findIndex((o) => o.code === locale.value)
  );
  isOpen.value = true;
  nextTick(() => optionEls.value[activeOption.value]?.focus());
}

function closeAndRestoreFocus() {
  isOpen.value = false;
  triggerEl.value?.focus();
}

function onTriggerKeydown(e: KeyboardEvent) {
  if (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    openAndFocus();
  }
}

function onListboxKeydown(e: KeyboardEvent) {
  const count = options.value.length;
  let next: number | null = null;
  if (e.key === "ArrowDown") next = (activeOption.value + 1) % count;
  else if (e.key === "ArrowUp")
    next = (activeOption.value - 1 + count) % count;
  else if (e.key === "Home") next = 0;
  else if (e.key === "End") next = count - 1;
  else if (e.key === "Escape") {
    e.preventDefault();
    closeAndRestoreFocus();
    return;
  } else if (e.key === "Tab") {
    // Let Tab move out of the listbox naturally and close it
    nextTick(() => {
      isOpen.value = false;
    });
    return;
  }
  if (next === null) return;
  e.preventDefault();
  activeOption.value = next;
  optionEls.value[next]?.focus();
}

function onDocClick(e: MouseEvent) {
  if (rootEl.value && !rootEl.value.contains(e.target as Node)) {
    isOpen.value = false;
  }
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === "Escape" && isOpen.value) {
    closeAndRestoreFocus();
  }
}

onMounted(() => {
  document.addEventListener("click", onDocClick);
  document.addEventListener("keydown", onKeydown);
});

onUnmounted(() => {
  document.removeEventListener("click", onDocClick);
  document.removeEventListener("keydown", onKeydown);
});
</script>

<template>
  <div ref="rootEl" class="relative">
    <button
      ref="triggerEl"
      class="flex h-11 items-center gap-2 rounded-pill border border-line bg-white/[0.02] px-4 text-muted transition-all duration-300 hover:border-acid/60 hover:text-acid"
      :aria-expanded="isOpen"
      aria-haspopup="listbox"
      :aria-label="t('language.label')"
      @click="isOpen = !isOpen"
      @keydown="onTriggerKeydown"
    >
      <Languages class="h-4 w-4" aria-hidden="true" />
      <span class="label-mono">{{ locale.toUpperCase() }}</span>
    </button>

    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 -translate-y-1"
      leave-active-class="transition duration-150 ease-in"
      leave-to-class="opacity-0 -translate-y-1"
    >
      <div
        v-if="isOpen"
        role="listbox"
        :aria-label="t('language.label')"
        class="absolute right-0 top-full z-50 mt-2 w-40 overflow-hidden rounded-2xl border border-line bg-card-2 p-1.5 shadow-card"
        @keydown="onListboxKeydown"
      >
        <button
          v-for="(opt, idx) in options"
          :key="opt.code"
          :ref="(el) => (optionEls[idx] = el as HTMLButtonElement | null)"
          role="option"
          :aria-selected="locale === opt.code"
          :tabindex="activeOption === idx ? 0 : -1"
          class="flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm transition-colors focus:bg-white/[0.06] focus:outline-none"
          :class="locale === opt.code ? 'text-acid' : 'text-fg'"
          @click="handleLanguageChange(opt.code)"
        >
          {{ opt.label }}
          <Check v-if="locale === opt.code" class="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </Transition>
  </div>
</template>
