# Plan de Ejecución — Presentación: Orquestación de Agentes de IA en Google Antigravity

- **Fecha de la sesión:** 10 de diciembre de 2026 (Universidad **Hybridge**)
- **Duración:** 45–50 minutos (en línea)
- **Audiencia:** Público mixto universitario — Ingeniería en Software, Videojuegos, Ciberseguridad e IA + Marketing, Administración y Negocios.
- **Proyecto de demostración:** **Hybridge Runner** — Ecosistema interactivo alrededor de un videojuego estilo **Google Chrome Dino** protagonizado por la **mascota oficial de Hybridge** (lobo en sudadera azul marino).
- **Enfoque metodológico:** Estructuras de orquestación de **Google** (Antigravity + ADK / Cloud) contrastadas con principios compartidos por **Anthropic (Claude)** (*Workflows deterministas vs. Agentes autónomos*, *Ingeniería de contexto* y *Model Tiering*).

---

## 1. Definición de Producto (Decisiones de `/grill-me`)

- **Protagonista (sprites listos en `assets/`):** Mascota oficial de **Hybridge** con fondo transparente:
  - `assets/wolf-wave.png` (saludando — Landing Hero)
  - `assets/wolf-run-1.png` y `assets/wolf-run-2.png` (2 frames corriendo — animación fluida en Canvas)
  - `assets/wolf-jump.png` (saltando)
  - `assets/wolf-duck.png` (agachado/deslizándose)
- **Temática del juego (estilo Chrome Dino en HTML5 Canvas 2D):**
  - Obstáculos de suelo: **Bugs de código**, **Entregas/Exámenes** y **Firewall**.
  - Obstáculos aéreos (para agacharse con `↓`): **Correos de Phishing** y **Drones**.
  - Coleccionable: **Café Hybridge (`+50 pts`)**.
- **Carreras en la "Copa de Carreras Hybridge":**
  - **Software / IA** *(badge índigo)*
  - **Videojuegos** *(badge morado)*
  - **Ciberseguridad** *(badge rojo/coral)*
  - **Negocios / Marketing** *(badge esmeralda)*
- **Estilo visual:** **Light Mode Minimalista** con paleta oficial de **Hybridge** (azul marino `#1b2a5b` + celeste suave + badges por carrera), súper legible en videollamada.
- **Escenario realista de Ciberseguridad:** El formulario de jugador incluye un campo opcional *"Lema / Grito de carrera"* para la Tabla de Récords que en Fase 3 se renderiza sin sanitizar (`innerHTML`) en el Leaderboard, permitiendo que el auditor de Ciberseguridad de Fase 4 (`run_workflow`) detecte una vulnerabilidad **XSS (`severity: "high"`)** real y la parchee automáticamente a `textContent` en vivo.

### Arquitectura de 4 Vistas Conectadas (100% local, HTML5 + CSS3 + JS puro + Canvas 2D + SVG)
1. `index.html` + `js/landing.js` — **Landing de Campaña Hybridge Runner** *(Marketing / Negocios)*: hero con la mascota oficial saludando, Copa de Carreras en vivo, registro rápido de jugador (nombre, carrera, lema) y CTA directo a jugar.
2. `game.html` + `js/game.js` — **Videojuego Hybridge Runner (Canvas 2D)** *(Videojuegos / Software)*: runner estilo Chrome Dino con los 4 estados de sprite del lobo de Hybridge, obstáculos temáticos, Café Hybridge `+50 pts`, sonidos synth opcionales (Web Audio API), aceleración progresiva y tabla de récords en vivo.
3. `dashboard.html` + `js/dashboard.js` — **Dashboard de Gamificación & ROI de Campaña** *(Administración / Negocios / Marketing)*: KPIs reales (partidas jugadas, puntaje promedio, carrera líder, gráfica SVG por carrera) + **Simulador Interactivo de ROI** (jugadores activos, tasa de conversión a leads, patrocinios vs. presupuesto de premios → CPL, leads y ROI neto).
4. `audit-report.html` — **Scorecard de Auditoría IA** *(Ciberseguridad / Marketing / Software)*: generado automáticamente por `run_workflow` en Python con JSON Schema + parches aplicados.

