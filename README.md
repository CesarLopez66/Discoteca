# Solaz Spa & Bienestar — Frontend (demo)

Sitio de Solaz Spa & Bienestar construido con Next.js 14 (App Router) y
Tailwind CSS. Esta rama (`frontend`) contiene **únicamente el frontend**,
exportado como sitio estático para publicarse en GitHub Pages.

No hay backend real conectado: la reserva y el alta al newsletter están
**simuladas** (se valida el formulario, se simula una latencia de red y se
muestra una confirmación), usando los datos mockeados de `data/`.

## Páginas

- `/` — Home: hero, historia, espacios, tratamientos destacados, testimonios y ubicación.
- `/tratamientos` — Catálogo completo con filtro por categoría.
- `/reserva` — Formulario de reserva con confirmación simulada.

## Desarrollo local

```bash
npm install
npm run dev
```

Abrí [http://localhost:3000](http://localhost:3000).

## Build estático (GitHub Pages)

```bash
GITHUB_PAGES=true npm run build
```

Esto genera el sitio estático en `out/` con el `basePath` configurado para
`/Discoteca` (nombre del repositorio). El deploy a GitHub Pages es
automático vía GitHub Actions (`.github/workflows/deploy.yml`) en cada push
a esta rama — solo hace falta habilitar Pages en el repo con la fuente
**GitHub Actions** (Settings → Pages → Source).

## Stack

- Next.js 14 + TypeScript
- Tailwind CSS + `tailwindcss-animate`
- Radix UI (dialog, select, popover, label)
- React Hook Form + Zod
- Framer Motion, Lucide Icons
