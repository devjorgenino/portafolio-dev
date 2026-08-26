import tailwindcss from "@tailwindcss/vite";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-01",
  future: { compatibilityVersion: 4 },
  srcDir: ".",
  telemetry: false,

  modules: ["@nuxtjs/i18n", "@nuxtjs/sitemap"],

  nitro: {
    preset: "static",
    prerender: {
      routes: ["/", "/en"],
      crawlLinks: true,
    },
  },

  i18n: {
    locales: [
      { code: "es", name: "Español", file: "es.json" },
      { code: "en", name: "English", file: "en.json" },
    ],
    langDir: "locales",
    defaultLocale: "es",
    strategy: "prefix_except_default",
    detectBrowserLanguage: false,
  },

  site: {
    // TODO: set real URL after deploy
    url: "https://devjorgenino.github.io",
  },

  css: ["~/assets/css/main.css"],

  app: {
    head: {
      htmlAttrs: { lang: "es" },
      title: "Jorge Niño — Frontend Engineer",
      meta: [
        {
          name: "description",
          content:
            "Jorge Niño — Frontend engineer especializado en React, Next.js y TypeScript. Construyo experiencias digitales escalables, rápidas y con diseño de producto.",
        },
        { name: "theme-color", content: "#0a0a0a" },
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
