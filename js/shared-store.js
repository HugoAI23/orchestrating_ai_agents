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

function safeParse(raw, fallback) {
  try {
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function getActivePlayer() {
  const stored = safeParse(localStorage.getItem(STORAGE_KEYS.player), null);
  if (!stored || typeof stored !== 'object' || !CAREER_MAP[stored.careerId]) {
    localStorage.setItem(STORAGE_KEYS.player, JSON.stringify(DEFAULT_PLAYER));
    return { ...DEFAULT_PLAYER };
  }
  return stored;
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
  localStorage.setItem(STORAGE_KEYS.player, JSON.stringify(profile));
  return profile;
}

export function getScores() {
  const stored = safeParse(localStorage.getItem(STORAGE_KEYS.scores), null);
  if (!Array.isArray(stored) || stored.length === 0) {
    localStorage.setItem(STORAGE_KEYS.scores, JSON.stringify(INITIAL_SCORES));
    return [...INITIAL_SCORES];
  }
  return stored;
}

export function recordRun({ nickname, careerId, score, coffees = 0, shoutout = '' }) {
  const list = getScores();
  const entry = {
    id: `RUN-${101 + list.length}`,
    nickname: String(nickname || 'Lobo Hybridge').trim().slice(0, 32) || 'Lobo Hybridge',
    careerId: CAREER_MAP[careerId] ? careerId : 'software-ia',
    score: Math.max(0, Math.round(Number(score) || 0)),
    coffees: Math.max(0, Math.round(Number(coffees) || 0)),
    shoutout: String(shoutout || '').trim().slice(0, 100),
    createdAt: new Date().toISOString(),
  };
  list.push(entry);
  localStorage.setItem(STORAGE_KEYS.scores, JSON.stringify(list));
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
    const pts = Number(row.score) || 0;
    totalPoints += pts;
    totalCoffees += Number(row.coffees) || 0;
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
  localStorage.setItem(STORAGE_KEYS.player, JSON.stringify(DEFAULT_PLAYER));
  localStorage.setItem(STORAGE_KEYS.scores, JSON.stringify(INITIAL_SCORES));
}
