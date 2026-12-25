# AGENTS.md

Sitio web estático en español sobre animales ("Mundo Animal"). Sin dependencias, sin build y sin gestor de paquetes: se abre directamente `index.html` en el navegador.

## Estructura

- `index.html`: marcado y secciones (hero, `#animales`, `#datos`, `#quiz`, modal).
- `styles.css`: estilos con variables CSS en `:root` y tema oscuro bajo `[data-theme="dark"]`.
- `script.js`: datos y lógica. Todo el contenido es data-driven desde tres constantes:
  - `ANIMALS`: array de fichas; campos requeridos `id` (único), `name`, `emoji`, `category`, `habitat`, `diet`, `lifespan`, `description`, `fact`, `colors` (`[from, to]` para el degradado de la tarjeta).
  - `CATEGORIES`: chips de filtro; debe incluir `"Todos"` y coincidir exactamente con los `category` usados en `ANIMALS`.
  - `QUIZ`: preguntas con `q`, `options`, `answer` (índice 0-based) y `explanation`.

Al añadir un animal nuevo no hace falta tocar HTML: se renderiza solo y los contadores de filtros/estadísticas se calculan a partir de `ANIMALS`.

## Convenciones y cuidados

- Todo el texto visible al usuario está en español (`<html lang="es">`).
- Tema claro/oscuro: la clave de `localStorage` es `"mundo-animal-theme"` y se usa tanto en el script inline del `<head>` (evita el parpadeo) como en `script.js`; si cambias la clave, actualiza ambos.
- Las plantillas generadas en JS usan `escapeHtml()` para insertar texto; mantenlo al añadir campos nuevos.
- Diseño responsive y accesible: el modal se cierra con Escape, clic fuera y botón; los filtros usan `aria-pressed`; hay estilos para `prefers-reduced-motion`.

## Publicación

- El sitio se publica con GitHub Pages desde la rama `main` (carpeta raíz) del repositorio público `cdmscdms12/mundo-animal`.
- URL pública: https://cdmscdms12.github.io/mundo-animal/
- Cualquier cambio en `index.html`, `styles.css` o `script.js` requiere subirlo (commit/push o API de contenidos de GitHub) a la rama `main`; Pages reconstruye el sitio automáticamente en uno o dos minutos.
- En esta máquina no hay `git` ni `gh` instalados; para publicar cambios se puede usar la API REST de GitHub con Node (`fetch`).

## Comandos

- Verificar sintaxis JS: `node --check script.js`
- Servir localmente (opcional): `python -m http.server 8000` o abrir `index.html` directamente.
- No hay tests, linter, formatter ni CI configurados.
