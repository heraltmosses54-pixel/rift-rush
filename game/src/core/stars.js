// Starfield background: a deep-space gradient, three soft nebula
// blobs, and twinkling stars — some of them four-point sparkles, some
// blue, some amber. Generated once per arena from a fixed seed.
import { makeRng, range, pick } from '../random.js';

export function buildStars(G) {
  const rng = makeRng(99);
  const stars = [];
  for (let i = 0; i < 150; i++) {
    stars.push({
      x: range(rng, 0, G.W), y: range(rng, 0, G.H),
      r: range(rng, 0.6, 2.1),
      tw: range(rng, 0.6, 2.4),
      ph: range(rng, 0, Math.PI * 2),
      tint: pick(rng, ['#ffffff', '#ffffff', '#cfe4ff', '#ffe6b8']),
      sparkle: rng() < 0.18,
    });
  }
  G.stars = stars;
  G.nebulae = [
    { x: G.W * 0.22, y: G.H * 0.28, r: G.W * 0.42, color: '90,60,180' },
    { x: G.W * 0.82, y: G.H * 0.68, r: G.W * 0.38, color: '30,120,160' },
    { x: G.W * 0.6, y: G.H * 0.12, r: G.W * 0.3, color: '160,50,110' },
  ];
}

export function drawStars(ctx, G) {
  // Deep-space gradient.
  const bg = ctx.createLinearGradient(0, 0, 0, G.H);
  bg.addColorStop(0, '#04081a');
  bg.addColorStop(0.55, '#0a1030');
  bg.addColorStop(1, '#150b31');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, G.W, G.H);
  // Nebula blobs, cover-fit (they stretch with the arena).
  for (const n of G.nebulae) {
    const g = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, n.r);
    g.addColorStop(0, `rgba(${n.color},0.20)`);
    g.addColorStop(1, `rgba(${n.color},0)`);
    ctx.fillStyle = g;
    ctx.fillRect(n.x - n.r, n.y - n.r, n.r * 2, n.r * 2);
  }
  // Stars.
  for (const s of G.stars) {
    const a = 0.45 + 0.55 * Math.abs(Math.sin(G.time * s.tw + s.ph));
    ctx.fillStyle = s.tint;
    ctx.globalAlpha = a;
    if (s.sparkle) {
      // Four-point sparkle.
      ctx.fillRect(s.x - s.r * 2.4, s.y - 0.7, s.r * 4.8, 1.4);
      ctx.fillRect(s.x - 0.7, s.y - s.r * 2.4, 1.4, s.r * 4.8);
    } else {
      ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill();
    }
  }
  ctx.globalAlpha = 1;
}
