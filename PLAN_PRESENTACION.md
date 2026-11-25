# Plan de Ejecución — Presentación: Orquestación de Agentes de IA en Google Antigravity

- **Fecha de la sesión:** 10 de diciembre de 2026
- **Duración:** 45–50 minutos (en línea)
- **Audiencia:** Público mixto universitario — Ingeniería en Software, Videojuegos, Ciberseguridad e IA + Marketing, Administración y Negocios.
- **Proyecto de demostración:** **Studio-in-a-Box** — Lanzamiento en vivo de un Mini-Juego Web + Landing Comercial + Dashboard de Negocio + Auditoría Multi-Carrera.
- **Enfoque metodológico:** Estructuras de orquestación de **Google** (Antigravity + ADK / Cloud) contrastadas con principios compartidos por **Anthropic (Claude)** (*Workflows deterministas vs. Agentes autónomos*, *Ingeniería de contexto* y *Model Tiering*).

---

## 1. Concepto del Proyecto y Stack Técnico

El objetivo es construir en vivo un producto web interactivo completo con **4 vistas conectadas** para que cada disciplina de la audiencia se vea representada por un agente:

1. `index.html` — **Landing Comercial** *(Marketing / Negocios)*: propuesta de valor, planes de monetización, formulario de registro beta y CTA directo al juego.
2. `game.html` + `js/game.js` — **Mini-Juego Arcade en Canvas 2D** *(Videojuegos / Software)*: jugable con teclado/mouse, puntuación, vidas, dificultad progresiva y guardado de partidas.
3. `dashboard.html` + `js/dashboard.js` — **Dashboard de KPIs y Simulador de Ingresos** *(Administración / Negocios)*: métricas reales de partidas/registros + simulador interactivo de usuarios, conversión, precio y LTV/CAC.
4. `audit-report.html` — **Scorecard de Auditoría** *(Ciberseguridad / Marketing / Software)*: generado automáticamente mediante un workflow determinista en Python con validación por JSON Schema.

### ¿Por qué HTML5 + CSS3 + Vanilla JS (ES Modules) + Canvas 2D?
- **Cero fricción en vivo:** sin `npm install`, sin compiladores ni dependencias externas que puedan fallar con la red de la universidad.
- **Servidor instantáneo:** `python3 -m http.server 8000`.
- **Propiedad limpia de archivos:** cada agente del `/swarm` edita archivos independientes, evitando conflictos de integración.
- **Transparencia pedagógica:** perfiles técnicos ven código limpio y perfiles de negocio entienden inmediatamente el resultado visual.

---

## 2. Cronograma General (48 minutos + Q&A)

| Minuto | Bloque | Contenido / Comando |
| :---: | :--- | :--- |
| **00–08** | Marco teórico | De un chatbot a equipos de agentes: ingeniería de contexto, Workflows vs. Agentes (Google + Anthropic). |
| **08–12** | Mapa de Antigravity | Estructuras de Google, comandos `/` y dónde monitorear subagentes (Agent Side Panel / Auxiliary Pane). |
| **12–16** | **Fase 1** | `/grill-me` — Entrevista interactiva con participación del público. |
| **16–20** | **Fase 2** | `/plan` — Arquitectura, `GEMINI.md` y contrato compartido. |
| **20–31** | **Fase 3** | `/swarm` — 4 agentes multidisciplinarios construyendo en paralelo. |
| **31–38** | **Fase 4** | `run_workflow` — Auditoría determinista (*Fan-out / Fan-in* + JSON Schema) y corrección. |
| **38–43** | **Fase 5** | `/browser` — Subagente probando la app y el juego en vivo en Chrome. |
| **43–48** | **Fase 6** | Cierre (`/learn`, `/schedule`, `/teamwork`, `/goal`) + Q&A. |

---

## 3. Fase 0 — Preparación Previa (antes del 10 de diciembre)

