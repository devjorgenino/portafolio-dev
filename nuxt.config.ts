import tailwindcss from "@tailwindcss/vite";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-01",
  future: { compatibilityVersion: 4 },
  srcDir: ".",
  telemetry: false,

  modules: [
    "@nuxtjs/i18n",
    "@nuxtjs/sitemap",
  ],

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
      title: "Jorge Niño — Software Developer",
      link: [
        { rel: "icon", type: "image/svg+xml", href: "/brand/favicon-light.svg" },
        { rel: "icon", href: "/favicon.ico" },
        { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
        { rel: "manifest", href: "/manifest.json" },
      ],
    },
  },

  vite: {
    plugins: [tailwindcss()],
  },
});