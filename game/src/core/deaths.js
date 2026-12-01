// Deaths: every death names its cause on screen, with the multiplier
// it cost. A shield absorbs one fatal hit instead; otherwise a life
// is lost, the combo resets, and the skiff respawns — or the run ends.
import { CFG } from '../config.js';
import { freshShip, saveBest } from '../state.js';
import { burst } from './particles.js';

export function killShip(G, cause) {
  const s = G.ship;
  if (!s.alive || G.phase !== 'playing') return;
  if (s.invuln > 0) return;
  // A shield absorbs the hit: bubble pops, skiff lives, brief mercy.
  if (s.shield) {
    s.shield = false;
    s.invuln = 1.5;
    G.stats.shieldsUsed++;
    burst(G, s.x, s.y, '#5aff96', 30, 300);
    if (G.onShieldSave) G.onShieldSave();
    return;
  }
  s.alive = false;
  G.lives -= 1;
  G.death = { cause, multLost: G.mult, score: G.score };
  G.combo = 0;
  G.mult = 1;
  G.near.clear();
  G.phase = 'dying';
  G.dyingTimer = CFG.DYING_TIME;
  G.flash = 1;
  G.shake = 10;
  burst(G, s.x, s.y, '#ff8a5c', 46, 380);
  burst(G, s.x, s.y, '#ffffff', 20, 220);
  saveBest(G);
  if (G.onDeath) G.onDeath(G.death);
}

// The dying beat is over: respawn with fresh mercy, or end the run.
export function afterDeath(G) {
  if (G.lives > 0) {
    respawn(G);
  } else {
    G.phase = 'over';
    saveBest(G);
  }
}

function respawn(G) {
  const s = freshShip(G.W, G.H);
  // A spawn point clear of every well and rock.
  for (let tries = 0; tries < 40; tries++) {
    const x = G.W * (0.25 + Math.random() * 0.5);
    const y = G.H * (0.6 + Math.random() * 0.3);
    const wellClear = G.wells.every((w) => Math.hypot(x - w.x, y - w.y) > w.r + 170);
    const rockClear = G.debris.every((d) => Math.hypot(x - d.x, y - d.y) > d.r + 60);
    if (wellClear && rockClear) { s.x = x; s.y = y; break; }
  }
  s.invuln = CFG.RESPAWN_INVULN;
  s.alive = true;
  s.trail = [];
  G.ship = s;
  G.phase = 'playing';
}