1. Verificar que el repositorio esté limpio en `main` y probar `python3 -m http.server 8000`.
2. Confirmar la cuenta iniciada en Antigravity IDE / Antigravity 2.0 y los modelos disponibles (ver Sección 5).
3. Hacer un ensayo general y guardar **tags de respaldo en Git** (`backup-f2-plan`, `backup-f3-swarm`, `backup-f4-audit`) para poder saltar a cualquier fase con `git checkout` si hay retrasos de red en vivo.
4. Ajustar zoom/fuente del IDE y dejar abierto el panel de **Subagentes** para que la audiencia observe el paralelismo en tiempo real.

---

## 4. Plan Detallado por Fases (Modos, Comandos, Modelos y Prompts)

### Fase 1 — Alineación Interactiva de Producto (Min 12–16 | 4 min)

- **Comando `/`:** `/grill-me`
- **Modo de orquestación:** **Human-in-the-Loop Scoping (Agente consultivo único)**
- **Por qué este modo:** Evita asumir requisitos ambiguos antes de escalar a múltiples agentes. En ingeniería real y en negocio, primero se acota el alcance. Además, involucra a la audiencia en vivo permitiendo que voten la temática y el modelo de monetización.
- **Modelo sugerido:**
  - *Plan Pro / Ultra:* `Gemini 4 Neon (Medium)` — excelente criterio de producto/negocio y baja latencia.
  - *Plan Free (solo Flash):* `Gemini 3.8 Flash (High)`.

**Prompt para copiar y pegar:**
```text
/grill-me Quiero construir en vivo una demo web ligera (HTML5, CSS y JS puro, sin frameworks ni npm) de un lanzamiento de producto llamado "Studio-in-a-Box": incluye un mini-juego arcade en Canvas 2D, una landing comercial para captar usuarios y un dashboard de métricas de negocio. Hazme máximo 4 preguntas cortas de opción múltiple (temática del juego, modelo de monetización, público objetivo y estilo visual) para alinear las decisiones antes de planear la arquitectura.
```

---

### Fase 2 — Arquitectura, Reglas y Contrato Compartido (Min 16–20 | 4 min)

- **Comando `/`:** `/plan` *(opcionalmente con **Orchestrator Mode** activado)*
- **Modo de orquestación:** **Planner → Executor (Plan-and-Execute)**
- **Por qué este modo:** Separa el razonamiento arquitectónico de la ejecución masiva. Definir `GEMINI.md` (reglas globales de seguridad y estilo) y `js/shared-store.js` (contrato de datos único) antes de paralelizar evita colisiones de archivos y discrepancias entre agentes.
- **Modelo sugerido:**
  - *Plan Pro / Ultra:* `Gemini 4 Neon (High)` o `Orchestrator Mode` (planeador de alto razonamiento + ejecutor rápido).
  - *Plan Free (solo Flash):* `Gemini 3.8 Flash (High)`.

**Prompt para copiar y pegar:**
```text
/plan Con base en las decisiones que acabamos de definir, diseña la arquitectura del proyecto y crea únicamente la base compartida (sin programar todavía las 3 vistas completas):
1. Un archivo GEMINI.md con reglas obligatorias para todos los agentes: diseño responsive consistente, código seguro (sin innerHTML con datos de usuario para evitar XSS), y mapa estricto de qué archivo pertenece a cada módulo.
2. Estructura de carpetas:
   - index.html (Landing comercial - dueño: @marketing-ui)
   - game.html y js/game.js (Mini-juego Canvas 2D - dueño: @game-dev)
   - dashboard.html y js/dashboard.js (KPIs y simulador de negocio - dueño: @biz-analytics)
   - css/styles.css (sistema de diseño base con variables CSS y barra de navegación compartida)
   - js/shared-store.js (contrato único sobre localStorage para guardar sesiones de juego, puntajes y registros beta)
3. Crea ahora mismo solo GEMINI.md, css/styles.css y js/shared-store.js para que sirvan de contrato antes de lanzar el equipo paralelo.
```

---

### Fase 3 — Construcción Multidisciplinaria en Paralelo (Min 20–31 | 11 min)

