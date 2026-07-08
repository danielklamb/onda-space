"use client";

/**
 * World-entry ambience, synthesized live with WebAudio.
 * No samples, no licensing — crowds are shaped noise, synths are oscillators,
 * Yeat's bell is FM. Every sound is generated the moment you enter a world.
 */

import { useSettings } from "./settings";

let ctx: AudioContext | null = null;

function ac(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!ctx) ctx = new AudioContext();
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

function enabled() {
  return useSettings.getState().atmosphereSound;
}

/** stadium crowd: band-passed noise swelling in and washing out */
function crowd(c: AudioContext, t0: number, dur = 3.5, level = 0.14, bright = 1200) {
  const len = Math.ceil(c.sampleRate * dur);
  const buf = c.createBuffer(1, len, c.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
  const src = c.createBufferSource();
  src.buffer = buf;
  const bp = c.createBiquadFilter();
  bp.type = "bandpass";
  bp.frequency.value = bright;
  bp.Q.value = 0.5;
  const lp = c.createBiquadFilter();
  lp.type = "lowpass";
  lp.frequency.value = 3800;
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(level, t0 + 0.7);
  g.gain.setValueAtTime(level, t0 + dur * 0.45);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  src.connect(bp);
  bp.connect(lp);
  lp.connect(g);
  g.connect(c.destination);
  src.start(t0);
}

/** filtered saw-stack chord with a filter sweep — the French-touch stab */
function sawChord(
  c: AudioContext,
  t0: number,
  freqs: number[],
  dur = 1.6,
  level = 0.05
) {
  const lp = c.createBiquadFilter();
  lp.type = "lowpass";
  lp.frequency.setValueAtTime(300, t0);
  lp.frequency.exponentialRampToValueAtTime(3200, t0 + dur * 0.5);
  lp.frequency.exponentialRampToValueAtTime(500, t0 + dur);
  lp.Q.value = 3;
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(level, t0 + 0.06);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  lp.connect(g);
  g.connect(c.destination);
  for (const f of freqs) {
    for (const detune of [-7, 0, 7]) {
      const o = c.createOscillator();
      o.type = "sawtooth";
      o.frequency.value = f;
      o.detune.value = detune;
      o.connect(lp);
      o.start(t0);
      o.stop(t0 + dur);
    }
  }
}

/** soft e-piano stab: sine + quiet overtones */
function keysChord(
  c: AudioContext,
  t0: number,
  freqs: number[],
  dur = 1.2,
  level = 0.06
) {
  for (const f of freqs) {
    for (const [mult, amt] of [
      [1, 1],
      [2, 0.35],
      [4, 0.1],
    ] as const) {
      const o = c.createOscillator();
      o.type = "sine";
      o.frequency.value = f * mult;
      const g = c.createGain();
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(level * amt, t0 + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      o.connect(g);
      g.connect(c.destination);
      o.start(t0);
      o.stop(t0 + dur);
    }
  }
}

/** warm detuned drone — tape-worn Americana */
function drone(c: AudioContext, t0: number, base = 196, dur = 4.5, level = 0.045) {
  for (const [mult, det] of [
    [1, 0],
    [1, 5],
    [1.5, -4],
    [2, 3],
  ] as const) {
    const o = c.createOscillator();
    o.type = "triangle";
    o.frequency.value = base * mult;
    o.detune.value = det;
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(level, t0 + 1.2);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    // slow wobble, like worn tape
    const lfo = c.createOscillator();
    lfo.frequency.value = 0.7 + Math.random() * 0.5;
    const lfoGain = c.createGain();
    lfoGain.gain.value = level * 0.35;
    lfo.connect(lfoGain);
    lfoGain.connect(g.gain);
    o.connect(g);
    g.connect(c.destination);
    o.start(t0);
    o.stop(t0 + dur);
    lfo.start(t0);
    lfo.stop(t0 + dur);
  }
}

/** THE bell — FM strike with long decay */
function bell(c: AudioContext, t0: number, freq = 880, dur = 2.4, level = 0.12) {
  const carrier = c.createOscillator();
  carrier.frequency.value = freq;
  const mod = c.createOscillator();
  mod.frequency.value = freq * 1.4; // inharmonic = metallic
  const modGain = c.createGain();
  modGain.gain.setValueAtTime(freq * 2.5, t0);
  modGain.gain.exponentialRampToValueAtTime(1, t0 + dur);
  mod.connect(modGain);
  modGain.connect(carrier.frequency);
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(level, t0 + 0.008);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  carrier.connect(g);
  g.connect(c.destination);
  carrier.start(t0);
  carrier.stop(t0 + dur);
  mod.start(t0);
  mod.stop(t0 + dur);
}

/** 808-ish sub boom with pitch drop */
function subBoom(c: AudioContext, t0: number, level = 0.22) {
  const o = c.createOscillator();
  o.type = "sine";
  o.frequency.setValueAtTime(110, t0);
  o.frequency.exponentialRampToValueAtTime(38, t0 + 0.5);
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(level, t0 + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + 1.4);
  o.connect(g);
  g.connect(c.destination);
  o.start(t0);
  o.stop(t0 + 1.5);
}

/* ─── real-recording crowd bed ──────────────────────────────── */

/**
 * Drop an open-licensed recording at public/sounds/<slug>.mp3 and it becomes
 * that world's crowd bed automatically (the synth musical layers stay on
 * top). No file → full synth fallback. Fades in/out over ~6s.
 */
const fileCache: Record<string, string | false | undefined> = {};

function tryPlay(url: string): Promise<HTMLAudioElement | null> {
  return new Promise((resolve) => {
    const audio = new Audio(url);
    audio.volume = 0;
    audio.play().then(
      () => resolve(audio),
      () => resolve(null)
    );
  });
}

async function playCrowdFile(slug: string, level = 0.5): Promise<boolean> {
  if (fileCache[slug] === false) return false;
  const urls = fileCache[slug]
    ? [fileCache[slug] as string]
    : [`/sounds/${slug}.mp3`, `/sounds/${slug}.ogg`];
  let audio: HTMLAudioElement | null = null;
  for (const url of urls) {
    audio = await tryPlay(url);
    if (audio) {
      fileCache[slug] = url;
      break;
    }
  }
  if (!audio) {
    fileCache[slug] = false;
    return false;
  }
  // fade in, hold, fade out
  const el = audio;
  const started = performance.now();
  const DUR = 6500;
  const tick = () => {
    const t = performance.now() - started;
    if (t < 900) el.volume = (t / 900) * level;
    else if (t > DUR - 1800) el.volume = Math.max(0, ((DUR - t) / 1800) * level);
    else el.volume = level;
    if (t >= DUR || el.ended) {
      el.pause();
      return;
    }
    requestAnimationFrame(tick);
  };
  tick();
  return true;
}

/* ─── per-world entries ─────────────────────────────────────── */

export function playWorldAmbience(slug: string) {
  if (!enabled()) return;
  const c = ac();
  if (!c) return;

  void playCrowdFile(slug).then((hasFile) => {
    const t = c.currentTime + 0.05;
    switch (slug) {
      case "daft-punk": {
        // pyramid lights up: crowd roar + two filtered French-touch stabs
        if (!hasFile) crowd(c, t, 3.8, 0.13, 1400);
        sawChord(c, t + 0.5, [146.83, 220, 293.66, 440], 1.4); // Dm-ish
        sawChord(c, t + 1.7, [174.61, 261.63, 349.23, 523.25], 1.8); // F-ish lift
        break;
      }
      case "grateful-dead": {
        // parking lot at dusk: soft crowd + warm tape drone
        if (!hasFile) crowd(c, t, 4.5, 0.08, 800);
        drone(c, t + 0.3, 196, 4.6); // G, worn and warm
        keysChord(c, t + 1.8, [392, 493.88, 587.33], 2.2, 0.03); // gentle G maj sparkle
        break;
      }
      case "jungle": {
        // the room starts moving: crowd + double soul stab
        if (!hasFile) crowd(c, t, 3.2, 0.11, 1600);
        keysChord(c, t + 0.4, [261.63, 329.63, 392, 466.16], 0.9); // C7-ish
        keysChord(c, t + 1.05, [293.66, 369.99, 440, 523.25], 1.4); // slide up
        break;
      }
      case "yeat": {
        // the timeline opens: sub boom, THE bell, short aggressive crowd
        subBoom(c, t);
        bell(c, t + 0.25, 987.77, 2.6);
        bell(c, t + 1.0, 659.25, 2.2, 0.08);
        if (!hasFile) crowd(c, t + 0.15, 2.6, 0.1, 2000);
        break;
      }
    }
  });
}
