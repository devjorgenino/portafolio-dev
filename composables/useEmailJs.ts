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

  return { formData, isLoading, submitStatus, handleSubmit };
}