# Especificación Maestra de Diapositivas — Orquestación de Agentes de IA

> **Propósito de este documento:** Guía agnóstica y de alta precisión para que **Grok Bot** construya el deck complementario de la sesión del **10 de diciembre de 2026** en **Universidad Hybridge**, manteniendo el **contenido técnico/conceptual estricto** y dejando **abiertos y flexibles el diseño visual y la distribución espacial** para afinar el resultado final.

---

## Resumen Ejecutivo del Deck

- **Título de la sesión:** Orquestación de Agentes de IA
- **Institución:** Universidad Hybridge
- **Fecha:** 10 de diciembre de 2026
- **Formato y extensión:** **10 diapositivas ultra-minimalistas y sustanciales** (complemento directo de la demostración en vivo definida en `PLAN_PRESENTACION.md`, sin duplicar la demo paso a paso).
- **Duración total de la sesión:** ~48 minutos + Q&A (~18 min en diapositivas distribuidos entre apertura, marco técnico y cierre + ~30 min de demostración en vivo).
- **Audiencia:** Público mixto universitario en línea — Ingeniería en Software, Videojuegos, Ciberseguridad e IA + Marketing, Administración y Negocios.
- **Idioma y tono:** Español claro, directo, humano y riguroso. Se conservan en inglés únicamente los términos técnicos estándar de la industria (*Prompt Engineering*, *Context Engineering*, *Harness Engineering*, *MCP*, *Workflows*, *Swarm*, *Tool Use*, *Sandboxing*, *Guardrails*, *Evals*, *Model Tiering*, *Human-in-the-Loop*).

### Instrucciones rápidas para Hugo Portillo antes de enviarlo a Grok Bot
1. Completa los campos editables `[...]` de la **Diapositiva 2 (Quién soy)** y la **Diapositiva 10 (Contacto/Q&A)**.
2. Adjunta a Grok Bot el archivo oficial del logo de **Universidad Hybridge** (preferentemente en PNG/SVG con fondo transparente, y si existe, una versión clara y una oscura para asegurar contraste).
3. Indica en el Prompt Maestro si deseas comenzar probando la **Opción Estética A (Minimalista Limpio)** o la **Opción Estética B (Frutiger Aero Limpio / Moderno)**, y refina distribución, proporciones o colores en rondas cortas hasta quedar conforme.

---

## 1. Prompt Maestro para Grok Bot (Copiar y Pegar)

```text
Eres un diseñador editorial y arquitecto de presentaciones técnicas de alto nivel. Vas a construir una presentación de exactamente 10 diapositivas (formato 16:9) para la sesión "Orquestación de Agentes de IA" en Universidad Hybridge (10 de diciembre de 2026).

REGLAS DE ORO (NO NEGOCIABLES):
1. CONTENIDO ESTRICTO Y ULTRA-PRECISO: Respeta al pie de la letra todos los conceptos técnicos, definiciones, relaciones, orden narrativo y textos clave especificados en la Sección 4 de este documento. No inventes datos, no omitas conceptos ni cambies el orden de los bloques (en particular, la diapositiva de Google Antigravity debe aparecer ANTES del resto del contenido de ingeniería de agentes y orquestación).
2. DISEÑO Y DISTRIBUCIÓN FLEXIBLES: La disposición espacial sugerida en cada ficha es una guía inicial, NO una camisa de fuerza. Tienes libertad para proponer mejores composiciones, proporciones, diagramas vectoriales limpios o variantes visuales para que el resultado final se vea impecable y podamos afinarlo en iteraciones.
3. LOGO E IDENTIDAD INSTITUCIONAL: Usa el archivo adjunto [LOGO_HYBRIDGE] en prácticamente todas las diapositivas (9 o las 10 diapositivas), ubicado siempre en la mejor posición posible según cada layout (sin deformarlo, con margen de respiro y contraste garantizado) e integrando el nombre "Universidad Hybridge" donde corresponda. NO incluyas mascotas ni ilustraciones de lobos en las diapositivas (la mascota se reserva exclusivamente para la demo en vivo).
4. ESTÉTICA Y PALETA BASE (FLEXIBLE): Toma como punto de partida la dirección visual elegida ([PERFIL A: Minimalista Limpio] o [PERFIL B: Frutiger Aero Limpio/Moderno]) y los colores base de Universidad Hybridge (#1b2a5b azul marino, #2563eb azul acento, #e8f1fc celeste suave, #f8fafc fondo claro, #0f172a texto principal, #475569 texto secundario). Puedes ajustar tonos o contrastes si elevan la claridad visual y la legibilidad en videollamada.
5. CERO "AI SLOP": Prohibido usar gradientes neón morado-cian genéricos, ilustraciones cliché de cerebros brillantes/robots de stock, muros de texto, tarjetas repetitivas idénticas en todas las slides, exceso de emojis como decoración o frases vacías de marketing ("revoluciona el futuro hoy"). Cada diapositiva debe tener espacio negativo generoso, jerarquía tipográfica clara y un diagrama o composición visual propia.

Genera las 10 diapositivas siguiendo la Sección 2, 3 y 4 adjuntas. Si vas a proponer una mejora de distribución en alguna slide, indícamelo brevemente junto al resultado para que pueda aprobar o ajustar.
```

---

## 2. Sistema Visual Flexible y Reglas Anti-AI Slop

### 2.1 Paleta Base Sugerida (Flexible)
Se parte de la paleta oficial de **Universidad Hybridge** (alineada con el proyecto de demostración), abierta a matices o variaciones si mejoran el acabado en el perfil elegido:

