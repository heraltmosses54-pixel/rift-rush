// Skiff physics: thrust, gravity, drag, speed cap, soft wall bounce.
// Called once per fixed step while the phase is playing.
import { CFG } from '../config.js';
import { gravityAt } from '../wells/gravity.js';

export function updateShip(G, dt, accel) {
  const s = G.ship;
  // Gravity from every well adds to the pilot's thrust.
  const g = gravityAt(G.wells, s.x, s.y);
  let ax = accel.x * CFG.THRUST + g.x;
  let ay = accel.y * CFG.THRUST + g.y;
  s.vx += ax * dt;
  s.vy += ay * dt;
  // Light damping, then a soft speed cap gravity may briefly exceed.
  const damp = Math.exp(-CFG.DRAG * dt);
  s.vx *= damp; s.vy *= damp;
  const speed = Math.hypot(s.vx, s.vy);
  if (speed > CFG.MAX_SPEED * 1.6) {
    s.vx *= CFG.MAX_SPEED * 1.6 / speed;
    s.vy *= CFG.MAX_SPEED * 1.6 / speed;
  }
  s.x += s.vx * dt;
  s.y += s.vy * dt;
  // Face the velocity; hold the last heading when drifting slowly.
  if (speed > 24) s.angle = Math.atan2(s.vy, s.vx);
  // Soft walls: bounce with a little energy lost, never a death.
  if (s.x < CFG.SHIP_R) { s.x = CFG.SHIP_R; s.vx = Math.abs(s.vx) * 0.55; }
  if (s.x > G.W - CFG.SHIP_R) { s.x = G.W - CFG.SHIP_R; s.vx = -Math.abs(s.vx) * 0.55; }
  if (s.y < CFG.SHIP_R) { s.y = CFG.SHIP_R; s.vy = Math.abs(s.vy) * 0.55; }
  if (s.y > G.H - CFG.SHIP_R) { s.y = G.H - CFG.SHIP_R; s.vy = -Math.abs(s.vy) * 0.55; }
  if (s.invuln > 0) s.invuln -= dt;
  // Trail ribbon: keep the last second of positions.
  s.trail.push({ x: s.x, y: s.y });
  if (s.trail.length > 42) s.trail.shift();
}
