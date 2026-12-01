// Screenshot staging: deterministic scenes for the four screenshots,
// driven by fixed seeds. The cover stages the skiff on a real
// slingshot line past a well, so the predicted arc visibly bends and
// the multiplier it earns reads on the arc itself.
import { makeRng } from './random.js';
import { buildWave } from './core/waves.js';
import { pushBanner } from './hud/banner.js';

// Aim the skiff so its straight-line path passes `want` px from the
// well's centre (gap ≈ want − r), then let gravity bend it closer.
// Exact construction: rotate the ship-to-well direction by
// asin(want / distance), so the perpendicular pass distance is `want`.
function aimPastWell(G, well, want) {
  const sx = Math.max(60, Math.min(G.W - 60, well.x - 280));
  const sy = Math.max(60, Math.min(G.H - 60, well.y + 170));
  const dx = well.x - sx, dy = well.y - sy;
  const L = Math.hypot(dx, dy);
  const phi = Math.atan2(dy, dx);
  const theta = Math.asin(Math.min(want / L, 0.9));
  const ang = phi + theta;
  const speed = 300;
  G.ship.x = sx; G.ship.y = sy;
  G.ship.vx = Math.cos(ang) * speed;
  G.ship.vy = Math.sin(ang) * speed;
  G.ship.angle = ang;
}

export function stageShot(G, name) {
  const seeds = { start: 7, play: 11, late: 23, over: 5 };
  G.seed = seeds[name] || 1;
  G.rng = makeRng(G.seed);
  G.time = 0.9;

  if (name === 'start') {
    buildWave(G, 1);
    G.phase = 'title';
    G.score = 0;
    G.lives = 3;
    return { steps: 0 };
  }
  if (name === 'play') {
    // Cover: mid-play wave 2, slingshot arc + ×4, near-miss combo.
    // Aim past the LOWEST well so the ship, arc and payoff label stay
    // clear of the centre banner.
    buildWave(G, 2);
    G.phase = 'playing';
    G.score = 1250;
    G.lives = 3;
    G.combo = 3;
    const well = G.wells.reduce((a, b) => (b.y > a.y ? b : a), G.wells[0]);
    aimPastWell(G, well, 78);
    pushBanner(G, 'NEAR MISS ×3', '+150', '#7dffd4', 999);
    return { steps: 40 };
  }
  if (name === 'late') {
    // Late wave: dense wells, combo banner, high score.
    buildWave(G, 4);
    G.phase = 'playing';
    G.score = 4800;
    G.lives = 2;
    G.combo = 5;
    const well = G.wells.length > 1 ? G.wells[1] : G.wells[0];
    aimPastWell(G, well, 82);
    pushBanner(G, 'NEAR MISS ×5', '+250', '#7dffd4', 999);
    return { steps: 45 };
  }
  if (name === 'over') {
    // Game over: final score, best, the death that ended the run.
    buildWave(G, 3);
    G.phase = 'over';
    G.score = 2350;
    G.best = 3100;
    G.lives = 0;
    G.wave = 3;
    G.death = { cause: 'SWALLOWED BY THE WELL', multLost: 4, score: 2350 };
    G.stats.ringsBanked = 11;
    return { steps: 0 };
  }
  return { steps: 0 };
}
