// Synthesized Web Audio sound effects & safe haptic feedback (zero external audio files needed)

let audioCtx = null;

function getCtx() {
  if (typeof window === 'undefined') return null;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function vibrate(pattern) {
  try {
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      navigator.vibrate(pattern);
    }
  } catch {
    // Ignore on unsupported devices
  }
}

export function playPluck(enabled, grapeIndex = 1) {
  vibrate([22, 18, 12]);
  if (!enabled) return;
  const ctx = getCtx();
  if (!ctx) return;

  const now = ctx.currentTime;
  // Soft juicy pop
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  const baseFreq = 260 + grapeIndex * 24;
  osc.frequency.setValueAtTime(baseFreq * 0.7, now);
  osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.9, now + 0.08);
  osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.1, now + 0.16);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.24, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.2);

  // Sparkle bell overtone
  const bell = ctx.createOscillator();
  const bellGain = ctx.createGain();
  bell.type = 'triangle';
  bell.frequency.setValueAtTime(baseFreq * 2.5, now + 0.04);
  bellGain.gain.setValueAtTime(0.001, now + 0.04);
  bellGain.gain.linearRampToValueAtTime(0.1, now + 0.06);
  bellGain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

  bell.connect(bellGain);
  bellGain.connect(ctx.destination);
  bell.start(now + 0.04);
  bell.stop(now + 0.37);
}

export function playReveal(enabled, probability) {
  if (probability >= 74) {
    vibrate([30, 35, 50]);
  } else {
    vibrate([25, 25, 25]);
  }
  if (!enabled) return;
  const ctx = getCtx();
  if (!ctx) return;

  const now = ctx.currentTime;
  let notes;
  if (probability >= 85) {
    // Festive triumphant arpeggio (C5-E5-G5-C6)
    notes = [523.25, 659.25, 783.99, 1046.5];
  } else if (probability >= 50) {
    // Warm magical triad
    notes = [440, 554.37, 659.25];
  } else {
    // Playful mysterious interval
    notes = [392, 370, 440];
  }

  notes.forEach((freq, idx) => {
    const start = now + idx * 0.075;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = probability >= 50 ? 'triangle' : 'sine';
    osc.frequency.setValueAtTime(freq, start);

    gain.gain.setValueAtTime(0.001, start);
    gain.gain.linearRampToValueAtTime(0.13, start + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.45);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + 0.47);
  });
}

export function playBite(enabled) {
  vibrate(18);
  if (!enabled) return;
  const ctx = getCtx();
  if (!ctx) return;

  const now = ctx.currentTime;
  // Crisp short filtered noise burst for a playful grape "pop/bite"
  const bufferSize = Math.floor(ctx.sampleRate * 0.07);
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.35));
  }

  const noise = ctx.createBufferSource();
  noise.buffer = buffer;

  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(1600, now);
  filter.Q.setValueAtTime(2.0, now);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.18, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);

  noise.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  noise.start(now);
}

export function playFirework(enabled) {
  if (!enabled) return;
  const ctx = getCtx();
  if (!ctx) return;

  const now = ctx.currentTime;
  // Soft burst boom
  const osc = ctx.createOscillator();
  const boomGain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(150, now);
  osc.frequency.exponentialRampToValueAtTime(36, now + 0.25);

  boomGain.gain.setValueAtTime(0.001, now);
  boomGain.gain.linearRampToValueAtTime(0.16, now + 0.015);
  boomGain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);

  osc.connect(boomGain);
  boomGain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.3);

  // Crackle shimmer
  const bufferSize = Math.floor(ctx.sampleRate * 0.26);
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    const env = Math.exp(-i / (bufferSize * 0.4));
    data[i] = (Math.random() > 0.72 ? (Math.random() * 2 - 1) : 0) * env;
  }

  const noise = ctx.createBufferSource();
  noise.buffer = buffer;

  const hp = ctx.createBiquadFilter();
  hp.type = 'highpass';
  hp.frequency.setValueAtTime(2400, now);

  const crackleGain = ctx.createGain();
  crackleGain.gain.setValueAtTime(0.1, now + 0.02);
  crackleGain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);

  noise.connect(hp);
  hp.connect(crackleGain);
  crackleGain.connect(ctx.destination);
  noise.start(now + 0.02);
}

