/**
 * Moteur audio synthétique léger (Web Audio API) — zéro fichier externe.
 * Sons courts, doux et tactiles inspirés de Duolingo.
 */

let audioCtx: AudioContext | null = null;
let enabled = true;

function getCtx(): AudioContext | null {
  if (!enabled || typeof window === 'undefined') return null;
  if (!audioCtx) {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function setSoundEnabled(val: boolean): void {
  enabled = val;
}

export function isSoundEnabled(): boolean {
  return enabled;
}

function playTone(
  freq: number,
  duration: number,
  type: OscillatorType = 'sine',
  volume = 0.08,
  delay = 0
) {
  const ctx = getCtx();
  if (!ctx) return;

  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

/** Petit clic tactile doux */
export function playPop() {
  playTone(520, 0.07, 'sine', 0.05);
}

/** Carillon joyeux (bonne réponse) */
export function playCorrect(combo = 1) {
  const boost = Math.min(combo - 1, 4) * 28;
  playTone(523.25 + boost, 0.14, 'triangle', 0.1, 0); // C5
  playTone(659.25 + boost, 0.18, 'triangle', 0.1, 0.07); // E5
  playTone(783.99 + boost, 0.24, 'sine', 0.09, 0.14); // G5
}

/** Petit son doux encourageant (mauvaise réponse) */
export function playWrong() {
  playTone(260, 0.14, 'triangle', 0.08, 0);
  playTone(215, 0.22, 'triangle', 0.08, 0.09);
}

/** Fanfare légère (fin de session / étape débloquée) */
export function playFanfare() {
  playTone(523.25, 0.14, 'triangle', 0.09, 0);
  playTone(659.25, 0.14, 'triangle', 0.09, 0.09);
  playTone(783.99, 0.14, 'triangle', 0.09, 0.18);
  playTone(1046.5, 0.36, 'triangle', 0.11, 0.27);
}
