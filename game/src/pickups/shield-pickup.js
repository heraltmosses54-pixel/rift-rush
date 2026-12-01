// Shield pickups: a green star that drifts in on a timer. Collect it
// and the skiff gains a bubble that absorbs one fatal hit — the only
// second chance the game sells.
import { CFG } from '../config.js';
import { pointIn } from '../random.js';

let nextId = 1;

export function makeShieldPickup(rng, G) {
  // A spot clear of wells: a shield that spawns inside a danger zone
  // would be a trap, not a pickup.
  for (let tries = 0; tries < 30; tries++) {
    const p = pointIn(rng, G.W, G.H, 90);
    const clear = G.wells.every((w) => Math.hypot(p.x - w.x, p.y - w.y) > w.r + 110);
    if (clear) return { id: nextId++, x: p.x, y: p.y, r: 16, life: CFG.PICKUP_LIFE, pulse: 0 };
  }
  const p = pointIn(rng, G.W, G.H, 90);
  return { id: nextId++, x: p.x, y: p.y, r: 16, life: CFG.PICKUP_LIFE, pulse: 0 };
}

export function updatePickups(G, dt) {
  // Spawn timer: first shield early, then one on a steady beat.
  G.pickupTimer -= dt;
  if (G.pickupTimer <= 0) {
    G.pickups.push(makeShieldPickup(G.rng, G));
    G.pickupTimer = CFG.PICKUP_EVERY;
  }
  const s = G.ship;
  for (const pk of [...G.pickups]) {
    pk.life -= dt;
    pk.pulse += dt * 4;
    if (pk.life <= 0) {
      G.pickups = G.pickups.filter((q) => q !== pk);
      continue;
    }
    if (s.alive && Math.hypot(s.x - pk.x, s.y - pk.y) < pk.r + 12) {
      s.shield = true;
      G.pickups = G.pickups.filter((q) => q !== pk);
      if (G.onShield) G.onShield(pk);
    }
  }
}
