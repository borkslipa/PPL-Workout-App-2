// Web Audio chime for rest-timer completion — no audio assets required.

let audioContext: AudioContext | null = null;

function getContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  try {
    const Ctor =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!Ctor) return null;
    if (!audioContext) audioContext = new Ctor();
    if (audioContext.state === 'suspended') void audioContext.resume();
    return audioContext;
  } catch {
    return null;
  }
}

// Call once on a user gesture (e.g. tapping "Done" on a set) so mobile
// browsers allow the chime to play later when the timer hits zero.
export function primeAudio(): void {
  getContext();
}

function tone(
  ctx: AudioContext,
  freq: number,
  startAt: number,
  duration: number,
  peak: number
): void {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.value = freq;
  const t0 = ctx.currentTime + startAt;
  gain.gain.setValueAtTime(0, t0);
  gain.gain.linearRampToValueAtTime(peak, t0 + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(t0);
  osc.stop(t0 + duration + 0.05);
}

// Pleasant three-note ascending chime.
export function playRestCompleteChime(): void {
  const ctx = getContext();
  if (!ctx) return;
  const peak = 0.22;
  tone(ctx, 880, 0, 0.35, peak);
  tone(ctx, 1108.73, 0.18, 0.35, peak);
  tone(ctx, 1318.51, 0.36, 0.5, peak);
}
