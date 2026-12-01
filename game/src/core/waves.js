// Wave director: builds a wave from the wave table, places its wells
// far apart and clear of the skiff's spawn, and pays the clear bonus
// when the last ring is banked.
import { CFG, waveTable } from '../config.js';
import { makeWell } from '../wells/well.js';
import { buildRingField } from '../rings/ring-field.js';
import { makeDebris } from '../debris/debris.js';
import { pointIn, range } from '../random.js';

export function buildWave(G, n) {
  G.wave = n;
  G.clearing = false;
  const t = waveTable(n);
  // Wells: spread out, clear of the spawn point.
  G.wells = [];
  for (let i = 0; i < t.wells; i++) {
    let w;
    for (let tries = 0; tries < 60; tries++) {
      w = makeWell(G.rng, G.W, G.H, 120);
      const spawnClear = Math.hypot(w.x - G.W / 2, w.y - G.H * 0.72) > 230;
      const apart = G.wells.every((o) => Math.hypot(w.x - o.x, w.y - o.y) > 270);
      if (spawnClear && apart) break;
    }
    G.wells.push(w);
  }
  buildRingField(G, t.rings);
  // Debris: drifters, clear of the spawn point.
  G.debris = [];
  for (let i = 0; i < t.debris; i++) {
    let d;
    for (let tries = 0; tries < 30; tries++) {
      d = makeDebris(G.rng, G);
      if (Math.hypot(d.x - G.W / 2, d.y - G.H * 0.72) > 150) break;
    }
    G.debris.push(d);
  }
}

// Called when the last ring of a wave is banked.
export function waveCleared(G, onClear) {
  const bonus = CFG.WAVE_BONUS_BASE + CFG.WAVE_BONUS_PER * G.wave;
  G.score += bonus;
  G.stats.wavesCleared++;
  G.clearing = true;
  G.waveClearTimer = 1.3;
  onClear(bonus);
}

// Countdown after a clear; the next wave builds when it hits zero.
export function updateWaveTimer(G, dt) {
  if (!G.clearing) return;
  G.waveClearTimer -= dt;
  if (G.waveClearTimer <= 0) {
    buildWave(G, G.wave + 1);
  }
}
