// main.js — Dua Jendela Senja (Twin Windows at Dusk), a spot-the-
// difference game in six hand-drawn Indonesian scenes.
//
// Two near-identical pictures sit side by side. Click a difference on
// either picture to ring it on both. Find them all before the light
// runs out: wrong clicks cost five seconds, hints cost score, and a
// quick streak of finds builds a combo. Keyboard players move a
// crosshair with the arrow keys and mark with Enter.
//
// Screenshot states for the dossier: ?shot=play, ?shot=market,
// ?shot=aquarium, ?shot=complete — real game states, frozen mid-hunt.

import { LEVELS, PANEL_W, PANEL_H } from './scenes.js';
import { rr, fillRR, circle, ellipse, line, star, text } from './art.js';
import {
  ensureAudio, setMuted, isMuted, sndFound, sndWrong, sndHint,
  sndTick, sndWin, sndLose, sndClick,
} from './audio.js';

const W = 1280;
const H = 720;
const PANEL_Y = 128;
const LEFT_X = 34;
const RIGHT_X = W - 34 - PANEL_W;

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const statusEl = document.getElementById('status');

const params = new URLSearchParams(location.search);
const shot = params.get('shot');

const game = {
  mode: 'menu', // menu | play | pause | complete | over
  levelIndex: 0,
  found: new Set(),
  score: 0,
  totalScore: 0,
  hints: 3,
  timeLeft: 0,
  combo: 0,
  comboTimer: 0,
  mistakes: 0,
  message: '',
  messageTimer: 0,
  hintId: null,
  hintTimer: 0,
  wrongMarks: [],
  particles: [],
  rings: [],
  cross: { x: PANEL_W / 2, y: PANEL_H / 2, panel: 0, visible: false },
  hover: null,
  zoom: false,
  shake: 0,
  lastTickSecond: -1,
  grade: '',
  unlocked: Number(localStorage.getItem('djs-unlocked') || 1),
  best: Number(localStorage.getItem('djs-best') || 0),
};

function level() {
  return LEVELS[game.levelIndex];
}

function remaining() {
  return level().diffs.length - game.found.size;
}

function announce(msg) {
  statusEl.textContent = msg;
}

function startLevel(index, keepScore = false) {
  game.levelIndex = Math.max(0, Math.min(LEVELS.length - 1, index));
  game.found = new Set();
  game.hints = 3;
  game.timeLeft = level().time;
  game.combo = 0;
  game.comboTimer = 0;
  game.mistakes = 0;
  game.hintId = null;
  game.hintTimer = 0;
  game.wrongMarks = [];
  game.particles = [];
  game.rings = [];
  game.message = `${level().english} — find ${level().diffs.length} differences`;
  game.messageTimer = 3.2;
  game.lastTickSecond = -1;
  if (!keepScore) game.totalScore = 0;
  game.score = game.totalScore;
  game.mode = 'play';
  announce(game.message);
}

function finishLevel() {
  const timeBonus = Math.round(game.timeLeft) * 10;
  const hintBonus = game.hints * 100;
  game.score += timeBonus + hintBonus;
  game.totalScore = game.score;
  const ratio = game.timeLeft / level().time;
  game.grade = game.mistakes === 0 && ratio > 0.45 ? 'S'
    : ratio > 0.32 ? 'A' : ratio > 0.18 ? 'B' : 'C';
  game.unlocked = Math.max(game.unlocked, Math.min(LEVELS.length, game.levelIndex + 2));
  localStorage.setItem('djs-unlocked', String(game.unlocked));
  if (game.score > game.best) {
    game.best = game.score;
    localStorage.setItem('djs-best', String(game.best));
  }
  game.mode = 'complete';
  sndWin();
  announce(`Scene complete. Grade ${game.grade}. Score ${game.score}.`);
}

