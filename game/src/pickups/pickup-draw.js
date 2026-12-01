// Shield pickup drawing: a pulsing green ring with a bright star core,
// unmistakable at a glance and never confused with a ring gate.
export function drawPickup(ctx, pk) {
  const pulse = 1 + Math.sin(pk.pulse) * 0.12;
  ctx.save();
  ctx.translate(pk.x, pk.y);
  ctx.scale(pulse, pulse);
  ctx.strokeStyle = 'rgba(90,255,150,0.9)';
  ctx.lineWidth = 2.5;
  ctx.shadowColor = '#50ff96';
  ctx.shadowBlur = 12;
  ctx.beginPath(); ctx.arc(0, 0, 15, 0, Math.PI * 2); ctx.stroke();
  ctx.shadowBlur = 0;
  // Four-point star core.
  ctx.fillStyle = '#d8ffe6';
  ctx.beginPath();
  ctx.moveTo(0, -9); ctx.lineTo(2.5, -2.5); ctx.lineTo(9, 0); ctx.lineTo(2.5, 2.5);
  ctx.lineTo(0, 9); ctx.lineTo(-2.5, 2.5); ctx.lineTo(-9, 0); ctx.lineTo(-2.5, -2.5);
  ctx.closePath(); ctx.fill();
  ctx.restore();
}
