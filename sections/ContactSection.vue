<script setup lang="ts">
import { AlertCircle, CheckCircle, Mail, MapPin, Phone, Send } from "lucide-vue-next";
import { useI18n } from "vue-i18n";
import type { WordItem } from "~/types/content";

const { t } = useI18n();
const tm = useTm();

const headline = computed(() => tm("contact.headline") as unknown as WordItem[]);

const { formData, isLoading, errors, submitStatus, handleSubmit, clearFieldError } =
  useContactForm();

const contactInfo = computed(() => {
  const items = tm("contact.contactInfo.items") as unknown as {
    href: string;
    label: string;
    value: string;
  }[];
  return items.map((item) => ({
    ...item,
    value: String(item.value ?? "").replace(/\\@/g, "@"),
    href: String(item.href ?? "").replace(/\\@/g, "@"),
  }));
});

const infoIcons = [Mail, Phone, MapPin];
</script>

<template>
  <section
    id="contact"
    class="relative overflow-hidden py-24 sm:py-32"
    :aria-label="t('contact.label')"
  >
    <div
      class="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      <div
        class="absolute -bottom-1/4 left-1/3 h-[700px] w-[700px] rounded-full"
        style="background: radial-gradient(circle, rgba(232,176,75,0.04), transparent 60%)"
      />
    </div>

    <div class="container-site relative z-10">
      <SectionHeading
        index="05"
        :label="t('contact.label')"
        :headline="headline"
        :description="t('contact.description')"
      />

      <div class="grid gap-10 lg:grid-cols-2 lg:gap-14">
        <!-- Info column -->
        <div class="space-y-6" data-reveal>
          <div class="card-surface divide-y divide-line">
            <a
              v-for="(item, i) in contactInfo"
              :key="i"
              :href="item.href"
              class="group flex items-center gap-4 p-5 transition-colors duration-300 hover:bg-white/[0.03]"
            >
              <span
                class="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-acid/20 bg-acid-soft text-acid transition-transform duration-300 group-hover:scale-105"
              >
                <component :is="infoIcons[i % infoIcons.length]" class="h-5 w-5" />
              </span>
              <span>
                <span class="label-mono block text-faint">{{ item.label }}</span>
                <span class="mt-0.5 block font-medium">{{ item.value }}</span>
              </span>
            </a>
          </div>

          <!-- Availability -->
          <div class="card-surface-strong p-6">
            <div class="flex items-center gap-3">
              <span class="h-2.5 w-2.5 rounded-full bg-acid animate-pulse-dot" aria-hidden="true" />
              <h3 class="font-display text-lg font-bold">
                {{ t("contact.availability.status") }}
              </h3>
            </div>
            <p class="mt-3 text-sm leading-relaxed text-muted">
              {{ t("contact.availability.description") }}
            </p>
          </div>
        </div>

        <!-- Form column -->
        <div class="card-surface p-6 sm:p-8" data-reveal>
          <form class="space-y-5" @submit="handleSubmit" novalidate>
            <!-- Honeypot field — invisible to humans, traps bots that auto-fill all fields -->
            <div aria-hidden="true" class="absolute left-[-9999px] h-0 overflow-hidden opacity-0" style="pointer-events: none;">
              <label for="contact-website">Website</label>
              <input
                id="contact-website"
                v-model="formData.website"
                type="text"
                name="website"
                tabindex="-1"
                autocomplete="off"
                aria-hidden="true"
              />
            </div>
            <div class="grid gap-5 sm:grid-cols-2">
              <div>
                <label for="contact-name" class="label-mono mb-2 block text-muted">
                  {{ t("contact.form.name") }}
                </label>
                <input
                  id="contact-name"
                  v-model="formData.name"
                  type="text"
                  name="name"
                  required
                  autocomplete="name"
                  :placeholder="t('contact.form.placeholders.name') as string"
                  :aria-invalid="errors.name ? 'true' : undefined"
                  :aria-describedby="errors.name ? 'contact-name-error' : undefined"
                  class="w-full rounded-xl border bg-ink-2 px-4 py-3 text-sm text-fg outline-none transition-all placeholder:text-faint focus:ring-1 focus:ring-acid/40"
                  :class="
                    errors.name
                      ? 'border-red-500/60 focus:border-red-500/70'
                      : 'border-line focus:border-acid/60'
                  "
                  @input="clearFieldError('name')"
                />
                <p
                  v-if="errors.name"
                  id="contact-name-error"
                  class="mt-1.5 text-xs text-red-400"
                  role="alert"
                >
                  {{ errors.name }}
                </p>
              </div>

              <div>
                <label for="contact-email" class="label-mono mb-2 block text-muted">
                  {{ t("contact.form.email") }}
                </label>
                <input
                  id="contact-email"
                  v-model="formData.email"
                  type="email"
                  name="email"
                  required
                  autocomplete="email"
                  :placeholder="t('contact.form.placeholders.email') as string"
                  :aria-invalid="errors.email ? 'true' : undefined"
                  :aria-describedby="errors.email ? 'contact-email-error' : undefined"
                  class="w-full rounded-xl border bg-ink-2 px-4 py-3 text-sm text-fg outline-none transition-all placeholder:text-faint focus:ring-1 focus:ring-acid/40"
                  :class="
                    errors.email
                      ? 'border-red-500/60 focus:border-red-500/70'
                      : 'border-line focus:border-acid/60'
                  "
                  @input="clearFieldError('email')"
                />
                <p
                  v-if="errors.email"
                  id="contact-email-error"
                  class="mt-1.5 text-xs text-red-400"
                  role="alert"
                >
                  {{ errors.email }}
                </p>
              </div>
            </div>

            <div>
              <label for="contact-message" class="label-mono mb-2 block text-muted">
                {{ t("contact.form.message") }}
              </label>
              <textarea
                id="contact-message"
                v-model="formData.message"
                name="message"
                rows="6"
                required
                :placeholder="t('contact.form.placeholders.message') as string"
                :aria-invalid="errors.message ? 'true' : undefined"
                :aria-describedby="errors.message ? 'contact-message-error' : undefined"
                class="w-full resize-none rounded-xl border bg-ink-2 px-4 py-3 text-sm text-fg outline-none transition-all placeholder:text-faint focus:ring-1 focus:ring-acid/40"
                :class="
                  errors.message
                    ? 'border-red-500/60 focus:border-red-500/70'
                    : 'border-line focus:border-acid/60'
                "
                @input="clearFieldError('message')"
              />
              <p
                v-if="errors.message"
                id="contact-message-error"
                class="mt-1.5 text-xs text-red-400"
                role="alert"
              >
                {{ errors.message }}
              </p>
            </div>

            <Button class="w-full" type="submit" size="lg" :disabled="isLoading" :aria-busy="isLoading">
              <template v-if="isLoading">
                <span class="inline-block h-4 w-4 animate-spin rounded-full border-2 border-ink/30 border-t-ink" aria-hidden="true" />
                {{ t("contact.form.sending") }}
              </template>
              <template v-else>
                {{ t("contact.form.sendButton") }}
                <Send class="h-5 w-5" aria-hidden="true" />
              </template>
            </Button>

            <!-- Status message -->
            <div
              v-if="submitStatus.type"
              role="alert"
              class="flex items-start gap-3 rounded-xl border p-4 text-sm"
              :class="
                submitStatus.type === 'success'
                  ? 'border-acid/30 bg-acid-soft text-acid'
                  : 'border-red-500/30 bg-red-500/10 text-red-400'
              "
            >
              <CheckCircle
                v-if="submitStatus.type === 'success'"
                class="mt-0.5 h-5 w-5 shrink-0"
                aria-hidden="true"
              />
              <AlertCircle v-else class="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
              <p>{{ submitStatus.message }}</p>
            </div>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>