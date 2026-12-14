/* Tiny synthesized bleeps (no audio files). OFF by default; the choice is kept in localStorage.
   To use real sounds instead, drop files in /public/assets/sfx/ and swap beep() for new Audio(). */

const KEY = 'sfx';
export const SFX_EVENT = 'sfx-change';

let ctx: AudioContext | null = null;

export const isSfxOn = (): boolean => localStorage.getItem(KEY) === 'on';

export function setSfx(on: boolean): void {
  localStorage.setItem(KEY, on ? 'on' : 'off');
  window.dispatchEvent(new CustomEvent(SFX_EVENT, { detail: on }));
}

export function toggleSfx(): boolean {
  const on = !isSfxOn();
  setSfx(on);
  if (on) play('select');
  return on;
}

function beep(freq: number, ms: number, type: OscillatorType = 'square', vol = 0.04): void {
  ctx ??= new AudioContext();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(vol, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + ms / 1000);
  osc.connect(gain).connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + ms / 1000);
}

export type Sound = 'move' | 'select' | 'back' | 'locked';

export function play(sound: Sound): void {
  if (!isSfxOn()) return;
  switch (sound) {
    case 'move': return beep(660, 40);
    case 'select': beep(990, 60); setTimeout(() => beep(1320, 80), 60); return;
    case 'back': return beep(440, 70);
    case 'locked': return beep(150, 160, 'sawtooth', 0.05);
  }
}
