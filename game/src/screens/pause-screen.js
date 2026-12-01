// Pause overlay: the game frozen mid-flight, with the resume key.
export function drawPaused(ctx, G) {
  ctx.save();
  ctx.fillStyle = 'rgba(4,8,24,0.6)';
  ctx.fillRect(0, 0, G.W, G.H);
  ctx.textAlign = 'center';
  ctx.font = '800 54px system-ui, sans-serif';
  ctx.lineWidth = 8; ctx.strokeStyle = 'rgba(4,8,20,0.9)';
  ctx.strokeText('PAUSED', G.W / 2, G.H / 2 - 10);
  ctx.fillStyle = '#ffffff';
  ctx.fillText('PAUSED', G.W / 2, G.H / 2 - 10);
  ctx.font = '700 22px system-ui, sans-serif';
  ctx.fillStyle = '#c9d6ff';
  ctx.fillText('P TO RESUME · R TO RESTART', G.W / 2, G.H / 2 + 34);
  ctx.restore();
}
