// Keyboard input. Holds are read every frame (same-frame thrust);
// presses are edges, consumed once per frame by the game.
export function createKeyboard() {
  const held = new Set();
  const edges = new Set();
  const kb = {
    held, edges,
    down(code) { return held.has(code); },
    pressed(code) { return edges.has(code); },
    clearEdges() { edges.clear(); },
    // Thrust vector from WASD / arrows, normalised. Zero when idle.
    thrustVector() {
      let x = 0, y = 0;
      if (held.has('KeyA') || held.has('ArrowLeft')) x -= 1;
      if (held.has('KeyD') || held.has('ArrowRight')) x += 1;
      if (held.has('KeyW') || held.has('ArrowUp')) y -= 1;
      if (held.has('KeyS') || held.has('ArrowDown')) y += 1;
      if (x !== 0 && y !== 0) { x *= Math.SQRT1_2; y *= Math.SQRT1_2; }
      return { x, y };
    },
    hasThrust() {
      return held.has('KeyW') || held.has('KeyA') || held.has('KeyS') || held.has('KeyD')
        || held.has('ArrowUp') || held.has('ArrowDown') || held.has('ArrowLeft') || held.has('ArrowRight');
    },
  };
  window.addEventListener('keydown', (e) => {
    if (e.code === 'Space' || e.code.startsWith('Arrow')) e.preventDefault();
    if (!e.repeat) edges.add(e.code);
    held.add(e.code);
  });
  window.addEventListener('keyup', (e) => held.delete(e.code));
  window.addEventListener('blur', () => { held.clear(); edges.clear(); });
  return kb;
}