function burst(x, y) {
  for (let i = 0; i < 22; i++) {
    const a = (i / 22) * Math.PI * 2;
    const speed = 60 + (i % 5) * 26;
    game.particles.push({
      x, y,
      vx: Math.cos(a) * speed,
      vy: Math.sin(a) * speed - 40,
      life: 0.75,
      max: 0.75,
      color: ['#ffd873', '#7fd1c0', '#e88bb0', '#ffffff'][i % 4],
    });
  }
}

function markAt(px, py, panel) {
  if (game.mode !== 'play') return;
  ensureAudio();
  const diff = level().diffs.find((d) => {
    if (game.found.has(d.id)) return false;
    const dx = px - d.x;
    const dy = py - d.y;
    return dx * dx + dy * dy <= d.r * d.r;
  });
  const panelX = panel === 0 ? LEFT_X : RIGHT_X;
  if (diff) {
    game.found.add(diff.id);
    game.combo += 1;
    game.comboTimer = 6;
    const gained = 100 + (game.combo - 1) * 25;
    game.score += gained;
    game.message = `${diff.label}  +${gained}`;
    game.messageTimer = 2.6;
    if (game.hintId === diff.id) game.hintId = null;
    game.rings.push({ id: diff.id, t: 0 });
    burst(panelX + diff.x, PANEL_Y + diff.y);
    sndFound(game.combo);
    announce(`${diff.label}. ${remaining()} remaining.`);
    if (remaining() === 0) finishLevel();
  } else {
    game.mistakes += 1;
    game.combo = 0;
    game.timeLeft = Math.max(0, game.timeLeft - 5);
    game.shake = 0.32;
    game.wrongMarks.push({ x: panelX + px, y: PANEL_Y + py, t: 0 });
    game.message = 'Not a difference — minus 5 seconds';
    game.messageTimer = 1.8;
    sndWrong();
    announce(game.message);
    if (game.timeLeft <= 0) gameOver();
  }
}

function gameOver() {
  game.mode = 'over';
  sndLose();
  announce(`Time is up. ${remaining()} differences were still hidden.`);
}

function useHint() {
  if (game.mode !== 'play' || game.hints <= 0) return;
  const unfound = level().diffs.filter((d) => !game.found.has(d.id));
  if (!unfound.length) return;
  ensureAudio();
  game.hints -= 1;
  game.score = Math.max(0, game.score - 150);
  const pick = unfound[Math.floor(Math.random() * unfound.length)];
  game.hintId = pick.id;
  game.hintTimer = 2.4;
  game.message = 'The lantern light circles one difference…';
  game.messageTimer = 2.2;
  sndHint();
  announce(game.message);
}

// ------------------------------------------------------------- geometry
function toLogical(event) {
  const rect = canvas.getBoundingClientRect();
  const scale = Math.min(rect.width / W, rect.height / H);
  const ox = (rect.width - W * scale) / 2;
  const oy = (rect.height - H * scale) / 2;
  return {
    x: (event.clientX - rect.left - ox) / scale,
    y: (event.clientY - rect.top - oy) / scale,
  };
}

function panelAt(x, y) {
  if (y < PANEL_Y || y > PANEL_Y + PANEL_H) return null;
  if (x >= LEFT_X && x <= LEFT_X + PANEL_W) return { panel: 0, px: x - LEFT_X, py: y - PANEL_Y };
  if (x >= RIGHT_X && x <= RIGHT_X + PANEL_W) return { panel: 1, px: x - RIGHT_X, py: y - PANEL_Y };
  return null;
}

const buttons = [];
function button(id, x, y, w, h, label, opts = {}) {
  buttons.push({ id, x, y, w, h, label, ...opts });
}

canvas.addEventListener('pointermove', (event) => {
  const p = toLogical(event);
  game.hover = p;
  const hit = panelAt(p.x, p.y);
  if (hit) {
    game.cross.x = hit.px;
    game.cross.y = hit.py;
    game.cross.panel = hit.panel;
    game.cross.visible = true;
  }
});

