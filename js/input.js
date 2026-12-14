/**
 * Modular input handler for keyboard and mouse controls.
 */
export function createInputHandler(canvas) {
  const input = {
    keys: new Set(),
    mouse: { x: 0, y: 0, clicked: false },
  };

  window.addEventListener('keydown', (e) => {
    input.keys.add(e.code);
  });

  window.addEventListener('keyup', (e) => {
    input.keys.delete(e.code);
  });

  canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    input.mouse.x = (e.clientX - rect.left) * scaleX;
    input.mouse.y = (e.clientY - rect.top) * scaleY;
  });

  canvas.addEventListener('mousedown', () => {
    input.mouse.clicked = true;
  });

  return input;
}
