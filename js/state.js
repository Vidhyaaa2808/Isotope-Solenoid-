import { CONFIG } from './config.js';

/**
 * Custom game-state variables and state factory.
 */
export function createInitialState() {
  return {
    screen: 'menu', // 'menu' | 'playing' | 'paused' | 'levelComplete' | 'gameOver'
    currentLevel: 1,
    isRunning: false,
    lastTimestamp: 0,
    deltaTime: 0,
    player: {
      x: CONFIG.LAB.RING_CENTER_X,
      y: CONFIG.LAB.RING_CENTER_Y + 210,
      vx: 0,
      vy: 0,
      radius: CONFIG.PLAYER.RADIUS,
      angle: -Math.PI / 2,
      isMoving: false,
    },
  };
}
