// Draw order: space, wells, rings, pickups, debris, trail, arc, skiff,
// particles — then HUD, banners, the death cause, and the screens.
// The play field is always the hero; no panel ever covers it.
import { drawStars } from './stars.js';
import { drawWell } from '../wells/well-draw.js';
import { drawRing } from '../rings/ring-draw.js';
import { drawPickup } from '../pickups/pickup-draw.js';
import { drawDebris } from '../debris/debris-draw.js';
import { drawTrail } from './trail.js';
import { drawArc } from '../wells/arc.js';
import { drawShip } from '../ship/ship-draw.js';
import { drawParticles } from './particles.js';
import { drawHud } from '../hud/score-hud.js';
import { drawBanners } from '../hud/banner.js';
import { drawTitle } from '../screens/title-screen.js';
import { drawPaused } from '../screens/pause-screen.js';
import { drawGameOver } from '../screens/game-over-screen.js';

export function drawGame(ctx, G) {
  ctx.save();
  if (G.shake > 0) {
    ctx.translate((Math.random() - 0.5) * G.shake, (Math.random() - 0.5) * G.shake);
  }
  drawStars(ctx, G);
  for (const w of G.wells) drawWell(ctx, w, G.time);
  for (const r of G.rings) drawRing(ctx, r, G.time);
  for (const p of G.pickups) drawPickup(ctx, p);
  for (const d of G.debris) drawDebris(ctx, d);
  drawTrail(ctx, G);
  drawArc(ctx, G);
  drawShip(ctx, G);
  drawParticles(ctx, G);
  ctx.restore();

  if (G.phase === 'playing' || G.phase === 'dying' || G.phase === 'paused') {
    drawHud(ctx, G);
  }
  drawBanners(ctx, G);

  // The death beat: cause in big type, with the multiplier it cost.
  if (G.phase === 'dying' && G.death) {
    ctx.save();
    ctx.textAlign = 'center';
    ctx.font = '800 42px system-ui, sans-serif';
    ctx.lineWidth = 8; ctx.strokeStyle = 'rgba(4,8,20,0.9)';
    ctx.strokeText(G.death.cause, G.W / 2, G.H * 0.42);
    ctx.fillStyle = '#ff6b6b';
    ctx.fillText(G.death.cause, G.W / 2, G.H * 0.42);
    ctx.font = '700 22px system-ui, sans-serif';
    ctx.lineWidth = 5;
    ctx.strokeText(`MULTIPLIER ×${G.death.multLost} LOST`, G.W / 2, G.H * 0.42 + 36);
    ctx.fillStyle = '#ffffff';
    ctx.fillText(`MULTIPLIER ×${G.death.multLost} LOST`, G.W / 2, G.H * 0.42 + 36);
    ctx.restore();
  }
  // Red death flash.
  if (G.flash > 0) {
    const v = ctx.createRadialGradient(G.W / 2, G.H / 2, G.H * 0.2, G.W / 2, G.H / 2, G.H * 0.75);
    v.addColorStop(0, 'rgba(255,40,40,0)');
    v.addColorStop(1, `rgba(255,40,40,${G.flash * 0.45})`);
    ctx.fillStyle = v;
    ctx.fillRect(0, 0, G.W, G.H);
  }

  if (G.phase === 'title') drawTitle(ctx, G, G.ctl.ptr.isTouch);
  if (G.phase === 'paused') drawPaused(ctx, G);
  if (G.phase === 'over') drawGameOver(ctx, G);
}
