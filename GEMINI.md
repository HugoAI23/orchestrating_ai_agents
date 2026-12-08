# EventPulse — Reglas del Proyecto (`GEMINI.md`)

## 1. Identidad del Producto
- **Nombre:** EventPulse — Congreso + Hackathon Universitario Híbrido (1 día, 10 de diciembre de 2026).
- **Tracks oficiales (4):**
  - `software-ia` — Software / IA (badge índigo)
  - `videojuegos` — Videojuegos (badge morado)
  - `ciberseguridad` — Ciberseguridad (badge rojo/coral)
  - `negocios-mkt` — Negocios / Marketing (badge esmeralda)
- **Boletos oficiales (MXN):**
  - `estudiante`: `$0 MXN` (cupo limitado a 120 lugares)
  - `pro`: `$350 MXN`
  - `patrocinador`: `$5,000 MXN`

## 2. Sistema Visual Obligatorio
- **Estilo:** Light Mode Minimalista (`#f8fafc` fondo, `#ffffff` tarjetas, `#e2e8f0` bordes, `#0f172a` texto principal).
- Todas las páginas deben importar `css/styles.css` y mantener exactamente la misma barra de navegación superior (`index.html`, `agenda.html`, `dashboard.html`, y `audit-report.html` cuando exista).
- Usar siempre las clases de badge definidas en `css/styles.css` (`badge-software-ia`, `badge-videojuegos`, `badge-ciberseguridad`, `badge-negocios-mkt`).

## 3. Reglas Técnicas y de Seguridad
- **Sin dependencias externas ni bundlers:** HTML5, CSS3, JavaScript ES Modules (`type="module"`) y SVG puro.
- **Fuente única de verdad:** Toda lectura/escritura de asistentes, precios de boletos, cupo y agenda debe pasar por `js/shared-store.js`. Nunca confiar en precios enviados por el DOM; calcular siempre desde `TICKETS[ticketId].price`.
- **Prevención XSS:** Usar `textContent` al renderizar entradas de usuario (`name`, `email`, `badgeNote`). Evitar `innerHTML` con texto no sanitizado.
- **Accesibilidad:** Labels explícitos en formularios, contraste alto y navegación usable en escritorio y móvil.

## 4. Propiedad Estricta de Archivos (Mapa del Equipo)
- `GEMINI.md`, `css/styles.css`, `js/shared-store.js` → Contrato base (Fase 2).
- `index.html`, `js/landing.js` → `@marketing-ui`.
- `agenda.html`, `js/agenda.js` → `@product-dev`.
- `dashboard.html`, `js/dashboard.js` → `@biz-analytics`.
- `audit-report.html` → Workflow determinista `run_workflow` (Fase 4).
