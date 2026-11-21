"use client";

// Tiny Web Audio synth — no sound files to host. Browsers only allow audio
// after a user gesture, so call unlockAudio() from a click handler first.

let ctx: AudioContext | null = null;

export function unlockAudio() {
  if (typeof window === "undefined") return;
  ctx ??= new AudioContext();
  void ctx.resume();
}

function tone(freq: number, start: number, dur: number, type: OscillatorType, vol: number) {
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  const t = ctx.currentTime + start;
  gain.gain.setValueAtTime(0, t);
  gain.gain.linearRampToValueAtTime(vol, t + 0.005);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(gain).connect(ctx.destination);
  osc.start(t);
  osc.stop(t + dur + 0.05);
}

/** A bell: fundamental plus slightly inharmonic overtones, fast decay. */
function bell(freq: number, start: number, vol = 0.12, dur = 0.9) {
  tone(freq, start, dur, "sine", vol);
  tone(freq * 2.01, start, dur * 0.6, "sine", vol * 0.45);
  tone(freq * 3.02, start, dur * 0.35, "sine", vol * 0.2);
}

/** Sleigh-bell jingle while the ornaments spin. */
export function playTick(progress: number) {
  tone(2400 + progress * 900, 0, 0.04, "triangle", 0.035);
  tone(3300 + progress * 900, 0.01, 0.03, "triangle", 0.025);
}

/** Bell chime when the icons land. */
export function playReveal() {
  [784, 988, 1175, 1568].forEach((f, i) => bell(f, i * 0.06, 0.1, 0.8));
}

/** "Jingle Bells" opening phrase for a BINGO winner. */
export function playFanfare() {
  const E = 659, G = 784, C = 523, D = 587;
  const notes: [number, number, number][] = [
    // [freq, start, length]
    [E, 0, 0.2], [E, 0.22, 0.2], [E, 0.44, 0.4],
    [E, 0.88, 0.2], [E, 1.1, 0.2], [E, 1.32, 0.4],
    [E, 1.76, 0.2], [G, 1.98, 0.2], [C, 2.2, 0.3], [D, 2.53, 0.12], [E, 2.68, 0.9],
  ];
  for (const [f, s, l] of notes) bell(f, s, 0.14, l + 0.4);
  // sleigh bells underneath
  for (let t = 0; t < 3.4; t += 0.22) tone(2800, t, 0.05, "triangle", 0.02);
}
