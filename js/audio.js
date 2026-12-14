/**
 * Lightweight Web Audio API sound synthesizer for Half-Life Solenoid.
 */
let audioCtx = null;

function getContext() {
  if (!audioCtx && typeof window !== 'undefined') {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(freq, duration, type = 'sine', gainValue = 0.08, endFreq = null) {
  const ctx = getContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  if (endFreq !== null) {
    osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
  }

  gain.gain.setValueAtTime(gainValue, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration);
}

export function playPulse() {
  playTone(260, 0.12, 'triangle', 0.07, 420);
}

export function playAlign() {
  playTone(520, 0.14, 'sine', 0.09, 780);
}

export function playFail() {
  playTone(210, 0.22, 'sawtooth', 0.06, 110);
}

export function playWin() {
  playTone(440, 0.14, 'sine', 0.08, 660);
  setTimeout(() => playTone(660, 0.22, 'sine', 0.08, 880), 90);
}
