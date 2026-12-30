// Warm, gentle, acoustic Web Audio API sound effects (kalimba / soft chime / silk-wood tap)
// Zero background music or ambient loops — pure tactile one-shot feedback.

let audioCtx: AudioContext | null = null;
let noiseCache: AudioBuffer | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {
      // Ignore autoplay errors prior to user interaction
    });
  }
  return audioCtx;
}

function getSoftNoiseBuffer(ctx: AudioContext): AudioBuffer {
  if (noiseCache && noiseCache.sampleRate === ctx.sampleRate) {
    return noiseCache;
  }
  const length = Math.floor(ctx.sampleRate * 0.45);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  // Pink-ish smoothed noise so there is never harsh white-noise hiss
  let last = 0;
  for (let i = 0; i < length; i++) {
    const white = Math.random() * 2 - 1;
    last = (last + 0.06 * white) / 1.06;
    data[i] = last * 2.4;
  }
  noiseCache = buffer;
  return buffer;
}

/** Play a warm kalimba/marimba-like plucked tone with gentle harmonic shimmer */
function playWarmTone(
  ctx: AudioContext,
  freq: number,
  startOffset: number,
  duration: number,
  volume: number,
  overtoneRatio = 2.0,
  overtoneGain = 0.14
): void {
  const t = ctx.currentTime + startOffset;

  // Fundamental warm sine body
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, t);

  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.linearRampToValueAtTime(volume, t + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + duration);

  // Subtle harmonic overtone (acoustic wood/bell feel)
  const over = ctx.createOscillator();
  const overG = ctx.createGain();
  over.type = 'sine';
  over.frequency.setValueAtTime(freq * overtoneRatio, t);

  overG.gain.setValueAtTime(0.0001, t);
  overG.gain.linearRampToValueAtTime(volume * overtoneGain, t + 0.008);
  overG.gain.exponentialRampToValueAtTime(0.0001, t + duration * 0.48);

  // Gentle master low-pass to keep everything velvety and soft on ears
  const lp = ctx.createBiquadFilter();
  lp.type = 'lowpass';
  lp.frequency.setValueAtTime(2400, t);

  osc.connect(gain);
  over.connect(overG);
  gain.connect(lp);
  overG.connect(lp);
  lp.connect(ctx.destination);

  osc.start(t);
  over.start(t);
  osc.stop(t + duration + 0.02);
  over.stop(t + duration * 0.55 + 0.02);
}

/** Soft, velvety cardstock glide + warm wooden chime when moving to next card */
export function playCardSwipe(direction: 'left' | 'right' = 'right'): void {
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  // Ultra-soft velvet pink-noise page brush (low cutoff — zero harsh hiss)
  const noise = ctx.createBufferSource();
  noise.buffer = getSoftNoiseBuffer(ctx);
  const lp = ctx.createBiquadFilter();
  lp.type = 'lowpass';
  lp.Q.setValueAtTime(0.9, now);
  if (direction === 'right') {
    lp.frequency.setValueAtTime(280, now);
    lp.frequency.exponentialRampToValueAtTime(860, now + 0.16);
    lp.frequency.exponentialRampToValueAtTime(260, now + 0.34);
  } else {
    lp.frequency.setValueAtTime(680, now);
    lp.frequency.exponentialRampToValueAtTime(240, now + 0.32);
  }
  const nGain = ctx.createGain();
  nGain.gain.setValueAtTime(0.0001, now);
  nGain.gain.linearRampToValueAtTime(0.095, now + 0.06);
  nGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.34);

  noise.connect(lp);
  lp.connect(nGain);
  nGain.connect(ctx.destination);
  noise.start(now);
  noise.stop(now + 0.36);

  // Paired warm kalimba notes (pleasant, unhurried feel)
  if (direction === 'right') {
    playWarmTone(ctx, 392.0, 0.0, 0.22, 0.07, 3.0, 0.12); // G4
    playWarmTone(ctx, 523.25, 0.065, 0.28, 0.08, 2.0, 0.15); // C5
  } else {
    playWarmTone(ctx, 493.88, 0.0, 0.22, 0.065, 2.0, 0.1); // B4
    playWarmTone(ctx, 392.0, 0.06, 0.26, 0.07, 2.0, 0.1); // G4
  }
}

