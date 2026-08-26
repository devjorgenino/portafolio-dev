<script setup lang="ts">
withDefaults(
  defineProps<{
    size?: "sm" | "default" | "lg";
    variant?: "primary" | "outline" | "ghost";
    disabled?: boolean;
  }>(),
  { size: "default", variant: "primary" }
);

const sizeClasses: Record<string, string> = {
  sm: "px-4 py-2 text-sm gap-2",
  default: "px-6 py-3 text-sm gap-2",
  lg: "px-7 py-3.5 text-base gap-2.5",
};

const variantClasses: Record<string, string> = {
  primary:
    "bg-acid text-ink font-semibold shadow-acid hover:brightness-105 hover:-translate-y-0.5 active:translate-y-0",
  outline:
    "border border-line-strong bg-white/[0.02] text-fg hover:border-acid/60 hover:text-acid hover:bg-white/[0.04]",
  ghost: "text-muted hover:bg-white/[0.05] hover:text-fg",
};
</script>

<template>
  <button
    :class="[
      'relative inline-flex items-center justify-center rounded-pill font-medium transition-all duration-300 disabled:pointer-events-none disabled:opacity-50',
      sizeClasses[size],
      variantClasses[variant],
    ]"
    :disabled="disabled"
  >
    <slot />
  </button>
</template>