export function playCelebrationFanfare(enabled) {
  vibrate([45, 50, 45, 50, 120]);
  if (!enabled) return;
  const ctx = getCtx();
  if (!ctx) return;

  const now = ctx.currentTime;
  const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
  notes.forEach((freq, i) => {
    const start = now + i * 0.09;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, start);

    gain.gain.setValueAtTime(0.001, start);
    gain.gain.linearRampToValueAtTime(0.15, start + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.75);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + 0.78);
  });
}

/**
 * Short pre-midnight "cuartos" tick-chime for the 3-2-1 countdown.
 */
export function playQuarterChime(enabled, step) {
  vibrate(16);
  if (!enabled) return;
  const ctx = getCtx();
  if (!ctx) return;

  const now = ctx.currentTime;
  const freqs = { 3: 587.33, 2: 659.25, 1: 783.99 };
  const base = freqs[step] || 659.25;

  [1, 2.02].forEach((mult, idx) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = idx === 0 ? 'triangle' : 'sine';
    osc.frequency.setValueAtTime(base * mult, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(idx === 0 ? 0.14 : 0.05, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.48);
  });
}

/**
 * Resonant New Year's Eve tower bell chime ("¡DONG!") synthesized with metallic bell partials.
 */
export function playBellChime(enabled, chimeNumber = 1) {
  vibrate(chimeNumber === 12 ? [40, 30, 70] : 28);
  if (!enabled) return;
  const ctx = getCtx();
  if (!ctx) return;

  const now = ctx.currentTime;
  // Classic deep bronze bell fundamental (D4 ~293.66Hz), slightly brighter on #12
  const fundamental = chimeNumber === 12 ? 329.63 : 293.66;
  // Inharmonic bell overtones for authentic metallic ring
  const partials = [
    { ratio: 0.5, amp: 0.14, decay: 2.1 },
    { ratio: 1.0, amp: 0.22, decay: 1.85 },
    { ratio: 1.183, amp: 0.11, decay: 1.35 },
    { ratio: 1.506, amp: 0.09, decay: 1.1 },
    { ratio: 2.0, amp: 0.1, decay: 0.9 },
    { ratio: 2.756, amp: 0.05, decay: 0.55 }
  ];

  partials.forEach(({ ratio, amp, decay }) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(fundamental * ratio, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(amp, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + decay);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + decay + 0.05);
  });
}

/**
 * Magical golden portal / door opening sound effect (soft resonant latch + ascending shimmer chime).
 */
export function playDoorOpen(enabled) {
  vibrate([24, 30, 48]);
  if (!enabled) return;
  const ctx = getCtx();
  if (!ctx) return;

  const now = ctx.currentTime;

  // Warm low woody resonance as the heavy doors unlatch
  const latch = ctx.createOscillator();
  const latchGain = ctx.createGain();
  latch.type = 'sine';
  latch.frequency.setValueAtTime(145, now);
  latch.frequency.exponentialRampToValueAtTime(68, now + 0.22);

  latchGain.gain.setValueAtTime(0.001, now);
  latchGain.gain.linearRampToValueAtTime(0.18, now + 0.02);
  latchGain.gain.exponentialRampToValueAtTime(0.001, now + 0.26);

  latch.connect(latchGain);
  latchGain.connect(ctx.destination);
  latch.start(now);
  latch.stop(now + 0.28);

  // Ascending celestial harp / chime arpeggio as golden light pours through
  const notes = [392.0, 493.88, 587.33, 783.99, 987.77, 1174.66];
  notes.forEach((freq, idx) => {
    const start = now + 0.08 + idx * 0.15;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = idx < 3 ? 'triangle' : 'sine';
    osc.frequency.setValueAtTime(freq, start);

    gain.gain.setValueAtTime(0.0008, start);
    gain.gain.linearRampToValueAtTime(0.11 - idx * 0.008, start + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0008, start + 1.35);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + 1.4);
  });
}

/**
 * Playful gentle buzzer/gong when the 12 bells finish before all 12 grapes are eaten.
 */
export function playTimeUp(enabled) {
  vibrate([60, 40, 60]);
  if (!enabled) return;
  const ctx = getCtx();
  if (!ctx) return;

  const now = ctx.currentTime;
  [392, 349.23, 293.66].forEach((freq, i) => {
    const start = now + i * 0.14;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, start);

    gain.gain.setValueAtTime(0.001, start);
    gain.gain.linearRampToValueAtTime(0.14, start + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.35);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + 0.38);
  });
}

