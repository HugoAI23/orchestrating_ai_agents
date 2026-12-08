// Hybridge Runner — Contrato único de datos sobre localStorage (Fase 2)

export const STORAGE_KEYS = {
  player: 'hybridge_runner_player_v1',
  scores: 'hybridge_runner_scores_v1',
};

export const SPRITES = {
  wave: 'assets/wolf-wave.png',
  run1: 'assets/wolf-run-1.png',
  run2: 'assets/wolf-run-2.png',
  jump: 'assets/wolf-jump.png',
  duck: 'assets/wolf-duck.png',
};

export const CAREERS = [
  {
    id: 'software-ia',
    name: 'Software / IA',
    shortName: 'Software & IA',
    badgeClass: 'badge-software-ia',
    color: '#4f46e5',
    description: 'Esquiva bugs de producción y acelera tus sprints con agentes autónomos.',
  },
  {
    id: 'videojuegos',
    name: 'Videojuegos',
    shortName: 'Videojuegos',
    badgeClass: 'badge-videojuegos',
    color: '#9333ea',
    description: 'Domina los saltos precisos, hitboxes y rachas de velocidad al límite.',
  },
  {
    id: 'ciberseguridad',
    name: 'Ciberseguridad',
    shortName: 'Ciberseguridad',
    badgeClass: 'badge-ciberseguridad',
    color: '#e11d48',
    description: 'Agáchate bajo correos de phishing, supera firewalls y audita el código.',
  },
  {
    id: 'negocios-mkt',
    name: 'Negocios / Marketing',
    shortName: 'Negocios & Mkt',
    badgeClass: 'badge-negocios-mkt',
    color: '#059669',
    description: 'Convierte partidas en leads medibles, engagement y ROI de campaña.',
  },
];

export const CAREER_MAP = Object.fromEntries(CAREERS.map((c) => [c.id, c]));

const DEFAULT_PLAYER = {
  nickname: 'Lobo Hybridge',
  careerId: 'software-ia',
  shoutout: '¡Listo para romper el récord del campus!',
};

const INITIAL_SCORES = [
  {
    id: 'RUN-101',
    nickname: 'Valeria_AI',
    careerId: 'software-ia',
    score: 840,
    coffees: 4,
    shoutout: 'Orquestando agentes a 60 FPS',
    createdAt: '2026-12-05T10:15:00Z',
  },
  {
    id: 'RUN-102',
    nickname: 'PixelMateo',
    careerId: 'videojuegos',
    score: 960,
    coffees: 5,
    shoutout: 'Team Videojuegos dominando el salto',
    createdAt: '2026-12-05T14:30:00Z',
  },
  {
    id: 'RUN-103',
    nickname: 'SofiSec',
    careerId: 'ciberseguridad',
    score: 790,
    coffees: 3,
    shoutout: 'Cero phishing me toca hoy',
    createdAt: '2026-12-06T09:40:00Z',
  },
  {
    id: 'RUN-104',
    nickname: 'CamilaGrowth',
    careerId: 'negocios-mkt',
    score: 720,
    coffees: 4,
    shoutout: 'Marketing también sabe jugar',
    createdAt: '2026-12-06T12:10:00Z',
  },
  {
    id: 'RUN-105',
    nickname: 'DiegoDev',
    careerId: 'software-ia',
    score: 650,
    coffees: 2,
    shoutout: 'Sin bugs en producción',
    createdAt: '2026-12-06T16:20:00Z',
  },
  {
    id: 'RUN-106',
    nickname: 'RamiroRedTeam',
    careerId: 'ciberseguridad',
    score: 880,
    coffees: 4,
    shoutout: 'Auditando cada obstáculo',
    createdAt: '2026-12-07T09:15:00Z',
  },
  {
    id: 'RUN-107',
    nickname: 'FerBiz',
    careerId: 'negocios-mkt',
    score: 690,
    coffees: 3,
    shoutout: 'ROI positivo con café Hybridge',
    createdAt: '2026-12-07T11:50:00Z',
  },
  {
    id: 'RUN-108',
    nickname: 'LeoShader',
    careerId: 'videojuegos',
    score: 610,
    coffees: 2,
    shoutout: 'Hitbox perfecta en cada brinco',
    createdAt: '2026-12-07T15:05:00Z',
  },
];

const MAX_SCORE = 99999;
const MAX_COFFEES = 999;
const MAX_HISTORY = 100;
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
    // Respaldo en memoria activo si localStorage está restringido o sin cuota
  }
}

