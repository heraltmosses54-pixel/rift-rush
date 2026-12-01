// Original chiptune, composed in code: a 4-bar loop in D minor
// (Dm | Bb | F | C) at 138 BPM — triangle bass, square arpeggio lead,
// offbeat hats. No audio files, no borrowed melody.
const BPM = 138;
const STEP = 60 / BPM / 4; // one 16th note
const BARS = 4, STEPS = BARS * 16;

// [step, midi note, length in steps] — the lead line, written here.
const LEAD = [
  [0, 74, 2], [2, 77, 2], [4, 81, 2], [6, 79, 2], [8, 77, 2], [10, 76, 2], [12, 74, 3], [15, 72, 1],
  [16, 77, 2], [18, 74, 2], [20, 70, 2], [22, 72, 2], [24, 74, 2], [26, 77, 2], [28, 81, 3], [31, 79, 1],
  [32, 81, 2], [34, 84, 2], [36, 81, 2], [38, 79, 2], [40, 77, 2], [42, 76, 2], [44, 74, 3], [47, 72, 1],
  [48, 76, 2], [50, 79, 2], [52, 84, 2], [54, 86, 2], [56, 84, 2], [58, 81, 2], [60, 79, 3], [63, 81, 1],
];
// Bass roots per bar (midi): D2, Bb1, F2, C2.
const BASS_ROOT = [38, 34, 41, 36];
// [step in bar, octave offset] — the bass rhythm.
const BASS_RHYTHM = [[0, 0], [3, 0], [6, 12], [8, 0], [11, 7], [14, 12]];
// Hat steps inside each bar (offbeats).
const HAT_STEPS = [2, 6, 10, 14];

function midiFreq(m) {
  return 440 * Math.pow(2, (m - 69) / 12);
}

export function createMusic() {
  const m = {
    ctx: null, master: null, musicGain: null, sfxGain: null,
    timer: null, step: 0, nextTime: 0,
    state: 'off', // off | playing | muted
    muted: false,
    ensure() {
      if (m.ctx) return;
      const AC = window.AudioContext || window.webkitAudioContext;
      m.ctx = new AC();
      m.master = m.ctx.createGain();
      m.master.gain.value = 0.5;
      m.master.connect(m.ctx.destination);
      m.musicGain = m.ctx.createGain();
      m.musicGain.gain.value = 0.5;
      m.musicGain.connect(m.master);
      m.sfxGain = m.ctx.createGain();
      m.sfxGain.gain.value = 0.9;
      m.sfxGain.connect(m.master);
      // White-noise buffer shared by hats and SFX.
      const len = m.ctx.sampleRate * 0.5;
      const buf = m.ctx.createBuffer(1, len, m.ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      m.noiseBuf = buf;
    },
    start() {
      m.ensure();
      if (m.ctx.state === 'suspended') m.ctx.resume();
      if (m.state === 'playing') return;
      m.state = m.muted ? 'muted' : 'playing';
      m.step = 0;
      m.nextTime = m.ctx.currentTime + 0.06;
      if (m.timer) clearInterval(m.timer);
      m.timer = setInterval(() => m.schedule(), 30);
    },
    stop() {
      if (m.timer) { clearInterval(m.timer); m.timer = null; }
      m.state = 'off';
    },
    setMuted(muted) {
      m.muted = muted;
      if (m.master) m.master.gain.value = muted ? 0 : 0.5;
      if (m.state !== 'off') m.state = muted ? 'muted' : 'playing';
    },
    status() {
      return m.state;
    },
    schedule() {
      if (!m.ctx || m.state !== 'playing') return;
      while (m.nextTime < m.ctx.currentTime + 0.12) {
        m.playStep(m.step, m.nextTime);
        m.nextTime += STEP;
        m.step = (m.step + 1) % STEPS;
      }
    },
    playStep(step, t) {
      const bar = Math.floor(step / 16);
      const inBar = step % 16;
      // Lead.
      for (const [s, note, len] of LEAD) {
        if (s === step) m.tone('square', midiFreq(note), t, STEP * len * 0.9, 0.11);
      }
      // Bass.
      for (const [s, oct] of BASS_RHYTHM) {
        if (s === inBar) m.tone('triangle', midiFreq(BASS_ROOT[bar] + oct), t, STEP * 1.8, 0.22);
      }
      // Hats.
      if (HAT_STEPS.includes(inBar)) m.hat(t);
    },
    tone(type, freq, t, dur, vol) {
      const o = m.ctx.createOscillator();
      const g = m.ctx.createGain();
      o.type = type;
      o.frequency.value = freq;
      g.gain.setValueAtTime(vol, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + dur);
      o.connect(g); g.connect(m.musicGain);
      o.start(t); o.stop(t + dur + 0.02);
    },
    hat(t) {
      const src = m.ctx.createBufferSource();
      src.buffer = m.noiseBuf;
      const g = m.ctx.createGain();
      const f = m.ctx.createBiquadFilter();
      f.type = 'highpass'; f.frequency.value = 6000;
      g.gain.setValueAtTime(0.05, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.05);
      src.connect(f); f.connect(g); g.connect(m.musicGain);
      src.start(t); src.stop(t + 0.06);
    },
  };
  return m;
}
