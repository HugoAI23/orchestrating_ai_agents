// EventPulse — Contrato único de datos sobre localStorage (Fase 2)

export const STORAGE_KEYS = {
  registrants: 'eventpulse_registrants_v1',
  myAgenda: 'eventpulse_my_agenda_v1',
};

export const EVENT_META = {
  name: 'EventPulse 2026',
  tagline: 'Congreso + Hackathon Universitario Híbrido',
  dateISO: '2026-12-10T09:00:00-06:00',
  dateLabel: '10 de diciembre de 2026 · 09:00 – 19:00 hrs',
  venue: 'Auditorio Central & Modalidad Híbrida',
};

export const TRACKS = [
  {
    id: 'software-ia',
    name: 'Software / IA',
    shortName: 'Software & IA',
    badgeClass: 'badge-software-ia',
    color: '#4f46e5',
    description: 'Arquitectura de agentes, workflows deterministas y desarrollo ágil asistido por IA.',
  },
  {
    id: 'videojuegos',
    name: 'Videojuegos',
    shortName: 'Videojuegos',
    badgeClass: 'badge-videojuegos',
    color: '#9333ea',
    description: 'Diseño de sistemas interactivos, pipelines creativos y prototipado rápido con agentes.',
  },
  {
    id: 'ciberseguridad',
    name: 'Ciberseguridad',
    shortName: 'Ciberseguridad',
    badgeClass: 'badge-ciberseguridad',
    color: '#e11d48',
    description: 'AppSec, auditoría automatizada de código, prevención XSS y defensa en tiempo real.',
  },
  {
    id: 'negocios-mkt',
    name: 'Negocios / Marketing',
    shortName: 'Negocios & Mkt',
    badgeClass: 'badge-negocios-mkt',
    color: '#059669',
    description: 'Go-to-market, conversión (CRO), unit economics y automatización comercial con IA.',
  },
];

export const TRACK_MAP = Object.fromEntries(TRACKS.map((t) => [t.id, t]));

export const TICKETS = {
  estudiante: {
    id: 'estudiante',
    name: 'Estudiante',
    price: 0,
    cap: 120,
    highlight: 'Cupo limitado',
    perks: [
      'Acceso a los 4 tracks de conferencias',
      'Participación en el Hackathon de 1 día',
      'Pase digital QR y constancia digital',
    ],
  },
  pro: {
    id: 'pro',
    name: 'Pro / Externo',
    price: 350,
    cap: 150,
    highlight: 'Más popular',
    perks: [
      'Acceso total a charlas + workshops prácticos',
      'Kit de plantillas y código de orquestación',
      'Acceso a networking con mentores y recruiters',
    ],
  },
  patrocinador: {
    id: 'patrocinador',
    name: 'Patrocinador',
    price: 5000,
    cap: 15,
    highlight: 'Empresas y marcas',
    perks: [
      'Stand físico y mención destacada en transmisión',
      '5 pases Pro incluidos para tu equipo',
      'Acceso a bolsa de talento y proyectos del Hackathon',
    ],
  },
};

// 8 sesiones con 3 horarios empalmados intencionalmente (10:00, 11:30 y 14:00)
// para demostrar fácilmente el detector automático de choques en agenda.html
export const SESSIONS = [
  {
    id: 'ses-01',
    title: 'Keynote: Orquestando Equipos de Agentes en Producción',
    speaker: 'Ing. Valeria Mendoza',
    trackId: 'software-ia',
    slot: '09:00–09:50',
    startMin: 540,
    endMin: 590,
    room: 'Auditorio Principal',
    format: 'Conferencia',
  },
  {
    id: 'ses-02',
    title: 'Del Bot al Enjambre: Workflows Deterministas vs. Swarms',
    speaker: 'Dr. Diego Salgado',
    trackId: 'software-ia',
    slot: '10:00–11:00',
    startMin: 600,
    endMin: 660,
    room: 'Sala A · Innovación',
    format: 'Workshop',
  },
  {
    id: 'ses-03',
    title: 'Cazando Vulnerabilidades XSS y Logic Flaws con Agentes Auditores',
    speaker: 'Mtra. Sofía Herrera',
    trackId: 'ciberseguridad',
    slot: '10:00–11:00',
    startMin: 600,
    endMin: 660,
    room: 'Lab Cyber-01',
    format: 'Laboratorio',
  },
  {
    id: 'ses-04',
    title: 'Prototipado de Mecánicas y Narrativa Dinámica con IA',
    speaker: 'Estudio PixelNorte',
    trackId: 'videojuegos',
    slot: '11:30–12:30',
    startMin: 690,
    endMin: 750,
    room: 'Sala B · GameLab',
    format: 'Charla + Demo',
  },
  {
    id: 'ses-05',
    title: 'Campañas 360° y Análisis de Conversión (CRO) con Agentes',
    speaker: 'Lic. Camila Ortiz',
    trackId: 'negocios-mkt',
    slot: '11:30–12:30',
    startMin: 690,
    endMin: 750,
    room: 'Sala C · Negocios',
    format: 'Workshop',
  },
  {
    id: 'ses-06',
    title: 'Hackathon Sprint: Arquitectura de Producto en 90 Minutos',
    speaker: 'Mentores EventPulse',
    trackId: 'software-ia',
    slot: '14:00–15:30',
    startMin: 840,
    endMin: 930,
    room: 'Zona Hackathon',
    format: 'Hackathon',
  },
  {
    id: 'ses-07',
    title: 'Red Team vs. Blue Team: Defensa de APIs en Vivo',
    speaker: 'Comunidad SecCampus',
    trackId: 'ciberseguridad',
    slot: '14:00–15:30',
    startMin: 840,
    endMin: 930,
    room: 'Lab Cyber-01',
    format: 'Reto en Vivo',
  },
  {
    id: 'ses-08',
    title: 'Pitch Final: Modelo de Negocio, Punto de Equilibrio y Premiación',
    speaker: 'Jurado Interdisciplinario',
    trackId: 'negocios-mkt',
    slot: '17:00–18:30',
    startMin: 1020,
    endMin: 1110,
    room: 'Auditorio Principal',
    format: 'Cierre',
  },
];

