// Fixed 60 Hz loop. Gameplay advances in exact 1/60 s steps so the
// slingshot arc prediction and the live simulation always agree.
// onFrameEnd runs once per animation frame, after all steps — the
// place to clear per-frame input edges.
export function startLoop(G, update, draw, onFrameEnd) {
  const STEP = 1 / 60;
  let last = performance.now();
  let acc = 0;
  function frame(now) {
    requestAnimationFrame(frame);
    let dt = (now - last) / 1000;
    last = now;
    if (dt > 0.25) dt = 0.25; // tab was hidden; don't spiral
    if (!G.frozen) {
      acc += dt;
      let n = 0;
      while (acc >= STEP && n < 5) {
        update(G, STEP);
        acc -= STEP;
        n++;
      }
      if (n === 5) acc = 0;
    }
    draw(G);
    if (onFrameEnd) onFrameEnd(G);
  }
  requestAnimationFrame(frame);
}
