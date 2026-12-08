import {
  CAREERS,
  CAREER_MAP,
  SPRITES,
  getActivePlayer,
  getScores,
  recordRun,
  getCampaignSummary,
} from './shared-store.js';

const canvas = document.getElementById('runner-canvas');
const ctx = canvas.getContext('2d');

const W = canvas.width;
const H = canvas.height;
const GROUND_Y = H - 46;

// Load authentic Hybridge wolf sprites
function loadImage(src) {
  const img = new Image();
  img.src = src;
  return img;
}

const imgs = {
  run1: loadImage(SPRITES.run1),
  run2: loadImage(SPRITES.run2),
  jump: loadImage(SPRITES.jump),
  duck: loadImage(SPRITES.duck),
};

// Lightweight Web Audio API retro synth sounds (no external audio files)
let soundEnabled = true;
let audioCtx = null;
function playTone(freq, duration, type = 'square', gainVal = 0.05) {
  if (!soundEnabled) return;
  try {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      audioCtx = new AC();
    }
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    gain.gain.setValueAtTime(gainVal, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  } catch {
    // Audio opcional
  }
}

// Game State
const state = {
  mode: 'ready', // 'ready' | 'running' | 'gameover'
  gameOverAt: 0,
  score: 0,
  highScore: getCampaignSummary().topScore,
  coffees: 0,
  speed: 350, // px/sec
  groundOffset: 0,
  spawnTimer: 1.0,
  coffeeTimer: 2.6,
  lastMilestone: 0,
  obstacles: [],
  collectibles: [],
  popups: [],
  clouds: [
    { x: 140, y: 52, w: 68 },
    { x: 430, y: 38, w: 84 },
    { x: 700, y: 64, w: 60 },
  ],
};

const player = {
  x: 78,
  y: GROUND_Y,
  vy: 0,
  standW: 62,
  standH: 82,
  duckW: 84,
  duckH: 52,
  ducking: false,
  grounded: true,
  animTimer: 0,
  frame: 0,
};

const GRAVITY = 2150;
const JUMP_VY = -760;

function getPlayerRect() {
  const w = player.ducking && player.grounded ? player.duckW : player.standW;
  const h = player.ducking && player.grounded ? player.duckH : player.standH;
  return {
    x: player.x,
    y: player.y - h,
    w,
    h,
  };
}

function getForgivingHitbox(rect, padX, padY) {
  return {
    x: rect.x + padX,
    y: rect.y + padY,
    w: Math.max(8, rect.w - padX * 2),
    h: Math.max(8, rect.h - padY * 2),
  };
}