| Rol cromático | Color base sugerido | Uso recomendado | Flexibilidad |
| :--- | :--- | :--- | :--- |
| **Primario Institucional** | `#1b2a5b` (Azul Marino Hybridge) | Portada, cierre, títulos principales, encabezados | Puede profundizarse o aclararse ligeramente según el perfil |
| **Acento Interactivo** | `#2563eb` (Azul Vivo) | Destacados, conectores de diagramas, comandos clave | Puede combinarse con cian/agua suave en Frutiger Aero |
| **Tinte / Superficie Suave** | `#e8f1fc` (Celeste Hielo) | Fondos de nodos, cápsulas de contraste, degradados suaves | Ajustable en opacidad |
| **Fondo Principal (Claro)** | `#f8fafc` / `#ffffff` | Slides de contenido para máxima legibilidad en videollamada | Recomendado mantener fondo claro en slides densas |
| **Texto Principal y Secundario** | `#0f172a` / `#475569` | Jerarquía tipográfica con contraste WCAG AA | Mantener alto contraste siempre |
| **Acentos Temáticos (Opcionales)** | `#4f46e5` · `#9333ea` · `#e11d48` · `#059669` | Solo si se referencian las 4 carreras de la demo | Usar con moderación |

---

### 2.2 Dos Perfiles Estéticos Opcionales (Elegir y Afinar con Grok Bot)

#### Opción A — Minimalista Limpio (Editorial / Tecnológico)
- **Sensación:** Precisión arquitectónica, claridad suiza/editorial, foco total en el argumento y los diagramas.
- **Superficies:** Fondos planos `#f8fafc` o `#ffffff` (con Portada, Transición a Demo y Cierre opcionalmente en `#1b2a5b` sólido con texto blanco).
- **Elementos visuales:** Líneas finas (`1px` `#e2e8f0`), diagramas geométricos nítidos, tipografía sans-serif moderna con contraste fuerte entre título (Bold/Semibold) y cuerpo (Regular), y mucho aire alrededor de los bloques.

#### Opción B — Frutiger Aero Limpio / Moderno
- **Sensación:** Luminoso, fresco, optimista y contemporáneo — inspirado en la estética *Frutiger Aero* clásica (luz natural, cielo, vidrio limpio, profundidad suave) pero **depurada al siglo XXI**, sin saturación ni ruido retro excesivo.
- **Superficies:** Degradados muy sutiles de blanco a celeste aire (`#ffffff` → `#e8f1fc` → `#dbeafe`), paneles translúcidos tipo *glassmorphism* ligero (borde blanco semitransparente + sombra difusa muy suave) y curvas orgánicas limpias o destellos de luz muy contenidos.
- **Regla de control para Frutiger Aero:** Prohibido usar texturas de agua/burbujas ruidosas detrás del texto, reflejos *glossy* ilegibles o sombras pesadas que bajen el contraste en videollamada. Todo texto va sobre zonas limpias de alto contraste.

---

### 2.3 Directiva del Logo de Universidad Hybridge (`[LOGO_HYBRIDGE]`)
- **Presencia obligatoria:** El slot `[LOGO_HYBRIDGE]` aparece en **prácticamente todas las diapositivas** (idealmente en las **10/10** o **9/10** si la Slide 7 de transición busca impacto puro, aunque se recomienda mantenerlo discreto también ahí para llegar a 10/10).
- **Posición óptima:**
  - En **Portada (Slide 1)** y **Cierre (Slide 10)**: tamaño protagonista o co-protagonista junto al nombre completo **"Universidad Hybridge"**.
  - En **Slides de contenido (Slides 2 a 9)**: posición consistente y limpia donde no compita con títulos ni diagramas (esquina superior derecha o esquina inferior derecha, con tamaño compacto y zona de respeto equivalente al ancho de su isotipo).
- **Integridad:** Nunca estirar, rotar, recortar ni aplicar sombras duras sobre el logo. Si el fondo es `#1b2a5b` oscuro, usar la versión clara/blanca del logo o una cápsula limpia discreta; si el fondo es claro, usar la versión a color/marino.
- **Exclusión explícita:** **NO** insertar imágenes de la mascota lobo (`assets/wolf-*.png`) en ninguna diapositiva; la mascota pertenece únicamente a la aplicación en vivo *Hybridge Runner*.

---

### 2.4 Manifiesto Anti-AI Slop (Qué Evitar vs. Qué Priorizar)

| Evitar estrictamente (AI Slop) | Priorizar en su lugar |
| :--- | :--- |
| Paletas cliché de fondo negro + neón morado/rosa/cian brillante | Fondos luminosos, limpios y alto contraste legible en Zoom/Meet |
| Imágenes genéricas de robots, circuitos azules o cerebros con luz | Diagramas conceptuales propios, líneas de tiempo y esquemas vectoriales claros |
| Repetir la misma estructura de "Título + 3 tarjetas iguales con ícono arriba" en todas las slides | Variar la composición según el concepto (línea de tiempo + matriz, 3 capas escalonadas, arquitectura de sistema, triángulo equilátero, mapa causa-efecto) |
| Párrafos largos o listas de 6+ bullets por bloque | Frases cortas de alto impacto (idealmente ≤ 12 palabras por punto en pantalla) |
| Emojis usados como viñetas o adorno en slides profesionales | Geometría limpia, numeración tipográfica o etiquetas sobrias |
| Retórica vacía ("El futuro ya está aquí", "Desbloquea todo tu potencial") | Afirmaciones concretas, mecanismos reales y ejemplos verificables |

---

## 3. Arquitectura Narrativa y Mapa de Tiempos (10 Diapositivas + Demo)

