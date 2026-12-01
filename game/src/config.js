// RIFT RUSH — tunables. Every number the game balances on lives here,
// so a balance pass touches one file and nothing else.
export const CFG = {
  // Logical arena. Landscape on desktop, tall on an upright phone.
  W: 960, H: 720,
  PW: 640, PH: 960,
  // Skiff.
  SHIP_R: 11,
  THRUST: 560,          // px/s^2 from keys or pointer steering
  MAX_SPEED: 370,       // soft cap; gravity can push past it briefly
  DRAG: 0.10,           // per-second velocity damping
  // Gravity wells. a = STRENGTH / (d^2 + SOFT^2), capped at MAX_PULL.
  WELL_STRENGTH: 2.6e6,
  WELL_SOFT: 42,
  WELL_MAX_PULL: 950,
  WELL_DANGER_PAD: 70,  // danger zone extends this far past the rim
  SWALLOW_FRAC: 0.8,    // closer than r * this and the well eats the skiff
  // Rings.
  RING_R: 34,
  RING_COLLECT: 26,     // pass within this of the centre to bank it
  RING_LIFE: 10,        // seconds before a ring collapses
  RING_POINTS: 100,
  // Scoring.
  NEAR_MISS_POINTS: 50, // per combo level, on escaping a danger zone
  WAVE_BONUS_BASE: 200,
  WAVE_BONUS_PER: 50,
  // Shield pickup.
  PICKUP_FIRST: 12,     // seconds into a run before the first shield
  PICKUP_EVERY: 16,
  PICKUP_LIFE: 10,
  // Lives and death.
  LIVES: 3,
  RESPAWN_INVULN: 2.5,
  DYING_TIME: 1.4,
  // Predicted slingshot arc.
  ARC_SECONDS: 1.6,
  ARC_STEP: 1 / 60,
};

// What a wave holds. Waves escalate in a readable way: each one adds
// wells, rings and debris, so wave 1 teaches and wave 4 crowds.
export function waveTable(wave) {
  return {
    wells: Math.min(wave, 5),
    rings: Math.min(2 + wave, 8),
    debris: Math.min(2 * (wave - 1), 12),
  };
}

// Honest counts for the title screen and the submission title.
export function countLines(wave) {
  const t = waveTable(wave);
  const max = { wells: 5, rings: 8, debris: 12 };
  return {
    wave: `WAVE ${wave}: ${t.wells} WELL${t.wells > 1 ? 'S' : ''} · ${t.rings} RINGS · ${t.debris} DEBRIS`,
    max: `UP TO ${max.wells} WELLS · ${max.rings} RINGS · ${max.debris} DEBRIS`,
  };
}
