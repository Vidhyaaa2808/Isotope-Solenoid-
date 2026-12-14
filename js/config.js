/**
 * Central configuration constants for Half-Life Solenoid.
 */
export const CONFIG = {
  CANVAS_WIDTH: 1200,
  CANVAS_HEIGHT: 720,
  TITLE: 'HALF-LIFE SOLENOID',
  VERSION: '0.1.0',
  COLORS: {
    BACKGROUND: '#0b121e',
    LAB_GRID: 'rgba(31, 53, 82, 0.35)',
    CHAMBER_BG: '#0e1726',
    CHAMBER_BORDER: '#264466',
    RING_OUTER: '#1d4e6e',
    RING_INNER: '#00d8ff',
    RING_GLOW: 'rgba(0, 216, 255, 0.18)',
    TEXT_PRIMARY: '#e2ecf7',
    ACCENT_CYAN: '#00d8ff',
    BORDER: '#1f3552',
  },
  LAB: {
    GRID_SIZE: 40,
    CHAMBER_PADDING: 48,
    RING_CENTER_X: 600,
    RING_CENTER_Y: 360,
    RING_RADII: [260, 195, 130],
  },
  PLAYER: {
    RADIUS: 16,
    SPEED: 260,
    COLOR: '#e2ecf7',
    CORE_COLOR: '#00d8ff',
    THRUSTER_COLOR: 'rgba(0, 216, 255, 0.5)',
  },
  SOLENOID: {
    RADIUS: 24,
    INTERACT_RANGE: 68,
    INACTIVE_COLOR: '#355070',
    ACTIVE_COLOR: '#00e5ff',
    SELECTED_COLOR: '#ffd166',
  },
  PLUNGER: {
    MAX_STROKE: 28,
    SPEED: 1.6,
    ALIGN_TARGET: 0.85,
    ALIGN_TOLERANCE: 0.14,
    ALIGNED_COLOR: '#38ef7d',
  },
  ENERGY: {
    MAX: 100,
    HALF_LIFE_SECONDS: 18,
    ACTIVE_DRAIN_PER_SEC: 2.5,
    ALIGN_RECHARGE: 8,
    LOW_THRESHOLD: 25,
  },
  PIN_LOCK: {
    RADIUS: 14,
    LOCKED_COLOR: '#ff9f43',
    UNLOCKED_COLOR: '#38ef7d',
  },
  SEQUENCE: {
    BEAT_WINDOW_SECONDS: 6.0,
    TARGET_COLOR: '#ffd166',
    FAIL_COLOR: '#ff5c5c',
  },
  FRICTION: {
    HIGH: {
      SPEED_MULTIPLIER: 0.65,
      DAMPING: 14,
      COLOR: '#ff9f43',
      LABEL: 'HIGH FRICTION',
    },
    ZERO: {
      SPEED_MULTIPLIER: 1.35,
      DAMPING: 1.2,
      COLOR: '#00e5ff',
      LABEL: 'ZERO FRICTION',
    },
  },
  PARTICLES: {
    ORBIT_RADIUS: 195,
    DECAY_RATE: 0.55,
    HAZARD_RADIUS: 13,
    COLOR: '#ff4d6d',
    SPAWN_INTERVAL: 0.05,
  },
};
