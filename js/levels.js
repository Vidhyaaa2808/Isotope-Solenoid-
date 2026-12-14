import { CONFIG } from './config.js';

/**
 * Level configuration definitions for Level 1 (Tutorial) and Level 2 (Finale).
 */
export const LEVELS = {
  1: {
    id: 1,
    name: 'Controlled Tutorial Room',
    sequenceOrder: ['S1', 'S2', 'S3'],
    beatWindow: 7.5,
    halfLife: 24,
    particleCount: 1,
    particleSpeed: 0.35,
    initialFriction: 'high',
    tutorialHint: 'TUTORIAL: Move (WASD/Arrows) • Activate Solenoids [E or Click] in order S1 → S2 → S3',
  },
  2: {
    id: 2,
    name: 'High-Pressure Finale',
    sequenceOrder: ['S1', 'S2', 'S3', 'S4'],
    beatWindow: 5.5,
    halfLife: 16,
    particleCount: 2,
    particleSpeed: 0.95,
    initialFriction: 'high',
    tutorialHint: 'FINALE: Alternate Friction [F] • Dodge Particle Trails • Align S1 → S2 → S3 → S4',
  },
};

export const MOUNT_POSITIONS = {
  S1: { x: CONFIG.LAB.RING_CENTER_X, y: CONFIG.LAB.RING_CENTER_Y - 260, angle: -Math.PI / 2, lockX: CONFIG.LAB.RING_CENTER_X, lockY: CONFIG.LAB.RING_CENTER_Y - 130 },
  S2: { x: CONFIG.LAB.RING_CENTER_X + 260, y: CONFIG.LAB.RING_CENTER_Y, angle: 0, lockX: CONFIG.LAB.RING_CENTER_X + 130, lockY: CONFIG.LAB.RING_CENTER_Y },
  S3: { x: CONFIG.LAB.RING_CENTER_X, y: CONFIG.LAB.RING_CENTER_Y + 260, angle: Math.PI / 2, lockX: CONFIG.LAB.RING_CENTER_X, lockY: CONFIG.LAB.RING_CENTER_Y + 130 },
  S4: { x: CONFIG.LAB.RING_CENTER_X - 260, y: CONFIG.LAB.RING_CENTER_Y, angle: Math.PI, lockX: CONFIG.LAB.RING_CENTER_X - 130, lockY: CONFIG.LAB.RING_CENTER_Y },
};
