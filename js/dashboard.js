import {
  CAREERS,
  CAREER_MAP,
  getScores,
  getCampaignSummary,
  formatMXN,
} from './shared-store.js';

const ESTIMATED_VALUE_PER_LEAD = 350; // MXN

function renderKPIs() {
  const summary = getCampaignSummary();
  document.getElementById('kpi-runs').textContent = String(summary.totalRuns);
  document.getElementById('kpi-avg').textContent = `${summary.avgScore} pts`;
  document.getElementById('kpi-top').textContent = `Récord actual: ${summary.topScore} pts`;
  document.getElementById('kpi-coffees').textContent = String(summary.totalCoffees);
  document.getElementById('kpi-leader').textContent = summary.leadingCareer.name;
  document.getElementById('kpi-leader-pts').textContent =
    `${summary.pointsByCareer[summary.leadingCareer.id]} pts acumulados`;
}

function renderCareerChart() {
  const summary = getCampaignSummary();
  const container = document.getElementById('career-chart-container');
  container.replaceChildren();

  const maxPts = Math.max(1, ...CAREERS.map((c) => summary.pointsByCareer[c.id] || 0));
  const svgNS = 'http://www.w3.org/2000/svg';
  const width = 460;
  const rowH = 54;
  const height = CAREERS.length * rowH + 16;

  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
  svg.setAttribute('width', '100%');
  svg.setAttribute('role', 'img');
  svg.setAttribute('aria-label', 'Gráfica de puntos acumulados por carrera en Hybridge Runner');

  CAREERS.forEach((career, idx) => {
    const pts = summary.pointsByCareer[career.id] || 0;
    const y = 10 + idx * rowH;
    const barMaxW = 330;
    const barW = Math.max(12, Math.round((pts / maxPts) * barMaxW));

    const label = document.createElementNS(svgNS, 'text');
    label.setAttribute('x', '0');
    label.setAttribute('y', String(y + 14));
    label.setAttribute('fill', '#0f172a');
    label.setAttribute('font-size', '13');
    label.setAttribute('font-weight', '700');
    label.textContent = career.name;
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
    barRect.setAttribute('fill', career.color);
    svg.appendChild(barRect);

    const valText = document.createElementNS(svgNS, 'text');
    valText.setAttribute('x', String(barMaxW + 12));
    valText.setAttribute('y', String(y + 35));
    valText.setAttribute('fill', '#475569');
    valText.setAttribute('font-size', '13');
    valText.setAttribute('font-weight', '700');
    valText.textContent = `${pts} pts`;
    svg.appendChild(valText);
  });

  container.appendChild(svg);
}

function renderRunsTable() {
  const tbody = document.getElementById('runs-tbody');
  tbody.replaceChildren();

  const rows = [...getScores()].sort((a, b) => b.score - a.score);
  for (const r of rows) {
    const career = CAREER_MAP[r.careerId] || CAREERS[0];
    const tr = document.createElement('tr');

    const tdId = document.createElement('td');
    tdId.style.fontWeight = '700';
    tdId.textContent = r.id;

    const tdName = document.createElement('td');
    tdName.textContent = r.nickname;

    const tdCareer = document.createElement('td');
    const badge = document.createElement('span');
    badge.className = `badge ${career.badgeClass}`;
    badge.textContent = career.shortName;
    tdCareer.appendChild(badge);

    const tdCoffees = document.createElement('td');
    tdCoffees.textContent = String(r.coffees || 0);

    const tdScore = document.createElement('td');
    tdScore.style.fontWeight = '800';
    tdScore.textContent = `${Math.max(0, Number(r.score) || 0)} pts`;

    tr.append(tdId, tdName, tdCareer, tdCoffees, tdScore);
    tbody.appendChild(tr);
  }
}

function updateSimulator() {
  const players = Number(document.getElementById('sim-players').value);
  const convPct = Number(document.getElementById('sim-conv').value);
  const sponsors = Number(document.getElementById('sim-sponsors').value);
  const budget = Number(document.getElementById('sim-budget').value);

  const leads = Math.round(players * (convPct / 100));
  const cpl = leads > 0 ? Math.round(budget / leads) : 0;
  const totalValue = sponsors + leads * ESTIMATED_VALUE_PER_LEAD;
  const netValue = totalValue - budget;
  const roiPct = budget > 0 ? Math.round((netValue / budget) * 100) : 0;

  document.getElementById('sim-players-val').textContent = `${players} jugadores`;
  document.getElementById('sim-conv-val').textContent = `${convPct}% (${leads} leads)`;
  document.getElementById('sim-sponsors-val').textContent = `${formatMXN(sponsors)} MXN`;
  document.getElementById('sim-budget-val').textContent = `${formatMXN(budget)} MXN`;

  document.getElementById('sim-roi-pct').textContent = `${roiPct}% ROI`;
  const fill = document.getElementById('sim-progress-fill');
  fill.style.width = `${Math.max(5, Math.min(100, Math.round((totalValue / Math.max(1, budget * 2)) * 100)))}%`;
  fill.style.backgroundColor = netValue >= 0 ? '#059669' : '#e11d48';

  const status = document.getElementById('sim-status-badge');
  if (netValue >= 0) {
    status.className = 'badge badge-negocios-mkt';
    status.textContent = 'Campaña rentable';
  } else {
    status.className = 'badge badge-ciberseguridad';
    status.textContent = 'Ajustar presupuesto o conversión';
  }

  document.getElementById('sim-leads').textContent = String(leads);
  document.getElementById('sim-cpl').textContent = formatMXN(cpl);
  const netEl = document.getElementById('sim-net');
  netEl.textContent = formatMXN(netValue);
  netEl.style.color = netValue >= 0 ? '#065f46' : '#9f1239';
}

function setupSimulator() {
  for (const id of ['sim-players', 'sim-conv', 'sim-sponsors', 'sim-budget']) {
    document.getElementById(id).addEventListener('input', updateSimulator);
  }
  updateSimulator();
}

renderKPIs();
renderCareerChart();
renderRunsTable();
setupSimulator();
