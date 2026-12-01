// Gravity wells: where they are, how strong they are, and the one rule
// that makes the game — the closer you fly, the harder they pull.
import { CFG } from '../config.js';
import { range } from '../random.js';

let nextId = 1;

export function makeWell(rng, W, H, margin) {
  return {
    id: nextId++,
    x: range(rng, margin, W - margin),
    y: range(rng, margin, H - margin),
    r: range(rng, 30, 44),
    strength: CFG.WELL_STRENGTH * range(rng, 0.9, 1.15),
    pulse: range(rng, 0, Math.PI * 2),
    spin: range(rng, 0.2, 0.6) * (rng() < 0.5 ? -1 : 1),
  };
}

export function updateWells(G, dt) {
  for (const w of G.wells) w.pulse += dt * w.spin * 2;
}

// Distance from a point to the nearest well, and that well.
export function nearestWell(wells, x, y) {
  let best = null, bestD = Infinity;
  for (const w of wells) {
    const d = Math.hypot(x - w.x, y - w.y);
    if (d < bestD) { bestD = d; best = w; }
  }
  return { well: best, dist: bestD };
}

// Gap between a point and a well's rim (negative = inside the rim).
export function gapTo(well, x, y) {
  return Math.hypot(x - well.x, y - well.y) - well.r;
}
