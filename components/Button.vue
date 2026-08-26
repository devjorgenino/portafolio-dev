<script setup lang="ts">
withDefaults(
  defineProps<{
    size?: "sm" | "default" | "lg";
    disabled?: boolean;
  }>(),
  { size: "default" }
);

const sizeClasses: Record<string, string> = {
  sm: "px-4 py-2 text-sm",
  default: "px-6 py-3 text-base",
  lg: "px-8 py-4 text-lg",
};
</script>

<template>
  <button
    :class="[
      'relative overflow-hidden rounded-full font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-primary bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/25',
      sizeClasses[size],
    ]"
    :disabled="disabled"
  >
    <span class="relative flex items-center justify-center gap-2">
      <slot />
    </span>
  </button>
</template>