| Orden | Diapositiva | Acto | Tiempo | `[LOGO_HYBRIDGE]` | Relación con `PLAN_PRESENTACION.md` |
| :---: | :--- | :--- | :---: | :---: | :--- |
| **Slide 1** | **Portada — Orquestación de Agentes de IA** | Acto 1: Apertura | 0.5 min | Protagonista | Apertura Min 00 |
| **Slide 2** | **Quién soy — Hugo Portillo** | Acto 1: Apertura | 1.5 min | Esquina limpia | Contexto del ponente (Min 00–02) |
| **Slide 3** | **Historia de la IA: ¿Puede pensar una computadora? y sus Matemáticas** | Acto 1: Fundamentos | 3.0 min | Esquina limpia | Base conceptual previa al marco técnico (Min 02–05) |
| **Slide 4** | **Google Antigravity: Lo esencial y para qué sirve** | Acto 2: Herramienta | 2.5 min | Esquina limpia | **Obligatorio ANTES del resto de la sesión** (Mapa rápido Min 05–08) |
| **Slide 5** | **De Prompt a Context a Harness Engineering** | Acto 2: Marco Técnico | 2.0 min | Esquina limpia | Marco teórico Google + Anthropic (Min 08–10) |
| **Slide 6** | **Orquestación de Agentes y Anatomía del Harness** | Acto 2: Marco Técnico | 2.0 min | Esquina limpia | Workflows vs. Agentes, MCP, Evals, Checkpoints (Min 10–12) |
| **Slide 7** | **Transición a la Demo en Vivo: "Hybridge Runner"** | Puente a Demo | 0.5 min | Discreto / Pie | Puente directo a las 6 fases en vivo |
| *(En vivo)* | **Demostración en Antigravity + Chrome (Sin slides)** | Demo en vivo | *~31 min* | *(En la app)* | Fases 1 a 5 (`PLAN_PRESENTACION.md` Min 12–43) |
| **Slide 8** | **El Triángulo de las 3 Habilidades Clave para Usar la IA** | Acto 3: Cierre Humano | 2.5 min | Esquina limpia | Síntesis humana tras ver los agentes en acción (Min 43–45) |
| **Slide 9** | **Cómo se desarrollan: Matemáticas, Lectura y Ciencia** | Acto 3: Cierre Humano | 2.5 min | Esquina limpia | Cierra el arco con Slide 3 y Slide 8 (Min 45–47) |
| **Slide 10** | **Cierre, Escala y Preguntas (Q&A)** | Acto 3: Cierre y Q&A | 1.0 min + Q&A | Protagonista | Fase 6 (`/learn`, `/schedule`, `/teamwork`, `/goal`) + Q&A |

---

## 4. Especificación Detallada Diapositiva por Diapositiva

---

### Diapositiva 1 — Portada

- **Metadatos:** Acto 1 (Apertura) · ~0.5 min · `[LOGO_HYBRIDGE]` protagonista + nombre **"Universidad Hybridge"** · Portada institucional.
- **Objetivo comunicativo:** Establecer autoridad, claridad y pertenencia institucional desde el primer segundo mientras la audiencia entra a la sesión en línea.

#### Contenido exacto en diapositiva
- **Institución (encabezado o cintillo superior):** `Universidad Hybridge` + `[LOGO_HYBRIDGE]`
- **Título principal:** `Orquestación de Agentes de IA`
- **Subtítulo:** `De la pregunta de Turing a equipos de agentes verificables en vivo`
- **Metadatos inferiores:**
  - `Ponente: Hugo Portillo`
  - `Sesión especial · 10 de diciembre de 2026`
  - `Software e IA · Videojuegos · Ciberseguridad · Negocios y Marketing`

#### Diagrama / Elemento visual clave
- Composición tipográfica limpia con un motivo sutil de **nodos conectados en flujo** (3–4 nodos geométricos mínimos representando coordinación, nunca circuitos cliché ni robots).
- En **Opción A (Minimalista)**: fondo `#1b2a5b` sólido con tipografía blanca y un acento lineal `#2563eb` / `#e8f1fc`.
- En **Opción B (Frutiger Aero limpio)**: fondo luminoso celeste-blanco muy limpio con una forma de vidrio translúcido sutil y el azul marino `#1b2a5b` para la tipografía principal.

#### Sugerencia de distribución *(flexible / editable)*
- `[LOGO_HYBRIDGE]` + `Universidad Hybridge` arriba a la izquierda (o centrado arriba si la composición es simétrica).
- Bloque central de título y subtítulo con aire amplio alrededor.
- Pie discreto con nombre del ponente, fecha y las 4 áreas de la audiencia en una sola línea limpia.

#### Notas del ponente
> "Bienvenidos a todos en la Universidad Hybridge. Hoy no venimos a ver trucos sueltos de chat: vamos a entender cómo pasamos de preguntar si una computadora puede pensar a dirigir equipos completos de agentes de IA que planean, programan, auditan y prueban software en vivo — y qué habilidades humanas siguen mandando en todo esto."

---

### Diapositiva 2 — Quién soy (Hugo Portillo)

- **Metadatos:** Acto 1 (Apertura) · ~1.5 min · `[LOGO_HYBRIDGE]` en esquina consistente + texto discreto `Universidad Hybridge` · Perfil del ponente.
- **Objetivo comunicativo:** Generar cercanía y credibilidad ante estudiantes de carreras técnicas y de negocio sin perder ritmo.

#### Contenido exacto en diapositiva
- **Etiqueta superior:** `PONENTE`
- **Título:** `Hugo Portillo`
- **Subtítulo editable:** `[ROL / TÍTULO ACTUAL — ej. Ingeniero de Software & Arquitecto de Sistemas con IA]`
- **Bloques estructurados editables (rellenar antes de generar versión final):**
  1. **Trayectoria:** `[TRAYECTORIA CLAVE — 2 a 3 hitos concretos, concisos y verificables]`
  2. **Qué construyo hoy con IA:** `[ENFOQUE ACTUAL — cómo trabajas con agentes, flujos o productos reales]`
  3. **Por qué estoy aquí hoy:** `Mostrar qué pasa cuando dejas de usar la IA como buscador y empiezas a diseñarla como sistema.`
- **Pie de contacto editable:** `[CONTACTO / LINKEDIN / GITHUB / SITIO WEB / QR OPCIONAL]`
- **Slot de imagen opcional:** `[FOTO_PONENTE circular o rectangular limpia — opcional]`

#### Diagrama / Elemento visual clave
- Tarjeta de identidad limpia o columna lateral para foto/contacto + columna principal con los 3 bloques tipográficos claros.

#### Sugerencia de distribución *(flexible / editable)*
- Asimetría 35% / 65%: izquierda para `[FOTO_PONENTE]` (o monograma `HP` si no se incluye foto), nombre `Hugo Portillo` y `[CONTACTO/QR]`; derecha para los 3 bloques de contenido.
- `[LOGO_HYBRIDGE]` en esquina superior derecha o inferior derecha.

