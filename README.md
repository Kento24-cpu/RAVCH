# Ríos de Agua Viva Chinandega — RAVCH

Sitio web oficial del **Ministerio Evangelístico Ríos de Agua Viva Chinandega**.
Información del ministerio, horarios de culto, eventos, transmisiones en vivo y ubicación.

- Producción: `https://ravch.pages.dev`

## Identidad visual

Diseño editorial y sobrio, alejado del "kit de tarjetas SaaS" genérico:

- **Paleta**: navy profundo (`#003B73`) como base, con un acento **ámbar cálido** (`#A16207`)
  que reemplaza al cyan tecnológico. Modo claro y oscuro completos.
- **Tipografía**: **Newsreader** (serif de display, títulos) + **Hanken Grotesk** (sans humanista,
  cuerpo/UI), ambas self-hosted vía `@fontsource-variable` (sin requests externos).
- **Hero**: statement editorial + sello del emblema, sin usar el logo como imagen de fondo.
- **Horarios de culto**: lista semanal (día · hora · nombre) por ser un dato recurrente real.
- **Jerarquía de tarjetas**: radio/sombra grande reservado a los bloques destacados
  (Versículo, Transmisión); el resto usa un radio menor.
- **Movimiento**: un único reveal en el hero; respeta `prefers-reduced-motion`.

## Tech Stack

- [Astro](https://astro.build) v7 — Framework web (sitio estático)
- [Tailwind CSS v4](https://tailwindcss.com) — Estilos (vía `@tailwindcss/vite`)
- [astro-icon](https://github.com/natemoo-re/astro-icon) — Iconos (Heroicons, MDI)
- [@fontsource-variable](https://fontsource.org) — Fuentes self-hosted
- [Biome](https://biomejs.dev) — Linter y formatter
- TypeScript + `@astrojs/check` — Verificación de tipos

## Requisitos

- Node.js **>= 22.23.4** (requerido por Astro 7)

## Project Structure

```
src/
├── assets/                # Imágenes procesadas (optimizadas por Astro)
│   ├── logo.webp          # Emblema (sello del hero + sidebar)
│   └── pastores.webp      # Foto del pastorado (Sobre nosotros)
├── components/
│   ├── EventCard.astro
│   ├── Footer.astro
│   ├── MobileSideBar.astro
│   └── VerseDay.astro     # Versículo del día (build-time + cache cliente)
├── data/
│   └── events.ts          # Datos de eventos
├── layouts/
│   └── BaseLayout.astro   # Header, hero, sidebar, footer, SEO/meta
├── pages/
│   ├── index.astro        # Inicio (horarios semanales, transmisión, versículo)
│   ├── about.astro        # Sobre nosotros
│   ├── eventos.astro      # Eventos
│   ├── mapa.astro         # Ubicación
│   ├── social.astro       # Redes sociales
│   └── 404.astro          # Página no encontrada
└── styles/
    └── global.css         # Tokens (color/tipografía), modo oscuro, motion
public/
├── favicon.png
├── apple-touch-icon.png
├── logo-wb.webp
├── og-image.jpg           # Open Graph 1200x630
└── robots.txt
```

## Design tokens (`src/styles/global.css`)

| Token               | Claro     | Oscuro    |
| ------------------- | --------- | --------- |
| `--color-primary`   | `#003B73` | `#E0E1DD` |
| `--color-accent`    | `#A16207` | `#E8B85C` |
| `--color-surface`   | `#FFFFFF` | `#141D3A` |
| `--color-secondary` | `#005C9D` | `#1B263B` |
| `--color-text`      | `#1A1A2E` | `#E0E1DD` |

Fuentes: `--font-display` (Newsreader) · `--font-sans` (Hanken Grotesk).

## Commands

| Comando            | Acción                              |
| ------------------ | ----------------------------------- |
| `npm run dev`      | Inicia servidor local               |
| `npm run build`    | Build producción a `dist/`          |
| `npm run preview`  | Vista previa del build              |
| `npm run check`    | Verificación de tipos (astro check) |
| `npm run lint`     | Lint y formato (Biome)              |
| `npm run lint:fix` | Aplica arreglos automáticos         |
| `npm run format`   | Formatea el código                  |