function rectsOverlap(a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

function startGame() {
  state.mode = 'running';
  state.score = 0;
  state.coffees = 0;
  state.speed = 360;
  state.spawnTimer = 0.85;
  state.coffeeTimer = 2.2;
  state.lastMilestone = 0;
  state.obstacles = [];
  state.collectibles = [];
  state.popups = [];

  player.y = GROUND_Y;
  player.vy = 0;
  player.grounded = true;
  player.ducking = false;
  updateHud();
  playTone(520, 0.08, 'triangle', 0.06);
}

function triggerJump() {
  if (state.mode === 'gameover' && performance.now() - state.gameOverAt < 350) {
    return;
  }
  if (state.mode !== 'running') {
    startGame();
    return;
  }
  if (player.grounded) {
    player.vy = JUMP_VY;
    player.grounded = false;
    player.ducking = false;
    playTone(460, 0.1, 'square', 0.045);
  }
}

function setDuck(active) {
  if (state.mode !== 'running') return;
  player.ducking = active;
  if (active && !player.grounded && player.vy < 380) {
    player.vy = 480; // Fast fall like Chrome Dino
  }
}

function spawnObstacle() {
  const allowAerial = state.score > 90;
  const roll = Math.random();

  if (allowAerial && roll < 0.36) {
    const isPhishing = Math.random() < 0.6;
    state.obstacles.push({
      kind: isPhishing ? 'phishing' : 'drone',
      x: W + 30,
      // Positioned at standing head height so player can duck underneath cleanly!
      y: GROUND_Y - 96,
      w: 58,
      h: 34,
      bobPhase: Math.random() * Math.PI * 2,
    });
  } else {
    const types = [
      { kind: 'bug', w: 42, h: 38 },
      { kind: 'exams', w: 40, h: 48 },
      { kind: 'firewall', w: 46, h: 46 },
    ];
    const picked = types[Math.floor(Math.random() * types.length)];
    state.obstacles.push({
      kind: picked.kind,
      x: W + 30,
      y: GROUND_Y - picked.h,
      w: picked.w,
      h: picked.h,
      bobPhase: 0,
    });
  }
}

function spawnCoffee() {
  const heights = [GROUND_Y - 58, GROUND_Y - 122];
  const y = heights[Math.floor(Math.random() * heights.length)];
  state.collectibles.push({
    x: W + 40,
    y,
    w: 30,
    h: 34,
    bobPhase: Math.random() * Math.PI * 2,
  });
}

function finishRun() {
  state.mode = 'gameover';
  state.gameOverAt = performance.now();
  player.ducking = false;
  playTone(180, 0.25, 'sawtooth', 0.06);

  const finalScore = Math.floor(state.score);
  if (finalScore > state.highScore) {
    state.highScore = finalScore;
  }

  const active = getActivePlayer();
  if (finalScore >= 10) {
    recordRun({
      nickname: active.nickname,
      careerId: active.careerId,
      score: finalScore,
      coffees: state.coffees,
      shoutout: active.shoutout,
    });
    renderLeaderboard();
  }
  updateHud();
}

function update(dt) {
  if (state.mode !== 'running') return;

  // Progressive acceleration like Chrome Dino
  state.speed = Math.min(760, state.speed + dt * 11);
  state.score += dt * (state.speed / 28);
  state.groundOffset = (state.groundOffset + state.speed * dt) % 40;

  const milestone = Math.floor(state.score / 250);
  if (milestone > state.lastMilestone) {
    state.lastMilestone = milestone;
    playTone(760, 0.12, 'triangle', 0.06);
  }

  // Player physics
  if (!player.grounded) {
    player.vy += GRAVITY * dt;
    player.y += player.vy * dt;
    if (player.y >= GROUND_Y) {
      player.y = GROUND_Y;
      player.vy = 0;
      player.grounded = true;
    }
  } else {
    player.animTimer += dt * (state.speed / 360);
    if (player.animTimer >= 0.13) {
      player.animTimer = 0;
      player.frame = 1 - player.frame;
    }
  }

  // Clouds parallax
  for (const c of state.clouds) {
    c.x -= state.speed * 0.14 * dt;
    if (c.x + c.w < -10) {
      c.x = W + 20 + Math.random() * 80;
      c.y = 30 + Math.random() * 55;
    }
  }

  // Spawn obstacles
  state.spawnTimer -= dt;
  if (state.spawnTimer <= 0) {
    spawnObstacle();
    const minGap = Math.max(0.72, 1.38 - (state.speed - 360) / 850);
    state.spawnTimer = minGap + Math.random() * 0.65;
  }

  // Spawn Hybridge Coffee collectibles
  state.coffeeTimer -= dt;
  if (state.coffeeTimer <= 0) {
    spawnCoffee();
    state.coffeeTimer = 2.8 + Math.random() * 2.2;
  }

  const pRect = getPlayerRect();
  const pHit = getForgivingHitbox(pRect, 14, 10);

  // Move obstacles & check collision
  for (let i = state.obstacles.length - 1; i >= 0; i -= 1) {
    const ob = state.obstacles[i];
    ob.x -= state.speed * dt;
    ob.bobPhase += dt * 7;

    const obHit = getForgivingHitbox(ob, 5, 5);
    if (rectsOverlap(pHit, obHit)) {
      finishRun();
      return;
    }
    if (ob.x + ob.w < -20) {
      state.obstacles.splice(i, 1);
    }
  }

  // Move collectibles
  for (let i = state.collectibles.length - 1; i >= 0; i -= 1) {
    const col = state.collectibles[i];
    col.x -= state.speed * dt;
    col.bobPhase += dt * 5;

    if (rectsOverlap(pHit, col)) {
      state.score += 50;
      state.coffees += 1;
      state.popups.push({ x: col.x, y: col.y, text: '+50 Café', life: 0.85 });
      state.collectibles.splice(i, 1);
      playTone(880, 0.09, 'sine', 0.07);
      continue;
    }
    if (col.x + col.w < -20) {
      state.collectibles.splice(i, 1);
    }
  }

  // Popups
  for (let i = state.popups.length - 1; i >= 0; i -= 1) {
    const pop = state.popups[i];
    pop.y -= 42 * dt;
    pop.life -= dt;
    if (pop.life <= 0) state.popups.splice(i, 1);
  }

  updateHud();
}

function drawRoundedRect(x, y, w, h, r, fill, stroke = null) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 2;
    ctx.stroke();
  }
}

