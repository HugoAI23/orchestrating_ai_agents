# Hybridge Runner — Reglas del Proyecto (`GEMINI.md`)

## 1. Identidad del Producto
- **Nombre:** **Hybridge Runner** — Campaña de Gamificación Universitaria ("Copa de Carreras Hybridge", presentación del 10 de diciembre de 2026).
- **Mascota oficial (assets listos en `assets/`):** El lobo de **Hybridge** en sudadera azul marino (`assets/wolf-wave.png`, `assets/wolf-run-1.png`, `assets/wolf-run-2.png`, `assets/wolf-jump.png`, `assets/wolf-duck.png`).
- **Carreras / Tracks oficiales (4):**
  - `software-ia` — Software / IA (badge índigo)
  - `videojuegos` — Videojuegos (badge morado)
  - `ciberseguridad` — Ciberseguridad (badge rojo/coral)
  - `negocios-mkt` — Negocios / Marketing (badge esmeralda)
- **Mecánica del Videojuego (estilo Google Chrome Dino en HTML5 Canvas 2D):**
  - Controles: `Espacio` / `↑` / toque en pantalla para saltar; `↓` para agacharse/bajar rápido; `R` o botón para reiniciar.
  - Obstáculos de suelo: **Bugs de código**, **Pilas de Entregas/Exámenes** y **Firewall**.
  - Obstáculos aéreos (para agacharse): **Correos de Phishing** y **Drones**.
  - Coleccionable: **Café Hybridge (`+50 pts`)**.

## 2. Sistema Visual Obligatorio
- **Estilo:** Light Mode Minimalista con la paleta oficial de **Hybridge** (`#f8fafc` fondo, `#ffffff` tarjetas, `#1b2a5b` azul marino Hybridge, `#2563eb` acento interactivo, `#e2e8f0` bordes, `#0f172a` texto principal, `#475569` texto secundario WCAG AA).
- Todas las páginas deben importar `css/styles.css` y mantener exactamente la misma barra de navegación superior (`index.html`, `game.html`, `dashboard.html`, y `audit-report.html` cuando exista).
- Usar siempre las clases de badge definidas en `css/styles.css` (`badge-software-ia`, `badge-videojuegos`, `badge-ciberseguridad`, `badge-negocios-mkt`).

## 3. Reglas Técnicas y de Seguridad
- **Sin dependencias externas ni bundlers:** HTML5, CSS3, JavaScript ES Modules (`type="module"`), Canvas 2D y SVG puro.
- **Fuente única de verdad:** Toda lectura/escritura de perfil de jugador, partidas, puntajes y ranking por carrera debe pasar por `js/shared-store.js`.
- **Prevención XSS:** Usar `textContent` al renderizar entradas de usuario (`nickname`, `email`, `shoutout`).
- **Integridad y Resiliencia:** Validar rangos razonables de puntaje (`0` a `99999`), envolver `localStorage` en `try/catch` con respaldo en memoria, usar labels explícitos, `aria-current="page"`, `:focus-visible` y contraste WCAG AA.

## 4. Propiedad Estricta de Archivos (Mapa del Equipo)
- `GEMINI.md`, `assets/*.png`, `css/styles.css`, `js/shared-store.js` → Contrato base (Fase 2).
- `index.html`, `js/landing.js` → `@marketing-ui`.
- `game.html`, `js/game.js` → `@game-dev`.
- `dashboard.html`, `js/dashboard.js` → `@biz-analytics`.
- `audit-report.html` → Workflow determinista `run_workflow` (Fase 4).

---

## 5. Lo que NO DEBE HACER Gemini (Prohibiciones Estrictas)

### 5.1 Archivos Protegidos, Dependencias y Git
- **NO modificar, mover ni eliminar** archivos protegidos del repositorio sin autorización explícita: `demo.sh`, `*.pdf`, `PLAN_PRESENTACION.md`, `.gitignore` ni los sprites originales en `assets/`.
- **NO instalar dependencias externas**, ni crear `package.json`, ni ejecutar `npm install`, ni importar librerías/motores desde CDNs externos (Phaser, Three.js, Tailwind, Chart.js, React, etc.).
- **NO ejecutar operaciones de Git destructivas o no solicitadas** (`git commit`, `git push`, `git reset --hard`, `git clean -fdx`, borrado de ramas/tags) sin permiso explícito del usuario. En particular, **NUNCA ejecutar `git clean -fdx`** porque borraría los archivos `.pdf` ignorados.
- **NO editar archivos fuera de la propiedad asignada** durante un `/swarm`: cada worker debe modificar exclusivamente los archivos de su módulo definido en la Sección 4.

### 5.2 Seguridad y Manejo de Datos
- **NO usar `innerHTML`, `outerHTML`, `document.write()` ni `eval()`** con entradas proporcionadas por el usuario (`nickname`, `email`, `shoutout` o parámetros de URL), salvo que se indique explícitamente un escenario controlado de demostración de auditoría.
- **NO aceptar puntajes negativos, `NaN`, infinitos ni manipulados** sin validación en `js/shared-store.js` y al renderizar el ranking.
- **NO acceder directamente a `localStorage`** sin `try/catch` ni inventar claves nuevas fuera de `STORAGE_KEYS` en `js/shared-store.js`.

### 5.3 Diseño Visual y Experiencia de Usuario
- **NO cambiar el tema a Dark Mode** ni alterar la paleta oficial de Hybridge ni los colores de los 4 badges de carrera.
- **NO voltear horizontalmente (`scaleX(-1)`) los sprites con el texto "HYBRIDGE"** en el pecho, ya que el texto quedaría al revés.
- **NO dejar textos de relleno (*Lorem ipsum*) ni tecnicismos internos visibles en la UI** orientada al jugador/asistente (evitar frases como *"Sincronizado con shared-store.js"* o *"Datos en localStorage"*).
- **NO romper ni desalinear la barra de navegación** compartida entre `index.html`, `game.html`, `dashboard.html` y `audit-report.html`.

### 5.4 Comportamiento del Agente y Calidad
- **NO adivinar requisitos ambiguos:** cuando falte una decisión clave de negocio, jugabilidad o seguridad, preguntar primero en lugar de asumir.
- **NO realizar refactors, renombrados ni "mejoras" fuera del alcance pedido** en el turno actual.
- **NO afirmar que algo funciona o está verificado** sin haber ejecutado comprobaciones reales (por ejemplo, `node --check` en los módulos JS y pruebas funcionales/visuales cuando aplique).
- **NO ocultar errores, advertencias ni fallos parciales:** reportar siempre el estado real con transparencia y el paso exacto para resolverlo.
