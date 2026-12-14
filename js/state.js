import { CONFIG } from './config.js';

/**
 * Custom game-state variables and state factory.
 */
export function createInitialState() {
  return {
    screen: 'menu', // 'menu' | 'playing' | 'paused' | 'levelComplete' | 'gameOver'
    currentLevel: 1,
    frictionMode: 'high', // 'high' | 'zero'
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
    solenoidMounts: [
      { id: 'S1', x: CONFIG.LAB.RING_CENTER_X, y: CONFIG.LAB.RING_CENTER_Y - 260, ringIndex: 0, angle: -Math.PI / 2 },
      { id: 'S2', x: CONFIG.LAB.RING_CENTER_X + 260, y: CONFIG.LAB.RING_CENTER_Y, ringIndex: 0, angle: 0 },
      { id: 'S3', x: CONFIG.LAB.RING_CENTER_X, y: CONFIG.LAB.RING_CENTER_Y + 260, ringIndex: 0, angle: Math.PI / 2 },
      { id: 'S4', x: CONFIG.LAB.RING_CENTER_X - 260, y: CONFIG.LAB.RING_CENTER_Y, ringIndex: 0, angle: Math.PI },
    ],
    solenoids: [
      { id: 'S1', x: CONFIG.LAB.RING_CENTER_X, y: CONFIG.LAB.RING_CENTER_Y - 260, angle: -Math.PI / 2, active: false, selected: false, plungerPos: 0, plungerDir: 1, aligned: false },
      { id: 'S2', x: CONFIG.LAB.RING_CENTER_X + 260, y: CONFIG.LAB.RING_CENTER_Y, angle: 0, active: false, selected: false, plungerPos: 0, plungerDir: 1, aligned: false },
      { id: 'S3', x: CONFIG.LAB.RING_CENTER_X, y: CONFIG.LAB.RING_CENTER_Y + 260, angle: Math.PI / 2, active: false, selected: false, plungerPos: 0, plungerDir: 1, aligned: false },
      { id: 'S4', x: CONFIG.LAB.RING_CENTER_X - 260, y: CONFIG.LAB.RING_CENTER_Y, angle: Math.PI, active: false, selected: false, plungerPos: 0, plungerDir: 1, aligned: false },
    ],
    selectedSolenoidId: null,
    pinLocks: [
      { id: 'P1', solenoidId: 'S1', x: CONFIG.LAB.RING_CENTER_X, y: CONFIG.LAB.RING_CENTER_Y - 130, unlocked: false, pulseFlash: 0 },
      { id: 'P2', solenoidId: 'S2', x: CONFIG.LAB.RING_CENTER_X + 130, y: CONFIG.LAB.RING_CENTER_Y, unlocked: false, pulseFlash: 0 },
      { id: 'P3', solenoidId: 'S3', x: CONFIG.LAB.RING_CENTER_X, y: CONFIG.LAB.RING_CENTER_Y + 130, unlocked: false, pulseFlash: 0 },
      { id: 'P4', solenoidId: 'S4', x: CONFIG.LAB.RING_CENTER_X - 130, y: CONFIG.LAB.RING_CENTER_Y, unlocked: false, pulseFlash: 0 },
    ],
    energy: CONFIG.ENERGY.MAX,
    maxEnergy: CONFIG.ENERGY.MAX,
    halfLife: CONFIG.ENERGY.HALF_LIFE_SECONDS,
    sequence: {
      order: ['S1', 'S2', 'S3', 'S4'],
      index: 0,
      timer: CONFIG.SEQUENCE.BEAT_WINDOW_SECONDS,
      status: 'active', // 'active' | 'success' | 'failed'
      feedbackTimer: 0,
    },
    particleTrails: [
      { angle: 0, speed: 0.85, spawnTimer: 0, particles: [] },
      { angle: Math.PI, speed: 0.85, spawnTimer: 0, particles: [] },
    ],
  };
}