function drawObstacle(ob) {
  const bob = ob.kind === 'phishing' || ob.kind === 'drone' ? Math.sin(ob.bobPhase) * 4 : 0;
  const x = ob.x;
  const y = ob.y + bob;

  if (ob.kind === 'bug') {
    // Red code bug
    drawRoundedRect(x + 4, y + 8, ob.w - 8, ob.h - 10, 12, '#e11d48', '#881337');
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 10px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('BUG', x + ob.w / 2, y + ob.h - 11);
    // Antennae
    ctx.strokeStyle = '#881337';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x + 14, y + 8);
    ctx.lineTo(x + 9, y + 1);
    ctx.moveTo(x + ob.w - 14, y + 8);
    ctx.lineTo(x + ob.w - 9, y + 1);
    ctx.stroke();
  } else if (ob.kind === 'exams') {
    // Stack of university deliveries/exams
    drawRoundedRect(x + 2, y + 28, ob.w - 4, 18, 4, '#4f46e5', '#1e1b4b');
    drawRoundedRect(x + 5, y + 13, ob.w - 10, 16, 4, '#0284c7', '#0c4a6e');
    drawRoundedRect(x + 8, y, ob.w - 16, 14, 4, '#f59e0b', '#78350f');
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 9px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('EXAM', x + ob.w / 2, y + 40);
  } else if (ob.kind === 'firewall') {
    // Brick firewall barrier
    drawRoundedRect(x, y, ob.w, ob.h, 6, '#dc2626', '#7f1d1d');
    ctx.strokeStyle = '#fecaca';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(x + 2, y + 15);
    ctx.lineTo(x + ob.w - 2, y + 15);
    ctx.moveTo(x + 2, y + 31);
    ctx.lineTo(x + ob.w - 2, y + 31);
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 9px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('FW', x + ob.w / 2, y + 27);
  } else if (ob.kind === 'phishing') {
    // Flying phishing envelope (duck under!)
    drawRoundedRect(x, y + 4, ob.w, ob.h - 4, 6, '#fff1f2', '#e11d48');
    ctx.strokeStyle = '#e11d48';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x + 3, y + 6);
    ctx.lineTo(x + ob.w / 2, y + 20);
    ctx.lineTo(x + ob.w - 3, y + 6);
    ctx.stroke();
    ctx.fillStyle = '#9f1239';
    ctx.font = 'bold 9px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('PHISH', x + ob.w / 2, y + ob.h - 4);
  } else {
    // Campus Drone (duck under!)
    drawRoundedRect(x + 8, y + 10, ob.w - 16, ob.h - 14, 7, '#6d28d9', '#3b0764');
    ctx.strokeStyle = '#3b0764';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(x + 4, y + 7);
    ctx.lineTo(x + 22, y + 7);
    ctx.moveTo(x + ob.w - 22, y + 7);
    ctx.lineTo(x + ob.w - 4, y + 7);
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 9px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('DRON', x + ob.w / 2, y + 23);
  }
}

function drawCoffee(col) {
  const y = col.y + Math.sin(col.bobPhase) * 3;
  // Hybridge Coffee Cup (+50)
  drawRoundedRect(col.x + 4, y + 8, col.w - 8, col.h - 10, 5, '#1b2a5b', '#0f172a');
  drawRoundedRect(col.x + 2, y + 5, col.w - 4, 5, 2, '#f8fafc', '#0f172a');
  ctx.fillStyle = '#fbbf24';
  ctx.font = 'bold 9px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('H', col.x + col.w / 2, y + 24);
}