- **Comando `/`:** `/swarm`
- **Modo de orquestación:** **Agent Swarm — Coordinador + Workers en Paralelo en Tablero Compartido (*Sectioning* + Verificador Adversario)**
- **Por qué este modo:** Existen 3 módulos independientes en archivos separados que pueden ejecutarse al mismo tiempo, pero requieren coordinación horizontal (navegación y eventos compartidos en `shared-store.js`) más una revisión independiente antes de integrar (`@verifier`). El chat principal actúa como coordinador y los workers colaboran en un tablero compartido usando `@menciones`.
- **Modelo sugerido (*Model Tiering* de Google):**
  - *Plan Pro / Ultra:* Coordinador en `Gemini 4 Neon (High)` · Workers (`@game-dev`, `@marketing-ui`, `@biz-analytics`, `@verifier`) en `Gemini 4 Hydrogen` o `Gemini 3.8 Flash (Medium)` para máxima velocidad en vivo y eficiencia de cuota.
  - *Plan Free (solo Flash):* Coordinador en `Gemini 3.8 Flash (High)` · Workers en `Gemini 3.8 Flash (Medium)`.

**Prompt para copiar y pegar:**
```text
/swarm Vamos a construir en paralelo las 3 vistas del producto respetando GEMINI.md, css/styles.css y el contrato de js/shared-store.js. Coordina a este equipo de 4 agentes especializados (usa modelos rápidos para los workers para priorizar velocidad):

1. @game-dev (dueño exclusivo de game.html y js/game.js): construye el mini-juego arcade jugable en HTML5 Canvas 2D con controles de teclado/mouse, sistema de puntaje, vidas, dificultad progresiva, botón de reinicio y guardado de partidas/puntajes usando shared-store.js.
2. @marketing-ui (dueño exclusivo de index.html): construye la landing comercial con hero atractivo, propuesta de valor, tabla de planes/monetización, formulario funcional de registro beta (guardando en shared-store.js sin usar innerHTML inseguro) y CTA directo a game.html y dashboard.html.
3. @biz-analytics (dueño exclusivo de dashboard.html y js/dashboard.js): construye el tablero de métricas de negocio que lee partidas y registros reales desde shared-store.js, muestra gráficas limpias (en Canvas/SVG sin librerías externas pesadas) e incluye un simulador interactivo con sliders de usuarios, conversión y precio para calcular ingresos mensuales y LTV/CAC.
4. @verifier: una vez que los tres terminen, verifica consistencia de navegación entre index.html, game.html y dashboard.html, revisa que no haya errores de sintaxis JS ni rutas rotas, y confirma que todos usan correctamente shared-store.js.
```

---

### Fase 4 — Auditoría Determinista Multi-Carrera + Corrección (Min 31–38 | 7 min)

- **Primitiva:** **Dynamic Workflow (`run_workflow`)** en Python
- **Modo de orquestación:** **Workflow Determinista (*Fan-out / Fan-in* + *Evaluator-Optimizer* con JSON Schema)**
- **Por qué este modo:** Contrasta directamente con `/swarm`. Cuando el proceso debe ser repetible, objetivo y auditable, el **código Python** controla el flujo (`phase`, `parallel`, `agent` con `schema`) y obliga a cada auditor a entregar un JSON estructurado. Así se evita la contaminación de contexto y se automatiza la generación del reporte y las correcciones críticas.
- **Modelo sugerido:**
  - *Plan Pro / Ultra:* Orquestador en `Gemini 4 Neon (Medium)` · Auditores dentro de `parallel()` con `model="flash"`.
  - *Plan Free (solo Flash):* `Gemini 3.8 Flash (Medium)`.

