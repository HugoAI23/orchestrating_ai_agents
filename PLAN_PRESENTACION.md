# Plan de Ejecución — Presentación: Orquestación de Agentes de IA en Google Antigravity

- **Fecha de la sesión:** 10 de diciembre de 2026
- **Duración:** 45–50 minutos (en línea)
- **Audiencia:** Público mixto universitario — Ingeniería en Software, Videojuegos, Ciberseguridad e IA + Marketing, Administración y Negocios.
- **Proyecto de demostración:** **EventPulse** — Portal de un **Congreso + Hackathon híbrido de 1 día** con 4 tracks por carrera (`Software / IA`, `Videojuegos`, `Ciberseguridad`, `Negocios / Marketing`).
- **Enfoque metodológico:** Estructuras de orquestación de **Google** (Antigravity + ADK / Cloud) contrastadas con principios compartidos por **Anthropic (Claude)** (*Workflows deterministas vs. Agentes autónomos*, *Ingeniería de contexto* y *Model Tiering*).

---

## 1. Definición de Producto (Decisiones de `/grill-me`)

- **Formato del evento:** Congreso + Hackathon híbrido de 1 día con 4 tracks por carrera:
  - **Software / IA** *(badge índigo)*
  - **Videojuegos** *(badge morado)*
  - **Ciberseguridad** *(badge rojo/coral)*
  - **Negocios / Marketing** *(badge esmeralda)*
- **Boletos y monetización (MXN):**
  - **Estudiante:** `$0 MXN` *(gratis con cupo limitado a 120 lugares)*
  - **Pro / Externo:** `$350 MXN` *(acceso total + constancia + workshops)*
  - **Patrocinador:** `$5,000 MXN` *(stand + mención de marca + 5 pases Pro)*
- **Estilo visual:** **Light Mode Minimalista** con **badges de color por carrera** (alto contraste, súper legible en videollamadas con compresión).
- **Escenario realista de Ciberseguridad:** El formulario incluye un campo opcional de *"Nota / Bio para tu gafete"* que en Fase 3 se renderiza sin sanitizar en la vista previa del pase, permitiendo que el auditor de Ciberseguridad de Fase 4 (`run_workflow`) detecte una vulnerabilidad **XSS (`severity: "high"`)** real y la parchee automáticamente en vivo.

### Arquitectura de 4 Vistas Conectadas (100% local, HTML5 + CSS3 + JS puro + SVG)
1. `index.html` — **Landing del Evento** *(Marketing / Negocios)*: hero minimalista, cuenta regresiva, tracks con badges de color, planes de boletos con cupo en vivo y formulario de registro.
2. `agenda.html` + `js/agenda.js` — **Agenda Interactiva y Pase Digital** *(Software / Videojuegos / UX)*: filtros por track, constructor **"Mi Agenda"** con **detector automático de choques de horario** y **Pase Digital con QR en SVG** personalizado.
3. `dashboard.html` + `js/dashboard.js` — **Panel de Dirección y Finanzas** *(Administración / Negocios)*: aforo e ingresos reales desde `shared-store.js`, gráfica SVG por track y **simulador interactivo de punto de equilibrio** (boletos Pro + patrocinadores vs. costos fijos).
4. `audit-report.html` — **Scorecard de Auditoría** *(Ciberseguridad / Marketing / Software)*: generado automáticamente por `run_workflow` en Python con validación JSON Schema + registro de parches aplicados.

### ¿Por qué HTML5 + CSS3 + Vanilla JS (ES Modules) + SVG?
- **Cero fricción en vivo:** sin `npm install`, sin compiladores ni dependencias externas que fallen con el Wi-Fi universitario.
- **Servidor instantáneo:** `python3 -m http.server 8000` (o `./demo.sh serve`).
- **Propiedad estricta de archivos:** cada agente del `/swarm` edita archivos independientes sin colisiones.

---

## 2. Cronograma General (48 minutos + Q&A)