#### Notas del ponente
> *(Presentación breve de 60–90 segundos enlazando con tu experiencia real y cerrando con la idea de que esta charla mezcla ingeniería, diseño de producto y negocio para que todas las carreras de Hybridge se lleven herramientas concretas).*

---

### Diapositiva 3 — Historia de la IA: "¿Puede pensar una computadora?" y sus Matemáticas

- **Metadatos:** Acto 1 (Fundamentos) · ~3.0 min · `[LOGO_HYBRIDGE]` en esquina consistente · Diapositiva conceptual de alto impacto.
- **Objetivo comunicativo:** Desmitificar la IA moderna mostrando que responde a una pregunta filosófica y científica de 1950 —*"¿Pueden pensar las máquinas?"*— y que su funcionamiento descansa en **4 ramas matemáticas concretas**, entendibles desde cualquier carrera.

#### Contenido exacto en diapositiva
- **Título:** `¿Puede pensar una computadora? La historia matemática detrás de la IA`
- **Subtítulo:** `De la pregunta de Alan Turing (1950) a los modelos de lenguaje y agentes de hoy.`

- **Plano A — Línea de tiempo (5 hitos esenciales):**
  1. **1950 · Alan Turing:** *"Can machines think?"* — El Test de Turing convierte una pregunta filosófica en un problema computable.
  2. **1943–1958 · McCulloch-Pitts y Rosenblatt (Perceptrón):** Primeros modelos matemáticos inspirados en neuronas y umbrales lineales.
  3. **1986–2012 · Retropropagación y Deep Learning:** Aprender ajustando millones de pesos mediante cálculo de gradientes y datos a escala.
  4. **2017 · Transformer (*Attention Is All You Need*):** El mecanismo de atención permite modelar relaciones largas en el lenguaje en paralelo.
  5. **2023–2026 · LLMs y Agentes:** De predecir el siguiente token a razonar, usar herramientas y ejecutar flujos autónomos.

- **Plano B — Las 4 matemáticas que la hicieron posible (intuición clara):**
  1. **Álgebra Lineal** *(Vectores, matrices y atención)* → Cómo la máquina representa palabras, ideas y contexto en espacios numéricos.
  2. **Cálculo y Optimización** *(Derivadas y descenso por gradiente)* → Cómo la red corrige sus errores y "aprende" paso a paso.
  3. **Probabilidad y Estadística** *(Distribuciones e inferencia)* → Cómo decide cuál es la continuación o acción más plausible bajo incertidumbre.
  4. **Teoría de la Información** *(Shannon, entropía y cross-entropy)* → Cómo mide cuánta información falta, comprime conocimiento y evalúa la pérdida.

- **Idea ancla (franja inferior):** `La IA no es magia ni conciencia misteriosa: es matemática aplicada a escala para modelar lenguaje, patrones y decisiones.`

#### Diagrama / Elemento visual clave
- **Composición horizontal en 2 bandas conectadas:**
  - Banda superior: línea de tiempo minimalista de 5 puntos (1950 → 1958 → 1986/2012 → 2017 → 2023–2026) con la cita *"¿Pueden pensar las máquinas?"* destacada al inicio.
  - Banda inferior: 4 bloques matemáticos compactos conectados mediante flechas finas hacia la línea de tiempo (mostrando qué habilitó cada rama).

#### Sugerencia de distribución *(flexible / editable)*
- Zona superior (~38% del alto): línea de tiempo horizontal limpia.
- Zona media (~48% del alto): rejilla 2×2 o 4 columnas estrechas para las 4 ramas matemáticas (título de rama + concepto clave + traducción en 1 línea).
- Zona inferior (~14%): frase ancla en un cintillo sobrio + `[LOGO_HYBRIDGE]`.

#### Notas del ponente
> "En 1950, Alan Turing lanzó la pregunta que dio origen a todo: ¿pueden pensar las máquinas? Durante décadas intentamos escribir reglas a mano, hasta que la respuesta práctica vino por otro camino: modelar el lenguaje y el aprendizaje con matemáticas. Álgebra lineal para representar significado en vectores; cálculo para ajustar errores con gradientes; probabilidad para decidir bajo incertidumbre; y teoría de la información de Shannon para medir qué tan bien comprimimos y predecimos el mundo. Cuando entendemos esto, dejamos de ver la IA como magia y empezamos a operarla con criterio."

---

### Diapositiva 4 — Google Antigravity: Lo Esencial para Usarlo y Para Qué Sirve

> **Regla de secuencia obligatoria:** Esta diapositiva va **inmediatamente antes** del resto del contenido técnico de la sesión para dar el marco práctico de la herramienta que se usará en la demostración.

- **Metadatos:** Acto 2 (Herramienta) · ~2.5 min · `[LOGO_HYBRIDGE]` en esquina consistente · Diapositiva práctica de orientación.
- **Objetivo comunicativo:** Que cualquier asistente (programador o no) entienda en menos de 3 minutos qué es Google Antigravity, sus 4 piezas esenciales para usarlo hoy y para qué sirve en su carrera.

#### Contenido exacto en diapositiva
- **Título:** `Google Antigravity: el entorno para dirigir agentes de IA`
- **Definición en 1 frase:** `No es un chat aislado: es un espacio de trabajo donde los agentes leen tu proyecto, planean, editan archivos, ejecutan comandos, prueban en el navegador y colaboran entre sí.`

- **Bloque A — Lo esencial para usarlo (4 piezas):**
  1. **Workspace + `GEMINI.md`:** La carpeta del proyecto y el archivo de reglas permanentes (qué debe hacer y qué tiene prohibido el agente).
  2. **Comandos `/` por modo de trabajo:** `/grill-me` (aclarar requisitos), `/plan` (arquitectura), `/swarm` (equipo paralelo), `/browser` (pruebas en Chrome), `/learn` (guardar conocimiento) y `/schedule`, `/teamwork`, `/goal` (escala y automatización).
  3. **Panel de Agentes y Sandbox:** Observas en vivo qué hace cada subagente, apruebas acciones críticas y aíslas la ejecución de terminal.
  4. **Selección de Modelo (*Model Tiering*):** Modelos más profundos para planear y coordinar; modelos más rápidos para ejecutar tareas en paralelo.

