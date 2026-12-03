/**
 * Christmas edition: "Jingle Bells" and sleigh bells synthesised with the
 * Web Audio API, so no audio files are shipped.
 *
 * Browsers only let a page make sound after the visitor has clicked, tapped
 * or pressed a key, so `unlockAudio()` must be called from such a handler.
 * It resolves once audio is really running; only then is anything audible.
 * Everything goes through one stereo panner so the sound can follow Santa's
 * sleigh across the screen.
 */

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let panner: StereoPannerNode | null = null;
let noiseBuffer: AudioBuffer | null = null;

const VOLUME = 0.4;

type AudioContextCtor = typeof AudioContext;

function getCtor(): AudioContextCtor | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as { AudioContext?: AudioContextCtor; webkitAudioContext?: AudioContextCtor };
  return w.AudioContext ?? w.webkitAudioContext ?? null;
}

/**
 * Create / resume the audio graph. Call from a click / key / touch handler.
 * Resolves `true` once the browser is actually playing audio.
 */
export async function unlockAudio(): Promise<boolean> {
  const Ctor = getCtor();
  if (!Ctor) return false;
  if (!ctx) {
    ctx = new Ctor();
    master = ctx.createGain();
    master.gain.value = VOLUME;
    panner = ctx.createStereoPanner();
    panner.connect(master);
    master.connect(ctx.destination);

    // one second of white noise, reused for every sleigh-bell shake
    noiseBuffer = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  }
  if (ctx.state !== "running") {
    try {
      await ctx.resume();
    } catch {
      return false;
    }
  }
  return ctx.state === "running";
}

export function isAudioReady(): boolean {
  return Boolean(ctx && ctx.state === "running");
}

/** Silences anything already scheduled, with a short fade (no click). */
export function setMuted(muted: boolean) {
  if (!ctx || !master) return;
  master.gain.setTargetAtTime(muted ? 0 : VOLUME, ctx.currentTime, 0.04);
}

/** -1 = hard left, 1 = hard right */
export function setPan(value: number) {
  if (!ctx || !panner) return;
  panner.pan.setTargetAtTime(Math.max(-1, Math.min(1, value)), ctx.currentTime, 0.05);
}

/** A struck bell / glockenspiel note: sine partials that ring and decay. */
function bell(freq: number, at: number, length: number, volume: number) {
  if (!ctx || !panner) return;
  const partials: [ratio: number, gain: number, decay: number][] = [
    [1, 1, 1],
    [2, 0.38, 0.6],
    [3, 0.16, 0.4],
    [4.2, 0.08, 0.25],
  ];
  for (const [ratio, gain, decay] of partials) {
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = freq * ratio;
    const end = at + Math.max(0.3, length * 1.8 * decay);
    env.gain.setValueAtTime(0.0001, at);
    env.gain.exponentialRampToValueAtTime(volume * gain, at + 0.005);
    env.gain.exponentialRampToValueAtTime(0.0001, end);
    osc.connect(env).connect(panner);
    osc.start(at);
    osc.stop(end + 0.05);
  }
}

/** One shake of sleigh bells: a burst of bright noise plus tiny metallic pings. */
function shake(at: number, volume: number) {
  if (!ctx || !panner || !noiseBuffer) return;
  const src = ctx.createBufferSource();
  src.buffer = noiseBuffer;
  const band = ctx.createBiquadFilter();
  band.type = "bandpass";
  band.frequency.value = 7000 + Math.random() * 2500;
  band.Q.value = 1.4;
  const env = ctx.createGain();
  env.gain.setValueAtTime(0.0001, at);
  env.gain.exponentialRampToValueAtTime(volume, at + 0.006);
  env.gain.exponentialRampToValueAtTime(0.0001, at + 0.13);
  src.connect(band).connect(env).connect(panner);
  src.start(at, Math.random() * 0.8, 0.2);

  for (let i = 0; i < 3; i++) {
    const osc = ctx.createOscillator();
    const ping = ctx.createGain();
    const t = at + Math.random() * 0.05;
    osc.type = "sine";
    osc.frequency.value = 2600 + Math.random() * 3200;
    ping.gain.setValueAtTime(0.0001, t);
    ping.gain.exponentialRampToValueAtTime(volume * 0.18, t + 0.003);
    ping.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);
    osc.connect(ping).connect(panner);
    osc.start(t);
    osc.stop(t + 0.15);
  }
}

