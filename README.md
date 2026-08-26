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
| [Resend](https://resend.com) + Vercel Serverless Functions | Formulario de contacto |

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
├── composables/             # Lógica reutilizable (useContactForm)
├── server/api/              # Serverless functions (proxy de correo → Resend)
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

El formulario de contacto envía los mensajes a través de **Resend** mediante una función serverless (endpoint `/api/contact`). Copia el archivo `.env.example` como `.env`:

```env
NUXT_RESEND_API_KEY=re_xxxxxxxxxxxxxxxxxxxx
NUXT_CONTACT_FROM_EMAIL=contacto@tudominio.com
NUXT_CONTACT_TO_EMAIL=hola@tudominio.com
```

Estas variables **nunca llegan al navegador** — solo existen en el servidor (Vercel).

### Resend

1. Crea una cuenta en [Resend](https://resend.com).
2. Agrega y verifica un dominio (o usa `onboarding@resend.dev` solo para pruebas con límites).
3. Crea una **API key** en `Settings → API Keys` y asígnala a la variable `NUXT_RESEND_API_KEY`.
4. Asigna `NUXT_CONTACT_FROM_EMAIL` con la dirección verificada (ej. `contacto@tudominio.com`).
5. Asigna `NUXT_CONTACT_TO_EMAIL` con tu dirección de correo (donde quieres recibir los mensajes).

### En local

```bash
pnpm dev
```

El endpoint `/api/contact` está disponible en `http://localhost:3000/api/contact`.

## Deploy

El sitio usa el preset `vercel` de Nitro: las páginas se prerenderizan como HTML estático y el endpoint `/api/contact` corre como **serverless function** en Vercel (donde vive la API key de Resend).

1. Sube el repositorio a GitHub y conéctalo a [Vercel](https://vercel.com).
2. En Vercel (project → Settings → Environment Variables) define las tres variables de entorno del `.env.example`.
3. Despliega. Vercel detecta Nuxt automáticamente (`pnpm` por el `packageManager` del `package.json`).

Antes de desplegar, actualiza `site.url` en `nuxt.config.ts` con la URL final.

## Idioma

- `/` → Español (locale por defecto)
- `/en` → Inglés

El selector de idioma en el navbar cambia entre ambos. `detectBrowserLanguage` está desactivado a propósito: el idioma lo elige el usuario, no el navegador.