const INITIAL_REGISTRANTS = [
  {
    id: 'EP-1001',
    name: 'Andrea Morales',
    email: 'andrea.morales@uni.edu.mx',
    trackId: 'software-ia',
    ticketId: 'estudiante',
    pricePaid: 0,
    badgeNote: 'Apasionada por agentes autónomos y Python',
    createdAt: '2026-12-01T10:15:00Z',
  },
  {
    id: 'EP-1002',
    name: 'Carlos Ramírez',
    email: 'c.ramirez@uni.edu.mx',
    trackId: 'videojuegos',
    ticketId: 'estudiante',
    pricePaid: 0,
    badgeNote: 'Unity & diseño de niveles indie',
    createdAt: '2026-12-02T14:20:00Z',
  },
  {
    id: 'EP-1003',
    name: 'Fernanda Ruiz',
    email: 'fruiz@secops.mx',
    trackId: 'ciberseguridad',
    ticketId: 'pro',
    pricePaid: 350,
    badgeNote: 'AppSec Lead · Red Team',
    createdAt: '2026-12-03T09:05:00Z',
  },
  {
    id: 'EP-1004',
    name: 'Luis Ángel Torres',
    email: 'luis.torres@uni.edu.mx',
    trackId: 'negocios-mkt',
    ticketId: 'estudiante',
    pricePaid: 0,
    badgeNote: 'Growth & Marketing Digital',
    createdAt: '2026-12-04T16:40:00Z',
  },
  {
    id: 'EP-1005',
    name: 'NubeTech MX (Stand A1)',
    email: 'alianzas@nubetech.mx',
    trackId: 'software-ia',
    ticketId: 'patrocinador',
    pricePaid: 5000,
    badgeNote: 'Patrocinador Oficial Cloud & AI',
    createdAt: '2026-12-05T11:30:00Z',
  },
  {
    id: 'EP-1006',
    name: 'Mariana Delgado',
    email: 'mdelgado@studio.mx',
    trackId: 'negocios-mkt',
    ticketId: 'pro',
    pricePaid: 350,
    badgeNote: 'Estrategia comercial y finanzas SaaS',
    createdAt: '2026-12-06T13:10:00Z',
  },
  {
    id: 'EP-1007',
    name: 'Jorge Castillo',
    email: 'jorge.castillo@uni.edu.mx',
    trackId: 'ciberseguridad',
    ticketId: 'estudiante',
    pricePaid: 0,
    badgeNote: 'Estudiante de Ciberseguridad 7° sem',
    createdAt: '2026-12-06T18:00:00Z',
  },
  {
    id: 'EP-1008',
    name: 'Valeria Paredes',
    email: 'vp.games@uni.edu.mx',
    trackId: 'videojuegos',
    ticketId: 'pro',
    pricePaid: 350,
    badgeNote: 'Game Designer & Narrativa',
    createdAt: '2026-12-07T08:45:00Z',
  },
];

const memoryStore = new Map();

function readStorage(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return memoryStore.get(key) ?? null;
  }
}

function writeStorage(key, value) {
  memoryStore.set(key, value);
  try {
    localStorage.setItem(key, value);
  } catch {
    // Respaldo en memoria activo cuando localStorage no está disponible
  }
}

