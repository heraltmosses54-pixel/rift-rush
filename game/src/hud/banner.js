// Centre banners: wave clears, near-miss escapes, shield saves. One
// message at a time, big, with the numbers in it — the feedback the
// player reads mid-flight without stopping to look.
export function pushBanner(G, text, sub, color, dur = 1.6) {
  G.banners.push({ text, sub: sub || '', color: color || '#ffffff', t: 0, dur });
  if (G.banners.length > 3) G.banners.shift();
}

export function updateBanners(G, dt) {
  for (const b of G.banners) b.t += dt;
  G.banners = G.banners.filter((b) => b.t < b.dur);
}

export function drawBanners(ctx, G) {
  if (G.banners.length === 0) return;
  const b = G.banners[G.banners.length - 1];
  const a = b.t < 0.15 ? b.t / 0.15 : (b.t > b.dur - 0.4 ? (b.dur - b.t) / 0.4 : 1);
  ctx.save();
  ctx.globalAlpha = Math.max(a, 0);
  ctx.textAlign = 'center';
  const y = G.H * 0.3;
  ctx.font = '800 40px system-ui, sans-serif';
  ctx.lineWidth = 7; ctx.strokeStyle = 'rgba(4,8,20,0.9)';
  ctx.strokeText(b.text, G.W / 2, y);
  ctx.fillStyle = b.color;
  ctx.fillText(b.text, G.W / 2, y);
  if (b.sub) {
    ctx.font = '700 22px system-ui, sans-serif';
    ctx.lineWidth = 5;
    ctx.strokeText(b.sub, G.W / 2, y + 34);
    ctx.fillStyle = '#ffffff';
    ctx.fillText(b.sub, G.W / 2, y + 34);
  }
  ctx.restore();
}