---

## 2. Cronograma General (48 minutos + Q&A)

| Minuto | Bloque | Contenido / Comando |
| :---: | :--- | :--- |
| **00–08** | Marco teórico | De chatbot a equipos de agentes: ingeniería de contexto, Workflows vs. Agentes (Google + Anthropic). |
| **08–12** | Mapa de Antigravity | Estructuras de Google, comandos `/` y dónde ver subagentes (Agent Side Panel / Auxiliary Pane). |
| **12–16** | **Fase 1** | `/grill-me` — Entrevista interactiva con el público de Hybridge. |
| **16–20** | **Fase 2** | `/plan` — Arquitectura, revisión de `GEMINI.md` y contrato compartido (`shared-store.js`). |
| **20–31** | **Fase 3** | `/swarm` — 4 agentes multidisciplinarios construyendo juego, landing y dashboard en paralelo. |
| **31–38** | **Fase 4** | `run_workflow` — Auditoría determinista (*Fan-out / Fan-in* + JSON Schema) + parcheo XSS en vivo. |
| **38–43** | **Fase 5** | `/browser` — Subagente abriendo Chrome, jugando/probando la app y validando todo en vivo. |
| **43–48** | **Fase 6** | Cierre (`/learn`, `/schedule`, `/teamwork`, `/goal`) + Q&A. |

---

## 3. Control Reversible con `demo.sh` (Práctica, Revisores y Plan B en Vivo)

- `./demo.sh reset` → Reinicia `live-demo` exactamente al estado limpio de `main` (con `GEMINI.md` y los sprites en `assets/` listos, sin borrar tus PDFs ignorados) y libera el puerto `8000`. **Abre una conversación nueva en Antigravity** para memoria limpia.
- `./demo.sh jump 2` / `3` / `4` → Salta en 1 segundo al resultado verificado de esa fase (`checkpoint-2-plan`, `checkpoint-3-swarm`, `checkpoint-4-audit`).
- `./demo.sh serve` → Levanta `http://localhost:8000`.
- `./demo.sh status` → Muestra rama actual y checkpoints disponibles.

---

## 4. Plan Detallado por Fases (Modos, Comandos, Modelos y Prompts)

### Fase 1 — Alineación Interactiva con el Público (Min 12–16 | 4 min)

- **Comando `/`:** `/grill-me`
- **Modo de orquestación:** **Human-in-the-Loop Scoping (Agente consultivo único)**
- **Por qué este modo:** Evita asumir requisitos ambiguos antes de escalar a múltiples agentes y permite que estudiantes de distintas carreras de Hybridge voten decisiones clave en vivo.
- **Modelo sugerido:**
  - *Plan Pro / Ultra:* `Gemini 4 Neon (Medium)`
  - *Plan Free (solo Flash):* `Gemini 3.8 Flash (High)`

**Prompt para copiar y pegar:**
```text
/grill-me Quiero construir en vivo una demo web ligera (HTML5, CSS, JS puro y Canvas 2D, sin frameworks ni npm) llamada "Hybridge Runner": un videojuego estilo Google Chrome Dino protagonizado por la mascota oficial de la universidad Hybridge (ya tenemos sus sprites en assets/), acompañado de una landing de campaña ("Copa de Carreras Hybridge") y un dashboard de ROI de Marketing/Negocios. Hazme máximo 4 preguntas cortas de opción múltiple (alcance, obstáculos temáticos, enfoque del dashboard de negocio y escenario de auditoría de ciberseguridad) antes de diseñar la arquitectura.
```

---

### Fase 2 — Arquitectura, Reglas y Contrato Compartido (Min 16–20 | 4 min)

