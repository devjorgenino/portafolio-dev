<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import { useI18n } from "vue-i18n";

const { t } = useI18n();

interface Token {
  text: string;
  cls: string;
}
interface CodeLine {
  tokens: Token[];
  revealKey: string;
}

const lines: CodeLine[] = [
  {
    tokens: [
      { text: "// ", cls: "t-com" },
      { text: "jorge.config.ts", cls: "t-com" },
    ],
    revealKey: "file",
  },
  {
    tokens: [
      { text: "export ", cls: "t-kw" },
      { text: "const ", cls: "t-kw" },
      { text: "jorge", cls: "t-var" },
      { text: " = {", cls: "t-punc" },
    ],
    revealKey: "intro",
  },
  {
    tokens: [
      { text: "  name", cls: "t-prop" },
      { text: ": ", cls: "t-punc" },
      { text: '"Jorge Niño"', cls: "t-str" },
      { text: ",", cls: "t-punc" },
    ],
    revealKey: "name",
  },
  {
    tokens: [
      { text: "  role", cls: "t-prop" },
      { text: ": ", cls: "t-punc" },
      { text: '"Frontend Engineer"', cls: "t-str" },
      { text: ",", cls: "t-punc" },
    ],
    revealKey: "role",
  },
  {
    tokens: [
      { text: "  stack", cls: "t-prop" },
      { text: ": [", cls: "t-punc" },
    ],
    revealKey: "stack",
  },
  {
    tokens: [
      { text: '    "React"', cls: "t-str" },
      { text: ",", cls: "t-punc" },
    ],
    revealKey: "stack",
  },
  {
    tokens: [
      { text: '    "Next.js"', cls: "t-str" },
      { text: ",", cls: "t-punc" },
    ],
    revealKey: "stack",
  },
  {
    tokens: [
      { text: '    "TypeScript"', cls: "t-str" },
    ],
    revealKey: "stack",
  },
  {
    tokens: [
      { text: "  ]", cls: "t-punc" },
      { text: ",", cls: "t-punc" },
    ],
    revealKey: "stack",
  },
  {
    tokens: [
      { text: "  openToWork", cls: "t-prop" },
      { text: ": ", cls: "t-punc" },
      { text: "true", cls: "t-bool" },
      { text: ",", cls: "t-punc" },
    ],
    revealKey: "openToWork",
  },
  {
    tokens: [
      { text: "  yearsExperience", cls: "t-prop" },
      { text: ": ", cls: "t-punc" },
      { text: "6", cls: "t-num" },
      { text: ",", cls: "t-punc" },
    ],
    revealKey: "years",
  },
  {
    tokens: [
      { text: "  passion", cls: "t-prop" },
      { text: ": ", cls: "t-punc" },
      { text: '"Pixel-perfect UIs"', cls: "t-str" },
    ],
    revealKey: "passion",
  },
  {
    tokens: [{ text: "};", cls: "t-punc" }],
    revealKey: "end",
  },
];

/* ── Typing engine ── */
const shown = ref<number[]>(lines.map(() => 0));
const typingLine = ref(-1);
const isDone = ref(false);
const activeLine = ref<number | null>(null);

let timer: ReturnType<typeof setTimeout> | null = null;
let cancelled = false;
let reduced = false;

function totalChars(line: CodeLine): number {
  return line.tokens.reduce((acc, tk) => acc + tk.text.length, 0);
}

function schedule(fn: () => void, ms: number) {
  timer = setTimeout(fn, ms);
}

function typeNext() {
  if (cancelled) return;
  for (let i = 0; i < lines.length; i++) {
    const max = totalChars(lines[i]!);
    if (shown.value[i]! < max) {
      typingLine.value = i;
      shown.value[i]! += 1;
      schedule(typeNext, 24 + Math.random() * 42);
      return;
    }
  }
  typingLine.value = -1;
  isDone.value = true;
  schedule(eraseAll, 6500);
}

