<script setup lang="ts">
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle,
  AlertCircle,
} from "lucide-vue-next";
import { ref } from "vue";
import { useI18n } from "vue-i18n";
import emailjs from "@emailjs/browser";

const { t, tm } = useI18n();
const contactInfo = computed(() => {
  const items = tm("contact.contactInfo.items") as unknown as {
    href: string;
    label: string;
    value: string;
  }[];
  return items.map((item) => ({
    ...item,
    value: item.value.replace(/\\@/g, "@"),
    href: item.href.replace(/\\@/g, "@"),
  }));
});

const formData = ref({
  name: "",
  email: "",
  message: "",
});

const isLoading = ref(false);
const submitStatus = ref<{
  type: "success" | "error" | null;
  message: string;
}>({ type: null, message: "" });

async function handleSubmit(e: Event) {
  e.preventDefault();
  isLoading.value = true;
  submitStatus.value = { type: null, message: "" };

  try {
    const serviceId = import.meta.env.NUXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.NUXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.NUXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      throw new Error(
        "EmailJS configuration is missing. Please check your environment variables."
      );
    }

    await emailjs.send(
      serviceId,
      templateId,
      {
        name: formData.value.name,
        email: formData.value.email,
        message: formData.value.message,
      },
      publicKey
    );

    submitStatus.value = {
      type: "success",
      message: t("contact.successMessage") as string,
    };
    formData.value = { name: "", email: "", message: "" };
  } catch (err: unknown) {
    console.error("EmailJS error:", err);
    const error = err as { message?: string; text?: string };
    submitStatus.value = {
      type: "error",
      message:
        error.message || error.text || (t("contact.errorMessage") as string),
    };
  } finally {
    isLoading.value = false;
  }
}
</script>

<template>
  <section id="contact" class="py-32 relative overflow-hidden">
    <div class="absolute top-0 left-0 w-full h-full">
      <div
        class="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl"
      />
      <div
        class="absolute bottom-1/4 right-1/4 w-64 h-64 bg-highlight/5 rounded-full blur-3xl"
      />
    </div>

    <div class="container mx-auto px-6 relative z-10">
      <!-- Section Header -->
      <div class="text-center max-w-3xl mx-auto mb-16">
        <span
          class="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in"
        >
          {{ t("contact.title") }}
        </span>
        <h2
          class="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground"
        >
          {{ t("contact.headline.0") }}
          <span class="font-serif italic font-normal text-white">
            {{ t("contact.headline.1") }}
          </span>
        </h2>
        <p class="text-muted-foreground animate-fade-in animation-delay-200">
          {{ t("contact.description") }}
        </p>
      </div>

      <div class="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
        <div
          class="glass p-8 rounded-3xl border border-primary/30 animate-fade-in animation-delay-300"
        >
          <form class="space-y-6" @submit="handleSubmit">
            <div>
              <label for="name" class="block text-sm font-medium mb-2">
                {{ t("contact.form.name") }}
              </label>
              <input
                id="name"
                type="text"
                required
                v-model="formData.name"
                :placeholder="t('contact.form.placeholders.name') as string"
                class="w-full px-4 py-3 bg-surface rounded-xl border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
              />
            </div>

            <div>
              <label for="email" class="block text-sm font-medium mb-2">
                {{ t("contact.form.email") }}
              </label>
              <input
                id="email"
                type="email"
                required
                v-model="formData.email"
                :placeholder="t('contact.form.placeholders.email') as string"
                class="w-full px-4 py-3 bg-surface rounded-xl border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
              />
            </div>

            <div>
              <label for="message" class="block text-sm font-medium mb-2">
                {{ t("contact.form.message") }}
              </label>
              <textarea
                id="message"
                rows="5"
                required
                v-model="formData.message"
                :placeholder="t('contact.form.placeholders.message') as string"
                class="w-full px-4 py-3 bg-surface rounded-xl border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all resize-none"
              />
            </div>

            <Button class="w-full" type="submit" size="lg" :disabled="isLoading">
              <template v-if="isLoading">
                {{ t("contact.form.sending") }}
              </template>
              <template v-else>
                {{ t("contact.form.sendButton") }}
                <Send class="w-5 h-5" />
              </template>
            </Button>

            <div
              v-if="submitStatus.type"
              :class="[
                'flex items-center gap-3 p-4 rounded-xl',
                submitStatus.type === 'success'
                  ? 'bg-green-500/10 border border-green-500/20 text-green-400'
                  : 'bg-red-500/10 border border-red-500/20 text-red-400',
              ]"
            >
              <CheckCircle
                v-if="submitStatus.type === 'success'"
                class="w-5 h-5 flex-shrink-0"
              />
              <AlertCircle v-else class="w-5 h-5 flex-shrink-0" />
              <p class="text-sm">{{ submitStatus.message }}</p>
            </div>
          </form>
        </div>

        <!-- Contact Info -->
        <div class="space-y-6 animate-fade-in animation-delay-400">
          <div class="glass rounded-3xl p-8">
            <h3 class="text-xl font-semibold mb-6">
              {{ t("contact.contactInfo.title") }}
            </h3>
            <div class="space-y-4">
              <a
                v-for="(item, i) in contactInfo"
                :key="i"
                :href="item.href"
                class="flex items-center gap-4 p-4 rounded-xl hover:bg-surface transition-colors group"
              >
                <div
                  class="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors"
                >
                  <Mail v-if="i === 0" class="w-5 h-5 text-primary" />
                  <Phone v-else-if="i === 1" class="w-5 h-5 text-primary" />
                  <MapPin v-else-if="i === 2" class="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div class="text-sm text-muted-foreground">
                    {{ item.label }}
                  </div>
                  <div class="font-medium">{{ item.value }}</div>
                </div>
              </a>
            </div>
          </div>

          <!-- Availability Card -->
          <div class="glass rounded-3xl p-8 border border-primary/30">
            <div class="flex items-center gap-3 mb-4">
              <span class="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
              <span class="font-medium">
                {{ t("contact.availability.status") }}
              </span>
            </div>
            <p class="text-muted-foreground text-sm">
              {{ t("contact.availability.description") }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>