- **Comando `/`:** `/plan` *(opcionalmente con **Orchestrator Mode** activado)*
- **Modo de orquestación:** **Planner → Executor (Plan-and-Execute)**
- **Por qué este modo:** Separa el razonamiento arquitectónico de la escritura paralela. Revisa las reglas de `GEMINI.md` (incluyendo *"Lo que NO DEBE HACER Gemini"*) y crea `css/styles.css` + `js/shared-store.js` como contrato único antes de lanzar el `/swarm`.
- **Modelo sugerido:**
  - *Plan Pro / Ultra:* `Gemini 4 Neon (High)` o `Orchestrator Mode`
  - *Plan Free (solo Flash):* `Gemini 3.8 Flash (High)`

**Prompt para copiar y pegar:**
```text
/plan Con base en las decisiones definidas (Hybridge Runner estilo Chrome Dino con sprites del lobo en assets/; 4 carreras: Software/IA, Videojuegos, Ciberseguridad, Negocios/Marketing; obstáculos temáticos: Bugs, Entregas, Firewall, Correos de Phishing y Drones + Café Hybridge +50 pts; estilo Light Mode Minimalista con paleta azul marino oficial de Hybridge), diseña la arquitectura y crea únicamente la base compartida:
1. Respeta estrictamente el archivo GEMINI.md ya presente en el repo (incluyendo la sección "Lo que NO DEBE HACER Gemini").
2. Estructura del proyecto:
   - index.html y js/landing.js (Landing de campaña Copa de Carreras Hybridge y registro de jugador - dueño: @marketing-ui)
   - game.html y js/game.js (Videojuego estilo Chrome Dino en Canvas 2D con sprites de assets/ y tabla de récords - dueño: @game-dev)
   - dashboard.html y js/dashboard.js (Ranking real por carrera y simulador interactivo de ROI de campaña gamificada - dueño: @biz-analytics)
   - css/styles.css (sistema visual Light Mode Minimalista con paleta Hybridge, badges por carrera y navbar compartida)
   - js/shared-store.js (contrato único sobre localStorage con carreras, perfil del jugador activo, tabla de récords semilla realista y helpers)
3. Crea ahora mismo solo css/styles.css y js/shared-store.js como contrato base antes de lanzar el equipo paralelo.
```

---

### Fase 3 — Construcción Multidisciplinaria en Paralelo (Min 20–31 | 11 min)

- **Comando `/`:** `/swarm`
- **Modo de orquestación:** **Agent Swarm — Coordinador + Workers en Paralelo en Tablero Compartido (*Sectioning* + Verificador Adversario)**
- **Por qué este modo:** Las 3 vistas viven en archivos independientes y se programan simultáneamente, pero comparten `shared-store.js`, los sprites en `assets/` y la navegación común, necesitando coordinación horizontal y un `@verifier` adversario.
- **Modelo sugerido (*Model Tiering* de Google):**
  - *Plan Pro / Ultra:* Coordinador en `Gemini 4 Neon (High)` · Workers en `Gemini 4 Hydrogen` o `Gemini 3.8 Flash (Medium)`.
  - *Plan Free (solo Flash):* Coordinador en `Gemini 3.8 Flash (High)` · Workers en `Gemini 3.8 Flash (Medium)`.