function eraseAll() {
  if (cancelled) return;
  for (let i = lines.length - 1; i >= 0; i--) {
    if (shown.value[i]! > 0) {
      shown.value[i]! -= 1;
      typingLine.value = i;
      schedule(eraseAll, 10);
      return;
    }
  }
  typingLine.value = -1;
  isDone.value = false;
  schedule(typeNext, 1000);
}

function rendered(line: CodeLine, count: number): { text: string; cls: string }[] {
  let remaining = count;
  const out: { text: string; cls: string }[] = [];
  for (const tk of line.tokens) {
    if (remaining <= 0) break;
    const take = Math.min(remaining, tk.text.length);
    out.push({ text: tk.text.slice(0, take), cls: tk.cls });
    remaining -= take;
  }
  return out;
}

const cursorLine = computed(() => (typingLine.value >= 0 ? typingLine.value : lines.length - 1));
const statusLine = computed(() => (activeLine.value !== null ? activeLine.value + 1 : lines.length));
const statusCol = computed(() => {
  const idx = activeLine.value !== null ? activeLine.value : lines.length - 1;
  return totalChars(lines[idx]!);
});

onMounted(() => {
  reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) {
    shown.value = lines.map((l) => totalChars(l));
    isDone.value = true;
    return;
  }
  schedule(typeNext, 600);
});

onBeforeUnmount(() => {
  cancelled = true;
  if (timer) clearTimeout(timer);
});
</script>

<template>
  <div
    class="relative mx-auto w-full max-w-sm"
    data-reveal
    role="img"
    :aria-label="t('hero.code.cardLabel')"
  >
    <!-- Ambient glow -->
    <div
      class="pointer-events-none absolute -inset-8 rounded-[3rem] opacity-70 blur-3xl"
      style="
        background: radial-gradient(
          circle at 30% 20%,
          rgba(201, 242, 78, 0.12),
          transparent 55%
        ),
        radial-gradient(circle at 75% 85%, rgba(232, 176, 75, 0.1), transparent 55%);
      "
      aria-hidden="true"
    />

    <!-- Editor window -->
    <div class="editor-frame relative rounded-2xl p-px">
      <div class="rounded-2xl bg-ink-2/95 backdrop-blur-xl">
        <!-- Title bar -->
        <div class="flex items-center gap-2 border-b border-line px-4 py-3">
          <span class="h-3 w-3 rounded-full bg-[#ff5f57]" aria-hidden="true" />
          <span class="h-3 w-3 rounded-full bg-[#febc2e]" aria-hidden="true" />
          <span class="h-3 w-3 rounded-full bg-[#28c840]" aria-hidden="true" />
          <span
            class="ml-3 font-mono text-[0.65rem] tracking-wide text-faint"
            aria-hidden="true"
          >
            jorge.config.ts
          </span>
        </div>

        <!-- Code body -->
        <div
          class="relative min-h-[300px] px-4 py-4 font-mono text-[0.8rem] leading-[1.9]"
          aria-hidden="true"
          @mouseleave="activeLine = null"
        >
          <div
            v-for="(line, i) in lines"
            :key="i"
            class="group relative flex rounded-md transition-colors duration-200"
            :class="
              activeLine === i
                ? 'bg-acid/[0.05]'
                : i === typingLine
                  ? 'bg-white/[0.02]'
                  : ''
            "
            @mouseenter="activeLine = i"
          >
            <!-- Active line marker -->
            <span
              class="absolute -left-2 top-1/2 h-5 w-[2px] -translate-y-1/2 rounded-full transition-opacity duration-200"
              :class="activeLine === i ? 'bg-acid opacity-100' : 'opacity-0'"
            />

            <!-- Line number -->
            <span class="w-7 shrink-0 select-none text-right text-faint/60">
              {{ i + 1 }}
            </span>

            <!-- Code -->
            <span class="whitespace-pre pl-4">
              <span
                v-for="(tk, j) in rendered(line, shown[i]!)"
                :key="j"
                :class="tk.cls"
                >{{ tk.text }}</span
              >
              <!-- Caret -->
              <span
                v-if="!isDone && i === cursorLine"
                class="caret ml-px inline-block h-[1em] w-[7px] translate-y-[2px] bg-acid"
              />
              <span
                v-else-if="isDone && i === lines.length - 1"
                class="caret ml-px inline-block h-[1em] w-[7px] translate-y-[2px] bg-acid/70"
              />
            </span>

            <!-- Hover tooltip -->
            <Transition name="tooltip">
              <div
                v-if="activeLine === i && shown[i]! > 0"
                class="code-tooltip"
              >
                <span class="text-acid" aria-hidden="true">✦</span>
                <span>{{ t(`hero.code.reveals.${line.revealKey}`) }}</span>
              </div>
            </Transition>
          </div>
        </div>

        <!-- Status bar -->
        <div
          class="flex items-center justify-between border-t border-line bg-ink/70 px-4 py-2 font-mono text-[0.6rem] text-faint"
          aria-hidden="true"
        >
          <span>TypeScript · UTF-8</span>
          <span>Ln {{ statusLine }}, Col {{ statusCol }}</span>
        </div>
      </div>
    </div>

    <!-- Hint chip -->
    <div class="mt-4 flex justify-center">
      <span
        class="label-mono inline-flex items-center gap-2 rounded-pill border border-line px-3 py-1.5 text-muted"
        aria-hidden="true"
      >
        <span class="text-acid">✦</span>
        {{ t("hero.code.hint") }}
      </span>
    </div>
  </div>
