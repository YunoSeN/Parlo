import { CadencePhrase, SyllableUnit } from "./cadenceData";

let sharedCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const Ctor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!Ctor) return null;
  if (!sharedCtx || sharedCtx.state === "closed") {
    sharedCtx = new Ctor();
  }
  if (sharedCtx.state === "suspended") {
    void sharedCtx.resume().catch(() => {});
  }
  return sharedCtx;
}

/**
 * Maps normalized pitch (0..1) into a warm natural human speaking octave (185 Hz - 385 Hz).
 */
export function pitchToFrequency(pitch: number): number {
  const clamped = Math.max(0, Math.min(1, pitch));
  return 185 * Math.pow(2, clamped * 1.05);
}

/**
 * Plays a single warm marimba/bell-like harmonic pluck for interactive vernier conducting.
 */
export function playSyllableTone(syllable: SyllableUnit): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;
    const durSec = Math.max(0.14, Math.min(0.45, syllable.durationMs / 1000));
    const freq = pitchToFrequency(syllable.pitch);
    const gainPeak = 0.045 + syllable.stress * 0.085;

    const oscFundamental = ctx.createOscillator();
    const oscHarmonic = ctx.createOscillator();
    const gainNode = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    oscFundamental.type = "sine";
    oscFundamental.frequency.setValueAtTime(freq, now);

    oscHarmonic.type = "triangle";
    oscHarmonic.frequency.setValueAtTime(freq * 2, now);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1100 + syllable.stress * 900, now);

    gainNode.gain.setValueAtTime(0.0001, now);
    gainNode.gain.exponentialRampToValueAtTime(gainPeak, now + 0.018);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, now + durSec);

    const harmonicGain = ctx.createGain();
    harmonicGain.gain.value = 0.18;

    oscFundamental.connect(filter);
    oscHarmonic.connect(harmonicGain);
    harmonicGain.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(ctx.destination);

    oscFundamental.start(now);
    oscHarmonic.start(now);
    oscFundamental.stop(now + durSec + 0.02);
    oscHarmonic.stop(now + durSec + 0.02);
  } catch {
    // Ignore Web Audio errors on restricted devices
  }
}

/**
 * Plays the entire phrase's tonal prosody melody and drives an index callback
 * synchronized cleanly to each syllable's real rhythmic duration.
 */
export function playCadenceMelody(
  phrase: CadencePhrase,
  onSyllableIndex: (index: number | null) => void,
  onComplete: () => void
): () => void {
  let cancelled = false;
  const timers: number[] = [];

  let offsetMs = 0;
  phrase.syllables.forEach((syl, idx) => {
    const tId = window.setTimeout(() => {
      if (cancelled) return;
      onSyllableIndex(idx);
      playSyllableTone(syl);
    }, offsetMs);
    timers.push(tId);
    offsetMs += syl.durationMs + (syl.pauseAfter ? 160 : 25);
  });

  const endId = window.setTimeout(() => {
    if (cancelled) return;
    onSyllableIndex(null);
    onComplete();
  }, offsetMs + 140);
  timers.push(endId);

  return () => {
    cancelled = true;
    timers.forEach((id) => window.clearTimeout(id));
  };
}

/**
 * Speaks the phrase via native speechSynthesis while sweeping the score cursor.
 */
export function speakPhraseWithSweep(
  phrase: CadencePhrase,
  speechLocale: string,
  onSyllableIndex: (index: number | null) => void,
  onComplete: () => void
): () => void {
  let cancelled = false;
  const timers: number[] = [];

  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(phrase.fullText);
      utter.lang = speechLocale;
      utter.rate = 0.92;
      window.speechSynthesis.speak(utter);
    } catch {
      // Fallback safely to cursor sweep only
    }
  }

  let offsetMs = 0;
  phrase.syllables.forEach((syl, idx) => {
    const tId = window.setTimeout(() => {
      if (cancelled) return;
      onSyllableIndex(idx);
    }, offsetMs);
    timers.push(tId);
    offsetMs += syl.durationMs + (syl.pauseAfter ? 140 : 20);
  });

  const endId = window.setTimeout(() => {
    if (cancelled) return;
    onSyllableIndex(null);
    onComplete();
  }, offsetMs + 160);
  timers.push(endId);

  return () => {
    cancelled = true;
    timers.forEach((id) => window.clearTimeout(id));
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  };
}

/**
 * Simple autocorrelation F0 pitch estimator (in Hz) over a Float32 time-domain buffer.
 */
