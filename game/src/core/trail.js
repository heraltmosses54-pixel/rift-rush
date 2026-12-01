// The skiff's trail: a fading cyan ribbon through its last second
// of flight. It makes the slingshot curve readable after the fact.
export function drawTrail(ctx, G) {
  const t = G.ship.trail;
  if (t.length < 2 || !G.ship.alive) return;
  ctx.save();
  ctx.lineCap = 'round';
  for (let i = 1; i < t.length; i++) {
    const f = i / t.length;
    ctx.strokeStyle = `rgba(90,220,255,${f * 0.5})`;
    ctx.lineWidth = 0.5 + f * 3;
    ctx.beginPath();
    ctx.moveTo(t[i - 1].x, t[i - 1].y);
    ctx.lineTo(t[i].x, t[i].y);
    ctx.stroke();
  }
  ctx.restore();
}
