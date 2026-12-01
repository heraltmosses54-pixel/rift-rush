// Debris: slow-drifting rocks. They are the second way to die —
// "SHATTERED BY DEBRIS" — and they force the player off the easy
// lines between rings.
import { range } from '../random.js';

let nextId = 1;

export function makeDebris(rng, G) {
  const a = range(rng, 0, Math.PI * 2);
  const speed = range(rng, 12, 42);
  return {
    id: nextId++,
    x: range(rng, 60, G.W - 60),
    y: range(rng, 60, G.H - 60),
    r: range(rng, 12, 22),
    vx: Math.cos(a) * speed,
    vy: Math.sin(a) * speed,
    rot: range(rng, 0, Math.PI * 2),
    spin: range(rng, -0.8, 0.8),
    shade: range(rng, 0.7, 1),
  };
}

export function updateDebris(G, dt) {
  for (const d of G.debris) {
    d.x += d.vx * dt;
    d.y += d.vy * dt;
    d.rot += d.spin * dt;
    if (d.x < d.r) { d.x = d.r; d.vx = Math.abs(d.vx); }
    if (d.x > G.W - d.r) { d.x = G.W - d.r; d.vx = -Math.abs(d.vx); }
    if (d.y < d.r) { d.y = d.r; d.vy = Math.abs(d.vy); }
    if (d.y > G.H - d.r) { d.y = G.H - d.r; d.vy = -Math.abs(d.vy); }
  }
}

// True when the skiff touches a rock (generous to the player: the
// rock's radius counts at 85%).
export function debrisHit(G) {
  const s = G.ship;
  for (const d of G.debris) {
    if (Math.hypot(s.x - d.x, s.y - d.y) < d.r * 0.85 + 9) return d;
  }
  return null;
}
