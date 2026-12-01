// Skiff drawing: a dart-shaped skiff with a cyan glow halo and a
// three-layer engine flame that stretches with thrust.
import { CFG } from '../config.js';

export function drawShip(ctx, G) {
  const s = G.ship;
  if (!s.alive) return;
  // Blink while invulnerable after a respawn or a shield save.
  if (s.invuln > 0 && Math.floor(s.invuln * 12) % 2 === 0) return;
  ctx.save();
  ctx.translate(s.x, s.y);
  // Cyan glow halo.
  const halo = ctx.createRadialGradient(0, 0, 2, 0, 0, 34);
  halo.addColorStop(0, 'rgba(64,224,255,0.35)');
  halo.addColorStop(1, 'rgba(64,224,255,0)');
  ctx.fillStyle = halo;
  ctx.beginPath(); ctx.arc(0, 0, 34, 0, Math.PI * 2); ctx.fill();
  ctx.rotate(s.angle);
  // Engine flame: white core, amber middle, orange outer.
  const speed = Math.hypot(s.vx, s.vy);
  const flame = 10 + Math.min(speed / CFG.MAX_SPEED, 1) * 16;
  ctx.fillStyle = 'rgba(255,120,40,0.85)';
  ctx.beginPath(); ctx.moveTo(-10, -6); ctx.lineTo(-10 - flame, 0); ctx.lineTo(-10, 6); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(255,190,80,0.9)';
  ctx.beginPath(); ctx.moveTo(-10, -4); ctx.lineTo(-10 - flame * 0.66, 0); ctx.lineTo(-10, 4); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#fff6d8';
  ctx.beginPath(); ctx.moveTo(-10, -2); ctx.lineTo(-10 - flame * 0.33, 0); ctx.lineTo(-10, 2); ctx.closePath(); ctx.fill();
  // Hull: dart with swept wings, pale cyan with a bright spine.
  ctx.fillStyle = '#bfefff';
  ctx.beginPath();
  ctx.moveTo(16, 0); ctx.lineTo(-10, -9); ctx.lineTo(-5, 0); ctx.lineTo(-10, 9);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#2fb7e8'; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(16, 0); ctx.lineTo(-5, 0); ctx.stroke();
  // Cockpit dot.
  ctx.fillStyle = '#0b2a3d';
  ctx.beginPath(); ctx.arc(5, 0, 3, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  // Shield bubble: double ring with a highlight arc.
  if (s.shield) {
    ctx.save();
    ctx.strokeStyle = 'rgba(90,255,150,0.9)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(s.x, s.y, 24, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = 'rgba(90,255,150,0.35)'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(s.x, s.y, 28, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = 'rgba(220,255,235,0.9)'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(s.x, s.y, 24, -2.4, -1.2); ctx.stroke();
    ctx.restore();
  }
}