function draw() {
  // Sky gradient (Light Mode Hybridge)
  const grad = ctx.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, '#eef5ff');
  grad.addColorStop(1, '#ffffff');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  // Subtle clouds
  ctx.fillStyle = 'rgba(203, 213, 225, 0.55)';
  for (const c of state.clouds) {
    ctx.beginPath();
    ctx.roundRect(c.x, c.y, c.w, 16, 8);
    ctx.roundRect(c.x + 12, c.y - 8, c.w - 24, 14, 7);
    ctx.fill();
  }

  // Ground line & campus track dashes
  ctx.fillStyle = '#e8f1fc';
  ctx.fillRect(0, GROUND_Y, W, H - GROUND_Y);

  ctx.strokeStyle = '#1b2a5b';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(0, GROUND_Y);
  ctx.lineTo(W, GROUND_Y);
  ctx.stroke();

  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 2;
  for (let x = -state.groundOffset; x < W; x += 40) {
    ctx.beginPath();
    ctx.moveTo(x, GROUND_Y + 14);
    ctx.lineTo(x + 18, GROUND_Y + 14);
    ctx.stroke();
  }

  // Soft shadow beneath wolf
  const pRect = getPlayerRect();
  const jumpScale = Math.max(0.45, 1 - (GROUND_Y - player.y) / 220);
  ctx.fillStyle = 'rgba(27, 42, 91, 0.16)';
  ctx.beginPath();
  ctx.ellipse(pRect.x + pRect.w / 2, GROUND_Y + 4, (pRect.w * 0.4) * jumpScale, 5 * jumpScale, 0, 0, Math.PI * 2);
  ctx.fill();

  // Draw Hybridge Wolf sprite (never horizontally flipped so "HYBRIDGE" stays crisp!)
  let activeImg = player.frame === 0 ? imgs.run1 : imgs.run2;
  if (!player.grounded) {
    activeImg = imgs.jump;
  } else if (player.ducking) {
    activeImg = imgs.duck;
  }

  if (activeImg.complete && activeImg.naturalWidth > 0) {
    const ratio = activeImg.naturalWidth / activeImg.naturalHeight;
    const drawH = pRect.h;
    const drawW = drawH * ratio;
    const drawX = pRect.x + (pRect.w - drawW) / 2;
    ctx.drawImage(activeImg, drawX, pRect.y, drawW, drawH);
  } else {
    drawRoundedRect(pRect.x, pRect.y, pRect.w, pRect.h, 10, '#1b2a5b');
  }

  // Draw collectibles & obstacles
  for (const col of state.collectibles) drawCoffee(col);
  for (const ob of state.obstacles) drawObstacle(ob);

  // Floating +50 popups
  for (const pop of state.popups) {
    ctx.fillStyle = `rgba(5, 150, 105, ${Math.max(0, pop.life)})`;
    ctx.font = 'bold 14px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(pop.text, pop.x + 14, pop.y);
  }

  // Overlay for Ready / Game Over
  if (state.mode !== 'running') {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.78)';
    ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = '#1b2a5b';
    ctx.font = '800 24px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.textAlign = 'center';
    const heading = state.mode === 'ready'
      ? 'HYBRIDGE RUNNER'
      : `¡FIN DE LA PARTIDA! · ${Math.floor(state.score)} PTS`;
    ctx.fillText(heading, W / 2, H / 2 - 14);

    ctx.fillStyle = '#475569';
    ctx.font = '600 14px -apple-system, BlinkMacSystemFont, sans-serif';
    const sub = state.mode === 'ready'
      ? 'Presiona ESPACIO, ↑ o haz clic para correr con el lobo de Hybridge'
      : 'Tu puntaje se guardó en la Tabla de Récords · Presiona ESPACIO o R para reintentar';
    ctx.fillText(sub, W / 2, H / 2 + 16);
  }
}

