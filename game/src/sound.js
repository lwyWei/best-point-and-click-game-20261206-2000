// point-click sound: every sound is synthesized with WebAudio — no audio
// files, no network. One job: the bleeps, chimes and ticks the game makes.

let audioCtx = null;
let muted = false;

export function ensureAudio() {
  if (!audioCtx) {
    try {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    } catch {
      audioCtx = null;
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
  return audioCtx;
}

export function isMuted() {
  return muted;
}

export function toggleMute() {
  muted = !muted;
  return muted;
}

function tone(freq, dur, type, vol, when = 0) {
  if (muted) return;
  const ctx = ensureAudio();
  if (!ctx) return;
  const t0 = ctx.currentTime + when;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type || 'sine';
  osc.frequency.setValueAtTime(freq, t0);
  gain.gain.setValueAtTime(0.0001, t0);
  gain.gain.exponentialRampToValueAtTime(vol || 0.12, t0 + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

export const sfx = {
  click() { tone(660, 0.07, 'triangle', 0.08); },
  pickup() { tone(880, 0.12, 'sine', 0.12); tone(1320, 0.16, 'sine', 0.1, 0.08); },
  unlock() { tone(392, 0.12, 'triangle', 0.12); tone(523, 0.12, 'triangle', 0.12, 0.1); tone(659, 0.2, 'triangle', 0.12, 0.2); },
  wrong() { tone(180, 0.18, 'sawtooth', 0.06); },
  tick() { tone(1200, 0.04, 'square', 0.05); },
  talk() { tone(520, 0.06, 'sine', 0.05); },
  walk() { tone(220, 0.05, 'triangle', 0.04); },
  win() {
    [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, 0.35, 'sine', 0.12, i * 0.14));
  },
};