**Prompt para copiar y pegar:**
```text
/swarm Vamos a construir en paralelo las 3 vistas de Hybridge Runner respetando GEMINI.md, css/styles.css y el contrato de js/shared-store.js. Coordina a este equipo de 4 agentes especializados (usa modelos rápidos para los workers):

1. @game-dev (dueño exclusivo de game.html y js/game.js): construye el videojuego estilo Chrome Dino en HTML5 Canvas 2D usando los sprites de assets/ (wolf-run-1.png y wolf-run-2.png alternando al correr, wolf-jump.png al saltar, wolf-duck.png al agacharse; nunca voltear horizontalmente para mantener legible "HYBRIDGE"). Incluye controles Espacio/↑/toque para saltar y ↓ para agacharse, obstáculos de suelo (Bugs, Entregas, Firewall), obstáculos aéreos para agacharse (Correos de Phishing y Drones), coleccionable Café Hybridge (+50 pts), aceleración progresiva, audio synth opcional (Web Audio API) y tabla de récords sincronizada con shared-store.js.
2. @marketing-ui (dueño exclusivo de index.html y js/landing.js): construye la landing de campaña "Copa de Carreras Hybridge" mostrando a assets/wolf-wave.png en el hero, marcador en vivo por carrera, beneficios/premios del torneo, formulario rápido de jugador (nickname, carrera y lema opcional para el ranking) y CTA directo a game.html.
3. @biz-analytics (dueño exclusivo de dashboard.html y js/dashboard.js): construye el dashboard de Marketing y Negocios leyendo partidas y puntajes reales desde shared-store.js, mostrando KPIs, gráfica limpia en SVG de puntos por carrera y un simulador interactivo de ROI de campaña gamificada con sliders (jugadores proyectados, % conversión a leads, patrocinios en MXN y costo de premios) calculando CPL, leads generados y ROI neto.
4. @verifier: cuando los tres terminen, verifica navegación consistente entre index.html, game.html y dashboard.html, revisa cero errores de sintaxis JS y confirma que todas las rutas de assets/ y shared-store.js funcionen.
```

> **Escenario controlado de Ciberseguridad:** Si el campo *"Lema / Grito de carrera"* del jugador se renderiza en la Tabla de Récords mediante `innerHTML` sin sanitizar, el auditor de Ciberseguridad de Fase 4 lo detectará como `severity: "high"` (XSS) y lo parcheará a `textContent` en vivo.

---

### Fase 4 — Auditoría Determinista Multi-Carrera + Parcheo Automático (Min 31–38 | 7 min)

- **Primitiva:** **Dynamic Workflow (`run_workflow`)** en Python
- **Modo de orquestación:** **Workflow Determinista (*Fan-out / Fan-in* + *Evaluator-Optimizer* con JSON Schema)**
- **Por qué este modo:** El código Python controla el flujo (`phase`, `parallel`, `agent` con `schema`) garantizando una auditoría objetiva, repetible y aislada del contexto principal, generando `audit-report.html` y aplicando automáticamente los parches `high`.
- **Modelo sugerido:**
  - *Plan Pro / Ultra:* Orquestador en `Gemini 4 Neon (Medium)` · Auditores con `model="flash"`.
  - *Plan Free (solo Flash):* `Gemini 3.8 Flash (Medium)`.

**Prompt para copiar y pegar:**
```text
Ejecuta un workflow dinámico usando run_workflow (script en Python) con dos fases deterministas para auditar Hybridge Runner:

Fase 1 ("Auditoria Paralela"): usa parallel() para lanzar 3 agentes auditores independientes con model="flash" que devuelvan estrictamente un JSON Schema con {area, score_0_100, summary, findings: [{severity: "high"|"medium"|"low", file, issue, recommendation}]}:
- Auditor 1 (Ciberseguridad): revisa index.html, game.html, dashboard.html y js/*.js buscando XSS (innerHTML/eval en nickname o lema del leaderboard), manipulación trivial de puntajes en localStorage (score tampering) y validación insuficiente de entradas.
- Auditor 2 (Marketing y Conversión): revisa index.html y dashboard.html evaluando claridad de la campaña universitaria, fuerza del CTA hacia el juego, fricción del registro y utilidad de las métricas de ROI/CPL.
- Auditor 3 (Ingeniería de Software, Videojuegos y UX): revisa game.html, js/game.js, css/styles.css y js/shared-store.js evaluando hitboxes, rendimiento del loop requestAnimationFrame, accesibilidad de controles, responsividad y resiliencia de localStorage.

Fase 2 ("Reporte y Correccion"):
- Con el JSON consolidado, genera audit-report.html (mismo estilo Light Mode Hybridge y conectado a la navbar) mostrando el Scorecard ejecutivo con las 3 calificaciones y hallazgos priorizados.
- Si existen hallazgos con severity == "high" en Ciberseguridad o Software/Videojuegos, aplica automáticamente los parches en el código y documenta en audit-report.html el antes y después de cada corrección.
```

