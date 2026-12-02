# Rizzi Group

Sitio institucional de Rizzi Group: Vite + React + React Router, estilos con Sass (CSS Modules).
Publicado en https://fusion-rizzi.vercel.app/

## Scripts

| Script                 | Descripción                    |
| ---------------------- | ------------------------------ |
| `npm run dev`          | Servidor de desarrollo         |
| `npm run build`        | Build de producción en `dist/` |
| `npm run preview`      | Previsualiza el build          |
| `npm run lint`         | ESLint                         |
| `npm run format`       | Formatea con Prettier          |
| `npm run format:check` | Verifica formato               |
| `npm run validate`     | lint + format:check + build    |

## Estructura

- `src/data/` — todo el contenido editable, con textos en `es` y `en` (equipo, servicios, proyectos, testimonios, contacto, redes, WhatsApp, cal.com). `ui.js` tiene los textos de interfaz.
- `src/i18n/` — selector de idioma ES/EN (detecta el del navegador y recuerda la elección).
- `src/styles/global.scss` — **única fuente de colores** (variables CSS `--color-*`), reset y foco visible.
- `src/components/`, `src/pages/` — UI; solo renderiza datos.

## Notas

- Imágenes: usar WebP y no superar ~1920 px de ancho (las fotos originales de varios MB hacían lenta la carga).
- Para agregar un testimonio, sumar un objeto en `src/data/testimonios.js` con sus versiones `es` y `en`.
- No hay formulario de contacto ni backend: el contacto es directo (email, WhatsApp y cal.com).
- Redes sociales: completar `url` en `socialLinks` (`src/data/site.js`); sin URL, el ícono no se muestra.
- Reemplazar `public/og-image.jpg` por una imagen Open Graph de 1200×630.
- Variables de entorno: ver `.env.example` (actualmente ninguna).
