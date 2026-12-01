// Risk multiplier: the closer the skiff flies to a well's rim, the
// more every ring pays — up to ×5. Five honest tiers, one rule.
import { CFG } from '../config.js';

// gap = distance past the well's rim. Negative means inside the rim.
export function multiplierForGap(gap) {
  if (gap < 25) return 5;
  if (gap < 55) return 4;
  if (gap < 90) return 3;
  if (gap < 130) return 2;
  return 1;
}

// Recompute the live multiplier from the nearest well each step.
// The multiplier never drops while the ship is committed inside a
// danger zone — it only settles once the ship is clear of all wells.
export function updateMultiplier(G) {
  if (G.wells.length === 0) { G.mult = 1; return; }
  let best = 1;
  for (const w of G.wells) {
    const gap = Math.hypot(G.ship.x - w.x, G.ship.y - w.y) - w.r;
    const m = multiplierForGap(gap);
    if (m > best) best = m;
  }
  G.mult = best;
}

// Colour for a multiplier tier: calm cyan at ×1, hot amber at ×5.
export function multColor(mult) {
  if (mult >= 5) return '#ff5d5d';
  if (mult >= 4) return '#ffd34d';
  if (mult >= 3) return '#ffb84d';
  if (mult >= 2) return '#9dff6e';
  return '#8fd8ff';
}
