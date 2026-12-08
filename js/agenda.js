import {
  TRACKS,
  TRACK_MAP,
  TICKETS,
  SESSIONS,
  getLatestRegistrant,
  getMyAgendaIds,
  toggleAgendaSession,
} from './shared-store.js';

let activeTrack = 'all';

// Generador determinista de matriz QR decorativa en SVG (sin librerías externas)
function buildQrSvg(seedText) {
  const size = 21;
  const cell = 7;
  const pad = 14;
  const total = size * cell + pad * 2;

  let hash = 2166136261;
  for (let i = 0; i < seedText.length; i += 1) {
    hash ^= seedText.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }

  const isFinder = (r, c) => {
    const inTopLeft = r < 7 && c < 7;
    const inTopRight = r < 7 && c >= size - 7;
    const inBottomLeft = r >= size - 7 && c < 7;
    return inTopLeft || inTopRight || inBottomLeft;
  };

  const finderFilled = (r, c) => {
    const lr = r >= size - 7 ? r - (size - 7) : r;
    const lc = c >= size - 7 ? c - (size - 7) : c;
    if (lr === 0 || lr === 6 || lc === 0 || lc === 6) return true;
    if (lr >= 2 && lr <= 4 && lc >= 2 && lc <= 4) return true;
    return false;
  };

  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('width', String(total));
  svg.setAttribute('height', String(total));
  svg.setAttribute('viewBox', `0 0 ${total} ${total}`);
  svg.setAttribute('role', 'img');
  svg.setAttribute('aria-label', `Código QR para ${seedText}`);

  const bg = document.createElementNS(svgNS, 'rect');
  bg.setAttribute('width', String(total));
  bg.setAttribute('height', String(total));
  bg.setAttribute('rx', '8');
  bg.setAttribute('fill', '#ffffff');
  svg.appendChild(bg);

  for (let r = 0; r < size; r += 1) {
    for (let c = 0; c < size; c += 1) {
      let filled = false;
      if (isFinder(r, c)) {
        filled = finderFilled(r, c);
      } else {
        const bit = ((hash ^ (r * 73 + c * 37)) >>> ((r + c) % 16)) & 1;
        filled = bit === 1;
      }
      if (filled) {
        const rect = document.createElementNS(svgNS, 'rect');
        rect.setAttribute('x', String(pad + c * cell));
        rect.setAttribute('y', String(pad + r * cell));
        rect.setAttribute('width', String(cell - 0.5));
        rect.setAttribute('height', String(cell - 0.5));
        rect.setAttribute('rx', '1.2');
        rect.setAttribute('fill', '#0f172a');
        svg.appendChild(rect);
      }
    }
  }
  return svg;
}

function showConflictBanner(conflictSession, attemptedSession) {
  const banner = document.getElementById('conflict-banner');
  banner.replaceChildren();
  if (!conflictSession) return;

  const alert = document.createElement('div');
  alert.className = 'alert alert-warn';
  alert.setAttribute('role', 'alert');
  alert.textContent = `Choque de horario detectado (${attemptedSession.slot}): "${attemptedSession.title}" se empalma con "${conflictSession.title}". Quita primero la sesión existente si deseas cambiarla.`;
  banner.appendChild(alert);
}

function renderFilters() {
  const container = document.getElementById('track-filters');
  container.replaceChildren();

  const items = [{ id: 'all', name: 'Todos los tracks' }, ...TRACKS];
  for (const item of items) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `filter-btn${activeTrack === item.id ? ' active' : ''}`;
    btn.setAttribute('aria-pressed', String(activeTrack === item.id));
    btn.textContent = item.name;
    btn.addEventListener('click', () => {
      activeTrack = item.id;
      showConflictBanner(null, null);
      renderFilters();
      renderSessions();
    });
    container.appendChild(btn);
  }
}