| Minuto | Bloque | Contenido / Comando |
| :---: | :--- | :--- |
| **00–08** | Marco teórico | De chatbot a equipos de agentes: ingeniería de contexto, Workflows vs. Agentes (Google + Anthropic). |
| **08–12** | Mapa de Antigravity | Estructuras de Google, comandos `/` y dónde ver subagentes (Agent Side Panel / Auxiliary Pane). |
| **12–16** | **Fase 1** | `/grill-me` — Entrevista interactiva con participación del público. |
| **16–20** | **Fase 2** | `/plan` — Arquitectura, `GEMINI.md` y contrato compartido (`shared-store.js`). |
| **20–31** | **Fase 3** | `/swarm` — 4 agentes multidisciplinarios construyendo en paralelo. |
| **31–38** | **Fase 4** | `run_workflow` — Auditoría determinista (*Fan-out / Fan-in* + JSON Schema) + parcheo XSS en vivo. |
| **38–43** | **Fase 5** | `/browser` — Subagente probando registro, pase QR, detector de choques y finanzas en Chrome. |
| **43–48** | **Fase 6** | Cierre (`/learn`, `/schedule`, `/teamwork`, `/goal`) + Q&A. |

---

## 3. Control Reversible con `demo.sh` (Práctica, Revisores y Plan B en Vivo)

Antes de cada ensayo, demostración a revisores o presentación real:
- `./demo.sh reset` → Reinicia la rama desechable `live-demo` exactamente al estado limpio de `main` (sin borrar tus PDFs ignorados) y detiene cualquier servidor en el puerto `8000`. **Abre una conversación nueva en Antigravity** para memoria limpia.
- `./demo.sh jump 2` / `3` / `4` → Salta en 1 segundo al resultado verificado de esa fase (`checkpoint-2-plan`, `checkpoint-3-swarm`, `checkpoint-4-audit`).
- `./demo.sh serve` → Levanta `http://localhost:8000` para inspección rápida.
- `./demo.sh status` → Muestra rama actual y checkpoints disponibles.

---

## 4. Plan Detallado por Fases (Modos, Comandos, Modelos y Prompts)

### Fase 1 — Alineación Interactiva con el Público (Min 12–16 | 4 min)

- **Comando `/`:** `/grill-me`
- **Modo de orquestación:** **Human-in-the-Loop Scoping (Agente consultivo único)**
- **Por qué este modo:** Elimina ambigüedad antes de paralelizar agentes y permite involucrar a estudiantes de distintas carreras votando decisiones clave en vivo.
- **Modelo sugerido:**
  - *Plan Pro / Ultra:* `Gemini 4 Neon (Medium)` — gran criterio de producto/negocio y baja latencia.
  - *Plan Free (solo Flash):* `Gemini 3.8 Flash (High)`.

**Prompt para copiar y pegar:**
```text
/grill-me Quiero construir en vivo una demo web ligera (HTML5, CSS y JS puro, sin frameworks ni npm) llamada "EventPulse": el portal de un congreso + hackathon universitario híbrido de 1 día con 4 tracks (Software/IA, Videojuegos, Ciberseguridad y Negocios/Marketing). Incluye landing con registro de boletos, agenda interactiva con pase digital QR y dashboard financiero. Hazme máximo 4 preguntas cortas de opción múltiple (enfoque, esquema de boletos, estilo visual y enfoque de auditoría) para alinear decisiones antes de planear.
```

---

### Fase 2 — Arquitectura, Reglas y Contrato Compartido (Min 16–20 | 4 min)

- **Comando `/`:** `/plan` *(opcionalmente con **Orchestrator Mode** activado)*
- **Modo de orquestación:** **Planner → Executor (Plan-and-Execute)**
- **Por qué este modo:** Separa el razonamiento arquitectónico de la escritura paralela. Define `GEMINI.md` (reglas globales y propiedad de archivos), `css/styles.css` (Light Mode Minimalista + badges por carrera) y `js/shared-store.js` (catálogo de charlas, boletos en MXN y persistencia) para que ningún agente se pise ni invente interfaces distintas.
- **Modelo sugerido:**
  - *Plan Pro / Ultra:* `Gemini 4 Neon (High)` o `Orchestrator Mode`.
  - *Plan Free (solo Flash):* `Gemini 3.8 Flash (High)`.

