import { ref } from "vue";
import { useI18n } from "vue-i18n";
import emailjs from "@emailjs/browser";

export function useEmailJs() {
  const { t } = useI18n();

  const formData = ref({
    name: "",
    email: "",
    message: "",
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

  return {
    formData,
    isLoading,
    errors,
    submitStatus,
    handleSubmit,
    clearFieldError,
  };
}