function safeParse(raw, fallback) {
  try {
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function getRegistrants() {
  const stored = safeParse(readStorage(STORAGE_KEYS.registrants), null);
  if (!Array.isArray(stored) || stored.length === 0) {
    writeStorage(STORAGE_KEYS.registrants, JSON.stringify(INITIAL_REGISTRANTS));
    return [...INITIAL_REGISTRANTS];
  }
  return stored.filter((r) => r && typeof r === 'object' && TRACK_MAP[r.trackId] && TICKETS[r.ticketId]);
}

export function getStudentRemainingSeats() {
  const used = getRegistrants().filter((r) => r.ticketId === 'estudiante').length;
  return Math.max(0, TICKETS.estudiante.cap - used);
}

export function addRegistrant({ name, email, trackId, ticketId, badgeNote = '' }) {
  const cleanName = String(name || '').trim().slice(0, 80);
  const cleanEmail = String(email || '').trim().toLowerCase().slice(0, 254);

  if (cleanName.length < 2) {
    throw new Error('Ingresa un nombre válido (al menos 2 caracteres).');
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    throw new Error('Ingresa un correo electrónico válido.');
  }
  if (!TRACK_MAP[trackId]) {
    throw new Error('Selecciona un track válido.');
  }
  const ticket = TICKETS[ticketId];
  if (!ticket) {
    throw new Error('Selecciona un tipo de boleto válido.');
  }

  const list = getRegistrants();
  const ticketCount = list.filter((r) => r.ticketId === ticketId).length;
  if (ticketCount >= ticket.cap) {
    throw new Error(`El cupo de boletos ${ticket.name} se ha agotado.`);
  }

  const entry = {
    id: `EP-${1001 + list.length}`,
    name: cleanName,
    email: cleanEmail,
    trackId,
    ticketId,
    // Precio autoritativo desde TICKETS (nunca desde el DOM)
    pricePaid: ticket.price,
    badgeNote: String(badgeNote || '').trim().slice(0, 140),
    createdAt: new Date().toISOString(),
  };

  list.push(entry);
  writeStorage(STORAGE_KEYS.registrants, JSON.stringify(list));
  return entry;
}

export function getLatestRegistrant() {
  const list = getRegistrants();
  return list[list.length - 1] || null;
}

export function getMyAgendaIds() {
  const validIds = new Set(SESSIONS.map((s) => s.id));
  const stored = safeParse(readStorage(STORAGE_KEYS.myAgenda), null);
  if (!Array.isArray(stored)) {
    const defaults = ['ses-01'];
    writeStorage(STORAGE_KEYS.myAgenda, JSON.stringify(defaults));
    return defaults;
  }
  return stored.filter((id) => validIds.has(id));
}

export function findAgendaConflict(candidateSessionId, currentIds = getMyAgendaIds()) {
  const candidate = SESSIONS.find((s) => s.id === candidateSessionId);
  if (!candidate) return null;

  for (const id of currentIds) {
    if (id === candidateSessionId) continue;
    const existing = SESSIONS.find((s) => s.id === id);
    if (!existing) continue;
    const overlaps = candidate.startMin < existing.endMin && existing.startMin < candidate.endMin;
    if (overlaps) return existing;
  }
  return null;
}

export function toggleAgendaSession(sessionId) {
  if (!SESSIONS.some((s) => s.id === sessionId)) {
    return { added: false, conflictWith: null, agendaIds: getMyAgendaIds() };
  }
  const current = getMyAgendaIds();
  if (current.includes(sessionId)) {
    const next = current.filter((id) => id !== sessionId);
    writeStorage(STORAGE_KEYS.myAgenda, JSON.stringify(next));
    return { added: false, conflictWith: null, agendaIds: next };
  }

  const conflict = findAgendaConflict(sessionId, current);
  if (conflict) {
    return { added: false, conflictWith: conflict, agendaIds: current };
  }

  const next = [...current, sessionId];
  writeStorage(STORAGE_KEYS.myAgenda, JSON.stringify(next));
  return { added: true, conflictWith: null, agendaIds: next };
}

export function getEventSummary() {
  const registrants = getRegistrants();
  const byTrack = Object.fromEntries(TRACKS.map((t) => [t.id, 0]));
  const byTicket = { estudiante: 0, pro: 0, patrocinador: 0 };
  let totalRevenue = 0;

  for (const r of registrants) {
    if (byTrack[r.trackId] !== undefined) byTrack[r.trackId] += 1;
    if (byTicket[r.ticketId] !== undefined) byTicket[r.ticketId] += 1;
    // Recalcular siempre desde el catálogo autoritativo TICKETS
    totalRevenue += TICKETS[r.ticketId]?.price ?? 0;
  }

  return {
    totalRegistrants: registrants.length,
    totalRevenue,
    byTrack,
    byTicket,
    studentRemaining: getStudentRemainingSeats(),
  };
}

export function formatMXN(amount) {
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function resetDemoData() {
  writeStorage(STORAGE_KEYS.registrants, JSON.stringify(INITIAL_REGISTRANTS));
  writeStorage(STORAGE_KEYS.myAgenda, JSON.stringify(['ses-01']));
}