function renderSessions() {
  const list = document.getElementById('sessions-list');
  const myIds = getMyAgendaIds();
  list.replaceChildren();

  const filtered = activeTrack === 'all'
    ? SESSIONS
    : SESSIONS.filter((s) => s.trackId === activeTrack);

  for (const session of filtered) {
    const track = TRACK_MAP[session.trackId] || TRACKS[0];
    const isSelected = myIds.includes(session.id);

    const card = document.createElement('article');
    card.className = `card session-card${isSelected ? ' selected' : ''}`;

    const info = document.createElement('div');
    info.style.flex = '1';
    info.style.minWidth = '240px';

    const meta = document.createElement('div');
    meta.className = 'session-meta';

    const time = document.createElement('span');
    time.className = 'session-time';
    time.textContent = session.slot;

    const badge = document.createElement('span');
    badge.className = `badge ${track.badgeClass}`;
    badge.textContent = track.name;

    const fmt = document.createElement('span');
    fmt.className = 'badge badge-neutral';
    fmt.textContent = session.format;

    meta.append(time, badge, fmt);

    const title = document.createElement('h3');
    title.style.fontSize = '1.03rem';
    title.style.marginBottom = '0.25rem';
    title.textContent = session.title;

    const speaker = document.createElement('p');
    speaker.className = 'form-hint';
    speaker.textContent = `${session.speaker} · ${session.room}`;

    info.append(meta, title, speaker);

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = isSelected ? 'btn btn-danger-outline btn-sm' : 'btn btn-primary btn-sm';
    btn.textContent = isSelected ? 'Quitar de Mi Agenda' : '+ Agregar a Mi Agenda';
    btn.addEventListener('click', () => {
      const result = toggleAgendaSession(session.id);
      if (result.conflictWith) {
        showConflictBanner(result.conflictWith, session);
      } else {
        showConflictBanner(null, null);
      }
      renderSessions();
      renderMyAgenda();
    });

    card.append(info, btn);
    list.appendChild(card);
  }
}

function renderMyAgenda() {
  const myIds = getMyAgendaIds();
  const countEl = document.getElementById('my-agenda-count');
  countEl.textContent = `${myIds.length} ${myIds.length === 1 ? 'sesión' : 'sesiones'}`;

  const list = document.getElementById('my-agenda-list');
  list.replaceChildren();

  const chosen = SESSIONS.filter((s) => myIds.includes(s.id)).sort((a, b) => a.startMin - b.startMin);
  if (chosen.length === 0) {
    const empty = document.createElement('li');
    empty.className = 'form-hint';
    empty.textContent = 'Aún no has agregado sesiones a tu agenda personal.';
    list.appendChild(empty);
    return;
  }

  for (const s of chosen) {
    const li = document.createElement('li');
    li.className = 'my-agenda-item';

    const left = document.createElement('div');
    const t = document.createElement('div');
    t.style.fontWeight = '700';
    t.textContent = `${s.slot} · ${s.title}`;
    const r = document.createElement('div');
    r.className = 'form-hint';
    r.textContent = s.room;
    left.append(t, r);

    const rm = document.createElement('button');
    rm.type = 'button';
    rm.className = 'btn btn-secondary btn-sm';
    rm.textContent = '×';
    rm.setAttribute('aria-label', `Quitar ${s.title}`);
    rm.addEventListener('click', () => {
      toggleAgendaSession(s.id);
      showConflictBanner(null, null);
      renderSessions();
      renderMyAgenda();
    });

    li.append(left, rm);
    list.appendChild(li);
  }
}

function renderDigitalPass() {
  const latest = getLatestRegistrant();
  const nameEl = document.querySelector('[data-pass-name]');
  const emailEl = document.querySelector('[data-pass-email]');
  const idEl = document.querySelector('[data-pass-id]');
  const trackEl = document.querySelector('[data-pass-track]');
  const ticketEl = document.querySelector('[data-pass-ticket]');
  const qrContainer = document.getElementById('qr-container');
  const noteEl = document.getElementById('pass-badge-note');

  if (!latest) {
    nameEl.textContent = 'Sin registros aún';
    emailEl.textContent = 'Regístrate en Inicio para generar tu pase.';
    noteEl.textContent = '—';
    return;
  }

  const track = TRACK_MAP[latest.trackId] || TRACKS[0];
  const ticket = TICKETS[latest.ticketId] || TICKETS.estudiante;

  nameEl.textContent = latest.name;
  emailEl.textContent = latest.email;
  idEl.textContent = latest.id;

  trackEl.className = `badge ${track.badgeClass}`;
  trackEl.textContent = track.name;
  ticketEl.textContent = `Boleto ${ticket.name}`;

  qrContainer.replaceChildren(buildQrSvg(`${latest.id}|${latest.email}|${latest.trackId}`));

  // Parche de Ciberseguridad (Fase 4): usar textContent para prevenir XSS almacenado/DOM.
  noteEl.textContent = latest.badgeNote || 'Listo para construir en EventPulse 2026';

  const dlBtn = document.getElementById('download-qr-btn');
  if (dlBtn) {
    dlBtn.disabled = false;
    dlBtn.onclick = () => {
      const svg = qrContainer.querySelector('svg');
      if (!svg) return;
      const serializer = new XMLSerializer();
      const blob = new Blob([serializer.serializeToString(svg)], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `EventPulse-${latest.id}-QR.svg`;
      a.click();
      URL.revokeObjectURL(url);
    };
  }
}

renderFilters();
renderSessions();
renderMyAgenda();
renderDigitalPass();
