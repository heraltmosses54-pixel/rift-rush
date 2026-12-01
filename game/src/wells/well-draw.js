// Well drawing: a deep-purple core, a bright photon rim, a tilted
// glowing accretion disc with spiral arms, and a violet halo — plus a
// faint dotted danger ring so the risk zone reads at a glance.
import { CFG } from '../config.js';

export function drawWell(ctx, w, time) {
  ctx.save();
  ctx.translate(w.x, w.y);
  // Violet halo.
  const halo = ctx.createRadialGradient(0, 0, w.r * 0.5, 0, 0, w.r * 2.6);
  halo.addColorStop(0, 'rgba(150,80,255,0.28)');
  halo.addColorStop(1, 'rgba(150,80,255,0)');
  ctx.fillStyle = halo;
  ctx.beginPath(); ctx.arc(0, 0, w.r * 2.6, 0, Math.PI * 2); ctx.fill();
  // Danger ring: the line the multiplier starts paying inside of.
  ctx.setLineDash([3, 10]);
  ctx.strokeStyle = 'rgba(255,90,90,0.4)';
  ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.arc(0, 0, w.r + CFG.WELL_DANGER_PAD, 0, Math.PI * 2); ctx.stroke();
  ctx.setLineDash([]);
  // Accretion disc: tilted glowing ellipse + two spiral arms.
  ctx.save();
  ctx.rotate(-0.5);
  ctx.scale(1, 0.34);
  const disc = ctx.createRadialGradient(0, 0, w.r * 0.7, 0, 0, w.r * 2.1);
  disc.addColorStop(0, 'rgba(255,170,80,0.85)');
  disc.addColorStop(0.55, 'rgba(255,110,60,0.4)');
  disc.addColorStop(1, 'rgba(255,110,60,0)');
  ctx.fillStyle = disc;
  ctx.beginPath(); ctx.arc(0, 0, w.r * 2.1, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  for (let arm = 0; arm < 2; arm++) {
    ctx.strokeStyle = 'rgba(255,190,120,0.55)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let a = 0; a <= Math.PI * 1.4; a += 0.25) {
      const rr = w.r * 0.9 + a * w.r * 0.55;
      const ang = a + arm * Math.PI + w.pulse * 0.4;
      const px = Math.cos(ang) * rr, py = Math.sin(ang) * rr * 0.42 - rr * 0.12;
      if (a === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.stroke();
  }
  // Core: deep purple gradient with a bright photon rim.
  const core = ctx.createRadialGradient(0, 0, 1, 0, 0, w.r);
  core.addColorStop(0, '#05020a');
  core.addColorStop(0.75, '#1a0b33');
  core.addColorStop(1, '#3d1a6e');
  ctx.fillStyle = core;
  ctx.beginPath(); ctx.arc(0, 0, w.r, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#c9a6ff'; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.arc(0, 0, w.r, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.arc(0, 0, w.r - 3, 0, Math.PI * 2); ctx.stroke();
  ctx.restore();
}