</template>

<style scoped>
.editor-frame {
  background: linear-gradient(
    130deg,
    rgba(201, 242, 78, 0.5),
    rgba(232, 176, 75, 0.32) 35%,
    rgba(201, 242, 78, 0.14) 60%,
    rgba(242, 240, 234, 0.2) 100%
  );
  background-size: 250% 250%;
  animation: frame-shimmer 8s ease-in-out infinite;
  box-shadow: 0 24px 48px -18px rgba(0, 0, 0, 0.75);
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

/* Syntax colors */
.t-kw {
  color: var(--color-acid);
}
.t-var {
  color: var(--color-fg);
}
.t-prop {
  color: #7dd3fc;
}
.t-str {
  color: var(--color-amber);
}
.t-num {
  color: #c4b5fd;
}
.t-bool {
  color: #f472b6;
}
.t-punc {
  color: var(--color-muted);
}
.t-com {
  color: var(--color-faint);
  font-style: italic;
}

/* Caret blink */
.caret {
  animation: caret-blink 1s step-end infinite;
}

@keyframes caret-blink {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0;
  }
}

/* Reveal tooltip */
.code-tooltip {
  position: absolute;
  left: 1.75rem;
  top: calc(100% + 0.35rem);
  z-index: 30;
  display: flex;
  align-items: center;
  gap: 0.4rem;
  max-width: min(21rem, calc(100vw - 3rem));
  padding: 0.35rem 0.7rem;
  border-radius: 0.55rem;
  border: 1px solid rgba(201, 242, 78, 0.3);
  background: #0d0d0d;
  box-shadow:
    0 12px 32px -10px rgba(0, 0, 0, 0.85),
    inset 0 1px 0 rgba(255, 255, 255, 0.06);
  font-family: var(--font-mono);
  font-size: 0.68rem;
  line-height: 1.4;
  color: var(--color-acid);
  white-space: nowrap;
  pointer-events: none;
}

/* Tooltip enter/leave */
.tooltip-enter-active,
.tooltip-leave-active {
  transition:
    opacity 0.18s ease,
    transform 0.18s ease;
}
.tooltip-enter-from,
.tooltip-leave-to {
  opacity: 0;
  transform: translateY(4px);
}

@media (max-width: 420px) {
  .code-tooltip {
    white-space: normal;
    left: 0.5rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .editor-frame {
    animation: none;
  }
  .caret {
    animation: none;
    opacity: 0;
  }
}
</style>