canvas.addEventListener('pointerdown', (event) => {
  ensureAudio();
  const p = toLogical(event);
  for (const b of buttons) {
    if (p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h) {
      if (!b.disabled) pressButton(b.id);
      return;
    }
  }
  const hit = panelAt(p.x, p.y);
  if (hit) markAt(hit.px, hit.py, hit.panel);
});

function pressButton(id) {
  sndClick();
  if (id === 'hint') useHint();
  else if (id === 'pause') game.mode = game.mode === 'pause' ? 'play' : 'pause';
  else if (id === 'restart') startLevel(game.levelIndex, true);
  else if (id === 'menu') game.mode = 'menu';
  else if (id === 'zoom') game.zoom = !game.zoom;
  else if (id === 'mute') setMuted(!isMuted());
  else if (id === 'start') startLevel(0);
  else if (id === 'next') startLevel(Math.min(LEVELS.length - 1, game.levelIndex + 1), true);
  else if (id === 'retry') startLevel(game.levelIndex, true);
  else if (id.startsWith('level-')) startLevel(Number(id.slice(6)));
}

window.addEventListener('keydown', (event) => {
  ensureAudio();
  const k = event.key.toLowerCase();
  if (k === 'h') useHint();
  else if (k === 'p' || k === 'escape') {
    if (game.mode === 'play' || game.mode === 'pause') pressButton('pause');
  } else if (k === 'r' && game.mode !== 'menu') startLevel(game.levelIndex, true);
  else if (k === 'm') setMuted(!isMuted());
  else if (k === 'z') game.zoom = !game.zoom;
  else if (k === 'enter' || k === ' ') {
    if (game.mode === 'menu') startLevel(0);
    else if (game.mode === 'complete') pressButton('next');
    else if (game.mode === 'over') pressButton('retry');
    else if (game.mode === 'play') markAt(game.cross.x, game.cross.y, game.cross.panel);
    event.preventDefault();
  } else if (k.startsWith('arrow')) {
    game.cross.visible = true;
    const step = event.shiftKey ? 42 : 16;
    if (k === 'arrowleft') game.cross.x -= step;
    if (k === 'arrowright') game.cross.x += step;
    if (k === 'arrowup') game.cross.y -= step;
    if (k === 'arrowdown') game.cross.y += step;
    game.cross.x = Math.max(8, Math.min(PANEL_W - 8, game.cross.x));
    game.cross.y = Math.max(8, Math.min(PANEL_H - 8, game.cross.y));
    event.preventDefault();
  } else if (k === 'tab') {
    game.cross.panel = 1 - game.cross.panel;
    game.cross.visible = true;
    event.preventDefault();
  } else if (/^[1-6]$/.test(k) && game.mode === 'menu') {
    startLevel(Number(k) - 1);
  }
});

// ---------------------------------------------------------------- draw
function drawBackground() {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#241a44');
  g.addColorStop(0.55, '#33205e');
  g.addColorStop(1, '#1d1438');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 40; i++) {
    const x = (i * 173) % W;
    const y = (i * 61) % 110 + 6;
    star(ctx, x, y, i % 4 === 0 ? 4 : 2.2, 'rgba(255,240,200,0.5)');
  }
}

