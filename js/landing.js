import {
  CAREERS,
  CAREER_MAP,
  getActivePlayer,
  saveActivePlayer,
  getScores,
  getCampaignSummary,
} from './shared-store.js';

function renderCareers() {
  const grid = document.getElementById('careers-grid');
  const summary = getCampaignSummary();
  grid.replaceChildren();

  document.getElementById('hero-leader-pill').textContent =
    `Líder actual: ${summary.leadingCareer.name} (${summary.pointsByCareer[summary.leadingCareer.id]} pts)`;

  for (const career of CAREERS) {
    const card = document.createElement('article');
    card.className = 'card';

    const badge = document.createElement('span');
    badge.className = `badge ${career.badgeClass}`;
    badge.textContent = career.name;

    const pts = document.createElement('div');
    pts.className = 'kpi-value';
    pts.style.fontSize = '1.5rem';
    pts.style.marginTop = '0.6rem';
    pts.textContent = `${summary.pointsByCareer[career.id] || 0} pts`;

    const runs = document.createElement('p');
    runs.className = 'form-hint';
    runs.style.fontWeight = '600';
    runs.textContent = `${summary.runsByCareer[career.id] || 0} partidas jugadas`;

    const desc = document.createElement('p');
    desc.style.marginTop = '0.6rem';
    desc.style.fontSize = '0.88rem';
    desc.style.color = 'var(--text-muted)';
    desc.textContent = career.description;

    card.append(badge, pts, runs, desc);
    grid.appendChild(card);
  }
}

function renderTopPlayers() {
  const summary = getCampaignSummary();
  document.getElementById('top-summary-caption').textContent =
    `${summary.totalRuns} partidas registradas · Récord actual: ${summary.topScore} pts`;

  const list = document.getElementById('top-players-list');
  list.replaceChildren();

  const top = [...getScores()].sort((a, b) => b.score - a.score).slice(0, 5);
  top.forEach((row, idx) => {
    const career = CAREER_MAP[row.careerId] || CAREERS[0];
    const li = document.createElement('li');
    li.className = 'standing-item';

    const left = document.createElement('div');
    const nameEl = document.createElement('div');
    nameEl.style.fontWeight = '700';
    nameEl.textContent = `#${idx + 1} ${row.nickname}`;

    const badge = document.createElement('span');
    badge.className = `badge ${career.badgeClass}`;
    badge.style.marginTop = '0.2rem';
    badge.textContent = career.shortName;
    left.append(nameEl, badge);

    const scoreEl = document.createElement('strong');
    scoreEl.style.fontSize = '1.05rem';
    scoreEl.style.color = 'var(--hybridge-navy)';
    scoreEl.textContent = `${row.score} pts`;

    li.append(left, scoreEl);
    list.appendChild(li);
  });
}

function populatePlayerForm() {
  const select = document.getElementById('player-career');
  select.replaceChildren();
  for (const career of CAREERS) {
    const opt = document.createElement('option');
    opt.value = career.id;
    opt.textContent = career.name;
    select.appendChild(opt);
  }

  const active = getActivePlayer();
  document.getElementById('player-nickname').value = active.nickname;
  select.value = active.careerId;
  document.getElementById('player-shoutout').value = active.shoutout || '';
}

function showFeedback(type, message, includePlayLink = false) {
  const box = document.getElementById('player-feedback');
  box.replaceChildren();

  const alert = document.createElement('div');
  alert.className = `alert alert-${type}`;

  const span = document.createElement('span');
  span.textContent = message;
  alert.appendChild(span);

  if (includePlayLink) {
    const link = document.createElement('a');
    link.href = 'game.html';
    link.style.fontWeight = '700';
    link.style.marginLeft = '0.4rem';
    link.textContent = 'Entrar a Hybridge Runner ahora →';
    alert.appendChild(link);
  }
  box.appendChild(alert);
}

function setupForm() {
  const form = document.getElementById('player-form');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    try {
      const saved = saveActivePlayer({
        nickname: data.get('nickname'),
        careerId: data.get('careerId'),
        shoutout: data.get('shoutout'),
      });
      showFeedback(
        'success',
        `¡Perfil listo para ${saved.nickname} (${CAREER_MAP[saved.careerId].shortName})!`,
        true
      );
    } catch (err) {
      showFeedback('danger', err.message || 'No se pudo guardar el perfil.');
    }
  });
}

populatePlayerForm();
renderCareers();
renderTopPlayers();
setupForm();
