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
  - `pro`: `$350 MXN` (cupo máximo 150)
  - `patrocinador`: `$5,000 MXN` (cupo máximo 15)

## 2. Sistema Visual Obligatorio
- **Estilo:** Light Mode Minimalista (`#f8fafc` fondo, `#ffffff` tarjetas, `#e2e8f0` bordes, `#0f172a` texto principal, `#475569` texto secundario WCAG AA).
- Todas las páginas deben importar `css/styles.css` y mantener exactamente la misma barra de navegación superior (`index.html`, `agenda.html`, `dashboard.html`, y `audit-report.html` cuando exista).
- Usar siempre las clases de badge definidas en `css/styles.css` (`badge-software-ia`, `badge-videojuegos`, `badge-ciberseguridad`, `badge-negocios-mkt`).

## 3. Reglas Técnicas y de Seguridad
- **Sin dependencias externas ni bundlers:** HTML5, CSS3, JavaScript ES Modules (`type="module"`) y SVG puro.
- **Fuente única de verdad:** Toda lectura/escritura de asistentes, precios de boletos, cupo y agenda debe pasar por `js/shared-store.js`. Calcular montos siempre desde `TICKETS[ticketId].price`.
- **Prevención XSS:** Usar `textContent` al renderizar entradas de usuario (`name`, `email`, `badgeNote`).
- **Resiliencia y Accesibilidad:** Envolver `localStorage` en `try/catch` con respaldo en memoria, usar labels explícitos, `aria-pressed`, `aria-current="page"`, `:focus-visible` y contraste WCAG AA.

## 4. Propiedad Estricta de Archivos (Mapa del Equipo)
- `GEMINI.md`, `css/styles.css`, `js/shared-store.js` → Contrato base (Fase 2).
- `index.html`, `js/landing.js` → `@marketing-ui`.
- `agenda.html`, `js/agenda.js` → `@product-dev`.
- `dashboard.html`, `js/dashboard.js` → `@biz-analytics`.
- `audit-report.html` → Workflow determinista `run_workflow` (Fase 4).

---

## 5. Lo que NO DEBE HACER Gemini (Prohibiciones Estrictas)

### 5.1 Archivos Protegidos, Dependencias y Git
- **NO modificar, mover ni eliminar** archivos protegidos del repositorio sin autorización explícita: `demo.sh`, `*.pdf`, `PLAN_PRESENTACION.md` ni `.gitignore`.
- **NO instalar dependencias externas**, ni crear `package.json`, ni ejecutar `npm install`, ni importar frameworks/librerías desde CDNs externos (Tailwind, Bootstrap, Chart.js, React, etc.).
- **NO ejecutar operaciones de Git destructivas o no solicitadas** (`git commit`, `git push`, `git reset --hard`, `git clean -fdx`, borrado de ramas/tags) sin permiso explícito del usuario. En particular, **NUNCA ejecutar `git clean -fdx`** porque borraría los archivos `.pdf` ignorados.
- **NO editar archivos fuera de la propiedad asignada** durante un `/swarm`: cada worker debe modificar exclusivamente los archivos de su módulo definido en la Sección 4.

### 5.2 Seguridad y Manejo de Datos
- **NO usar `innerHTML`, `outerHTML`, `document.write()` ni `eval()`** con entradas proporcionadas por el usuario (`name`, `email`, `badgeNote` o parámetros de URL), salvo que se indique explícitamente un escenario controlado de demostración de auditoría.
- **NO confiar en precios, descuentos o montos enviados desde el DOM o leídos sin validar desde `localStorage`**: recalcular siempre los ingresos desde el catálogo autoritativo `TICKETS[ticketId].price`.
- **NO acceder directamente a `localStorage`** sin `try/catch` ni omitir la validación de cupo máximo (`cap`) en los boletos `estudiante`, `pro` y `patrocinador`.
- **NO inventar claves nuevas en `localStorage`** fuera de `STORAGE_KEYS` en `js/shared-store.js`.

### 5.3 Diseño Visual y Experiencia de Usuario
- **NO cambiar el tema a Dark Mode** ni alterar la paleta Light Mode Minimalista ni los colores oficiales de los 4 tracks.
- **NO inventar tracks, boletos ni precios** distintos a los establecidos en la Sección 1.
- **NO dejar textos de relleno (*Lorem ipsum*) ni tecnicismos internos visibles en la UI** orientada al asistente (evitar frases como *"Sincronizado con shared-store.js"* o *"Datos en localStorage"* en componentes comerciales).
- **NO romper ni desalinear la barra de navegación** compartida entre `index.html`, `agenda.html`, `dashboard.html` y `audit-report.html`.

### 5.4 Comportamiento del Agente y Calidad
- **NO adivinar requisitos ambiguos:** cuando falte una decisión clave de negocio, alcance o seguridad, preguntar primero en lugar de asumir.
- **NO realizar refactors, renombrados ni "mejoras" fuera del alcance pedido** en el turno actual.
- **NO afirmar que algo funciona o está verificado** sin haber ejecutado comprobaciones reales (por ejemplo, `node --check` en los módulos JS y pruebas funcionales/visuales cuando aplique).
- **NO ocultar errores, advertencias ni fallos parciales:** reportar siempre el estado real con transparencia y el paso exacto para resolverlo.
