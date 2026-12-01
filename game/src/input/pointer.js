// Pointer input: hold mouse or touch-and-hold to steer the skiff toward
// the pointer. A tap counts as a click (start / restart). Coordinates
// are converted into the game's logical arena on every event.
export function createPointer(canvas, getArena) {
  const p = { x: 0, y: 0, held: false, tapped: false, isTouch: false };
  function toLogical(e) {
    const rect = canvas.getBoundingClientRect();
    const { W, H } = getArena();
    const cx = (e.clientX - rect.left) / rect.width * W;
    const cy = (e.clientY - rect.top) / rect.height * H;
    return { x: cx, y: cy };
  }
  canvas.addEventListener('mousedown', (e) => {
    const pos = toLogical(e);
    p.x = pos.x; p.y = pos.y; p.held = true; p.tapped = true;
  });
  window.addEventListener('mousemove', (e) => {
    if (!p.held) return;
    const pos = toLogical(e);
    p.x = pos.x; p.y = pos.y;
  });
  window.addEventListener('mouseup', () => { p.held = false; });
  canvas.addEventListener('touchstart', (e) => {
    e.preventDefault();
    p.isTouch = true;
    const t = e.touches[0];
    const pos = toLogical(t);
    p.x = pos.x; p.y = pos.y; p.held = true; p.tapped = true;
  }, { passive: false });
  canvas.addEventListener('touchmove', (e) => {
    e.preventDefault();
    const t = e.touches[0];
    const pos = toLogical(t);
    p.x = pos.x; p.y = pos.y;
  }, { passive: false });
  canvas.addEventListener('touchend', (e) => {
    e.preventDefault();
    p.held = false;
  }, { passive: false });
  return p;
}
