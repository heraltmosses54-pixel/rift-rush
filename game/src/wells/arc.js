// The predicted slingshot arc: simulate the skiff forward from its
// current velocity under gravity alone, and draw the dotted path it
// will fly. Also reports the best multiplier along that path, so the
// player can read what the skim will earn before committing to it.
import { CFG } from '../config.js';
import { gravityAt } from './gravity.js';
import { multiplierForGap } from '../combo/multiplier.js';

export function predictArc(G) {
  const steps = Math.floor(CFG.ARC_SECONDS / CFG.ARC_STEP);
  const pts = [];
  let x = G.ship.x, y = G.ship.y;
  let vx = G.ship.vx, vy = G.ship.vy;
  let bestMult = 1, bestAt = null;
  for (let i = 0; i < steps; i++) {
    const g = gravityAt(G.wells, x, y);
    vx += g.x * CFG.ARC_STEP;
    vy += g.y * CFG.ARC_STEP;
    x += vx * CFG.ARC_STEP;
    y += vy * CFG.ARC_STEP;
    if (x < 0 || x > G.W || y < 0 || y > G.H) break;
    pts.push({ x, y });
    for (const w of G.wells) {
      const gap = Math.hypot(x - w.x, y - w.y) - w.r;
      const m = multiplierForGap(gap);
      if (m > bestMult) { bestMult = m; bestAt = { x, y }; }
    }
  }
  return { pts, bestMult, bestAt };
}

export function drawArc(ctx, G) {
  if (G.phase !== 'playing' || !G.ship.alive) return;
  const { pts, bestMult, bestAt } = predictArc(G);
  if (pts.length < 4) return;
  ctx.save();
  ctx.setLineDash([2, 9]);
  ctx.lineCap = 'round';
  for (let i = 1; i < pts.length; i++) {
    const t = i / pts.length;
    ctx.strokeStyle = `rgba(90,220,255,${0.85 - t * 0.55})`;
    ctx.lineWidth = 3 - t * 1.5;
    ctx.beginPath();
    ctx.moveTo(pts[i - 1].x, pts[i - 1].y);
    ctx.lineTo(pts[i].x, pts[i].y);
    ctx.stroke();
  }
  ctx.setLineDash([]);
  // The payoff label: what this skim is worth, at the closest approach.
  if (bestMult >= 2 && bestAt) {
    ctx.font = '700 22px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(5,10,25,0.9)';
    ctx.strokeText(`×${bestMult}`, bestAt.x, bestAt.y - 14);
    ctx.fillStyle = '#ffd34d';
    ctx.fillText(`×${bestMult}`, bestAt.x, bestAt.y - 14);
  }
  ctx.restore();
}
