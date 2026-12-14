import { CONFIG } from './config.js';
import { playFail } from './audio.js';

/**
 * Resolves circle-vs-circle push-out so the player does not overlap solid obstacles.
 */
function resolveCircleObstacle(player, ox, oy, obstacleRadius) {
  const dx = player.x - ox;
  const dy = player.y - oy;
  const dist = Math.hypot(dx, dy);
  const minDist = player.radius + obstacleRadius;

  if (dist < minDist) {
    const nx = dist > 0.001 ? dx / dist : 0;
    const ny = dist > 0.001 ? dy / dist : -1;
    const overlap = minDist - dist;
    player.x += nx * overlap;
    player.y += ny * overlap;
  }
}

/**
 * Checks player collisions with chamber walls, central core, solenoids, and particle trails.
 */
export function resolveCollisions(state, dt) {
  const { player, solenoids, particleTrails } = state;
  const { RING_CENTER_X: cx, RING_CENTER_Y: cy, CHAMBER_PADDING } = CONFIG.LAB;

  if (player.hitCooldown > 0) {
    player.hitCooldown = Math.max(0, player.hitCooldown - dt);
  }

  // Central cyclotron core obstacle
  resolveCircleObstacle(player, cx, cy, 26);

  // Solenoid housing obstacles
  for (const s of solenoids) {
    resolveCircleObstacle(player, s.x, s.y, CONFIG.SOLENOID.RADIUS * 0.85);
  }

  // Particle trail hazard collision
  if (player.hitCooldown === 0) {
    const hazardR = CONFIG.PARTICLES.HAZARD_RADIUS;
    let hit = false;

    for (const emitter of particleTrails) {
      const headX = cx + Math.cos(emitter.angle) * CONFIG.PARTICLES.ORBIT_RADIUS;
      const headY = cy + Math.sin(emitter.angle) * CONFIG.PARTICLES.ORBIT_RADIUS;
      if (Math.hypot(player.x - headX, player.y - headY) < player.radius + hazardR) {
        hit = true;
        break;
      }
      for (const p of emitter.particles) {
        if (p.life > 0.25 && Math.hypot(player.x - p.x, player.y - p.y) < player.radius + hazardR * 0.6 * p.life) {
          hit = true;
          break;
        }
      }
      if (hit) break;
    }

    if (hit) {
      state.energy = Math.max(0, state.energy - 12);
      player.hitCooldown = 0.8;
      playFail();
    }
  }

  // Re-clamp to chamber boundaries after push-out
  const minX = CHAMBER_PADDING + player.radius;
  const maxX = CONFIG.CANVAS_WIDTH - CHAMBER_PADDING - player.radius;
  const minY = CHAMBER_PADDING + player.radius;
  const maxY = CONFIG.CANVAS_HEIGHT - CHAMBER_PADDING - player.radius;

  player.x = Math.max(minX, Math.min(maxX, player.x));
  player.y = Math.max(minY, Math.min(maxY, player.y));
}
