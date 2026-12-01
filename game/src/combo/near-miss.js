// Near-miss combos: skim a well's danger zone and escape alive, and
// the combo climbs. Each escape pays 50 × the new combo level and
// shows a banner — the reward for flying close and living.
import { CFG } from '../config.js';
import { gapTo } from '../wells/well.js';

export function updateNearMiss(G, onEscape) {
  const s = G.ship;
  for (const w of G.wells) {
    const gap = gapTo(w, s.x, s.y);
    const inside = gap < CFG.WELL_DANGER_PAD;
    const wasInside = G.near.get(w.id) === true;
    if (inside && !wasInside) {
      G.near.set(w.id, true);
    } else if (!inside && wasInside) {
      // Escaped alive: only counts while the skiff is actually flying.
      if (s.alive && G.phase === 'playing') {
        G.combo += 1;
        G.stats.nearMisses++;
        const paid = CFG.NEAR_MISS_POINTS * G.combo;
        G.score += paid;
        onEscape(w, G.combo, paid);
      }
      G.near.set(w.id, false);
    }
  }
}