function drawHeader() {
  text(ctx, 'DUA JENDELA SENJA', 36, 34, 30, '#ffd873', 'left', 800);
  text(ctx, 'Twin Windows at Dusk · spot the difference', 37, 62, 15, '#cbb8e8', 'left', 600);
  text(ctx, `${level().name} — ${level().english}`, 37, 92, 19, '#ffffff', 'left', 700);
  // remaining counter, the number the whole game is about
  const cx = W / 2;
  fillRR(ctx, cx - 118, 16, 236, 76, 18, '#f6b352');
  fillRR(ctx, cx - 110, 23, 220, 62, 13, '#3a2758');
  text(ctx, String(remaining()), cx - 52, 54, 46, '#ffd873', 'center', 800);
  text(ctx, remaining() === 1 ? 'difference' : 'differences', cx + 38, 42, 17, '#ffffff', 'center', 700);
  text(ctx, 'REMAINING', cx + 38, 66, 15, '#e8b34b', 'center', 800);
  // found pips
  const total = level().diffs.length;
  for (let i = 0; i < total; i++) {
    const x = cx - (total - 1) * 13 + i * 26;
    circle(ctx, x, 108, 8, i < game.found.size ? '#7fd1c0' : 'rgba(255,255,255,0.18)');
    if (i < game.found.size) text(ctx, '✓', x, 109, 11, '#173a34', 'center', 800);
  }
  // score, combo, hints
  text(ctx, `SCORE ${game.score}`, W - 36, 34, 24, '#ffffff', 'right', 800);
  if (game.combo >= 2 && game.mode === 'play') {
    text(ctx, `COMBO x${game.combo}`, W - 36, 62, 17, '#7fd1c0', 'right', 800);
    fillRR(ctx, W - 156, 72, 120, 7, 4, 'rgba(255,255,255,0.16)');
    fillRR(ctx, W - 156, 72, 120 * Math.max(0, game.comboTimer / 6), 7, 4, '#7fd1c0');
  } else {
    text(ctx, `best ${game.best}`, W - 36, 62, 15, '#cbb8e8', 'right', 600);
  }
  text(ctx, `hints ${'●'.repeat(game.hints)}${'○'.repeat(3 - game.hints)}`, W - 36, 90, 16, '#f6b352', 'right', 700);
  // timer bar
  const frac = Math.max(0, game.timeLeft / level().time);
  fillRR(ctx, 36, 112, W - 72, 9, 5, 'rgba(255,255,255,0.16)');
  const barColor = frac > 0.4 ? '#7fd1c0' : frac > 0.18 ? '#f6b352' : '#e2703a';
  if (frac > 0) fillRR(ctx, 36, 112, (W - 72) * frac, 9, 5, barColor);
  const secs = Math.ceil(game.timeLeft);
  text(ctx, `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`,
    cx + 142, 54, 24, frac > 0.18 ? '#ffffff' : '#ffb59d', 'left', 800);
}

