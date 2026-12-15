// audio.js — tiny WebAudio sounds, made on the spot. No files, no network.
// The context is only created after the first click or key press, as
// browsers require, and every sound is a short shaped oscillator.

let ctx = null;
let muted = false;

export function ensureAudio() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) ctx = new AC();
  }
  if (ctx && ctx.state === 'suspended') ctx.resume();
  return ctx;
}

export function setMuted(value) {
  muted = value;
}

export function isMuted() {
  return muted;
}

function tone(freq, at, dur, type = 'sine', gain = 0.16, slideTo = null) {
  if (!ctx || muted) return;
  const t0 = ctx.currentTime + at;
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  amp.gain.setValueAtTime(0.0001, t0);
  amp.gain.exponentialRampToValueAtTime(gain, t0 + 0.015);
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(amp).connect(ctx.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

export function sndFound(combo = 1) {
  ensureAudio();
  const base = 660 + Math.min(combo, 6) * 55;
  tone(base, 0, 0.16, 'sine', 0.18);
  tone(base * 1.5, 0.07, 0.22, 'sine', 0.16);
  tone(base * 2, 0.14, 0.26, 'triangle', 0.1);
}

export function sndWrong() {
  ensureAudio();
  tone(196, 0, 0.22, 'triangle', 0.16, 147);
}

export function sndHint() {
  ensureAudio();
  tone(880, 0, 0.14, 'sine', 0.1);
  tone(1175, 0.12, 0.2, 'sine', 0.1);
}

export function sndTick() {
  tone(1046, 0, 0.06, 'square', 0.045);
}

export function sndWin() {
  ensureAudio();
  const notes = [523, 659, 784, 1046, 1318];
  notes.forEach((n, i) => tone(n, i * 0.11, 0.34, 'triangle', 0.16));
  tone(1568, 0.58, 0.5, 'sine', 0.12);
}

export function sndLose() {
  ensureAudio();
  tone(392, 0, 0.3, 'triangle', 0.14);
  tone(330, 0.22, 0.3, 'triangle', 0.14);
  tone(262, 0.44, 0.5, 'triangle', 0.14);
}

export function sndClick() {
  ensureAudio();
  tone(740, 0, 0.07, 'triangle', 0.08);
}