**Prompt para copiar y pegar:**
```text
/plan Con base en las decisiones definidas (Congreso + Hackathon híbrido de 1 día con 4 tracks: Software/IA, Videojuegos, Ciberseguridad, Negocios/Marketing; boletos en MXN: Estudiante $0 con cupo de 120, Pro/Externo $350, Patrocinador $5,000; estilo Light Mode Minimalista con badges de color por carrera), diseña la arquitectura de EventPulse y crea únicamente la base compartida:
1. Revisa y actualiza si hace falta el archivo GEMINI.md ya presente en el repo (que incluye las reglas obligatorias y la sección "Lo que NO DEBE HACER Gemini": archivos protegidos, cero dependencias externas, anti-XSS, precios autoritativos y propiedad exclusiva de archivos).
2. Estructura del proyecto:
   - index.html y js/landing.js (Landing, countdown, boletos y registro - dueño: @marketing-ui)
   - agenda.html y js/agenda.js (Agenda por carrera, detector de choques de horario y pase digital QR en SVG - dueño: @product-dev)
   - dashboard.html y js/dashboard.js (Aforo real por track y simulador interactivo de punto de equilibrio - dueño: @biz-analytics)
   - css/styles.css (sistema de diseño Light Mode Minimalista con variables CSS, badges por carrera y navbar compartida)
   - js/shared-store.js (contrato único sobre localStorage con catálogo de 8 sesiones con al menos 2 pares en el mismo horario para probar choques, precios fijos de boletos, asistentes iniciales realistas y helpers de lectura/escritura)
3. Crea ahora mismo solo css/styles.css y js/shared-store.js (respetando GEMINI.md) como contrato base antes de lanzar el equipo paralelo.
```

---

### Fase 3 — Construcción Multidisciplinaria en Paralelo (Min 20–31 | 11 min)

- **Comando `/`:** `/swarm`
- **Modo de orquestación:** **Agent Swarm — Coordinador + Workers en Paralelo en Tablero Compartido (*Sectioning* + Verificador Adversario)**
- **Por qué este modo:** Las 3 vistas están en archivos separados y se construyen simultáneamente, pero comparten datos (`shared-store.js`) y navegación, por lo que requieren coordinación por `@menciones` en tablero compartido y validación final por `@verifier`.
- **Modelo sugerido (*Model Tiering* de Google):**
  - *Plan Pro / Ultra:* Coordinador en `Gemini 4 Neon (High)` · Workers en `Gemini 4 Hydrogen` o `Gemini 3.8 Flash (Medium)`.
  - *Plan Free (solo Flash):* Coordinador en `Gemini 3.8 Flash (High)` · Workers en `Gemini 3.8 Flash (Medium)`.

**Prompt para copiar y pegar:**
```text
/swarm Vamos a construir en paralelo las 3 vistas de EventPulse respetando GEMINI.md, css/styles.css (Light Mode Minimalista con badges por carrera) y el contrato de js/shared-store.js. Coordina a este equipo de 4 agentes especializados (usa modelos rápidos para los workers):

1. @marketing-ui (dueño exclusivo de index.html y js/landing.js): construye la landing del evento con hero limpio, cuenta regresiva funcional al 10 de diciembre, tarjetas de los 4 tracks con sus badges de color, tabla de boletos (Estudiante $0 con cupo restante en vivo, Pro/Externo $350 MXN, Patrocinador $5,000 MXN) y formulario de registro con campo opcional "Nota / Bio para tu gafete" que guarde al asistente en shared-store.js y muestre confirmación con enlace a agenda.html.
2. @product-dev (dueño exclusivo de agenda.html y js/agenda.js): construye la agenda interactiva filtrable por track, botón "Agregar a Mi Agenda" que detecta automáticamente choques de horario y muestra una alerta visual clara, y una tarjeta de Pase Digital con código QR determinista en SVG para el último asistente registrado (mostrando su nombre, boleto, track y nota del gafete).
3. @biz-analytics (dueño exclusivo de dashboard.html y js/dashboard.js): construye el panel de dirección que lee asistentes e ingresos reales desde shared-store.js, muestra KPIs y una gráfica limpia en SVG por track, e incluye un simulador interactivo de punto de equilibrio con sliders (boletos Pro, patrocinadores y costos fijos en MXN) calculando ingresos, margen y porcentaje de equilibrio.
4. @verifier: cuando los tres terminen, verifica navegación consistente entre index.html, agenda.html y dashboard.html, revisa cero errores de sintaxis JS y confirma que las 3 páginas usan correctamente shared-store.js.
```

> **Nota para el escenario realista de Ciberseguridad:** Si el campo *"Nota / Bio para tu gafete"* se renderiza en la tarjeta del pase digital mediante `innerHTML` sin sanitizar (un error real muy común en prototipos rápidos), el auditor de Fase 4 lo detectará automáticamente como `severity: "high"` (XSS) y lo parcheará a `textContent` en vivo.

---

### Fase 4 — Auditoría Determinista Multi-Carrera + Parcheo Automático (Min 31–38 | 7 min)