function updateHud() {
  document.getElementById('hud-score').textContent = String(Math.floor(state.score)).padStart(5, '0');
  document.getElementById('hud-high').textContent = String(Math.floor(Math.max(state.highScore, state.score))).padStart(5, '0');
  document.getElementById('hud-coffees').textContent = String(state.coffees);
  document.getElementById('hud-speed').textContent = `${(state.speed / 360).toFixed(1)}x`;
}

function renderActivePlayerChip() {
  const active = getActivePlayer();
  const career = CAREER_MAP[active.careerId] || CAREERS[0];
  const chip = document.getElementById('active-player-chip');
  chip.className = `badge ${career.badgeClass}`;
  chip.textContent = `${active.nickname} · ${career.shortName}`;
}

function renderLeaderboard() {
  const list = document.getElementById('leaderboard-list');
  list.replaceChildren();

  const sorted = [...getScores()].sort((a, b) => b.score - a.score).slice(0, 7);
  sorted.forEach((row, idx) => {
    const career = CAREER_MAP[row.careerId] || CAREERS[0];
    const li = document.createElement('li');
    li.className = 'lb-item';

    const top = document.createElement('div');
    top.className = 'lb-top';

    const left = document.createElement('div');
    const nameEl = document.createElement('strong');
    nameEl.textContent = `#${idx + 1} ${row.nickname} `;
    const badge = document.createElement('span');
    badge.className = `badge ${career.badgeClass}`;
    badge.textContent = career.shortName;
    left.append(nameEl, badge);

    const scoreEl = document.createElement('strong');
    scoreEl.style.color = 'var(--hybridge-navy)';
    scoreEl.textContent = `${row.score} pts`;
    top.append(left, scoreEl);

    const shout = document.createElement('div');
    shout.className = 'lb-shoutout';
    // Parche de Ciberseguridad (Fase 4): textContent neutraliza XSS almacenado/DOM.
    shout.textContent = row.shoutout || '¡Orgullo Hybridge!';

    li.append(top, shout);
    list.appendChild(li);
  });
}

// Controls
window.addEventListener('keydown', (e) => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const tag = document.activeElement?.tagName;
  const interactiveFocus = tag === 'BUTTON' || tag === 'A' || tag === 'INPUT' || tag === 'SELECT';

  if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') {
    if (e.code === 'Space' && interactiveFocus) return;
    if (e.repeat) return;
    e.preventDefault();
    triggerJump();
  } else if (e.code === 'ArrowDown' || e.code === 'KeyS') {
    e.preventDefault();
    setDuck(true);
  } else if (e.code === 'KeyR' && !interactiveFocus) {
    startGame();
  }
});

window.addEventListener('keyup', (e) => {
  if (e.code === 'ArrowDown' || e.code === 'KeyS') {
    setDuck(false);
  }
});

window.addEventListener('blur', () => setDuck(false));

canvas.addEventListener('pointerdown', () => triggerJump());
document.getElementById('btn-start').addEventListener('click', () => startGame());
document.getElementById('btn-jump').addEventListener('pointerdown', () => triggerJump());

const duckBtn = document.getElementById('btn-duck');
duckBtn.addEventListener('pointerdown', () => setDuck(true));
duckBtn.addEventListener('pointerup', () => setDuck(false));
duckBtn.addEventListener('pointercancel', () => setDuck(false));
duckBtn.addEventListener('pointerleave', () => setDuck(false));

const soundBtn = document.getElementById('btn-sound');
soundBtn.addEventListener('click', () => {
  soundEnabled = !soundEnabled;
  soundBtn.setAttribute('aria-pressed', String(soundEnabled));
  soundBtn.textContent = `Sonido: ${soundEnabled ? 'ON' : 'OFF'}`;
});

// Main 60fps delta-time loop
let lastTs = null;
function loop(ts) {
  if (lastTs === null) lastTs = ts;
  const dt = Math.min(0.05, Math.max(0, (ts - lastTs) / 1000));
  lastTs = ts;
  update(dt);
  draw();
  requestAnimationFrame(loop);
}

renderActivePlayerChip();
renderLeaderboard();
updateHud();
requestAnimationFrame(loop);
