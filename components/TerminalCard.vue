<script setup lang="ts">
interface TermLine {
  delay: string;
  parts: { cls: string; text: string }[];
}

const lines: TermLine[] = [
  {
    delay: "0.2s",
    parts: [
      { cls: "t-prompt", text: "$" },
      { cls: "t-cmd", text: " whoami" },
    ],
  },
  { delay: "0.7s", parts: [{ cls: "t-out t-name", text: "Jorge Niño" }] },
  {
    delay: "1.4s",
    parts: [
      { cls: "t-prompt", text: "$" },
      { cls: "t-cmd", text: " stack" },
    ],
  },
  {
    delay: "1.9s",
    parts: [{ cls: "t-out", text: "React · Next.js · TypeScript · Vue.js · Nuxt" }],
  },
];
</script>

<template>
  <div class="relative w-full max-w-md">
    <!-- Ambient glow -->
    <div
      class="absolute -inset-6 rounded-[2rem] opacity-70 blur-3xl"
      style="
        background: radial-gradient(
          circle at 30% 20%,
          rgba(201, 242, 78, 0.16),
          transparent 55%
        ),
        radial-gradient(circle at 75% 80%, rgba(232, 176, 75, 0.13), transparent 55%);
      "
      aria-hidden="true"
    />

    <!-- Animated gradient frame -->
    <div class="terminal-frame animate-float-y relative rounded-2xl p-px">
      <div class="overflow-hidden rounded-2xl bg-ink-2/95 backdrop-blur-xl">
        <!-- Title bar -->
        <div class="flex items-center gap-2 border-b border-line px-4 py-3">
          <span class="h-3 w-3 rounded-full bg-[#ff5f57]" aria-hidden="true" />
          <span class="h-3 w-3 rounded-full bg-[#febc2e]" aria-hidden="true" />
          <span class="h-3 w-3 rounded-full bg-[#28c840]" aria-hidden="true" />
          <span class="ml-3 font-mono text-[0.65rem] tracking-wide text-faint">
            jorge@dev — ~/portfolio
          </span>
        </div>

        <!-- Terminal body -->
        <div class="min-h-[200px] px-5 py-5 font-mono text-sm leading-7">
          <div
            v-for="(line, i) in lines"
            :key="i"
            class="t-line"
            :style="{ animationDelay: line.delay }"
          >
            <span
              v-for="(part, j) in line.parts"
              :key="j"
              :class="part.cls"
              >{{ part.text }}</span
            >
          </div>
          <!-- Blinking cursor -->
          <div class="t-line" :style="{ animationDelay: '2.6s' }">
            <span class="t-prompt">$</span>
            <span class="animate-caret ml-2 text-acid">▊</span>
          </div>
        </div>

        <!-- Integrated status bar -->
        <div
          class="flex items-center justify-end gap-3 border-t border-line bg-ink/60 px-5 py-3"
        >
          <span class="relative flex h-2.5 w-2.5" aria-hidden="true">
            <span
              class="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#28c840] opacity-60"
            />
            <span class="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          </span>
          <span class="font-mono text-[0.65rem] text-faint" aria-hidden="true">
            v4.5.2 — uptime 100%
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.terminal-frame {
  background: linear-gradient(
    120deg,
    rgba(201, 242, 78, 0.65),
    rgba(232, 176, 75, 0.45) 35%,
    rgba(201, 242, 78, 0.2) 60%,
    rgba(242, 240, 234, 0.25) 100%
  );
  background-size: 300% 300%;
  animation: frame-shimmer 7s ease-in-out infinite;
  box-shadow: 0 30px 60px -20px rgba(0, 0, 0, 0.7);
}

@keyframes frame-shimmer {
  0%,
  100% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
}

.t-line {
  opacity: 0;
  transform: translateY(6px);
  filter: blur(3px);
  animation: line-in 0.45s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

@keyframes line-in {
  to {
    opacity: 1;
    transform: translateY(0);
    filter: blur(0);
  }
}

.t-prompt {
  color: var(--color-acid);
  font-weight: 600;
}

.t-cmd {
  color: var(--color-fg);
}

.t-out {
  color: var(--color-muted);
}

.t-name {
  color: var(--color-fg);
  font-weight: 600;
}

@media (prefers-reduced-motion: reduce) {
  .terminal-frame {
    animation: none;
  }
  .t-line {
    opacity: 1;
    transform: none;
    filter: none;
    animation: none;
  }
}
</style>