- **Bloque B — Para qué es útil (4 carreras de Universidad Hybridge):**
  - **Software e IA:** Prototipar arquitectura, refactorizar módulos, escribir pruebas y automatizar auditorías.
  - **Videojuegos:** Iterar mecánicas en Canvas/motores, físicas, sprites y validar controles en vivo.
  - **Ciberseguridad:** Auditar código en paralelo, detectar vulnerabilidades (ej. XSS) y generar parches verificables.
  - **Negocios y Marketing:** Construir landings, tableros de KPIs, simuladores de ROI y automatizar reportes recurrentes.

#### Diagrama / Elemento visual clave
- Esquema visual limpio tipo **"Mapa de Workspace"**: a la izquierda, un esquema simple del flujo en Antigravity (`GEMINI.md` + `Comandos /` → `Agentes + Terminal/Browser Sandbox` → `Resultado verificable`); a la derecha, las 4 áreas de utilidad en formato compacto.

#### Sugerencia de distribución *(flexible / editable)*
- Dos columnas balanceadas (~52% / ~48%): izquierda con las **4 piezas esenciales para usar Antigravity**; derecha con **Para qué sirve** aplicado a las 4 carreras.
- `[LOGO_HYBRIDGE]` en esquina superior derecha.

#### Notas del ponente
> "Antes de entrar en la ingeniería de agentes y en la demo, conozcan rápido la herramienta que vamos a operar hoy: Google Antigravity. La diferencia frente a un chat tradicional es que aquí el agente vive dentro de tu workspace, obedece reglas explícitas en un archivo llamado `GEMINI.md`, cambia de modo con comandos `/` según la etapa del trabajo, corre subagentes en paralelo dentro de un sandbox seguro y hasta puede abrir Chrome para verificar lo que construyó. Y esto no es solo para programar: sirve tanto para videojuegos y ciberseguridad como para armar tableros de ROI y flujos de marketing."

---

### Diapositiva 5 — Ingeniería con IA en 3 Capas: Prompt → Context → Harness Engineering

- **Metadatos:** Acto 2 (Marco Técnico) · ~2.0 min · `[LOGO_HYBRIDGE]` en esquina consistente · Diapositiva conceptual de arquitectura.
- **Objetivo comunicativo:** Mostrar la evolución profesional en el uso de IA: dejar de pensar únicamente en "frases mágicas" (*prompts*) y pasar a diseñar el **contexto** y el **arnés de ingeniería (*harness*)** que rodea al modelo.

#### Contenido exacto en diapositiva
- **Título:** `Más allá del prompt: Prompt, Context y Harness Engineering`
- **Subtítulo:** `El modelo es el motor; la confiabilidad viene de las capas que diseñamos alrededor.`

- **Las 3 capas (de adentro hacia afuera o de base a sistema):**
  1. **Prompt Engineering** *(Qué pides en un turno)*
     - Intención precisa, rol, restricciones explícitas, formato de salida y criterio de éxito.
     - *Límite:* Un buen prompt por sí solo falla si el modelo no ve el estado real ni puede verificar su trabajo.
  2. **Context Engineering** *(Todo lo que entra en la ventana de contexto del modelo)*
     - Diseño deliberado de qué información ve el agente en cada paso: archivos clave, reglas (`GEMINI.md`), memoria/skills, resultados de herramientas y control de ruido o compactación.
     - *Clave:* Calidad y relevancia del contexto > volumen bruto de texto.
  3. **Harness Engineering** *(La infraestructura que envuelve y gobierna al modelo)*
     - Todo el sistema alrededor del LLM que lo vuelve confiable en producción: herramientas, sandbox, permisos, gestión de estado, *guardrails*, recuperación ante errores, observabilidad y verificación automatizada.

- **Analogía sintética (pie de diagrama):**
  - `Modelo = Motor` · `Context Engineering = Mapa, tablero y señales correctas` · `Harness Engineering = Chasis, frenos, caja de cambios y telemetría`

#### Diagrama / Elemento visual clave
- **Diagrama de 3 capas concéntricas o escalonadas (progresión clara):**
  - Núcleo: **Modelo (LLM)**
  - Capa 1: **Prompt Engineering**
  - Capa 2: **Context Engineering**
  - Capa 3 (envolvente): **Harness Engineering**
  - Cada capa rotulada con su pregunta guía: *¿Qué pido?* → *¿Qué ve?* → *¿Cómo lo ejecuto, limito y verifico?*

#### Sugerencia de distribución *(flexible / editable)*
- Mitad izquierda (~45%): diagrama concéntrico o escalonado de las 3 capas + la analogía del motor/mapa/chasis.
- Mitad derecha (~55%): 3 bloques escalonados con la definición ultra-precisa de cada capa.
- `[LOGO_HYBRIDGE]` en esquina consistente.

#### Notas del ponente
> "Mucha gente se queda atascada en el Prompt Engineering: buscar la frase perfecta. Eso ayuda en una pregunta suelta, pero cuando quieres resultados serios necesitas subir dos niveles. El segundo es Context Engineering: curar exactamente qué ve el modelo en cada paso — reglas, archivos, estado y memoria sin ahogarlo en ruido. Y el tercero, donde está la verdadera ingeniería hoy, es Harness Engineering: todo el arnés alrededor del modelo — herramientas, sandbox, permisos, checkpoints, guardrails y verificación — para que el sistema sea confiable aunque el modelo sea probabilístico."

---

### Diapositiva 6 — Orquestación de Agentes y Anatomía Técnica del Harness

- **Metadatos:** Acto 2 (Marco Técnico) · ~2.0 min · `[LOGO_HYBRIDGE]` en esquina consistente · Diapositiva técnica central.
- **Objetivo comunicativo:** Explicar cómo se orquestan múltiples agentes en la práctica (combinando principios de Google y Anthropic) y enumerar los componentes técnicos concretos de un **Harness** profesional.

