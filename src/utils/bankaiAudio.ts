let sharedCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;

  if (!sharedCtx) {
    sharedCtx = new AudioCtx();
  }
  if (sharedCtx.state === 'suspended') {
    sharedCtx.resume().catch(() => {
      // Ignore autoplay blocks gracefully
    });
  }
  return sharedCtx;
}

function createNoiseBuffer(ctx: AudioContext, durationSeconds: number): AudioBuffer {
  const sampleRate = ctx.sampleRate;
  const length = Math.floor(sampleRate * durationSeconds);
  const buffer = ctx.createBuffer(1, length, sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i += 1) {
    data[i] = Math.random() * 2 - 1;
  }
  return buffer;
}

/**
 * Plays a dramatic Hollow-infused Bankai release sound using procedural Web Audio synthesis.
 */
export function playBankaiReleaseSound(): void {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, now);
    master.gain.linearRampToValueAtTime(0.32, now + 0.04);
    master.gain.exponentialRampToValueAtTime(0.0001, now + 2.1);
    master.connect(ctx.destination);

    // 1. Sub-bass spiritual pressure drop
    const subOsc = ctx.createOscillator();
    const subGain = ctx.createGain();
    subOsc.type = 'sine';
    subOsc.frequency.setValueAtTime(128, now);
    subOsc.frequency.exponentialRampToValueAtTime(34, now + 0.85);
    subOsc.frequency.exponentialRampToValueAtTime(24, now + 1.9);
    subGain.gain.setValueAtTime(0.95, now);
    subGain.gain.exponentialRampToValueAtTime(0.001, now + 1.95);
    subOsc.connect(subGain);
    subGain.connect(master);
    subOsc.start(now);
    subOsc.stop(now + 2.0);

    // 2. Getsuga crimson slash noise sweep
    const noiseSource = ctx.createBufferSource();
    noiseSource.buffer = createNoiseBuffer(ctx, 1.3);
    const slashFilter = ctx.createBiquadFilter();
    slashFilter.type = 'bandpass';
    slashFilter.frequency.setValueAtTime(4200, now);
    slashFilter.frequency.exponentialRampToValueAtTime(240, now + 0.9);
    slashFilter.Q.value = 1.6;
    const slashGain = ctx.createGain();
    slashGain.gain.setValueAtTime(0.001, now);
    slashGain.gain.linearRampToValueAtTime(0.65, now + 0.05);
    slashGain.gain.exponentialRampToValueAtTime(0.001, now + 1.05);
    noiseSource.connect(slashFilter);
    slashFilter.connect(slashGain);
    slashGain.connect(master);
    noiseSource.start(now);
    noiseSource.stop(now + 1.15);

    // 3. Dark Hollow metallic chord swell (detuned tritone / fifth)
    const freqs = [92.5, 130.81, 138.59, 185.0];
    freqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = idx % 2 === 0 ? 'sawtooth' : 'triangle';
      osc.frequency.setValueAtTime(freq, now + 0.05);
      osc.detune.setValueAtTime((idx - 1.5) * 9, now + 0.05);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(180, now + 0.05);
      filter.frequency.exponentialRampToValueAtTime(1250, now + 0.45);
      filter.frequency.exponentialRampToValueAtTime(160, now + 1.9);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.14, now + 0.22);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.95);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(master);
      osc.start(now + 0.02);
      osc.stop(now + 2.0);
    });

    // 4. Crisp blade ring shimmer
    const ringOsc = ctx.createOscillator();
    const ringGain = ctx.createGain();
    ringOsc.type = 'sine';
    ringOsc.frequency.setValueAtTime(1760, now + 0.02);
    ringOsc.frequency.exponentialRampToValueAtTime(880, now + 0.9);
    ringGain.gain.setValueAtTime(0.0001, now);
    ringGain.gain.linearRampToValueAtTime(0.11, now + 0.03);
    ringGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.1);
    ringOsc.connect(ringGain);
    ringGain.connect(master);
    ringOsc.start(now + 0.01);
    ringOsc.stop(now + 1.2);
  } catch {
    // Gracefully skip audio if blocked by browser policy
  }
}

/**
 * Plays a calmer blade-sheathe and sealing chime when returning from Bankai Mode.
 */
export function playSealSound(): void {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, now);
    master.gain.linearRampToValueAtTime(0.22, now + 0.03);
    master.gain.exponentialRampToValueAtTime(0.0001, now + 0.95);
    master.connect(ctx.destination);

    // Metallic click / sheathe
    const click = ctx.createBufferSource();
    click.buffer = createNoiseBuffer(ctx, 0.25);
    const clickFilter = ctx.createBiquadFilter();
    clickFilter.type = 'highpass';
    clickFilter.frequency.setValueAtTime(1800, now);
    const clickGain = ctx.createGain();
    clickGain.gain.setValueAtTime(0.45, now);
    clickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
    click.connect(clickFilter);
    clickFilter.connect(clickGain);
    clickGain.connect(master);
    click.start(now);
    click.stop(now + 0.22);

    // Sealing harmonic exhale
    const tones = [523.25, 392.0];
    tones.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.06);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.72, now + 0.85);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.22, now + 0.06 + i * 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.9);
      osc.connect(gain);
      gain.connect(master);
      osc.start(now + i * 0.04);
      osc.stop(now + 0.95);
    });
  } catch {
    // Gracefully skip audio if blocked by browser policy
  }
}

/**
 * Plays a subtle spiritual pulse ripple on canvas clicks when Bankai Mode is active.
 */
export function playPulseTapSound(bankaiMode: boolean): void {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = bankaiMode ? 'triangle' : 'sine';
    osc.frequency.setValueAtTime(bankaiMode ? 150 : 620, now);
    osc.frequency.exponentialRampToValueAtTime(bankaiMode ? 52 : 290, now + 0.22);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(bankaiMode ? 0.06 : 0.025, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.26);
  } catch {
    // Ignore errors silently
  }
}