function safeParse(raw, fallback) {
  try {
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function clampFiniteInt(val, min, max) {
  const num = Number(val);
  if (!Number.isFinite(num)) return min;
  return Math.min(max, Math.max(min, Math.round(num)));
}

function normalizeScoreEntry(row, idx = 0) {
  if (!row || typeof row !== 'object') return null;
  const nickname = String(row.nickname || 'Lobo Hybridge').trim().slice(0, 32) || 'Lobo Hybridge';
  const careerId = CAREER_MAP[row.careerId] ? row.careerId : 'software-ia';
  return {
    id: String(row.id || `RUN-${101 + idx}`).slice(0, 24),
    nickname,
    careerId,
    score: clampFiniteInt(row.score, 0, MAX_SCORE),
    coffees: clampFiniteInt(row.coffees, 0, MAX_COFFEES),
    shoutout: String(row.shoutout || '').trim().slice(0, 100),
    createdAt: typeof row.createdAt === 'string' ? row.createdAt : new Date().toISOString(),
  };
}

export function getActivePlayer() {
  const stored = safeParse(readStorage(STORAGE_KEYS.player), null);
  if (!stored || typeof stored !== 'object' || !CAREER_MAP[stored.careerId]) {
    writeStorage(STORAGE_KEYS.player, JSON.stringify(DEFAULT_PLAYER));
    return { ...DEFAULT_PLAYER };
  }
  const nickname = String(stored.nickname || '').trim().slice(0, 32);
  return {
    nickname: nickname.length >= 2 ? nickname : DEFAULT_PLAYER.nickname,
    careerId: stored.careerId,
    shoutout: String(stored.shoutout || '').trim().slice(0, 100),
  };
}

export function saveActivePlayer({ nickname, careerId, shoutout = '' }) {
  const cleanName = String(nickname || '').trim().slice(0, 32);
  if (cleanName.length < 2) {
    throw new Error('Ingresa un apodo de jugador de al menos 2 caracteres.');
  }
  if (!CAREER_MAP[careerId]) {
    throw new Error('Selecciona una carrera válida de Hybridge.');
  }
  const profile = {
    nickname: cleanName,
    careerId,
    shoutout: String(shoutout || '').trim().slice(0, 100),
  };
  writeStorage(STORAGE_KEYS.player, JSON.stringify(profile));
  return profile;
}

export function getScores() {
  const stored = safeParse(readStorage(STORAGE_KEYS.scores), null);
  if (!Array.isArray(stored) || stored.length === 0) {
    writeStorage(STORAGE_KEYS.scores, JSON.stringify(INITIAL_SCORES));
    return [...INITIAL_SCORES];
  }
  const sanitized = stored.map((row, i) => normalizeScoreEntry(row, i)).filter(Boolean);
  return sanitized.length > 0 ? sanitized : [...INITIAL_SCORES];
}

export function recordRun({ nickname, careerId, score, coffees = 0, shoutout = '' }) {
  const list = getScores();
  const entry = normalizeScoreEntry({
    id: `RUN-${Date.now().toString(36).toUpperCase().slice(-5)}`,
    nickname,
    careerId,
    score,
    coffees,
    shoutout,
    createdAt: new Date().toISOString(),
  }, list.length);

  list.push(entry);
  const trimmed = list.slice(-MAX_HISTORY);
  writeStorage(STORAGE_KEYS.scores, JSON.stringify(trimmed));
  return entry;
}

export function getCampaignSummary() {
  const scores = getScores();
  const pointsByCareer = Object.fromEntries(CAREERS.map((c) => [c.id, 0]));
  const runsByCareer = Object.fromEntries(CAREERS.map((c) => [c.id, 0]));
  let totalPoints = 0;
  let totalCoffees = 0;
  let topScore = 0;

  for (const row of scores) {
    const pts = clampFiniteInt(row.score, 0, MAX_SCORE);
    totalPoints += pts;
    totalCoffees += clampFiniteInt(row.coffees, 0, MAX_COFFEES);
    if (pts > topScore) topScore = pts;
    if (pointsByCareer[row.careerId] !== undefined) {
      pointsByCareer[row.careerId] += pts;
      runsByCareer[row.careerId] += 1;
    }
  }

  let leadingCareerId = CAREERS[0].id;
  for (const c of CAREERS) {
    if (pointsByCareer[c.id] > pointsByCareer[leadingCareerId]) {
      leadingCareerId = c.id;
    }
  }

  return {
    totalRuns: scores.length,
    totalPoints,
    avgScore: scores.length > 0 ? Math.round(totalPoints / scores.length) : 0,
    topScore,
    totalCoffees,
    pointsByCareer,
    runsByCareer,
    leadingCareer: CAREER_MAP[leadingCareerId],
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
  writeStorage(STORAGE_KEYS.player, JSON.stringify(DEFAULT_PLAYER));
  writeStorage(STORAGE_KEYS.scores, JSON.stringify(INITIAL_SCORES));
}