/** Gentle warm wood-tap settling sound when going back to previous card */
export function playCardPrev(): void {
  const ctx = getAudioContext();
  if (!ctx) return;
  playWarmTone(ctx, 523.25, 0.0, 0.18, 0.065, 2.0, 0.1); // C5
  playWarmTone(ctx, 392.0, 0.055, 0.26, 0.075, 2.0, 0.12); // G4
}

/** Lush warm kalimba/crystal chime chord when picking the right MCQ option */
export function playCorrect(): void {
  const ctx = getAudioContext();
  if (!ctx) return;
  playWarmTone(ctx, 523.25, 0.0, 0.48, 0.085, 2.0, 0.18); // C5
  playWarmTone(ctx, 659.25, 0.075, 0.52, 0.085, 2.0, 0.18); // E5
  playWarmTone(ctx, 783.99, 0.15, 0.58, 0.085, 2.0, 0.2); // G5
  playWarmTone(ctx, 1046.5, 0.23, 0.65, 0.07, 2.0, 0.14); // C6
}

/** Calm, gentle muted wooden double-tap when picking a wrong MCQ option */
export function playWrong(): void {
  const ctx = getAudioContext();
  if (!ctx) return;
  playWarmTone(ctx, 246.94, 0.0, 0.24, 0.09, 1.5, 0.1); // B3 warm low tap
  playWarmTone(ctx, 196.0, 0.13, 0.34, 0.095, 1.5, 0.08); // G3 gentle settle
}

/** Delicate glassy water-drop pop when bookmarking/saving a card */
export function playBookmark(added: boolean): void {
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  if (added) {
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(980, now + 0.09);
  } else {
    osc.frequency.setValueAtTime(640, now);
    osc.frequency.exponentialRampToValueAtTime(360, now + 0.09);
  }
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(0.075, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.18);
}

/** Soft acoustic bell ding when marking a card read */
export function playReadTick(): void {
  const ctx = getAudioContext();
  if (!ctx) return;
  playWarmTone(ctx, 880.0, 0.0, 0.38, 0.07, 2.0, 0.18); // A5
}

/** Graceful soft ascending kalimba cascade when shuffling the deck */
export function playShuffle(): void {
  const ctx = getAudioContext();
  if (!ctx) return;
  const scale = [392.0, 440.0, 523.25, 659.25, 783.99]; // G-A-C-E-G pentatonic
  scale.forEach((freq, i) => {
    playWarmTone(ctx, freq, i * 0.06, 0.28, 0.06, 2.0, 0.14);
  });
}

/** Celebratory warm harp arpeggio on reaching reading milestones */
export function playMilestone(): void {
  const ctx = getAudioContext();
  if (!ctx) return;
  const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5]; // C5 E5 G5 C6 E6
  notes.forEach((freq, i) => {
    playWarmTone(ctx, freq, i * 0.085, 0.72, 0.08, 2.0, 0.2);
  });
}

/** Ultra-soft foil brush sound while scratching a scratch card (throttled by caller) */
export function playScratchTick(): void {
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;
  const noise = ctx.createBufferSource();
  noise.buffer = getSoftNoiseBuffer(ctx);
  const bp = ctx.createBiquadFilter();
  bp.type = 'bandpass';
  bp.frequency.setValueAtTime(1400 + Math.random() * 500, now);
  bp.Q.setValueAtTime(2.2, now);
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(0.032, now + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.055);
  noise.connect(bp);
  bp.connect(gain);
  gain.connect(ctx.destination);
  noise.start(now);
  noise.stop(now + 0.065);
}

/** Sparkly chime chord when a scratch-off secret is fully revealed */
export function playScratchReveal(): void {
  const ctx = getAudioContext();
  if (!ctx) return;
  playWarmTone(ctx, 659.25, 0.0, 0.4, 0.075, 2.0, 0.18); // E5
  playWarmTone(ctx, 987.77, 0.07, 0.48, 0.08, 2.0, 0.2); // B5
  playWarmTone(ctx, 1318.5, 0.14, 0.58, 0.07, 2.0, 0.16); // E6
}

