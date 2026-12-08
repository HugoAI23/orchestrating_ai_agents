import {
  EVENT_META,
  TRACKS,
  TRACK_MAP,
  TICKETS,
  getRegistrants,
  getEventSummary,
  addRegistrant,
  formatMXN,
} from './shared-store.js';

function updateCountdown() {
  const target = new Date(EVENT_META.dateISO).getTime();
  const diff = Math.max(0, target - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  const secs = Math.floor((diff / 1000) % 60);

  document.getElementById('cd-days').textContent = String(days).padStart(2, '0');
  document.getElementById('cd-hours').textContent = String(hours).padStart(2, '0');
  document.getElementById('cd-mins').textContent = String(mins).padStart(2, '0');
  document.getElementById('cd-secs').textContent = String(secs).padStart(2, '0');
}

function renderTracks() {
  const grid = document.getElementById('tracks-grid');
  const summary = getEventSummary();
  grid.replaceChildren();

  for (const track of TRACKS) {
    const card = document.createElement('article');
    card.className = 'card';

    const badge = document.createElement('span');
    badge.className = `badge ${track.badgeClass}`;
    badge.textContent = track.name;

    const desc = document.createElement('p');
    desc.style.marginTop = '0.75rem';
    desc.style.fontSize = '0.9rem';
    desc.style.color = 'var(--text-muted)';
    desc.textContent = track.description;

    const count = document.createElement('p');
    count.className = 'form-hint';
    count.style.marginTop = '0.85rem';
    count.style.fontWeight = '600';
    count.textContent = `${summary.byTrack[track.id] || 0} registrados en este track`;

    card.append(badge, desc, count);
    grid.appendChild(card);
  }
}

function renderTickets() {
  const grid = document.getElementById('tickets-grid');
  const summary = getEventSummary();
  grid.replaceChildren();

  for (const ticket of Object.values(TICKETS)) {
    const card = document.createElement('article');
    card.className = `card ticket-card${ticket.id === 'pro' ? ' featured' : ''}`;

    const top = document.createElement('div');

    const pill = document.createElement('span');
    pill.className = ticket.id === 'pro' ? 'badge badge-software-ia' : 'badge badge-neutral';
    pill.textContent = ticket.highlight;

    const title = document.createElement('h3');
    title.style.marginTop = '0.65rem';
    title.style.fontSize = '1.15rem';
    title.textContent = ticket.name;

    const price = document.createElement('div');
    price.className = 'ticket-price';
    price.textContent = ticket.price === 0 ? '$0 MXN' : `${formatMXN(ticket.price)} MXN`;

    const capInfo = document.createElement('p');
    capInfo.className = 'form-hint';
    if (ticket.id === 'estudiante') {
      capInfo.textContent = `Quedan ${summary.studentRemaining} de ${ticket.cap} lugares gratuitos`;
    } else {
      const used = summary.byTicket[ticket.id] || 0;
      capInfo.textContent = `${used} registrados · Cupo máximo ${ticket.cap}`;
    }

    const ul = document.createElement('ul');
    ul.className = 'ticket-perks';
    for (const perk of ticket.perks) {
      const li = document.createElement('li');
      li.textContent = perk;
      ul.appendChild(li);
    }

    top.append(pill, title, price, capInfo, ul);

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = ticket.id === 'pro' ? 'btn btn-primary' : 'btn btn-secondary';
    btn.textContent = `Elegir ${ticket.name}`;
    btn.addEventListener('click', () => {
      const select = document.getElementById('reg-ticket');
      select.value = ticket.id;
      document.getElementById('registro').scrollIntoView({ behavior: 'smooth' });
      document.getElementById('reg-name').focus();
    });

    card.append(top, btn);
    grid.appendChild(card);
  }
}

function populateSelects() {
  const trackSel = document.getElementById('reg-track');
  trackSel.replaceChildren();
  for (const track of TRACKS) {
    const opt = document.createElement('option');
    opt.value = track.id;
    opt.textContent = track.name;
    trackSel.appendChild(opt);
  }

  const ticketSel = document.getElementById('reg-ticket');
  ticketSel.replaceChildren();
  for (const ticket of Object.values(TICKETS)) {
    const opt = document.createElement('option');
    opt.value = ticket.id;
    opt.textContent = `${ticket.name} (${ticket.price === 0 ? '$0 MXN' : `${formatMXN(ticket.price)} MXN`})`;
    ticketSel.appendChild(opt);
  }
}

function renderRecent() {
  const summary = getEventSummary();
  document.getElementById('hero-seats-text').textContent =
    `${summary.studentRemaining} boletos Estudiante gratis disponibles`;
  document.getElementById('live-summary-caption').textContent =
    `${summary.totalRegistrants} asistentes · ${formatMXN(summary.totalRevenue)} MXN recaudados`;

  const list = document.getElementById('recent-registrants');
  list.replaceChildren();

  const recent = [...getRegistrants()].reverse().slice(0, 5);
  for (const reg of recent) {
    const track = TRACK_MAP[reg.trackId] || TRACKS[0];
    const ticket = TICKETS[reg.ticketId] || TICKETS.estudiante;

    const li = document.createElement('li');
    li.className = 'recent-item';

    const left = document.createElement('div');
    const nameEl = document.createElement('div');
    nameEl.style.fontWeight = '700';
    nameEl.textContent = reg.name;

    const subEl = document.createElement('div');
    subEl.className = 'form-hint';
    subEl.textContent = `${reg.id} · ${ticket.name}`;
    left.append(nameEl, subEl);

    const badge = document.createElement('span');
    badge.className = `badge ${track.badgeClass}`;
    badge.textContent = track.shortName;

    li.append(left, badge);
    list.appendChild(li);
  }
}

function showFeedback(type, message, includeAgendaLink = false) {
  const container = document.getElementById('register-feedback');
  container.replaceChildren();

  const alert = document.createElement('div');
  alert.className = `alert alert-${type}`;

  const text = document.createElement('span');
  text.textContent = message;
  alert.appendChild(text);

  if (includeAgendaLink) {
    const sep = document.createTextNode(' ');
    const link = document.createElement('a');
    link.href = 'agenda.html';
    link.style.fontWeight = '700';
    link.textContent = 'Ver mi Pase Digital QR en Agenda →';
    alert.append(sep, link);
  }

  container.appendChild(alert);
}

function setupForm() {
  const form = document.getElementById('register-form');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    try {
      const created = addRegistrant({
        name: formData.get('name'),
        email: formData.get('email'),
        trackId: formData.get('trackId'),
        ticketId: formData.get('ticketId'),
        badgeNote: formData.get('badgeNote'),
      });
      form.reset();
      renderTracks();
      renderTickets();
      renderRecent();
      showFeedback(
        'success',
        `¡Registro confirmado (${created.id}) para ${created.name}!`,
        true
      );
    } catch (err) {
      showFeedback('danger', err.message || 'No fue posible completar el registro.');
    }
  });
}

populateSelects();
renderTracks();
renderTickets();
renderRecent();
setupForm();
updateCountdown();
setInterval(updateCountdown, 1000);
