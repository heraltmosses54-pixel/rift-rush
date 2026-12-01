// Title screen: the name, the one-line rule, the honest counts, and
// the controls. Counts are real numbers from the wave table — never
// invented.
import { countLines } from '../config.js';

export function drawTitle(ctx, G, isTouch) {
  const W = G.W, H = G.H;
  const cy = H / 720; // stretch positions on the tall phone arena
  ctx.save();
  // Dim the live field behind the title.
  ctx.fillStyle = 'rgba(4,8,24,0.55)';
  ctx.fillRect(0, 0, W, H);
  ctx.textAlign = 'center';
  // Name.
  ctx.font = `800 ${Math.round(72 * Math.min(cy, 1.15))}px system-ui, sans-serif`;
  ctx.lineWidth = 9; ctx.strokeStyle = 'rgba(4,8,20,0.9)';
  ctx.strokeText('RIFT RUSH', W / 2, 190 * cy);
  const grad = ctx.createLinearGradient(W / 2 - 220, 0, W / 2 + 220, 0);
  grad.addColorStop(0, '#5adfff');
  grad.addColorStop(0.5, '#e8fbff');
  grad.addColorStop(1, '#b06bff');
  ctx.fillStyle = grad;
  ctx.fillText('RIFT RUSH', W / 2, 190 * cy);
  // The one-line rule.
  ctx.font = '700 26px system-ui, sans-serif';
  ctx.lineWidth = 5;
  ctx.strokeText('Steer. Slingshot. Don\u2019t crash.', W / 2, 240 * cy);
  ctx.fillStyle = '#ffd34d';
  ctx.fillText('Steer. Slingshot. Don\u2019t crash.', W / 2, 240 * cy);
  // Honest counts.
  const counts = countLines(1);
  ctx.font = '700 21px system-ui, sans-serif';
  ctx.fillStyle = '#ffffff';
  ctx.lineWidth = 5;
  ctx.strokeText(counts.wave, W / 2, 300 * cy);
  ctx.fillText(counts.wave, W / 2, 300 * cy);
  ctx.strokeText(counts.max, W / 2, 330 * cy);
  ctx.fillText(counts.max, W / 2, 330 * cy);
  ctx.fillStyle = '#8fd8ff';
  ctx.strokeText('RISK ×1–×5 · NEAR-MISS COMBOS · SHIELD PICKUPS · 3 SKIFFS', W / 2, 360 * cy);
  ctx.fillText('RISK ×1–×5 · NEAR-MISS COMBOS · SHIELD PICKUPS · 3 SKIFFS', W / 2, 360 * cy);
  // Controls.
  ctx.font = '600 19px system-ui, sans-serif';
  ctx.fillStyle = '#c9d6ff';
  const controls = isTouch
    ? 'HOLD TO STEER TOWARD YOUR FINGER · TAP TO LAUNCH'
    : 'WASD / ARROWS THRUST · HOLD MOUSE TO STEER · P PAUSE · R RESTART · M MUTE';
  ctx.fillText(controls, W / 2, 420 * cy);
  // Launch prompt, pulsing with game time (frozen in screenshot mode).
  const pulse = 0.8 + Math.sin(G.time * 3.5) * 0.2;
  ctx.globalAlpha = pulse;
  ctx.font = '800 26px system-ui, sans-serif';
  ctx.fillStyle = '#ffffff';
  ctx.fillText(isTouch ? 'TAP TO LAUNCH' : 'PRESS SPACE TO LAUNCH', W / 2, 480 * cy);
  ctx.restore();
}
