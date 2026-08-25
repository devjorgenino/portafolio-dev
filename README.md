# Jorge Niño — Portafolio

Portafolio personal construido con **Nuxt 4** (Vue 3 + TypeScript + Tailwind CSS 4), generado como **sitio estático (SSG)** con internacionalización **español/inglés** mediante `@nuxtjs/i18n`.

## Stack

| Tecnología | Uso |
|---|---|
| [Nuxt 4](https://nuxt.com) | Framework Vue 3 con SSG |
| [Vue 3](https://vuejs.org) | Composición de UI |
| [TypeScript](https://www.typescriptlang.org) | Tipado |
| [Tailwind CSS 4](https://tailwindcss.com) | Estilos (`@tailwindcss/vite`) |
| [@nuxtjs/i18n](https://i18n.nuxtjs.org) | Español / Inglés |
| [@nuxtjs/sitemap](https://nuxtseo.com/nuxt-sitemap) | SEO / sitemap.xml |
| [lucide-vue-next](https://lucide.dev) | Iconos |
| [@emailjs/browser](https://www.emailjs.com) | Formulario de contacto |

## Estructura

```
├── app.vue                  # Entry point
├── nuxt.config.ts           # Configuración (SSG, i18n, SEO, Tailwind)
├── assets/css/main.css      # Tailwind 4 + tema + animaciones custom
├── i18n/locales/            # es.json / en.json (traducciones)
├── components/              # Button, AnimatedBorderButton, LanguageSelector, Navbar, Footer
├── layouts/default.vue      # Layout principal (Navbar + contenido + Footer)
├── sections/                # Hero, About, Projects, Experience, Testimonials, Contact
├── pages/index.vue          # Página principal (una sola página con anclas)
├── composables/             # Lógica reutilizable
└── public/                  # Assets estáticos (imágenes, CVs, brand)
```

## Scripts

```bash
pnpm dev        # Servidor de desarrollo con HMR
pnpm build      # Build de producción (server)
pnpm generate   # Genera sitio estático en .output/public (SSG)
pnpm preview    # Sirve el build generado
pnpm typecheck  # Verificación de tipos con vue-tsc
```

## Variables de entorno

El formulario de contacto usa [EmailJS](https://www.emailjs.com). Crea un archivo `.env`:

```env
NUXT_PUBLIC_EMAILJS_SERVICE_ID=tu_service_id
NUXT_PUBLIC_EMAILJS_TEMPLATE_ID=tu_template_id
NUXT_PUBLIC_EMAILJS_PUBLIC_KEY=tu_public_key
```

## Deploy

El sitio se genera como HTML estático en `.output/public` (cualquier hosting estático sirve: GitHub Pages, Vercel, Netlify, Cloudflare Pages).

Antes de desplegar, actualiza `site.url` en `nuxt.config.ts` con la URL final.

## Idioma

- `/` → Español (locale por defecto)
- `/en` → Inglés

El selector de idioma en el navbar cambia entre ambos. `detectBrowserLanguage` está desactivado a propósito: el idioma lo elige el usuario, no el navegador.