function estimatePitchHz(buf: Float32Array, sampleRate: number): number | null {
  let rms = 0;
  for (let i = 0; i < buf.length; i++) {
    rms += buf[i] * buf[i];
  }
  rms = Math.sqrt(rms / buf.length);
  if (rms < 0.015) return null;

  const minLag = Math.floor(sampleRate / 380);
  const maxLag = Math.floor(sampleRate / 85);
  let bestLag = -1;
  let bestCorr = 0;

  for (let lag = minLag; lag <= maxLag && lag < buf.length; lag++) {
    let corr = 0;
    for (let i = 0; i < buf.length - lag; i++) {
      corr += buf[i] * buf[i + lag];
    }
    if (corr > bestCorr) {
      bestCorr = corr;
      bestLag = lag;
    }
  }

  if (bestLag <= 0) return null;
  return sampleRate / bestLag;
}

export interface LiveMicCaptureHandle {
  stop: () => void;
}

/**
 * Opens a short guided vocal capture session over the phrase's duration,
 * sampling real F0 pitch & vocal stress per syllable slot.
 */
export async function startMicImprintSession(
  phrase: CadencePhrase,
  onProgress: (syllableIdx: number, livePitch: number, liveStress: number) => void,
  onComplete: (pitches: number[], stresses: number[]) => void,
  onError: (message: string) => void
): Promise<LiveMicCaptureHandle | null> {
  if (
    typeof navigator === "undefined" ||
    !navigator.mediaDevices?.getUserMedia
  ) {
    onError("Microphone capture is unavailable in this browser. Try Demo Vocal Imprint instead.");
    return null;
  }

  let stream: MediaStream;
  try {
    stream = await navigator.mediaDevices.getUserMedia({
      audio: { echoCancellation: true, noiseSuppression: true },
    });
  } catch {
    onError("Microphone access was declined. Use Demo Vocal Imprint to inspect the comparison trace.");
    return null;
  }

  const ctx = getAudioContext();
  if (!ctx) {
    stream.getTracks().forEach((t) => t.stop());
    onError("AudioContext unavailable.");
    return null;
  }

  const source = ctx.createMediaStreamSource(stream);
  const analyser = ctx.createAnalyser();
  analyser.fftSize = 1024;
  source.connect(analyser);

  const buf = new Float32Array(analyser.fftSize);
  const n = phrase.syllables.length;
  const pitches: number[] = new Array(n).fill(0.5);
  const stresses: number[] = new Array(n).fill(0.4);

  let cancelled = false;
  let currentSlot = 0;
  const slotSamplesPitch: number[] = [];
  const slotSamplesRms: number[] = [];

  const totalMs = phrase.syllables.reduce(
    (sum, s) => sum + s.durationMs + (s.pauseAfter ? 130 : 20),
    0
  );
  const startTime = performance.now();
  let rafId = 0;

  const cleanup = () => {
    cancelled = true;
    if (rafId) cancelAnimationFrame(rafId);
    try {
      source.disconnect();
    } catch {
      // ignore
    }
    stream.getTracks().forEach((t) => t.stop());
  };

  const sampleLoop = () => {
    if (cancelled) return;
    const elapsed = performance.now() - startTime;
    const progress = Math.min(1, elapsed / Math.max(800, totalMs));
    const slot = Math.min(n - 1, Math.floor(progress * n));

    analyser.getFloatTimeDomainData(buf);
    let rms = 0;
    for (let i = 0; i < buf.length; i++) rms += buf[i] * buf[i];
    rms = Math.sqrt(rms / buf.length);

    const hz = estimatePitchHz(buf, ctx.sampleRate);
    const normPitch =
      hz !== null
        ? Math.max(0.12, Math.min(0.95, (hz - 95) / 210))
        : phrase.syllables[slot].pitch * 0.85;
    const normStress = Math.max(0.18, Math.min(0.96, rms * 6.5));

    if (slot !== currentSlot) {
      if (slotSamplesPitch.length > 0) {
        pitches[currentSlot] =
          slotSamplesPitch.reduce((a, b) => a + b, 0) / slotSamplesPitch.length;
        stresses[currentSlot] =
          slotSamplesRms.reduce((a, b) => a + b, 0) / slotSamplesRms.length;
      }
      slotSamplesPitch.length = 0;
      slotSamplesRms.length = 0;
      currentSlot = slot;
    }

    slotSamplesPitch.push(normPitch);
    slotSamplesRms.push(normStress);
    onProgress(slot, normPitch, normStress);

    if (elapsed >= totalMs) {
      if (slotSamplesPitch.length > 0) {
        pitches[currentSlot] =
          slotSamplesPitch.reduce((a, b) => a + b, 0) / slotSamplesPitch.length;
        stresses[currentSlot] =
          slotSamplesRms.reduce((a, b) => a + b, 0) / slotSamplesRms.length;
      }
      cleanup();
      onComplete(pitches, stresses);
      return;
    }

    rafId = requestAnimationFrame(sampleLoop);
  };

  rafId = requestAnimationFrame(sampleLoop);

  return { stop: cleanup };
}
