// Game-over screen: the final score, the best, the exact death that
// ended the run with the multiplier it cost — and instant restart.
export function drawGameOver(ctx, G) {
  const W = G.W, H = G.H;
  const cy = H / 720;
  ctx.save();
  ctx.fillStyle = 'rgba(4,8,24,0.72)';
  ctx.fillRect(0, 0, W, H);
  ctx.textAlign = 'center';
  ctx.font = `800 ${Math.round(58 * Math.min(cy, 1.15))}px system-ui, sans-serif`;
  ctx.lineWidth = 8; ctx.strokeStyle = 'rgba(4,8,20,0.9)';
  ctx.strokeText('GAME OVER', W / 2, 190 * cy);
  ctx.fillStyle = '#ff6b6b';
  ctx.fillText('GAME OVER', W / 2, 190 * cy);
  // The death that ended it, with the numbers.
  if (G.death) {
    ctx.font = '700 26px system-ui, sans-serif';
    ctx.lineWidth = 5;
    ctx.strokeText(G.death.cause, W / 2, 245 * cy);
    ctx.fillStyle = '#ffb84d';
    ctx.fillText(G.death.cause, W / 2, 245 * cy);
    ctx.font = '600 20px system-ui, sans-serif';
    ctx.fillStyle = '#ffffff';
    ctx.fillText(`MULTIPLIER ×${G.death.multLost} LOST · WAVE ${G.wave} · ${G.stats.ringsBanked} RINGS BANKED`, W / 2, 280 * cy);
  }
  // Final score, then best.
  ctx.font = '800 46px system-ui, sans-serif';
  ctx.lineWidth = 7;
  ctx.strokeText(`SCORE ${G.score}`, W / 2, 350 * cy);
  ctx.fillStyle = '#ffffff';
  ctx.fillText(`SCORE ${G.score}`, W / 2, 350 * cy);
  ctx.font = '700 24px system-ui, sans-serif';
  ctx.fillStyle = '#ffe9a8';
  ctx.fillText(`BEST ${G.best}`, W / 2, 392 * cy);
  // Restart prompt, pulsing with game time (frozen in screenshot mode).
  const pulse = 0.8 + Math.sin(G.time * 3.5) * 0.2;
  ctx.globalAlpha = pulse;
  ctx.font = '800 26px system-ui, sans-serif';
  ctx.fillStyle = '#ffffff';
  ctx.fillText('R = INSTANT RESTART', W / 2, 460 * cy);
  ctx.restore();
}
