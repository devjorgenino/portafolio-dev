import { Resend } from "resend";
import { getRequestIP } from "h3";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Simple in-memory rate limiter (per warm instance). For stricter
// cross-instance limits, swap for Vercel KV / Upstash Redis.
const RATE_WINDOW_MS = 60_000; // 1 minute
const RATE_MAX = 5; // max requests per IP per window
const rateHits = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateHits.get(ip);
  if (!entry || now > entry.resetAt) {
    rateHits.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > RATE_MAX;
}

interface ContactPayload {
  name?: string;
  email?: string;
  message?: string;
  locale?: string;
  website?: string; // honeypot field — real users never fill it
}

export default defineEventHandler(async (event) => {
  // Only accept POST (Nitro enforces the .post suffix, but we double-check anyway)
  if (event.method !== "POST") {
    throw createError({ statusCode: 405, statusMessage: "Method Not Allowed" });
  }

  const body = (await readBody<ContactPayload>(event).catch(() => null)) ?? {};

  // Honeypot: if the hidden field is filled, it's a bot — pretend success silently.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return { ok: true, id: null, honeypot: true };
  }

  const ip = getRequestIP(event, { xForwardedFor: true }) ?? "unknown";
  if (isRateLimited(ip)) {
    throw createError({
      statusCode: 429,
      statusMessage:
        "Demasiadas solicitudes. Por favor, intenta de nuevo en un minuto.",
    });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";
  const locale = body.locale === "en" ? "en" : "es";

  // Server-side validation (never trust the client)
  if (!name || !email || !EMAIL_RE.test(email) || !message) {
    throw createError({
      statusCode: 400,
      statusMessage: "Datos inválidos en el formulario",
    });
  }

  const { resendApiKey, contactFromEmail, contactToEmail } = useRuntimeConfig();

  if (!resendApiKey || !contactFromEmail || !contactToEmail) {
    console.error(
      "[contact] Missing Resend configuration (NUXT_RESEND_API_KEY / NUXT_CONTACT_FROM_EMAIL / NUXT_CONTACT_TO_EMAIL)"
    );
    throw createError({
      statusCode: 500,
      statusMessage: "Configuración de correo incompleta en el servidor",
    });
  }

  const resend = new Resend(resendApiKey as string);

  const subject =
    locale === "en"
      ? `New message from ${name}`
      : `Nuevo mensaje de ${name}`;

  try {
    const { data, error } = await resend.emails.send({
      from: contactFromEmail as string,
      to: [contactToEmail as string],
      replyTo: email,
      subject,
      text: [
        locale === "en" ? "New contact message:" : "Nuevo mensaje de contacto:",
        "",
        `Name: ${name}`,
        `Email: ${email}`,
        "",
        `Message:\n${message}`,
      ].join("\n"),
    });

    if (error) {
      console.error("[contact] Resend error:", error);
      throw createError({
        statusCode: 500,
        statusMessage: "No se pudo enviar el correo",
      });
    }

    return { ok: true, id: data?.id ?? null };
  } catch (err) {
    if (err instanceof Error && "statusCode" in err) throw err;
    console.error("[contact] Unexpected error:", err);
    throw createError({
      statusCode: 500,
      statusMessage: "Error inesperado al enviar el correo",
    });
  }
});