#### Contenido exacto en diapositiva
- **Título:** `Orquestación de Agentes y Anatomía Técnica del Harness`
- **Eje rector superior — Workflows Deterministas vs. Agentes Autónomos:**
  - **Workflow Determinista** *(código controla el flujo)*: Pasos fijos, salidas estructuradas (JSON Schema), ideal para auditorías, pipelines repetibles y control estricto (`run_workflow`).
  - **Agente / Swarm Autónomo** *(el modelo decide los pasos)*: Exploración abierta, coordinación paralela por especialidad, uso iterativo de herramientas (`/swarm`, `/browser`).
  - **Regla práctica:** *Usa el patrón más simple que funcione; reserva la autonomía donde aporta exploración o paralelismo real.*

- **Las 6 piezas técnicas del Harness y la Orquestación:**
  1. **Patrones de Orquestación:** *Human-in-the-Loop* (`/grill-me`), *Planner → Executor* (`/plan`), *Parallel Swarm + Verifier* (`/swarm`), *Fan-out / Fan-in + Evaluator-Optimizer* (`run_workflow`).
  2. **Tool Use, MCP y Sandboxing:** Conexión estandarizada a herramientas y APIs externas vía **MCP (*Model Context Protocol*)** y ejecución aislada con límites de permisos.
  3. **Gestión de Estado y Checkpoints:** Contratos compartidos, memoria de sesión y puntos de restauración reversibles para iterar sin riesgo.
  4. **Guardrails y Verificación:** Reglas duras (`GEMINI.md`), validación con JSON Schema, pruebas funcionales reales y chequeos de seguridad.
  5. **Evals / Benchmarks y Observabilidad:** Medir calidad con criterios reproducibles (*evals*) y registrar trazas claras de qué hizo cada agente, con qué herramienta y por qué.
  6. **Model Tiering y Skills (Memoria Reutilizable):** Combinar modelos grandes para planear/coordinar con modelos rápidos para ejecutar en paralelo, y convertir aprendizajes en *skills* (`/learn`).

#### Diagrama / Elemento visual clave
- **Dos zonas claras:**
  - Arriba: espectro comparativo horizontal de dos polos (`Workflow Determinista` ↔ `Agente / Swarm Autónomo`) con 1 ejemplo real de la demo en cada extremo.
  - Centro/abajo: esquema modular de **6 bloques interconectados** formando el *Harness* alrededor del flujo de orquestación.

#### Sugerencia de distribución *(flexible / editable)*
- Franja superior compacta (~22%): comparativa *Workflows vs. Agentes*.
- Cuerpo principal (~68%): cuadrícula limpia de 2×3 o diagrama arquitectónico de caja envolvente con las 6 piezas técnicas (evitando que las 6 cajas se vean monótonas: agruparlas visualmente por función: *Coordinación*, *Ejecución Segura*, *Calidad y Escala*).
- `[LOGO_HYBRIDGE]` en esquina consistente.

#### Notas del ponente
> "Cuando bajamos esto a código y operaciones reales, la primera decisión es: ¿necesito un Workflow determinista donde el código manda el orden —como en una auditoría reproducible— o un Swarm autónomo donde distintos especialistas trabajan en paralelo? Y alrededor de cualquiera de los dos vive la anatomía técnica del harness: MCP para conectar herramientas de forma estándar dentro de un sandbox, gestión de estado y checkpoints para poder volver atrás, guardrails y verificación real, evals y observabilidad para medir en vez de adivinar, y model tiering para no desperdiciar costo ni velocidad."

---

### Diapositiva 7 — Transición a la Demo en Vivo: "Hybridge Runner"

- **Metadatos:** Puente a Demo · ~0.5 min · `[LOGO_HYBRIDGE]` en esquina o pie limpio · Transición (sin mascota lobo en la diapositiva).
- **Objetivo comunicativo:** Alinear al público con el reto en vivo en 30 segundos antes de cambiar a Google Antigravity y Chrome.

#### Contenido exacto en diapositiva
- **Etiqueta superior:** `DEMOSTRACIÓN EN VIVO · UNIVERSIDAD HYBRIDGE`
- **Título:** `Hybridge Runner: 1 producto, 4 carreras, 6 fases con agentes`
- **Descripción breve:** `Construiremos, auditaremos y probaremos en vivo un ecosistema web alrededor de un videojuego estilo Chrome Dino para la Copa de Carreras Hybridge.`
- **Las 4 perspectivas conectadas en el reto:**
  - `Software e IA` · `Videojuegos` · `Ciberseguridad` · `Negocios y Marketing`
- **Ruta en vivo (6 pasos en línea horizontal):**
  `1. /grill-me (Alcance)` → `2. /plan (Arquitectura)` → `3. /swarm (4 Agentes)` → `4. run_workflow (Auditoría + Parche XSS)` → `5. /browser (Prueba en Chrome)` → `6. /learn & Escala`
- **Llamada final:** `Pasamos al entorno en vivo →`

#### Diagrama / Elemento visual clave
- **Línea de flujo horizontal numerada del 1 al 6** con acento progresivo (sin ilustraciones de lobo ni capturas recargadas).

#### Sugerencia de distribución *(flexible / editable)*
- Slide de alto impacto y mínimo texto: puede usar el mismo fondo `#1b2a5b` que Portada (en Opción A) o fondo limpio luminoso con franja de ruta en Opción B, marcando claramente la pausa visual antes de compartir el IDE.

#### Notas del ponente
> "Todo lo que acabamos de ver en teoría lo vamos a poner a prueba ahora mismo. En los próximos 30 minutos vamos a construir en vivo *Hybridge Runner* — con vistas para videojuegos, marketing, negocios y una auditoría real de ciberseguridad — pasando por estas 6 fases en Antigravity. Al terminar la demo volvemos a cerrar con la parte más importante: el papel humano."

---

