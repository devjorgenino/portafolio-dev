import tailwindcss from "@tailwindcss/vite";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-01",
  future: { compatibilityVersion: 4 },
  srcDir: ".",
  telemetry: false,

  modules: ["@nuxtjs/i18n", "@nuxtjs/sitemap"],

  runtimeConfig: {
    // Server-side only (never exposed to the client). Overridden via env vars:
    // NUXT_RESEND_API_KEY, NUXT_CONTACT_FROM_EMAIL, NUXT_CONTACT_TO_EMAIL
    resendApiKey: process.env.NUXT_RESEND_API_KEY,
    contactFromEmail: process.env.NUXT_CONTACT_FROM_EMAIL,
    contactToEmail: process.env.NUXT_CONTACT_TO_EMAIL,
  },

  nitro: {
    preset: "vercel",
    prerender: {
      routes: ["/", "/en"],
      crawlLinks: true,
    },
  },

  i18n: {
    locales: [
      { code: "es", name: "Español", file: "es.json", language: "es" },
      { code: "en", name: "English", file: "en.json", language: "en" },
    ],
    langDir: "locales",
    defaultLocale: "es",
    strategy: "prefix_except_default",
    detectBrowserLanguage: false,
    baseUrl: "https://jorgenino-developer.vercel.app",
  },

  site: {
    url: "https://jorgenino-developer.vercel.app",
    name: "Jorge Niño — Senior Frontend Engineer",
    description:
      "Portafolio de Jorge Niño, Senior Frontend Engineer especializado en React, Next.js y TypeScript. Arquitectura de software escalable, sistemas de diseño y reducción de costos con IA.",
  },

  css: ["~/assets/css/main.css"],

  app: {
    head: {
      htmlAttrs: { lang: "es" },
      title: "Jorge Niño — Senior Frontend Engineer | React, Next.js y TypeScript",
      meta: [
        {
          name: "description",
          content:
            "Senior Frontend Engineer en React, Next.js y TypeScript. Arquitectura de software escalable, sistemas de diseño y -80% en costos con IA. Remoto, disponible.",
        },
        {
          name: "keywords",
          content:
            "jorge niño, frontend engineer, senior frontend developer, react developer, next.js developer, typescript, arquitectura de software, sistemas escalables, design system, frontend remoto, desarrollador frontend venezuela, reducción de costos con IA",
        },
        { name: "author", content: "Jorge Niño" },
        { name: "robots", content: "index, follow, max-image-preview:large" },
        { name: "theme-color", content: "#0a0a0a" },
        { property: "og:type", content: "website" },
        { property: "og:site_name", content: "Jorge Niño — Frontend Engineer" },
        { property: "og:locale", content: "es_VE" },
        { property: "og:locale:alternate", content: "en_US" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      link: [
        { rel: "icon", type: "image/svg+xml", href: "/brand/favicon-light.svg" },
        { rel: "icon", href: "/favicon.ico" },
        { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
        { rel: "manifest", href: "/manifest.json" },
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        {
          rel: "preconnect",
          href: "https://fonts.gstatic.com",
          crossorigin: "",
        },
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500..800&family=Instrument+Sans:ital,wght@0,400..700;1,400..600&family=JetBrains+Mono:wght@400;500&display=swap",
        },
      ],
      script: [
        {
          innerHTML:
            'document.documentElement.classList.add("js")',
        },
      ],
    },
  },

  vite: {
    plugins: [tailwindcss()],
  },
});
