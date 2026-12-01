// Rings: gates to fly through before they collapse. Banking one pays
// 100 × the risk multiplier; letting one collapse costs the combo and
// the ring reforms somewhere else.
import { CFG } from '../config.js';
import { pointIn } from '../random.js';

let nextId = 1;

export function makeRing(rng, G) {
  const ring = {
    id: nextId++,
    x: 0, y: 0,
    r: CFG.RING_R,
    life: CFG.RING_LIFE,
    maxLife: CFG.RING_LIFE,
    spark: rng() * Math.PI * 2,
  };
  placeRing(rng, G, ring);
  return ring;
}

// A spot clear of wells and other rings, so no ring is a suicide run.
export function placeRing(rng, G, ring) {
  for (let tries = 0; tries < 40; tries++) {
    const p = pointIn(rng, G.W, G.H, 90);
    let ok = true;
    for (const w of G.wells) {
      if (Math.hypot(p.x - w.x, p.y - w.y) < w.r + 110) { ok = false; break; }
    }
    if (ok) {
      for (const o of G.rings) {
        if (o !== ring && Math.hypot(p.x - o.x, p.y - o.y) < 130) { ok = false; break; }
      }
    }
    if (ok) { ring.x = p.x; ring.y = p.y; ring.life = ring.maxLife; return; }
  }
  ring.x = G.W / 2; ring.y = 90; ring.life = ring.maxLife;
}

export function updateRings(G, dt, onCollapse, onBank) {
  const s = G.ship;
  for (const ring of [...G.rings]) {
    ring.life -= dt;
    ring.spark += dt * 3;
    if (ring.life <= 0) {
      // Collapsed: combo lost, ring reforms elsewhere.
      G.combo = 0;
      placeRing(G.rng, G, ring);
      onCollapse(ring);
      continue;
    }
    if (s.alive && Math.hypot(s.x - ring.x, s.y - ring.y) < CFG.RING_COLLECT) {
      const paid = CFG.RING_POINTS * G.mult;
      G.score += paid;
      G.stats.ringsBanked++;
      G.rings = G.rings.filter((r) => r !== ring);
      onBank(ring, paid);
    }
  }
}
