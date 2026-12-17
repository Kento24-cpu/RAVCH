# Ríos de Agua Viva Chinandega — RAVCH

Ministerio Evangelístico Ríos de Agua Viva Chinandega.
Sitio web oficial con información del ministerio, eventos, transmisiones y mapa de ubicación.

## Tech Stack

- [Astro](https://astro.build) v7 — Framework web
- [Tailwind CSS v4](https://tailwindcss.com) — Estilos
- [astro-icon](https://github.com/natemoo-re/astro-icon) — Iconos (Heroicons, MDI)
- [Biome](https://biomejs.dev) — Linter y formatter

## Requisitos

- Node.js >= 22.23.4 (requerido por Astro 7)

## Project Structure

```
src/
├── assets/          # Imágenes estáticas
├── components/      # Componentes reutilizables
│   ├── EventCard.astro
│   ├── Footer.astro
│   ├── MobileSideBar.astro
│   └── VerseDay.astro
├── data/
│   └── events.ts          # Datos de eventos
├── layouts/
│   └── BaseLayout.astro   # Layout principal con header, sidebar, footer
├── pages/
│   ├── index.astro        # Inicio
│   ├── about.astro        # Sobre nosotros
│   ├── eventos.astro      # Eventos
│   ├── mapa.astro         # Ubicación
│   ├── social.astro       # Redes sociales
│   └── 404.astro          # Página no encontrada
└── styles/
    └── global.css         # Tema Tailwind + dark mode
```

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
