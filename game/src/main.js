// RIFT RUSH — boot. Small by design: it wires the modules together
// and starts the loop. The game itself lives in the domain folders.
import { newGame } from './state.js';
import { startLoop } from './loop.js';
import { createKeyboard } from './input/keyboard.js';
import { createPointer } from './input/pointer.js';
import { createMusic } from './audio/chiptune.js';
import { createSfx } from './audio/sfx.js';
import { updateGame, startRun } from './core/update.js';
import { drawGame } from './core/draw.js';
import { buildStars } from './core/stars.js';
import { buildWave } from './core/waves.js';
import { pushBanner } from './hud/banner.js';
import { stageShot } from './shots.js';

const params = new URLSearchParams(location.search);
const shot = params.get('shot');

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

// Tall arena on an upright touchscreen phone, wide arena otherwise.
const portrait = ('ontouchstart' in window || navigator.maxTouchPoints > 0)
  && window.innerHeight > window.innerWidth;
const G = newGame(portrait);
canvas.width = G.W;
canvas.height = G.H;

function fitCanvas() {
  const s = Math.min(window.innerWidth / G.W, window.innerHeight / G.H);
  canvas.style.width = `${Math.floor(G.W * s)}px`;
  canvas.style.height = `${Math.floor(G.H * s)}px`;
}
window.addEventListener('resize', fitCanvas);
fitCanvas();

buildStars(G);

const kb = createKeyboard();
const ptr = createPointer(canvas, () => ({ W: G.W, H: G.H }));
const music = createMusic();
const sfx = createSfx(music);
G.ctl = { kb, ptr, music, sfx };
G.onShield = () => {
  sfx.pickup();
  pushBanner(G, 'SHIELD UP', 'ONE FATAL HIT ABSORBED', '#5aff96');
};
G.onShieldSave = () => {
  sfx.shieldSave();
  pushBanner(G, 'SHIELD ABSORBED THE HIT', '', '#5aff96');
};
G.onDeath = () => { sfx.death(); };

// Title backdrop: a live wave-1 field behind the title screen.
buildWave(G, 1);
G.phase = 'title';

if (shot) {
  // Screenshot mode: stage a deterministic scene, run a fixed number
  // of steps so the frame is mid-flight, then freeze the render.
  const staged = stageShot(G, shot);
  for (let i = 0; i < staged.steps; i++) updateGame(G, 1 / 60);
  G.frozen = true;
}

startLoop(G, updateGame, (g) => drawGame(ctx, g), () => {
  kb.clearEdges();
  ptr.tapped = false;
});

// Debug handle for playtesting (not part of the game).
window.__riftRush = { G, startRun: () => startRun(G) };
