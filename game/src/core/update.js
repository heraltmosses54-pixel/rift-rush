// Per-step update: phases, steering, physics, scoring, deaths.
// One fixed step (1/60 s) per call; the loop decides how many run.
import { CFG } from '../config.js';
import { makeRng } from '../random.js';
import { freshShip } from '../state.js';
import { updateShip } from '../ship/ship.js';
import { updateWells, nearestWell } from '../wells/well.js';
import { updateRings } from '../rings/ring.js';
import { updateDebris, debrisHit } from '../debris/debris.js';
import { updatePickups } from '../pickups/shield-pickup.js';
import { updateMultiplier } from '../combo/multiplier.js';
import { updateNearMiss } from '../combo/near-miss.js';
import { pushBanner, updateBanners } from '../hud/banner.js';
import { updateParticles, burst } from '../core/particles.js';
import { buildWave, waveCleared, updateWaveTimer } from '../core/waves.js';
import { killShip, afterDeath } from '../core/deaths.js';

// Fresh run: new seed, clean score, wave 1. R restarts here instantly.
export function startRun(G) {
  G.seed = (Math.random() * 1e9) | 0;
  G.rng = makeRng(G.seed);
  G.score = 0;
  G.lives = CFG.LIVES;
  G.wave = 1;
  G.combo = 0;
  G.mult = 1;
  G.ship = freshShip(G.W, G.H);
  G.ship.alive = true;
  G.particles = [];
  G.banners = [];
  G.death = null;
  G.pickups = [];
  G.near.clear();
  G.pickupTimer = CFG.PICKUP_FIRST;
  G.clearing = false;
  G.stats = { ringsBanked: 0, nearMisses: 0, wavesCleared: 0, shieldsUsed: 0 };
  buildWave(G, 1);
  G.phase = 'playing';
  G.ctl.music.start();
}

export function updateGame(G, dt) {
  G.time += dt;
  const ctl = G.ctl;
  const kb = ctl.kb;
  const ptr = ctl.ptr;
  const sfx = ctl.sfx;

  if (kb.pressed('KeyM')) {
    const muted = !ctl.music.muted;
    ctl.music.setMuted(muted);
    G.muted = muted;
  }

  if (G.phase === 'title') {
    if (kb.pressed('Space') || kb.pressed('Enter') || ptr.tapped) {
      sfx.click();
      startRun(G);
    }
    return;
  }

  if (G.phase === 'playing') {
    if (kb.pressed('KeyP') || kb.pressed('Escape')) { G.phase = 'paused'; return; }
    if (kb.pressed('KeyR')) { startRun(G); return; }

    // Steering: keys thrust directly; otherwise hold-to-steer toward
    // the pointer (mouse or finger) at 90% thrust.
    let accel = kb.thrustVector();
    if (accel.x === 0 && accel.y === 0 && ptr.held) {
      const dx = ptr.x - G.ship.x, dy = ptr.y - G.ship.y;
      const d = Math.hypot(dx, dy);
      if (d > 8) accel = { x: (dx / d) * 0.9, y: (dy / d) * 0.9 };
    }
    updateShip(G, dt, accel);
    updateWells(G, dt);
    updateRings(G, dt,
      (ring) => {
        sfx.collapse();
        if (G.combo >= 2) pushBanner(G, 'RING COLLAPSED', 'COMBO LOST', '#ff8080', 1.2);
      },
      (ring, paid) => {
        sfx.ring();
        burst(G, ring.x, ring.y, '#40ffc8', 22, 240);
        if (G.rings.length === 0) {
          waveCleared(G, (bonus) => {
            pushBanner(G, `WAVE ${G.wave} CLEAR`, `BONUS +${bonus}`, '#ffd34d');
            sfx.waveClear();
          });
        }
      });
    updateDebris(G, dt);

    // Deaths: swallowed by a well, or shattered by debris.
    const near = nearestWell(G.wells, G.ship.x, G.ship.y);
    if (near.well && near.dist < near.well.r * CFG.SWALLOW_FRAC) {
      killShip(G, 'SWALLOWED BY THE WELL');
    } else if (debrisHit(G)) {
      killShip(G, 'SHATTERED BY DEBRIS');
    }

    if (G.phase === 'playing') {
      updateNearMiss(G, (w, combo, paid) => {
        pushBanner(G, `NEAR MISS ×${combo}`, `+${paid}`, '#7dffd4');
        sfx.nearMiss();
      });
      updateMultiplier(G);
      updatePickups(G, dt);
      updateWaveTimer(G, dt);
    }
    updateBanners(G, dt);
    updateParticles(G, dt);
    if (G.flash > 0) G.flash = Math.max(0, G.flash - dt * 1.4);
    if (G.shake > 0) G.shake = Math.max(0, G.shake - dt * 22);
    return;
  }

  if (G.phase === 'paused') {
    if (kb.pressed('KeyP') || kb.pressed('Escape')) G.phase = 'playing';
    if (kb.pressed('KeyR')) startRun(G);
    return;
  }

  if (G.phase === 'dying') {
    G.dyingTimer -= dt;
    updateParticles(G, dt);
    updateBanners(G, dt);
    if (G.flash > 0) G.flash = Math.max(0, G.flash - dt * 1.2);
    if (G.shake > 0) G.shake = Math.max(0, G.shake - dt * 18);
    if (G.dyingTimer <= 0) afterDeath(G);
    return;
  }

  if (G.phase === 'over') {
    if (kb.pressed('KeyR') || kb.pressed('Space') || kb.pressed('Enter') || ptr.tapped) {
      startRun(G);
    }
    updateParticles(G, dt);
  }
}
