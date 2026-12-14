import { CONFIG } from './config.js';
import { LEVELS, MOUNT_POSITIONS } from './levels.js';

/**
 * Loads a specific level configuration into the game state.
 */
export function loadLevel(state, levelId) {
  const level = LEVELS[levelId] || LEVELS[1];
  state.currentLevel = level.id;
  state.frictionMode = level.initialFriction;
  state.frictionTimer = level.dynamicFrictionInterval || 0;
  state.frictionInterval = level.dynamicFrictionInterval || 0;
  state.energy = level.initialEnergy !== undefined ? level.initialEnergy : CONFIG.ENERGY.MAX;
  state.maxEnergy = CONFIG.ENERGY.MAX;
  state.halfLife = level.halfLife;
  state.selectedSolenoidId = null;

  state.player.x = CONFIG.LAB.RING_CENTER_X;
  state.player.y = CONFIG.LAB.RING_CENTER_Y + 210;
  state.player.vx = 0;
  state.player.vy = 0;
  state.player.isMoving = false;

  state.solenoidMounts = level.sequenceOrder.map((id, idx) => ({
    id,
    x: MOUNT_POSITIONS[id].x,
    y: MOUNT_POSITIONS[id].y,
    ringIndex: 0,
    angle: MOUNT_POSITIONS[id].angle,
    orderIndex: idx,
  }));

  state.solenoids = level.sequenceOrder.map((id) => ({
    id,
    x: MOUNT_POSITIONS[id].x,
    y: MOUNT_POSITIONS[id].y,
    angle: MOUNT_POSITIONS[id].angle,
    active: false,
    selected: false,
    plungerPos: 0,
    plungerDir: 1,
    aligned: false,
  }));

  state.pinLocks = level.sequenceOrder.map((id, idx) => ({
    id: `P${idx + 1}`,
    solenoidId: id,
    x: MOUNT_POSITIONS[id].lockX,
    y: MOUNT_POSITIONS[id].lockY,
    unlocked: false,
    pulseFlash: 0,
  }));

  state.sequence = {
    order: level.stages ? [...level.stages[0]] : [...level.sequenceOrder],
    stages: level.stages ? level.stages.map((s) => [...s]) : null,
    stageIndex: 0,
    index: 0,
    timer: level.beatWindow,
    beatWindow: level.beatWindow,
    status: 'active',
    feedbackTimer: 0,
  };

  state.particleTrails = Array.from({ length: level.particleCount }, (_, i) => ({
    angle: (i * Math.PI * 2) / level.particleCount,
    speed: level.particleSpeed,
    spawnTimer: 0,
    particles: [],
  }));
}

/**
 * Custom game-state variables and state factory.
 */
export function createInitialState() {
  const state = {
    screen: 'menu', // 'menu' | 'playing' | 'paused' | 'levelComplete' | 'gameOver'
    currentLevel: 1,
    frictionMode: 'high',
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
      hitCooldown: 0,
    },
    solenoidMounts: [],
    solenoids: [],
    selectedSolenoidId: null,
    pinLocks: [],
    energy: CONFIG.ENERGY.MAX,
    maxEnergy: CONFIG.ENERGY.MAX,
    halfLife: CONFIG.ENERGY.HALF_LIFE_SECONDS,
    sequence: {
      order: ['S1', 'S2', 'S3'],
      index: 0,
      timer: CONFIG.SEQUENCE.BEAT_WINDOW_SECONDS,
      beatWindow: CONFIG.SEQUENCE.BEAT_WINDOW_SECONDS,
      status: 'active',
      feedbackTimer: 0,
    },
    particleTrails: [],
  };

  loadLevel(state, 1);
  return state;
}