> ### ⏸️ Pausa de Demostración en Vivo (~30–31 min, Min 12–43)
> *Durante este bloque se comparte pantalla en **Google Antigravity** y **Chrome** siguiendo las Fases 1 a 5 de `PLAN_PRESENTACION.md` (`/grill-me` → `/plan` → `/swarm` → `run_workflow` con detección y parcheo XSS → `/browser` jugando y validando en vivo). No hay diapositivas intermedias para no cortar el ritmo.*

---

### Diapositiva 8 — El Triángulo de las 3 Habilidades Clave para Usar la IA

- **Metadatos:** Acto 3 (Cierre Humano) · ~2.5 min · `[LOGO_HYBRIDGE]` en esquina consistente · Diapositiva ancla post-demo.
- **Objetivo comunicativo:** Después de ver que los agentes pueden generar código, interfaces y auditorías en minutos, dejar claro **qué distingue a quien solo consume respuestas de quien realmente diseña y dirige con IA**.

#### Contenido exacto en diapositiva
- **Título:** `El Triángulo de Habilidades para Dominar la IA`
- **Subtítulo:** `La IA amplifica el criterio que ya tienes. Estas 3 habilidades definen la calidad de todo lo que construyes.`

- **Los 3 vértices del triángulo (exactos):**
  1. **Pensamiento Crítico**
     - Cuestionar supuestos, detectar alucinaciones, errores lógicos o riesgos de seguridad (como vimos al auditar y verificar).
  2. **Redacción Precisa**
     - Formular objetivos, límites, contexto y criterios de aceptación sin ambigüedad — la palanca directa del *Prompt* y *Context Engineering*.
  3. **Pensamiento de Diseñador (Visión Multicapa)**
     - Comprender **todas las capas de un problema o proyecto** (negocio, usuario, datos, arquitectura, seguridad y experiencia) para diseñar una solución coherente, no piezas aisladas.

- **Centro del triángulo:** `Criterio Humano` *(o `Dirección con Criterio`)*
- **Nota inferior:** `Si falta un vértice, el sistema cojea: sin crítica aceptas errores; sin redacción precisa pides mal; sin visión multicapa resuelves la capa equivocada.`

#### Diagrama / Elemento visual clave
- **Triángulo equilátero limpio y protagonista** con los 3 vértices claramente rotulados, el centro marcado (`Criterio Humano`) y una breve descripción junto a cada vértice (sin cajas pesadas idénticas).

#### Sugerencia de distribución *(flexible / editable)*
- Triángulo centrado o ligeramente desplazado a la izquierda (~55% del ancho) con los textos de cada vértice anclados geométricamente junto a su punta, y la nota de equilibrio limpia en la parte inferior o lateral derecha.
- `[LOGO_HYBRIDGE]` en esquina consistente.

#### Notas del ponente
> "Acaban de ver cómo un equipo de agentes construyó varias vistas, auditó una vulnerabilidad XSS real y la probó en el navegador. La pregunta natural es: entonces, ¿qué nos toca a nosotros? Para mí todo se resume en este triángulo. Primero, Pensamiento Crítico: nunca dar por bueno un resultado sin verificarlo. Segundo, Redacción Precisa: si no sabes explicar exactamente qué quieres, qué restricciones importan y cómo se mide el éxito, el mejor modelo del mundo falla. Y tercero, Pensamiento de Diseñador con Visión Multicapa: ser capaz de ver todas las capas de un problema —desde el usuario y el negocio hasta la arquitectura y la seguridad— para diseñar la solución completa antes de delegarla."

---

### Diapositiva 9 — Cómo Se Desarrollan: Matemáticas, Lectura y Ciencia

- **Metadatos:** Acto 3 (Cierre Humano) · ~2.5 min · `[LOGO_HYBRIDGE]` en esquina consistente · Puente final con la Diapositiva 3 y la Diapositiva 8.
- **Objetivo comunicativo:** Responder la pregunta práctica del estudiante universitario (*"¿Y cómo entreno esas 3 habilidades?"*) mostrando que las disciplinas fundamentales no pasaron de moda: son el gimnasio exacto para dirigir la IA.

#### Contenido exacto en diapositiva
- **Título:** `Cómo se entrenan: Matemáticas, Lectura y Ciencia`
- **Subtítulo:** `Las herramientas cambian cada mes; estos 3 pilares construyen la mente que las dirige.`

- **Mapa explícito causa-efecto (Pilar → Qué entrena → Qué vértice del triángulo alimenta):**
  1. **Matemáticas**
     - *Qué entrenan:* Abstracción, rigor lógico, descomposición en variables y verificación formal.
     - *Alimentan:* **Pensamiento Crítico** + **Pensamiento de Diseñador (Visión Multicapa)** *(además de permitirte entender cómo funciona la IA por dentro)*.
  2. **Lectura (profunda y analítica)**
     - *Qué entrena:* Vocabulario exacto, lectura de matices, capacidad de síntesis y estructuración clara de ideas.
     - *Alimenta:* **Redacción Precisa** + **Pensamiento Crítico**.
  3. **Ciencia (método científico)**
     - *Qué entrena:* Formular hipótesis, diseñar experimentos, exigir evidencia empírica e iterar cuando algo se falsifica.
     - *Alimenta:* **Pensamiento Crítico** + **Pensamiento de Diseñador** *(y es la base mental del Harness Engineering y los Evals)*.

- **Frase de cierre de la slide:** `La IA acelera la ejecución; las matemáticas, la lectura y la ciencia entrenan la mente que diseña, evalúa y decide.`

#### Diagrama / Elemento visual clave
- **Diagrama de flujo / matriz causa-efecto limpia** de izquierda a derecha:
  - Columna izquierda: 3 pilares (**Matemáticas**, **Lectura**, **Ciencia**).
  - Conectores claros (líneas o flechas suaves con etiquetas) hacia la columna derecha: los **3 vértices del Triángulo** (**Pensamiento Crítico**, **Redacción Precisa**, **Pensamiento de Diseñador · Visión Multicapa**).

