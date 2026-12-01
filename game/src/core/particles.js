// Burst particles: rings banked, near-misses escaped, shields saved,
// skiffs lost. Each burst is a spray of star flares that fade fast.

export function burst(G, x, y, color, n = 26, speed = 260) {
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2;
    const v = speed * (0.3 + Math.random() * 0.7);
    G.particles.push({
      x, y,
      vx: Math.cos(a) * v, vy: Math.sin(a) * v,
      life: 0.5 + Math.random() * 0.5,
      maxLife: 1,
      color,
      size: 2 + Math.random() * 3,
    });
  }
}

export function updateParticles(G, dt) {
  for (const p of G.particles) {
    p.x += p.vx * dt; p.y += p.vy * dt;
    p.vx *= Math.exp(-2 * dt); p.vy *= Math.exp(-2 * dt);
    p.life -= dt;
  }
  G.particles = G.particles.filter((p) => p.life > 0);
}

export function drawParticles(ctx, G) {
  for (const p of G.particles) {
    const a = Math.max(p.life / p.maxLife, 0);
    ctx.save();
    ctx.globalAlpha = a;
    ctx.fillStyle = p.color;
    // Star flare: a plus with a bright core.
    const s = p.size * 2.2;
    ctx.fillRect(p.x - s, p.y - 0.8, s * 2, 1.6);
    ctx.fillRect(p.x - 0.8, p.y - s, 1.6, s * 2);
    ctx.beginPath(); ctx.arc(p.x, p.y, p.size * 0.6, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
}
