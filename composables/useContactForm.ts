import { ref } from "vue";
import { useI18n } from "vue-i18n";

export function useContactForm() {
  const { t, locale } = useI18n();

  const formData = ref({
    name: "",
    email: "",
    message: "",
    website: "", // honeypot — hidden field, real users never fill it
  });

  const isLoading = ref(false);
  const errors = ref<{ name?: string; email?: string; message?: string }>({});
  const submitStatus = ref<{
    type: "success" | "error" | null;
    message: string;
  }>({ type: null, message: "" });

  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function validate(): boolean {
    const next: { name?: string; email?: string; message?: string } = {};
    if (!formData.value.name.trim()) {
      next.name = t("contact.form.errors.name") as string;
    }
    const email = formData.value.email.trim();
    if (!email) {
      next.email = t("contact.form.errors.email") as string;
    } else if (!EMAIL_RE.test(email)) {
      next.email = t("contact.form.errors.emailInvalid") as string;
    }
    if (!formData.value.message.trim()) {
      next.message = t("contact.form.errors.message") as string;
    }
    errors.value = next;
    return Object.keys(next).length === 0;
  }

  function focusFirstError() {
    const order = ["contact-name", "contact-email", "contact-message"] as const;
    const fields: Record<
      (typeof order)[number],
      "name" | "email" | "message"
    > = {
      "contact-name": "name",
      "contact-email": "email",
      "contact-message": "message",
    };
    const first = order.find((id) => errors.value[fields[id]]);
    if (first) document.getElementById(first)?.focus();
  }

  function clearFieldError(field: "name" | "email" | "message") {
    if (errors.value[field]) {
      errors.value = { ...errors.value, [field]: undefined };
    }
  }

  async function handleSubmit(e: Event) {
    e.preventDefault();
    submitStatus.value = { type: null, message: "" };

    if (!validate()) {
      focusFirstError();
      return;
    }

    isLoading.value = true;

    try {
      await $fetch("/api/contact", {
        method: "POST",
        body: {
          name: formData.value.name,
          email: formData.value.email,
          message: formData.value.message,
          website: formData.value.website,
          locale: locale.value,
        },
      });

      submitStatus.value = {
        type: "success",
        message: t("contact.successMessage") as string,
      };
      formData.value = { name: "", email: "", message: "", website: "" };
    } catch (err: unknown) {
      console.error("Contact form error:", err);
      const error = err as { data?: { statusMessage?: string }; message?: string };
      const serverMessage =
        typeof error?.data?.statusMessage === "string"
          ? error.data.statusMessage
          : undefined;
      submitStatus.value = {
        type: "error",
        message:
          serverMessage ||
          error.message ||
          (t("contact.errorMessage") as string),
      };
    } finally {
      isLoading.value = false;
    }
  }

  return {
    formData,
    isLoading,
    errors,
    submitStatus,
    handleSubmit,
    clearFieldError,
  };
}