**Prompt para copiar y pegar:**
```text
Ejecuta un workflow dinámico usando run_workflow (script en Python) con dos fases deterministas para auditar el proyecto recién construido:

Fase 1 ("Auditoria Paralela"): usa parallel() para lanzar 3 agentes auditores independientes con model="flash" que devuelvan estrictamente un JSON Schema con {area, score_0_100, summary, findings: [{severity: "high"|"medium"|"low", file, issue, recommendation}]}:
- Auditor 1 (Ciberseguridad): revisa index.html, game.html, dashboard.html y js/*.js buscando XSS (innerHTML/eval), falta de validación de entradas, manipulación trivial de puntajes o datos inseguros en localStorage.
- Auditor 2 (Marketing y Conversión): revisa index.html y dashboard.html evaluando claridad de la propuesta de valor, fuerza del CTA, fricción del formulario y coherencia del modelo de monetización.
- Auditor 3 (Ingeniería de Software y UX): revisa accesibilidad, responsividad, manejo de errores en consola y claridad de controles del juego.

Fase 2 ("Reporte y Correccion"):
- Con el JSON consolidado, genera una página visual audit-report.html (conectada a la navegación) mostrando un Scorecard ejecutivo con las 3 calificaciones y los hallazgos priorizados.
- Si existen hallazgos con severity == "high" en Ciberseguridad o Software, aplica automáticamente las correcciones necesarias en el código y registra en audit-report.html qué se corrigió.
```

---

### Fase 5 — Prueba Visual y Funcional Autónoma en Vivo (Min 38–43 | 5 min)

- **Comando `/`:** `/browser`
- **Modo de orquestación:** **Subagente Especializado con Aislamiento de Contexto (Delegación 1 a 1)**
- **Por qué este modo:** La automatización en navegador genera gran volumen de estado (DOM, capturas, consola). Delegarlo al subagente `/browser` mantiene limpia la conversación principal y demuestra verificación visual end-to-end en vivo.
- **Modelo sugerido:**
  - *Plan Pro / Ultra:* `Gemini 4 Neon (Medium)`.
  - *Plan Free (solo Flash):* `Gemini 3.8 Flash (Medium)`.

**Prompt para copiar y pegar:**
```text
Levanta un servidor local en el puerto 8000 (python3 -m http.server 8000) y luego usa /browser para abrir http://localhost:8000 y hacer una verificación completa en vivo:
1. En index.html, revisa visualmente el diseño, registra un correo de prueba en el formulario beta y haz clic en el CTA para ir al juego.
2. En game.html, inicia una partida, interactúa brevemente con los controles para confirmar que el Canvas responde y que no hay errores en la consola del navegador.
3. Navega a dashboard.html y mueve uno de los sliders del simulador de negocio para confirmar que las métricas y gráficas se actualizan.
4. Abre audit-report.html para mostrar el Scorecard final de Ciberseguridad, Marketing y Software.
Al terminar, dame un resumen corto con el estado de cada vista y si hubo errores en consola.
```

---

### Fase 6 — Cierre: Memoria, Automatización y Escala (Min 43–48 | 5 min)

- **Comandos a presentar conceptualmente (o `/learn` en vivo si sobran 2 minutos):**
  - **`/learn` (Memoria organizacional):** convertir aprendizajes y reglas en una *Skill* reutilizable.
    ```text
    /learn Convierte las reglas de seguridad frontend y el checklist de auditoría de 3 perspectivas que usamos hoy en una skill reutilizable para futuros lanzamientos web de este equipo.
    ```
  - **`/schedule` (Operación periódica):** programar auditorías recurrentes o reportes automáticos tipo cron (muy relevante para Administración y Ciberseguridad).
  - **`/teamwork` y `/goal` (Escala larga):** cuándo pasar de un `/swarm` de minutos a equipos multi-hito de días o tareas autónomas de larga duración con compuertas de auditoría.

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

---

## 6. Checklist de Contingencia para Demo en Vivo

- [ ] Probar previamente el flujo completo y etiquetar los commits de respaldo (`backup-f2-plan`, `backup-f3-swarm`, `backup-f4-audit`).
- [ ] Verificar que el puerto `8000` esté libre antes de empezar (`lsof -i :8000`).
- [ ] Tener abierto el panel de Subagentes / Auxiliary Pane para mostrar la ejecución paralela en pantalla compartida.
- [ ] Llevar una diapositiva resumen comparando **Google (Antigravity + ADK)** y **Anthropic (Claude)** en 4 principios: *Ingeniería de contexto*, *Workflow determinista vs. Agente autónomo*, *Model Tiering* y *Contratos claros*.
