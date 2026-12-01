// The whole game state in one object. Every module reads or writes
// fields of G; none of them owns a second copy of it.
import { CFG } from './config.js';
import { makeRng } from './random.js';

export function newGame(portrait) {
  const W = portrait ? CFG.PW : CFG.W;
  const H = portrait ? CFG.PH : CFG.H;
  const G = {
    portrait, W, H,
    phase: 'title', // title | playing | paused | dying | over
    time: 0,
    score: 0,
    best: 0,
    lives: CFG.LIVES,
    wave: 1,
    combo: 0,
    mult: 1,
    seed: 1,
    rng: makeRng(1),
    ship: freshShip(W, H),
    wells: [],
    rings: [],
    debris: [],
    pickups: [],
    particles: [],
    banners: [],
    death: null, // { cause, multLost, score }
    dyingTimer: 0,
    waveClearTimer: 0,
    pickupTimer: CFG.PICKUP_FIRST,
    shake: 0,
    near: new Map(), // well id -> true while the ship is inside its danger zone
    stats: { ringsBanked: 0, nearMisses: 0, wavesCleared: 0, shieldsUsed: 0 },
    frozen: false, // screenshot mode: render once, never advance
    muted: false,
    musicOn: false,
    flash: 0, // red death-flash strength 0..1
  };
  try {
    G.best = Number(localStorage.getItem('rift-rush-best') || 0) || 0;
  } catch { G.best = 0; }
  return G;
}

export function freshShip(W, H) {
  return {
    x: W / 2, y: H * 0.72,
    vx: 0, vy: 0,
    angle: -Math.PI / 2,
    shield: false,
    invuln: 0,
    alive: true,
    trail: [],
  };
}

export function saveBest(G) {
  if (G.score > G.best) {
    G.best = G.score;
    try { localStorage.setItem('rift-rush-best', String(G.best)); } catch { /* private mode */ }
  }
}