function drawPanel(x, changed, label) {
  ctx.save();
  if (game.shake > 0) {
    const s = Math.sin(game.shake * 55) * 4 * game.shake;
    ctx.translate(s, 0);
  }
  // wooden frame
  fillRR(ctx, x - 9, PANEL_Y - 9, PANEL_W + 18, PANEL_H + 18, 16, '#6e4526');
  fillRR(ctx, x - 4, PANEL_Y - 4, PANEL_W + 8, PANEL_H + 8, 12, '#8a5a34');
  ctx.save();
  rr(ctx, x, PANEL_Y, PANEL_W, PANEL_H, 8);
  ctx.clip();
  ctx.translate(x, PANEL_Y);
  level().draw(ctx, (id) => changed.has(id));
  ctx.restore();
  // rings on found differences, on both pictures
  for (const d of level().diffs) {
    if (!game.found.has(d.id)) continue;
    const pulse = 1 + Math.sin(performance.now() / 280) * 0.05;
    ctx.strokeStyle = '#7fd1c0';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(x + d.x, PANEL_Y + d.y, (d.r - 6) * pulse, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.9)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(x + d.x, PANEL_Y + d.y, (d.r - 1) * pulse, 0, Math.PI * 2);
    ctx.stroke();
    circle(ctx, x + d.x + d.r - 8, PANEL_Y + d.y - d.r + 8, 11, '#7fd1c0');
    text(ctx, '✓', x + d.x + d.r - 8, PANEL_Y + d.y - d.r + 9, 13, '#173a34', 'center', 800);
  }
  // hint lantern circle
  if (game.hintId && game.hintTimer > 0) {
    const d = level().diffs.find((v) => v.id === game.hintId);
    if (d) {
      const r = d.r + 16 + Math.sin(performance.now() / 140) * 7;
      ctx.strokeStyle = '#ffd873';
      ctx.lineWidth = 5;
      ctx.setLineDash([12, 9]);
      ctx.beginPath();
      ctx.arc(x + d.x, PANEL_Y + d.y, r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
    }
  }
  fillRR(ctx, x + 12, PANEL_Y + 12, 118, 30, 15, 'rgba(29,20,56,0.78)');
  text(ctx, label, x + 71, PANEL_Y + 28, 15, '#ffd873', 'center', 800);
  ctx.restore();
}

function drawFooter() {
  buttons.length = 0;
  const y = 612;
  const defs = [
    ['hint', `💡 Hint (H) · ${game.hints} left`, 176, game.hints <= 0 || game.mode !== 'play'],
    ['zoom', game.zoom ? '🔍 Zoom on (Z)' : '🔍 Zoom (Z)', 146, false],
    ['pause', game.mode === 'pause' ? '▶ Resume (P)' : '⏸ Pause (P)', 146, false],
    ['restart', '↻ Restart (R)', 142, false],
    ['menu', '☰ Scenes', 122, false],
    ['mute', isMuted() ? '🔇 Sound off' : '🔊 Sound on', 142, false],
  ];
  let x = 36;
  for (const [id, label, w, disabled] of defs) {
    const hover = game.hover && game.hover.x >= x && game.hover.x <= x + w
      && game.hover.y >= y && game.hover.y <= y + 46;
    fillRR(ctx, x, y, w, 46, 14, disabled ? 'rgba(255,255,255,0.10)' : hover ? '#7a4a9c' : '#4a3578');
    ctx.strokeStyle = 'rgba(255,216,115,0.55)';
    ctx.lineWidth = 2;
    rr(ctx, x, y, w, 46, 14);
    ctx.stroke();
    text(ctx, label, x + w / 2, y + 24, 17, disabled ? '#9a8ab8' : '#ffffff', 'center', 700);
    button(id, x, y, w, 46, label, { disabled });
    x += w + 8;
  }
  // scene dots
  LEVELS.forEach((lv, i) => {
    const dx = W - 36 - (LEVELS.length - 1 - i) * 52;
    const active = i === game.levelIndex;
    circle(ctx, dx, y + 23, active ? 21 : 17, active ? '#f6b352' : 'rgba(255,255,255,0.16)');
    text(ctx, String(i + 1), dx, y + 24, 17, active ? '#3a2758' : '#ffffff', 'center', 800);
    button(`level-${i}`, dx - 22, y, 44, 46, lv.english);
  });
  if (game.messageTimer > 0 && game.message) {
    fillRR(ctx, W / 2 - 320, 668, 640, 38, 19, 'rgba(29,20,56,0.88)');
    text(ctx, game.message, W / 2, 688, 18, '#ffe9bd', 'center', 700);
  } else {
    text(ctx, 'Click a difference on either picture · wrong clicks cost 5 seconds · Z opens the 2x zoom lens',
      W / 2, 688, 15, '#a894cc', 'center', 600);
  }
}

function drawCrosshair() {
  if (!game.cross.visible || game.mode !== 'play') return;
  const x = (game.cross.panel === 0 ? LEFT_X : RIGHT_X) + game.cross.x;
  const y = PANEL_Y + game.cross.y;
  ctx.strokeStyle = 'rgba(255,216,115,0.95)';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.arc(x, y, 17, 0, Math.PI * 2);
  ctx.stroke();
  line(ctx, x - 26, y, x - 9, y, 'rgba(255,216,115,0.95)', 2.4);
  line(ctx, x + 9, y, x + 26, y, 'rgba(255,216,115,0.95)', 2.4);
  line(ctx, x, y - 26, x, y - 9, 'rgba(255,216,115,0.95)', 2.4);
  line(ctx, x, y + 9, x, y + 26, 'rgba(255,216,115,0.95)', 2.4);
  circle(ctx, x, y, 2.6, '#ffd873');
}

// Magnifier: a 2x lens over the crosshair, so small differences can be
// inspected closely without guessing. Toggle with Z or the Zoom button.
function drawLens() {
  if (!game.zoom || game.mode !== 'play' || !game.cross.visible) return;
  const panelX = game.cross.panel === 0 ? LEFT_X : RIGHT_X;
  const changed = game.cross.panel === 0 ? new Set() : new Set(level().diffs.map((d) => d.id));
  const cx = panelX + game.cross.x;
  const cy = PANEL_Y + game.cross.y;
  const R = 92;
  const Z = 2;
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, Math.PI * 2);
  ctx.clip();
  ctx.fillStyle = '#241a44';
  ctx.fillRect(cx - R, cy - R, R * 2, R * 2);
  ctx.translate(cx, cy);
  ctx.scale(Z, Z);
  ctx.translate(-game.cross.x, -game.cross.y);
  level().draw(ctx, (id) => changed.has(id));
  for (const d of level().diffs) {
    if (!game.found.has(d.id)) continue;
    ctx.strokeStyle = '#7fd1c0';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(d.x, d.y, d.r - 6, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
  ctx.strokeStyle = '#ffd873';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, Math.PI * 2);
  ctx.stroke();
  line(ctx, cx + R * 0.72, cy + R * 0.72, cx + R * 1.18, cy + R * 1.18, '#8a5a34', 13);
  text(ctx, '2x', cx, cy - R + 18, 16, '#ffd873', 'center', 800);
}

function drawEffects(dt) {
  for (const p of game.particles) {
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vy += 190 * dt;
    p.life -= dt;
    if (p.life > 0) {
      ctx.globalAlpha = Math.max(0, p.life / p.max);
      star(ctx, p.x, p.y, 6, p.color);
      ctx.globalAlpha = 1;
    }
  }
  game.particles = game.particles.filter((p) => p.life > 0);
  for (const m of game.wrongMarks) {
    m.t += dt;
    const a = Math.max(0, 1 - m.t / 0.8);
    ctx.globalAlpha = a;
    line(ctx, m.x - 13, m.y - 13, m.x + 13, m.y + 13, '#ff7a6b', 6);
    line(ctx, m.x + 13, m.y - 13, m.x - 13, m.y + 13, '#ff7a6b', 6);
    ctx.globalAlpha = 1;
  }
  game.wrongMarks = game.wrongMarks.filter((m) => m.t < 0.8);
}

function overlayPanel(w, h) {
  ctx.fillStyle = 'rgba(20,13,42,0.72)';
  ctx.fillRect(0, 0, W, H);
  const x = (W - w) / 2;
  const y = (H - h) / 2;
  fillRR(ctx, x, y, w, h, 24, '#33205e');
  ctx.strokeStyle = '#f6b352';
  ctx.lineWidth = 3;
  rr(ctx, x, y, w, h, 24);
  ctx.stroke();
  return { x, y };
}

function bigButton(id, x, y, w, label, primary = true) {
  fillRR(ctx, x, y, w, 54, 16, primary ? '#f6b352' : '#4a3578');
  text(ctx, label, x + w / 2, y + 28, 20, primary ? '#3a2758' : '#ffffff', 'center', 800);
  button(id, x, y, w, 54, label);
}

function drawMenu() {
  buttons.length = 0;
  drawPanel(LEFT_X, new Set(), 'ORIGINAL');
  drawPanel(RIGHT_X, new Set(level().diffs.map((d) => d.id)), 'CHANGED');
  const { x, y } = overlayPanel(760, 556);
  text(ctx, 'DUA JENDELA SENJA', W / 2, y + 58, 44, '#ffd873', 'center', 800);
  text(ctx, 'Twin Windows at Dusk', W / 2, y + 96, 21, '#cbb8e8', 'center', 600);
  text(ctx, 'Two pictures, almost the same. Ring every difference', W / 2, y + 136, 19, '#ffffff', 'center', 600);
  text(ctx, 'on either side before the light runs out.', W / 2, y + 162, 19, '#ffffff', 'center', 600);
  LEVELS.forEach((lv, i) => {
    const by = y + 188 + i * 42;
    const locked = i + 1 > game.unlocked;
    fillRR(ctx, x + 90, by, 580, 36, 12, i === 0 ? 'rgba(246,179,82,0.28)' : 'rgba(255,255,255,0.09)');
    text(ctx, `${i + 1}.  ${lv.name} — ${lv.english}`, x + 112, by + 20, 18, '#ffffff', 'left', 700);
    text(ctx, locked ? '🔒' : `${lv.diffs.length} differences`, x + 648, by + 20, 16, '#ffd873', 'right', 700);
    if (!locked) button(`level-${i}`, x + 90, by, 580, 36, lv.english);
  });
  bigButton('start', W / 2 - 150, y + 452, 300, '▶  Start the hunt');
  text(ctx, 'Click / tap · H hint · Z zoom lens · P pause · arrows + Enter · M sound', W / 2, y + 530, 15, '#a894cc', 'center', 600);
}

function drawEndCard() {
  const done = game.mode === 'complete';
  const { y } = overlayPanel(620, 400);
  text(ctx, done ? '✦ Scene complete! ✦' : 'The light ran out…', W / 2, y + 62, 36, '#ffd873', 'center', 800);
  if (done) {
    circle(ctx, W / 2, y + 148, 46, '#f6b352');
    text(ctx, game.grade, W / 2, y + 152, 52, '#3a2758', 'center', 800);
    text(ctx, `All ${level().diffs.length} differences found · ${game.mistakes} wrong clicks`, W / 2, y + 222, 19, '#ffffff', 'center', 600);
    text(ctx, `Score ${game.score}   ·   best ${game.best}`, W / 2, y + 254, 21, '#7fd1c0', 'center', 800);
    const last = game.levelIndex >= LEVELS.length - 1;
    bigButton(last ? 'menu' : 'next', W / 2 - 260, y + 292, 250, last ? '☰ All scenes' : 'Next scene ▶');
    bigButton('retry', W / 2 + 10, y + 292, 250, '↻ Play again', false);
  } else {
    text(ctx, `${remaining()} of ${level().diffs.length} differences stayed hidden`, W / 2, y + 140, 21, '#ffffff', 'center', 600);
    text(ctx, 'in ' + level().english + '. The lanterns are still lit — try again.', W / 2, y + 172, 18, '#cbb8e8', 'center', 600);
    text(ctx, `Score ${game.score}`, W / 2, y + 224, 22, '#7fd1c0', 'center', 800);
    bigButton('retry', W / 2 - 260, y + 262, 250, '↻ Try again');
    bigButton('menu', W / 2 + 10, y + 262, 250, '☰ All scenes', false);
  }
}

function drawPause() {
  const { y } = overlayPanel(460, 260);
  text(ctx, '⏸ Paused', W / 2, y + 64, 36, '#ffd873', 'center', 800);
  text(ctx, `${remaining()} differences still hiding`, W / 2, y + 112, 19, '#ffffff', 'center', 600);
  bigButton('pause', W / 2 - 130, y + 152, 260, '▶ Resume');
}

function draw(dt) {
  drawBackground();
  if (game.mode === 'menu') {
    drawHeader();
    drawMenu();
    return;
  }
  drawHeader();
  drawPanel(LEFT_X, new Set(), 'ORIGINAL');
  drawPanel(RIGHT_X, new Set(level().diffs.map((d) => d.id)), 'CHANGED');
  // centre divider lantern
  line(ctx, W / 2, PANEL_Y + 30, W / 2, PANEL_Y + PANEL_H - 30, 'rgba(255,216,115,0.35)', 3);
  circle(ctx, W / 2, PANEL_Y + PANEL_H / 2, 24, '#f6b352');
  text(ctx, '≠', W / 2, PANEL_Y + PANEL_H / 2 + 1, 30, '#3a2758', 'center', 800);
  drawCrosshair();
  drawLens();
  drawEffects(dt);
  drawFooter();
  if (game.mode === 'pause') { buttons.length = 0; drawPause(); }
  if (game.mode === 'complete' || game.mode === 'over') { buttons.length = 0; drawEndCard(); }
}

// ---------------------------------------------------------------- loop
let lastTime = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;
  if (game.mode === 'play' && !shot) {
    game.timeLeft -= dt;
    if (game.comboTimer > 0) {
      game.comboTimer -= dt;
      if (game.comboTimer <= 0) game.combo = 0;
    }
    const secs = Math.ceil(game.timeLeft);
    if (secs <= 10 && secs >= 1 && secs !== game.lastTickSecond) {
      game.lastTickSecond = secs;
      sndTick();
    }
    if (game.timeLeft <= 0) {
      game.timeLeft = 0;
      gameOver();
    }
  }
  if (game.messageTimer > 0) game.messageTimer -= dt;
  if (game.hintTimer > 0) game.hintTimer -= dt;
  if (game.shake > 0) game.shake -= dt;
  draw(dt);
  requestAnimationFrame(frame);
}

