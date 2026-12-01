// HUD: score big at the top centre, lives as skiff icons in the top
// left, wave number top right, risk multiplier and combo beneath the
// score. Four elements, all legible when the screenshot is shrunk to
// contact-sheet size. The play field stays the hero — no panels.
import { multColor } from '../combo/multiplier.js';
import { CFG } from '../config.js';

export function drawHud(ctx, G) {
  const W = G.W;
  ctx.save();
  ctx.textAlign = 'center';
  // Score, top centre, big.
  ctx.font = '700 36px system-ui, sans-serif';
  ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(4,8,20,0.85)';
  ctx.strokeText(String(G.score), W / 2, 44);
  ctx.fillStyle = '#ffffff';
  ctx.fillText(String(G.score), W / 2, 44);
  // Risk multiplier + combo beneath the score.
  if (G.mult >= 2) {
    ctx.font = '700 22px system-ui, sans-serif';
    ctx.strokeText(`RISK ×${G.mult}`, W / 2, 72);
    ctx.fillStyle = multColor(G.mult);
    ctx.fillText(`RISK ×${G.mult}`, W / 2, 72);
  }
  if (G.combo >= 2) {
    ctx.font = '700 18px system-ui, sans-serif';
    ctx.strokeText(`COMBO ×${G.combo}`, W / 2, 96);
    ctx.fillStyle = '#7dffd4';
    ctx.fillText(`COMBO ×${G.combo}`, W / 2, 96);
  }
  // Lives, top left: one small skiff per life left.
  ctx.textAlign = 'left';
  for (let i = 0; i < G.lives; i++) {
    drawLifeSkiff(ctx, 26 + i * 30, 30);
  }
  if (G.ship.shield) {
    ctx.font = '700 15px system-ui, sans-serif';
    ctx.fillStyle = '#5aff96';
    ctx.fillText('SHIELD', 22, 58);
  }
  // Wave number, top right.
  ctx.textAlign = 'right';
  ctx.font = '700 24px system-ui, sans-serif';
  ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(4,8,20,0.85)';
  ctx.strokeText(`WAVE ${G.wave}`, W - 22, 40);
  ctx.fillStyle = '#ffe9a8';
  ctx.fillText(`WAVE ${G.wave}`, W - 22, 40);
  ctx.restore();
}

function drawLifeSkiff(ctx, x, y) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(-Math.PI / 2);
  ctx.fillStyle = '#bfefff';
  ctx.beginPath();
  ctx.moveTo(11, 0); ctx.lineTo(-7, -6); ctx.lineTo(-3, 0); ctx.lineTo(-7, 6);
  ctx.closePath(); ctx.fill();
  ctx.restore();
}
