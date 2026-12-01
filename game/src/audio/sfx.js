// Synthesised sound effects — every blip is an oscillator or filtered
// noise made at run time. No audio files.
export function createSfx(music) {
  function tone(type, f0, f1, dur, vol, when = 0) {
    if (!music.ctx || music.muted) return;
    const t = music.ctx.currentTime + when;
    const o = music.ctx.createOscillator();
    const g = music.ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f0, t);
    if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(Math.max(f1, 1), t + dur);
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g); g.connect(music.sfxGain);
    o.start(t); o.stop(t + dur + 0.02);
  }
  function noise(dur, vol, freq) {
    if (!music.ctx || music.muted) return;
    const t = music.ctx.currentTime;
    const src = music.ctx.createBufferSource();
    src.buffer = music.noiseBuf;
    const f = music.ctx.createBiquadFilter();
    f.type = 'lowpass'; f.frequency.value = freq;
    const g = music.ctx.createGain();
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    src.connect(f); f.connect(g); g.connect(music.sfxGain);
    src.start(t); src.stop(t + dur + 0.02);
  }
  return {
    ring() { tone('sine', 880, 880, 0.12, 0.25); tone('sine', 1318, 1318, 0.18, 0.2, 0.07); },
    nearMiss() { tone('sine', 300, 900, 0.25, 0.18); },
    pickup() { tone('square', 660, 660, 0.08, 0.15); tone('square', 990, 990, 0.1, 0.15, 0.07); tone('square', 1320, 1320, 0.14, 0.15, 0.14); },
    shieldSave() { tone('triangle', 520, 780, 0.2, 0.25); noise(0.15, 0.12, 3000); },
    death() { noise(0.5, 0.3, 900); tone('sawtooth', 220, 40, 0.5, 0.25); },
    waveClear() { tone('square', 523, 523, 0.1, 0.18); tone('square', 659, 659, 0.1, 0.18, 0.09); tone('square', 784, 784, 0.16, 0.18, 0.18); },
    collapse() { tone('sine', 200, 120, 0.15, 0.12); },
    click() { tone('square', 440, 440, 0.05, 0.12); },
  };
}