#### Sugerencia de distribución *(flexible / editable)*
- Composición de flujo izquierda → derecha (3 nodos origen conectados con los 3 nodos destino, mostrando visualmente que se refuerzan entre sí) + la frase de cierre en una franja inferior limpia.
- `[LOGO_HYBRIDGE]` en esquina consistente.

#### Notas del ponente
> "Y aquí cerramos el círculo con el principio de la charla. ¿Cómo desarrollas ese triángulo de habilidades? Con tres hábitos que a veces la gente cree reemplazados por la IA, cuando en realidad hoy valen más que nunca. Las Matemáticas entrenan tu capacidad de abstraer sistemas y detectar fallas lógicas; la Lectura profunda afina tu vocabulario y tu precisión al redactar contexto e instrucciones; y la Ciencia te da el método de hipótesis, prueba y evidencia — exactamente la misma mentalidad detrás de un buen Harness y de los evals. La IA acelera la ejecución; estos tres pilares entrenan a la persona que la dirige."

---

### Diapositiva 10 — Cierre, Escala y Preguntas (Q&A)

- **Metadatos:** Acto 3 (Cierre y Q&A) · ~1.0 min + Q&A · `[LOGO_HYBRIDGE]` protagonista + nombre **"Universidad Hybridge"** · Diapositiva final.
- **Objetivo comunicativo:** Dejar 3 ideas accionables, mencionar los comandos de continuidad en Antigravity (Fase 6) y abrir el espacio de preguntas con datos de contacto claros.

#### Contenido exacto en diapositiva
- **Título:** `De probar prompts a orquestar sistemas`
- **3 ideas clave para llevarse hoy:**
  1. **Sube de nivel:** Pasa de pedir respuestas sueltas a diseñar **Contexto** y **Harness** con verificación real.
  2. **Elige el patrón correcto:** Workflows deterministas cuando necesitas control y repetibilidad; agentes/swarms cuando necesitas paralelismo y exploración.
  3. **Entrena tus fundamentos:** Pensamiento crítico, redacción precisa y visión multicapa — cultivados con matemáticas, lectura y ciencia.

- **Continuidad en Antigravity (micro-bloque):**
  - `/learn` *(memoria reutilizable)* · `/schedule` *(flujos periódicos)* · `/teamwork` y `/goal` *(proyectos largos multi-hito)*

- **Bloque de cierre e interacción:**
  - `¿Preguntas?`
  - `Hugo Portillo` · `[CONTACTO / LINKEDIN / GITHUB / QR]`
  - `[LOGO_HYBRIDGE]` + `Universidad Hybridge · 10 de diciembre de 2026`

#### Diagrama / Elemento visual clave
- Composición sobria de cierre: columna izquierda o superior con las **3 ideas clave + cápsula de comandos de continuidad**; columna derecha o bloque inferior destacado con **Q&A**, contacto de `Hugo Portillo` y el cierre institucional de `Universidad Hybridge`.

#### Sugerencia de distribución *(flexible / editable)*
- Puede replicar la estética hermana de la Portada (Slide 1) para dar sensación de cierre redondo (marco institucional sólido arriba/abajo, alto contraste y mucho aire).

#### Notas del ponente
> "Para cerrar: no se queden en usar la IA como un chat más. Aprendan a diseñar contexto y harness, distingan cuándo fijar un workflow y cuándo lanzar agentes — y recuerden que herramientas como `/learn`, `/schedule`, `/teamwork` y `/goal` permiten llevar esto de demos de minutos a procesos continuos. Sobre todo, sigan afilando su pensamiento crítico, su redacción y su visión multicapa apoyándose en matemáticas, lectura y ciencia. Muchas gracias a todos en la Universidad Hybridge — abrimos espacio para sus preguntas."

---

## 5. Checklist de Revisión Post-Generación (Antes de la Sesión del 10 de Dic)

Usa esta lista rápida para revisar el resultado que te devuelva **Grok Bot**:

- [ ] **Campos editables completados:** Rellené `[ROL]`, `[TRAYECTORIA]`, `[ENFOQUE]` y `[CONTACTO / QR]` en Slide 2 y Slide 10 (y decidí si incluyo `[FOTO_PONENTE]`).
- [ ] **Identidad Universidad Hybridge:** El nombre `Universidad Hybridge` aparece correctamente escrito y `[LOGO_HYBRIDGE]` está integrado en prácticamente todas las slides (9–10 de 10), sin estirarse, con buen margen y contraste claro tanto sobre fondos claros como oscuros.
- [ ] **Cero mascotas en el deck:** Ninguna slide incluye imágenes del lobo (`assets/wolf-*.png`); quedan reservadas para la demo en vivo.
- [ ] **Orden narrativo exacto:** Portada → Quién soy → Historia de la IA ("¿Puede pensar?" + 4 matemáticas) → **Google Antigravity (antes del resto de la sesión)** → Prompt/Context/Harness Engineering → Orquestación y Anatomía Técnica del Harness (MCP, Evals, Observabilidad, Checkpoints, Workflows vs. Agentes) → Transición Demo → *(Demo en vivo)* → Triángulo de 3 Habilidades (con *Pensamiento de Diseñador · Visión Multicapa*) → Matemáticas, Lectura y Ciencia → Cierre y Q&A.
- [ ] **Cero AI Slop:** Sin neones morado-cian genéricos, sin cerebros/robots de stock, sin muros de texto, sin tarjetas idénticas repetidas en todas las diapositivas y sin frases de relleno vacías.
- [ ] **Legibilidad en videollamada:** Probado a tamaño ventana (no solo pantalla completa gigante) verificando que diagramas, etiquetas de vectores/triángulo y textos secundarios se lean sin esfuerzo en Zoom/Meet.
- [ ] **Coherencia con la demo:** Los comandos (`/grill-me`, `/plan`, `/swarm`, `run_workflow`, `/browser`, `/learn`, `/schedule`, `/teamwork`, `/goal`), las 4 carreras y la secuencia de 6 fases coinciden exactamente con `PLAN_PRESENTACION.md`.
