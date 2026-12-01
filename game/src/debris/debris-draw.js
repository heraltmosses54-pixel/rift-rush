// Debris drawing: a jagged rock with a lighter facet and craters, so
// it reads as solid stone and not as a well or a ring.
export function drawDebris(ctx, d) {
  ctx.save();
  ctx.translate(d.x, d.y);
  ctx.rotate(d.rot);
  const g = Math.floor(110 * d.shade);
  // Jagged outline.
  ctx.fillStyle = `rgb(${g},${Math.floor(g * 0.92)},${Math.floor(g * 0.85)})`;
  ctx.beginPath();
  const spikes = 9;
  for (let i = 0; i <= spikes; i++) {
    const a = (i / spikes) * Math.PI * 2;
    const rr = d.r * (i % 2 === 0 ? 1 : 0.78);
    const px = Math.cos(a) * rr, py = Math.sin(a) * rr;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,0.45)'; ctx.lineWidth = 1.5; ctx.stroke();
  // Lighter facet on the lit side.
  ctx.fillStyle = 'rgba(255,255,255,0.22)';
  ctx.beginPath();
  ctx.moveTo(-d.r * 0.5, -d.r * 0.6);
  ctx.lineTo(d.r * 0.3, -d.r * 0.7);
  ctx.lineTo(d.r * 0.1, -d.r * 0.1);
  ctx.lineTo(-d.r * 0.7, -d.r * 0.1);
  ctx.closePath(); ctx.fill();
  // Craters.
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath(); ctx.arc(d.r * 0.3, d.r * 0.25, d.r * 0.22, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(-d.r * 0.25, d.r * 0.4, d.r * 0.16, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}
