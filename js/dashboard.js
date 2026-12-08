import {
  TRACKS,
  TRACK_MAP,
  TICKETS,
  getRegistrants,
  getEventSummary,
  formatMXN,
} from './shared-store.js';

function renderKPIs() {
  const summary = getEventSummary();
  const paidCount = summary.byTicket.pro + summary.byTicket.patrocinador;
  const avgPaid = paidCount > 0 ? Math.round(summary.totalRevenue / paidCount) : 0;

  document.getElementById('kpi-total').textContent = String(summary.totalRegistrants);
  document.getElementById('kpi-mix').textContent =
    `${summary.byTicket.estudiante} Est · ${summary.byTicket.pro} Pro · ${summary.byTicket.patrocinador} Patrocinadores`;
  document.getElementById('kpi-revenue').textContent = formatMXN(summary.totalRevenue);
  document.getElementById('kpi-seats').textContent = String(summary.studentRemaining);
  document.getElementById('kpi-arpu').textContent = formatMXN(avgPaid);
}

function renderTrackChart() {
  const summary = getEventSummary();
  const container = document.getElementById('track-chart-container');
  container.replaceChildren();

  const maxVal = Math.max(1, ...TRACKS.map((t) => summary.byTrack[t.id] || 0));
  const svgNS = 'http://www.w3.org/2000/svg';
  const width = 460;
  const rowH = 54;
  const height = TRACKS.length * rowH + 16;

  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
  svg.setAttribute('width', '100%');
  svg.setAttribute('role', 'img');
  svg.setAttribute('aria-label', 'Gráfica de asistentes registrados por track');

  TRACKS.forEach((track, idx) => {
    const val = summary.byTrack[track.id] || 0;
    const y = 10 + idx * rowH;
    const barMaxW = 340;
    const barW = Math.max(12, Math.round((val / maxVal) * barMaxW));

    const label = document.createElementNS(svgNS, 'text');
    label.setAttribute('x', '0');
    label.setAttribute('y', String(y + 14));
    label.setAttribute('fill', '#0f172a');
    label.setAttribute('font-size', '13');
    label.setAttribute('font-weight', '700');
    label.textContent = track.name;
    svg.appendChild(label);

    const bgRect = document.createElementNS(svgNS, 'rect');
    bgRect.setAttribute('x', '0');
    bgRect.setAttribute('y', String(y + 22));
    bgRect.setAttribute('width', String(barMaxW));
    bgRect.setAttribute('height', '16');
    bgRect.setAttribute('rx', '8');
    bgRect.setAttribute('fill', '#f1f5f9');
    svg.appendChild(bgRect);

    const barRect = document.createElementNS(svgNS, 'rect');
    barRect.setAttribute('x', '0');
    barRect.setAttribute('y', String(y + 22));
    barRect.setAttribute('width', String(barW));
    barRect.setAttribute('height', '16');
    barRect.setAttribute('rx', '8');
    barRect.setAttribute('fill', track.color);
    svg.appendChild(barRect);

    const valText = document.createElementNS(svgNS, 'text');
    valText.setAttribute('x', String(barMaxW + 12));
    valText.setAttribute('y', String(y + 35));
    valText.setAttribute('fill', '#475569');
    valText.setAttribute('font-size', '13');
    valText.setAttribute('font-weight', '700');
    valText.textContent = `${val} inscritos`;
    svg.appendChild(valText);
  });

  container.appendChild(svg);
}

function renderRegistrantsTable() {
  const tbody = document.getElementById('registrants-tbody');
  tbody.replaceChildren();

  const rows = [...getRegistrants()].reverse();
  for (const r of rows) {
    const track = TRACK_MAP[r.trackId] || TRACKS[0];
    const ticket = TICKETS[r.ticketId] || TICKETS.estudiante;

    const tr = document.createElement('tr');

    const tdId = document.createElement('td');
    tdId.style.fontWeight = '700';
    tdId.textContent = r.id;

    const tdName = document.createElement('td');
    tdName.textContent = r.name;

    const tdTrack = document.createElement('td');
    const badge = document.createElement('span');
    badge.className = `badge ${track.badgeClass}`;
    badge.textContent = track.shortName;
    tdTrack.appendChild(badge);

    const tdTicket = document.createElement('td');
    tdTicket.textContent = ticket.name;

    const tdPrice = document.createElement('td');
    tdPrice.style.fontWeight = '700';
    tdPrice.textContent = formatMXN(TICKETS[r.ticketId]?.price ?? 0);

    tr.append(tdId, tdName, tdTrack, tdTicket, tdPrice);
    tbody.appendChild(tr);
  }
}

function updateSimulator() {
  const proCount = Number(document.getElementById('sim-pro').value);
  const sponsorCount = Number(document.getElementById('sim-sponsors').value);
  const fixedCosts = Number(document.getElementById('sim-costs').value);

  const income = proCount * TICKETS.pro.price + sponsorCount * TICKETS.patrocinador.price;
  const margin = income - fixedCosts;
  const coverage = fixedCosts > 0 ? Math.round((income / fixedCosts) * 100) : 0;
  const marginPct = income > 0 ? Math.round((margin / income) * 100) : -100;

  document.getElementById('sim-pro-val').textContent = `${proCount} boletos (${formatMXN(proCount * TICKETS.pro.price)})`;
  document.getElementById('sim-sponsors-val').textContent = `${sponsorCount} patrocinadores (${formatMXN(sponsorCount * TICKETS.patrocinador.price)})`;
  document.getElementById('sim-costs-val').textContent = `${formatMXN(fixedCosts)} MXN`;

  document.getElementById('sim-coverage-pct').textContent = `${coverage}%`;
  const fill = document.getElementById('sim-progress-fill');
  fill.style.width = `${Math.min(100, coverage)}%`;
  fill.style.backgroundColor = margin >= 0 ? '#059669' : '#e11d48';

  const statusBadge = document.getElementById('sim-status-badge');
  if (margin >= 0) {
    statusBadge.className = 'badge badge-negocios-mkt';
    statusBadge.textContent = 'Rentable · Supera equilibrio';
  } else {
    statusBadge.className = 'badge badge-ciberseguridad';
    statusBadge.textContent = 'Bajo punto de equilibrio';
  }

  document.getElementById('sim-income').textContent = formatMXN(income);
  const marginEl = document.getElementById('sim-margin');
  marginEl.textContent = formatMXN(margin);
  marginEl.style.color = margin >= 0 ? '#065f46' : '#9f1239';
  document.getElementById('sim-margin-pct').textContent = `${marginPct}%`;
}

function setupSimulator() {
  for (const id of ['sim-pro', 'sim-sponsors', 'sim-costs']) {
    document.getElementById(id).addEventListener('input', updateSimulator);
  }
  updateSimulator();
}

renderKPIs();
renderTrackChart();
renderRegistrantsTable();
setupSimulator();
