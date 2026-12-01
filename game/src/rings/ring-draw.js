// Ring drawing: a glowing band, 12 dial ticks, rim sparkles, and a
// collapse timer that reads as the ring shrinking — the last seconds
// of a ring's life are visible, never a surprise.
import { CFG } from '../config.js';

export function drawRing(ctx, ring, time) {
  const frac = Math.max(ring.life / ring.maxLife, 0);
  // The ring shrinks as its life runs out.
  const r = ring.r * (0.55 + 0.45 * frac);
  const urgent = frac < 0.3;
  ctx.save();
  ctx.translate(ring.x, ring.y);
  // Glow band.
  ctx.strokeStyle = urgent ? 'rgba(255,90,90,0.9)' : 'rgba(80,255,200,0.85)';
  ctx.lineWidth = 5;
  ctx.shadowColor = urgent ? '#ff5050' : '#40ffc8';
  ctx.shadowBlur = 14;
  ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.stroke();
  ctx.shadowBlur = 0;
  // Inner thin band.
  ctx.strokeStyle = 'rgba(255,255,255,0.75)';
  ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.arc(0, 0, r - 6, 0, Math.PI * 2); ctx.stroke();
  // 12 dial ticks around the rim.
  ctx.strokeStyle = 'rgba(255,255,255,0.85)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const x1 = Math.cos(a) * (r - 3), y1 = Math.sin(a) * (r - 3);
    const x2 = Math.cos(a) * (r + 3), y2 = Math.sin(a) * (r + 3);
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
  }
  // Rim sparkles orbiting the ring.
  for (let i = 0; i < 3; i++) {
    const a = ring.spark + (i * Math.PI * 2) / 3;
    const sx = Math.cos(a) * r, sy = Math.sin(a) * r;
    ctx.fillStyle = '#eafff6';
    ctx.beginPath(); ctx.arc(sx, sy, 2.2, 0, Math.PI * 2); ctx.fill();
  }
  // Collapse countdown, small and centred.
  if (frac < 0.5) {
    ctx.font = '700 15px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = urgent ? '#ff8080' : '#c8fff0';
    ctx.fillText(Math.ceil(ring.life).toString(), 0, 5);
  }
  ctx.restore();
}
