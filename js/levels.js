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
  3: {
    id: 3,
    name: 'Magnetic Overload',
    sequenceOrder: ['S1', 'S3', 'S2', 'S4', 'S5', 'S6'],
    beatWindow: 4.8,
    halfLife: 13,
    initialEnergy: 80,
    particleCount: 2,
    particleSpeed: 1.05,
    initialFriction: 'high',
    tutorialHint: 'OVERLOAD: Limited Energy (80%) • Synchronize 6 Solenoids in Sequence!',
  },
  4: {
    id: 4,
    name: 'Particle Storm',
    sequenceOrder: ['S1', 'S5', 'S2', 'S3', 'S6', 'S4'],
    beatWindow: 4.2,
    halfLife: 12,
    initialEnergy: 85,
    particleCount: 4,
    particleSpeed: 1.25,
    initialFriction: 'zero',
    dynamicFrictionInterval: 6.0,
    tutorialHint: 'STORM: Dynamic Friction Shifts • 4 Particle Trails • Align S1 → S5 → S2 → S3 → S6 → S4',
  },
  5: {
    id: 5,
    name: 'Final Containment',
    sequenceOrder: ['S1', 'S2', 'S3', 'S4', 'S5', 'S6'],
    stages: [
      ['S1', 'S2'],
      ['S3', 'S4'],
      ['S5', 'S6'],
      ['S1', 'S4', 'S2', 'S6'],
    ],
    beatWindow: 4.5,
    halfLife: 11,
    initialEnergy: 75,
    particleCount: 4,
    particleSpeed: 1.35,
    initialFriction: 'high',
    dynamicFrictionInterval: 4.5,
    tutorialHint: 'FINAL CONTAINMENT: 4-Stage Reactor Stabilization • Dodge Trails & Dynamic Friction!',
  },
};

export const MOUNT_POSITIONS = {
  S1: { x: CONFIG.LAB.RING_CENTER_X, y: CONFIG.LAB.RING_CENTER_Y - 260, angle: -Math.PI / 2, lockX: CONFIG.LAB.RING_CENTER_X, lockY: CONFIG.LAB.RING_CENTER_Y - 130 },
  S2: { x: CONFIG.LAB.RING_CENTER_X + 260, y: CONFIG.LAB.RING_CENTER_Y, angle: 0, lockX: CONFIG.LAB.RING_CENTER_X + 130, lockY: CONFIG.LAB.RING_CENTER_Y },
  S3: { x: CONFIG.LAB.RING_CENTER_X, y: CONFIG.LAB.RING_CENTER_Y + 260, angle: Math.PI / 2, lockX: CONFIG.LAB.RING_CENTER_X, lockY: CONFIG.LAB.RING_CENTER_Y + 130 },
  S4: { x: CONFIG.LAB.RING_CENTER_X - 260, y: CONFIG.LAB.RING_CENTER_Y, angle: Math.PI, lockX: CONFIG.LAB.RING_CENTER_X - 130, lockY: CONFIG.LAB.RING_CENTER_Y },
  S5: { x: CONFIG.LAB.RING_CENTER_X + 184, y: CONFIG.LAB.RING_CENTER_Y - 184, angle: -Math.PI / 4, lockX: CONFIG.LAB.RING_CENTER_X + 92, lockY: CONFIG.LAB.RING_CENTER_Y - 92 },
  S6: { x: CONFIG.LAB.RING_CENTER_X - 184, y: CONFIG.LAB.RING_CENTER_Y + 184, angle: (3 * Math.PI) / 4, lockX: CONFIG.LAB.RING_CENTER_X - 92, lockY: CONFIG.LAB.RING_CENTER_Y + 92 },
};
