// Real inverse-square gravity: a = strength / (d^2 + soft^2), softened
// so it never explodes at the centre, capped so it never overwhelms.
// The same function drives the ship and the predicted arc, so the arc
// the player sees is the arc the ship will fly.
import { CFG } from '../config.js';

export function gravityAt(wells, x, y) {
  let ax = 0, ay = 0;
  for (const w of wells) {
    const dx = w.x - x, dy = w.y - y;
    const d2 = dx * dx + dy * dy + CFG.WELL_SOFT * CFG.WELL_SOFT;
    let a = w.strength / d2;
    if (a > CFG.WELL_MAX_PULL) a = CFG.WELL_MAX_PULL;
    const d = Math.sqrt(d2);
    ax += a * dx / d;
    ay += a * dy / d;
  }
  return { x: ax, y: ay };
}