- **Primitiva:** **Dynamic Workflow (`run_workflow`)** en Python
- **Modo de orquestación:** **Workflow Determinista (*Fan-out / Fan-in* + *Evaluator-Optimizer* con JSON Schema)**
- **Por qué este modo:** Contrasta con `/swarm`: aquí el código Python dicta el flujo (`phase`, `parallel`, `agent` con `schema`) para ejecutar una auditoría repetible, objetiva y sin contaminar el contexto principal, generando el Scorecard y parcheando automáticamente fallos `high`.
- **Modelo sugerido:**
  - *Plan Pro / Ultra:* Orquestador en `Gemini 4 Neon (Medium)` · Auditores en `model="flash"`.
  - *Plan Free (solo Flash):* `Gemini 3.8 Flash (Medium)`.

**Prompt para copiar y pegar:**
```text
Ejecuta un workflow dinámico usando run_workflow (script en Python) con dos fases deterministas para auditar EventPulse:

Fase 1 ("Auditoria Paralela"): usa parallel() para lanzar 3 agentes auditores independientes con model="flash" que devuelvan estrictamente un JSON Schema con {area, score_0_100, summary, findings: [{severity: "high"|"medium"|"low", file, issue, recommendation}]}:
- Auditor 1 (Ciberseguridad): revisa index.html, agenda.html, dashboard.html y js/*.js buscando XSS (innerHTML/eval en campos de usuario como nombre o nota del gafete), manipulación de precios de boletos en el cliente y validación insuficiente de entradas.
- Auditor 2 (Marketing y Conversión): revisa index.html y dashboard.html evaluando claridad de la propuesta del evento, fuerza del CTA, fricción del registro y atractivo de los niveles de boletos/patrocinios.
- Auditor 3 (Ingeniería de Software y UX): revisa el detector de choques de horario en agenda.js, accesibilidad, responsividad y manejo de errores cuando no hay registros previos.

Fase 2 ("Reporte y Correccion"):
- Con el JSON consolidado, genera audit-report.html (en el mismo estilo Light Mode Minimalista y conectado a la navbar) mostrando un Scorecard ejecutivo con las 3 calificaciones y los hallazgos priorizados.
- Si existen hallazgos con severity == "high" en Ciberseguridad o Software, aplica automáticamente los parches en el código fuente y documenta en audit-report.html el antes y después de cada corrección.
```

---

### Fase 5 — Validación End-to-End en Vivo en Chrome (Min 38–43 | 5 min)

- **Comando `/`:** `/browser`
- **Modo de orquestación:** **Subagente Especializado Aislado (Chrome DevTools)**
- **Por qué este modo:** Mantiene todo el ruido del DOM, capturas y logs de consola fuera de la conversación principal mientras el auditorio ve a la IA probar el sitio real en Chrome.
- **Modelo sugerido:**
  - *Plan Pro / Ultra:* `Gemini 4 Neon (Medium)`.
  - *Plan Free (solo Flash):* `Gemini 3.8 Flash (Medium)`.

**Prompt para copiar y pegar:**
```text
Levanta un servidor local en el puerto 8000 (python3 -m http.server 8000) y usa /browser para abrir http://localhost:8000 y verificar EventPulse en vivo:
1. En index.html, revisa el diseño Light Mode Minimalista y registra a un asistente de prueba en el track de Ciberseguridad con boleto Pro ($350) y una nota de gafete.
2. Navega a agenda.html, confirma que aparece su Pase Digital con QR en SVG, filtra por track y selecciona dos sesiones del mismo horario para comprobar que aparece la alerta de choque.
3. Entra a dashboard.html, verifica que el nuevo asistente y los $350 MXN se reflejan en los KPIs reales y mueve un slider del simulador de punto de equilibrio.
4. Abre audit-report.html para mostrar el Scorecard final y los parches aplicados, y confirma si hubo cero errores en consola.
```

---

### Fase 6 — Cierre: Memoria, Automatización y Escala (Min 43–48 | 5 min)

- **`/learn` (Memoria reutilizable):**
  ```text
  /learn Convierte nuestras reglas anti-XSS en frontend y el checklist de auditoría multi-carrera (Ciberseguridad, Marketing, Software) en una skill reutilizable para futuros proyectos web.
  ```
- **`/schedule` (Operación periódica):** Mostrar cómo Administración programaría un corte diario de registros y punto de equilibrio.
- **`/teamwork` y `/goal` (Escala multi-hito):** Explicar cuándo escalar de un `/swarm` de minutos a proyectos largos de días o semanas con compuertas de auditoría.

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