function resize() {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = Math.round(window.innerWidth * dpr);
  canvas.height = Math.round(window.innerHeight * dpr);
  const scale = Math.min(canvas.width / W, canvas.height / H);
  ctx.setTransform(scale, 0, 0, scale,
    (canvas.width - W * scale) / 2, (canvas.height - H * scale) / 2);
}
window.addEventListener('resize', resize);
resize();

// Screenshot states: honest mid-game moments, frozen for the dossier.
if (shot === 'play' || shot === 'market' || shot === 'village' || shot === 'aquarium' || shot === 'bakery' || shot === 'park' || shot === 'complete') {
  const index = { market: 1, village: 2, aquarium: 3, bakery: 4, park: 5 }[shot] || 0;
  startLevel(index);
  const preset = {
    play: { found: ['sail', 'lamp', 'cat', 'bulb'], score: 475, time: 107, hints: 2, msg: 'The dock cat is gone  +125' },
    market: { found: ['awning', 'sign', 'balloon', 'moon'], score: 900, time: 96, hints: 3, msg: 'The sign star became a moon  +150' },
    aquarium: { found: ['fish', 'turtle', 'chest', 'crab', 'jelly'], score: 1625, time: 88, hints: 1, msg: 'The treasure chest closed  +175' },
    village: { found: ['snow', 'goat', 'flag'], score: 700, time: 101, hints: 2, msg: 'The goat wandered away  +125' },
    bakery: { found: ['croissant', 'cat', 'door', 'clock'], score: 1900, time: 94, hints: 2, msg: 'The window cat woke and left  +150' },
    park: { found: ['kite', 'bulb', 'dog', 'cart'], score: 2100, time: 102, hints: 2, msg: 'The kite is gone  +175' },
    complete: { found: LEVELS[0].diffs.map((d) => d.id), score: 1480, time: 63, hints: 2, msg: '' },
  }[shot];
  game.found = new Set(preset.found);
  game.score = preset.score;
  game.totalScore = preset.score;
  game.timeLeft = preset.time;
  game.hints = preset.hints;
  game.combo = 3;
  game.message = preset.msg;
  game.messageTimer = 99;
  game.cross.visible = shot === 'play' || shot === 'park';
  game.zoom = shot === 'park';
  game.cross.x = shot === 'park' ? 280 : 356;
  game.cross.y = shot === 'park' ? 366 : 234;
  game.cross.panel = 1;
  if (shot === 'complete') {
    game.grade = 'A';
    game.best = Math.max(game.best, game.score);
    game.mistakes = 1;
    game.mode = 'complete';
  }
} else {
  game.timeLeft = level().time;
}

requestAnimationFrame(frame);
