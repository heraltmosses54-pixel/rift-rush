// Ring field: how many rings a wave opens with. Banked rings leave the
// field; when the last one is banked the wave is cleared and the bonus
// pays. A collapsed ring reforms in place, so the field only shrinks
// by banking — never by waiting.
import { makeRing } from './ring.js';

export function buildRingField(G, count) {
  G.rings = [];
  for (let i = 0; i < count; i++) G.rings.push(makeRing(G.rng, G));
}
