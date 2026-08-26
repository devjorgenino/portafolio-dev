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
| [Graphify](https://graphify.net) | Knowledge graph del proyecto (análisis de código) |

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
├── public/                  # Assets estáticos (imágenes, CVs, brand)
├── scripts/                 # Scripts de build (graphify-build.mjs)
├── .graphify/               # Output del knowledge graph (generado por Graphify)
└── .graphifyignore          # Exclusiones del análisis de Graphify
```

## Scripts

```bash
pnpm dev        # Servidor de desarrollo con HMR
pnpm build      # Build de producción (server)
pnpm generate   # Genera sitio estático en .output/public (SSG)
pnpm preview    # Sirve el build generado
pnpm typecheck  # Verificación de tipos con vue-tsc
```

## Graphify — Knowledge Graph del proyecto

Este proyecto incluye [Graphify](https://graphify.net), un generador de knowledge graphs multi-modales que analiza el código, documentos e imágenes del proyecto en un grafo consultable de nodos (componentes, funciones, tipos) y aristas (llamadas, composición, relaciones).

### Instalación

Graphify se instaló como dependencia del proyecto (`@sentropic/graphify`). Los builds de tree-sitter también están habilitados en `pnpm-workspace.yaml`.

### Comandos disponibles

```bash
pnpm graphify            # Ayuda del CLI
pnpm graphify:build      # Genera el knowledge graph (.graphify/graph.json + reporte)
pnpm graphify:watch      # Modo watch: regenera el grafo al detectar cambios
pnpm graphify:query      # Consulta el grafo vía BFS (recibirás instrucciones)
pnpm graphify:studio     # Exporta el Ontology Studio (visualización interactiva 2D/3D)
pnpm graphify:serve      # Sirve el grafo como MCP server
```

### Outputs generados

```
.graphify/
├── graph.json              # Grafo persistente (75+ nodos, tipos, aristas)
├── GRAPH_REPORT.md         # Reporte de comunidades, nodos dios, gaps
├── studio/                 # Ontology Studio (HTML estático, abre con cualquier servidor)
│   └── studio.html         #   Visualización offline interactiva
├── .graphify_ast.json      # Extracción AST (generada)
├── .graphify_detect.json   # Inventario de archivos detectados
└── cache/                  # Caché local (ignorado por git)
```

### Consultar el grafo

```bash
# Query directa por BFS (exploración del grafo)
pnpm graphify:query -- "qué componentes usa Navbar"

# Ruta más corta entre dos nodos
graphify path "HeroSection" "ContactSection" --graph .graphify/graph.json

# Explicación de un nodo
graphify explain "LiveCodeEditor" --graph .graphify/graph.json

# Resumen compacto del grafo
graphify summary --graph .graphify/graph.json
```

### Visualización

Abre el Ontology Studio sirviendo la carpeta `.graphify/studio/`:

```bash
npx serve .graphify/studio   # o cualquier servidor estático
```

Luego navega a `http://localhost:3000` para ver el grafo interactivo.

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
