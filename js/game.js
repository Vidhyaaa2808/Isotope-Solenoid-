import { CONFIG } from './config.js';

/**
 * Updates player movement from keyboard input and enforces chamber boundaries.
 */
function updatePlayer(state, input, dt) {
  const { player } = state;
  let dx = 0;
  let dy = 0;

  if (input.keys.has('KeyW') || input.keys.has('ArrowUp')) dy -= 1;
  if (input.keys.has('KeyS') || input.keys.has('ArrowDown')) dy += 1;
  if (input.keys.has('KeyA') || input.keys.has('ArrowLeft')) dx -= 1;
  if (input.keys.has('KeyD') || input.keys.has('ArrowRight')) dx += 1;

  if (dx !== 0 || dy !== 0) {
    const length = Math.hypot(dx, dy);
    dx /= length;
    dy /= length;
    player.vx = dx * CONFIG.PLAYER.SPEED;
    player.vy = dy * CONFIG.PLAYER.SPEED;
    player.angle = Math.atan2(dy, dx);
    player.isMoving = true;
  } else {
    player.vx = 0;
    player.vy = 0;
    player.isMoving = false;
  }

  player.x += player.vx * dt;
  player.y += player.vy * dt;

  const minX = CONFIG.LAB.CHAMBER_PADDING + player.radius;
  const maxX = CONFIG.CANVAS_WIDTH - CONFIG.LAB.CHAMBER_PADDING - player.radius;
  const minY = CONFIG.LAB.CHAMBER_PADDING + player.radius;
  const maxY = CONFIG.CANVAS_HEIGHT - CONFIG.LAB.CHAMBER_PADDING - player.radius;

  player.x = Math.max(minX, Math.min(maxX, player.x));
  player.y = Math.max(minY, Math.min(maxY, player.y));
}

/**
 * Main game logic update step.
 */
export function update(state, input, dt) {
  updatePlayer(state, input, dt);
}