---

### Fase 5 — Validación End-to-End en Vivo en Chrome (Min 38–43 | 5 min)

- **Comando `/`:** `/browser`
- **Modo de orquestación:** **Subagente Especializado Aislado (Chrome DevTools)**
- **Por qué este modo:** Aísla el ruido del DOM/consola fuera del hilo principal y muestra al público a la IA probando la landing, jugando en vivo con el lobo de Hybridge y revisando el dashboard.
- **Modelo sugerido:**
  - *Plan Pro / Ultra:* `Gemini 4 Neon (Medium)`
  - *Plan Free (solo Flash):* `Gemini 3.8 Flash (Medium)`

**Prompt para copiar y pegar:**
```text
Levanta un servidor local en el puerto 8000 (python3 -m http.server 8000) y usa /browser para abrir http://localhost:8000 y verificar Hybridge Runner en vivo:
1. En index.html, confirma que aparece la mascota de Hybridge saludando y registra a un jugador de Ciberseguridad con un lema de prueba.
2. Navega a game.html, inicia una partida, realiza un salto y una agachada para confirmar que el Canvas y los sprites del lobo responden sin errores de consola.
3. Entra a dashboard.html, verifica el ranking por carrera y mueve un slider del simulador de ROI para comprobar que CPL y ROI se recalculan en tiempo real.
4. Abre audit-report.html para mostrar el Scorecard final y los parches aplicados.
```

---

### Fase 6 — Cierre: Memoria, Automatización y Escala (Min 43–48 | 5 min)

- **`/learn` (Memoria reutilizable):**
  ```text
  /learn Convierte nuestras reglas anti-XSS en leaderboards, validaciones de puntaje y checklist de auditoría multi-carrera en una skill reutilizable para futuros proyectos en Hybridge.
  ```
- **`/schedule`:** Explicar cómo Marketing/Administración programaría un corte diario automático de la Copa de Carreras y CPL.
- **`/teamwork` y `/goal`:** Cuándo escalar de un `/swarm` de minutos a proyectos largos de días o semanas con hitos auditables.

---

## 5. Tabla Resumen de Modelos y Modos de Orquestación

| Fase | Comando / Primitiva | Modo de Orquestación | Plan Pro / Ultra (Ideal) | Plan Free (Solo 3.8 Flash) |
| :--- | :--- | :--- | :--- | :--- |
| **1. Alcance** | `/grill-me` | Human-in-the-Loop | `Gemini 4 Neon (Medium)` | `Gemini 3.8 Flash (High)` |
| **2. Arquitectura** | `/plan` | Planner → Executor | `Gemini 4 Neon (High)` / `Orchestrator` | `Gemini 3.8 Flash (High)` |
| **3. Construcción** | `/swarm` | Coordinador + Workers en tablero | Coord: `Neon (High)` · Workers: `Hydrogen` / `3.8 Flash` | Coord: `3.8 Flash (High)` · Workers: `3.8 Flash (Medium)` |
| **4. Auditoría** | `run_workflow` | Workflow Determinista (Fan-out + JSON) | Orq: `Neon (Medium)` · Auditores: `flash` | `Gemini 3.8 Flash (Medium)` |
| **5. Verificación** | `/browser` | Subagente aislado especializado | `Gemini 4 Neon (Medium)` | `Gemini 3.8 Flash (Medium)` |
| **6. Cierre** | `/learn` · `/schedule` · `/teamwork` | Memoria, Cron y Escala Multi-Hito | `Gemini 4 Hydrogen` / `3.8 Flash` | `Gemini 3.8 Flash (Medium)` |