/** Sleigh bells shaking on every beat for `seconds`, swelling in and out. */
export function playSleighBells(seconds: number, beat = 0.2, loudness = 1) {
  if (!isAudioReady() || !ctx) return;
  const start = ctx.currentTime + 0.03;
  for (let t = 0, i = 0; t < seconds; t += beat / 2, i++) {
    const swell = Math.sin(Math.PI * Math.min(1, t / seconds));
    const accent = i % 2 === 0 ? 1 : 0.5;
    shake(start + t + (Math.random() - 0.5) * 0.015, (0.04 + 0.22 * swell * accent) * loudness);
  }
}

// ── "Jingle Bells" (J. L. Pierpont, 1857 — public domain), the chorus ──
const N = {
  C3: 130.81, D3: 146.83, F3: 174.61, G3: 196.0,
  C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99,
};
type Note = [freq: number, beats: number];
const { C5, D5, E5, F5, G5 } = N;

// "Jingle bells, jingle bells, jingle all the way"
const LINE_A: Note[] = [
  [E5, 1], [E5, 1], [E5, 2],
  [E5, 1], [E5, 1], [E5, 2],
  [E5, 1], [G5, 1], [C5, 1.5], [D5, 0.5],
  [E5, 4],
];
// "Oh what fun it is to ride in a one-horse open sleigh, hey!"
const LINE_B: Note[] = [
  [F5, 1], [F5, 1], [F5, 1.5], [F5, 0.5],
  [F5, 1], [E5, 1], [E5, 1], [E5, 0.5], [E5, 0.5],
  [E5, 1], [D5, 1], [D5, 1], [E5, 1],
  [D5, 2], [G5, 2],
];
// "...in a one-horse open sleigh!" (final ending)
const LINE_C: Note[] = [
  [F5, 1], [F5, 1], [F5, 1], [F5, 1],
  [F5, 1], [E5, 1], [E5, 1], [E5, 0.5], [E5, 0.5],
  [G5, 1], [G5, 1], [F5, 1], [D5, 1],
  [C5, 4],
];
/** One bass root per bar (4 beats) for each line */
const BASS_A = [N.C3, N.C3, N.C3, N.C3];
const BASS_B = [N.F3, N.C3, N.D3, N.G3];
const BASS_C = [N.F3, N.C3, N.G3, N.C3];

const FULL_CHORUS: [Note[], number[]][] = [[LINE_A, BASS_A], [LINE_B, BASS_B], [LINE_A, BASS_A], [LINE_C, BASS_C]];
const SHORT_CHORUS: [Note[], number[]][] = [[LINE_A, BASS_A], [LINE_B, BASS_B]];

function playLines(lines: [Note[], number[]][], beat: number, delay: number) {
  if (!isAudioReady() || !ctx) return 0;
  const start = ctx.currentTime + 0.06 + delay;
  let t = start;
  for (const [melody, bass] of lines) {
    // bass on beats 1 and 3 of each bar
    bass.forEach((root, bar) => {
      bell(root, t + bar * 4 * beat, 2 * beat, 0.22);
      bell(root * 1.5, t + (bar * 4 + 2) * beat, 2 * beat, 0.14);
    });
    for (const [freq, beats] of melody) {
      bell(freq, t, beats * beat, 0.6);
      t += beats * beat;
    }
  }
  return t - start;
}

/** The whole chorus (≈ 64 beats). Returns its length in seconds. */
export function playJingleBells(beat = 0.19, delay = 0) {
  return playLines(FULL_CHORUS, beat, delay);
}

/** First half of the chorus, for a quick greeting. Returns its length in seconds. */
export function playJingleIntro(beat = 0.19, delay = 0) {
  return playLines(SHORT_CHORUS, beat, delay);
}
