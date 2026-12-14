import { CONFIG } from './config.js';
import { loadLevel } from './state.js';
import { resolveCollisions } from './collision.js';
import { playPulse, playAlign, playFail, playWin } from './audio.js';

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

  const friction = state.frictionMode === 'zero' ? CONFIG.FRICTION.ZERO : CONFIG.FRICTION.HIGH;
  const maxSpeed = CONFIG.PLAYER.SPEED * friction.SPEED_MULTIPLIER;

  if (dx !== 0 || dy !== 0) {
    const length = Math.hypot(dx, dy);
    dx /= length;
    dy /= length;
    const targetVx = dx * maxSpeed;
    const targetVy = dy * maxSpeed;
    const blend = 1 - Math.exp(-friction.DAMPING * dt);
    player.vx += (targetVx - player.vx) * blend;
    player.vy += (targetVy - player.vy) * blend;
    player.angle = Math.atan2(dy, dx);
    player.isMoving = true;
  } else {
    const damp = Math.exp(-friction.DAMPING * dt);
    player.vx *= damp;
    player.vy *= damp;
    if (Math.hypot(player.vx, player.vy) < 4) {
      player.vx = 0;
      player.vy = 0;
      player.isMoving = false;
    }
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

let wasInteractPressed = false;
let wasFrictionKeyPressed = false;
let wasPausePressed = false;

/**
 * Toggles between high-friction and zero-friction room states with KeyF.
 */
function updateFrictionToggle(state, input, dt) {
  const pressed = input.keys.has('KeyF');
  if (pressed && !wasFrictionKeyPressed) {
    state.frictionMode = state.frictionMode === 'high' ? 'zero' : 'high';
  }
  wasFrictionKeyPressed = pressed;

  if (state.frictionInterval > 0) {
    state.frictionTimer -= dt;
    if (state.frictionTimer <= 0) {
      state.frictionTimer = state.frictionInterval;
      state.frictionMode = state.frictionMode === 'high' ? 'zero' : 'high';
    }
  }
}

/**
 * Handles solenoid selection and activation via mouse click or nearby keyboard interaction.
 */
function updateSolenoids(state, input) {
  const { solenoids, player } = state;
  const { RADIUS, INTERACT_RANGE } = CONFIG.SOLENOID;

  // Mouse click selection & toggle
  if (input.mouse.clicked) {
    for (const s of solenoids) {
      if (Math.hypot(input.mouse.x - s.x, input.mouse.y - s.y) <= RADIUS + 8) {
        solenoids.forEach((other) => {
          other.selected = other.id === s.id;
        });
        s.active = !s.active;
        state.selectedSolenoidId = s.id;
        playPulse();
        break;
      }
    }
    input.mouse.clicked = false;
  }

  // Keyboard proximity interaction (E or Space)
  const interactPressed = input.keys.has('KeyE') || input.keys.has('Space');
  if (interactPressed && !wasInteractPressed) {
    let nearest = null;
    let minDist = INTERACT_RANGE;
    for (const s of solenoids) {
      const dist = Math.hypot(player.x - s.x, player.y - s.y);
      if (dist <= minDist) {
        minDist = dist;
        nearest = s;
      }
    }
    if (nearest) {
      solenoids.forEach((other) => {
        other.selected = other.id === nearest.id;
      });
      nearest.active = !nearest.active;
      state.selectedSolenoidId = nearest.id;
      playPulse();
    }
  }
  wasInteractPressed = interactPressed;
}

/**
 * Updates magnetic plunger oscillation and alignment detection.
 */
function updatePlungers(state, dt) {
  const { SPEED, ALIGN_TARGET, ALIGN_TOLERANCE } = CONFIG.PLUNGER;

  for (const s of state.solenoids) {
    if (s.active) {
      s.plungerPos += s.plungerDir * SPEED * dt;
      if (s.plungerPos >= 1) {
        s.plungerPos = 1;
        s.plungerDir = -1;
      } else if (s.plungerPos <= 0) {
        s.plungerPos = 0;
        s.plungerDir = 1;
      }
    } else {
      s.plungerPos = Math.max(0, s.plungerPos - SPEED * 1.5 * dt);
      s.plungerDir = 1;
    }

    const wasAligned = s.aligned;
    s.aligned = s.active && Math.abs(s.plungerPos - ALIGN_TARGET) <= ALIGN_TOLERANCE;
    if (s.aligned && !wasAligned) {
      state.energy = Math.min(state.maxEnergy, state.energy + CONFIG.ENERGY.ALIGN_RECHARGE);
      const { sequence } = state;
      if (sequence.status !== 'success') {
        const expectedId = sequence.order[sequence.index];
        if (s.id === expectedId) {
          const lock = state.pinLocks.find((p) => p.solenoidId === s.id);
          if (lock && !lock.unlocked) {
            lock.unlocked = true;
            lock.pulseFlash = 1;
          }
          sequence.index += 1;
          sequence.timer = sequence.beatWindow || CONFIG.SEQUENCE.BEAT_WINDOW_SECONDS;
          if (sequence.index >= sequence.order.length) {
            if (sequence.stages && sequence.stageIndex + 1 < sequence.stages.length) {
              sequence.stageIndex += 1;
              sequence.order = [...sequence.stages[sequence.stageIndex]];
              sequence.index = 0;
              sequence.status = 'stageClear';
              sequence.feedbackTimer = 1.4;
              state.pinLocks.forEach((p) => {
                p.unlocked = false;
              });
              playAlign();
            } else {
              sequence.status = 'success';
              state.screen = 'levelComplete';
              playWin();
            }
          } else {
            playAlign();
          }
        } else {
          sequence.index = 0;
          sequence.status = 'failed';
          sequence.feedbackTimer = 1.2;
          sequence.timer = sequence.beatWindow || CONFIG.SEQUENCE.BEAT_WINDOW_SECONDS;
          state.pinLocks.forEach((p) => {
            p.unlocked = false;
          });
          playFail();
        }
      }
    }
  }
}

/**
 * Updates rhythmic sequence beat timer and failure feedback.
 */
function updateSequence(state, dt) {
  const { sequence } = state;
  if (sequence.status === 'success') return;

  if (sequence.feedbackTimer > 0) {
    sequence.feedbackTimer = Math.max(0, sequence.feedbackTimer - dt);
    if (sequence.feedbackTimer === 0) {
      sequence.status = 'active';
    }
  }

  if (sequence.index > 0 && sequence.status === 'active') {
    sequence.timer -= dt;
    if (sequence.timer <= 0) {
      sequence.index = 0;
      sequence.status = 'failed';
      sequence.feedbackTimer = 1.2;
      sequence.timer = CONFIG.SEQUENCE.BEAT_WINDOW_SECONDS;
      state.pinLocks.forEach((p) => {
        p.unlocked = false;
      });
    }
  }
}

/**
 * Updates pin-lock visual flash timers.
 */
function updatePinLocks(state, dt) {
  for (const lock of state.pinLocks) {
    if (lock.pulseFlash > 0) {
      lock.pulseFlash = Math.max(0, lock.pulseFlash - dt * 2.2);
    }
  }
}

/**
 * Updates pulse energy using half-life exponential decay and active solenoid drain.
 */
function updateEnergy(state, dt) {
  const halfLifeFactor = Math.pow(0.5, dt / state.halfLife);
  state.energy *= halfLifeFactor;

  const activeCount = state.solenoids.filter((s) => s.active).length;
  state.energy -= activeCount * CONFIG.ENERGY.ACTIVE_DRAIN_PER_SEC * dt;
  state.energy = Math.max(0, Math.min(state.maxEnergy, state.energy));

  if (state.energy <= 0.5) {
    state.energy = 0;
    state.solenoids.forEach((s) => {
      s.active = false;
      s.aligned = false;
    });
    state.screen = 'gameOver';
  }
}

/**
 * Updates moving decaying particle trails along the cyclotron ring.
 */
function updateParticleTrails(state, dt) {
  const { RING_CENTER_X: cx, RING_CENTER_Y: cy } = CONFIG.LAB;
  const { ORBIT_RADIUS, DECAY_RATE, SPAWN_INTERVAL } = CONFIG.PARTICLES;

  for (const emitter of state.particleTrails) {
    emitter.angle += emitter.speed * dt;
    emitter.spawnTimer += dt;

    if (emitter.spawnTimer >= SPAWN_INTERVAL) {
      emitter.spawnTimer = 0;
      emitter.particles.push({
        x: cx + Math.cos(emitter.angle) * ORBIT_RADIUS,
        y: cy + Math.sin(emitter.angle) * ORBIT_RADIUS,
        life: 1.0,
      });
    }

    for (const p of emitter.particles) {
      p.life -= DECAY_RATE * dt;
    }
    emitter.particles = emitter.particles.filter((p) => p.life > 0);
  }
}

/**
 * Main game logic update step.
 */
export function update(state, input, dt) {
  const pausePressed = input.keys.has('KeyP') || input.keys.has('Escape');
  if (pausePressed && !wasPausePressed) {
    if (state.screen === 'playing') {
      state.screen = 'paused';
    } else if (state.screen === 'paused') {
      state.screen = 'playing';
    }
  }
  wasPausePressed = pausePressed;

  if (input.keys.has('KeyR') && (state.screen === 'playing' || state.screen === 'paused' || state.screen === 'gameOver')) {
    loadLevel(state, state.currentLevel);
    state.screen = 'playing';
    return;
  }

  if (state.screen === 'menu') {
    if (input.keys.has('Digit5')) {
      loadLevel(state, 5);
      state.screen = 'playing';
    } else if (input.keys.has('Digit4')) {
      loadLevel(state, 4);
      state.screen = 'playing';
    } else if (input.keys.has('Digit3')) {
      loadLevel(state, 3);
      state.screen = 'playing';
    } else if (input.keys.has('Digit2')) {
      loadLevel(state, 2);
      state.screen = 'playing';
    } else if (input.keys.has('Enter') || input.keys.has('Space') || input.keys.has('Digit1') || input.mouse.clicked) {
      input.mouse.clicked = false;
      loadLevel(state, 1);
      state.screen = 'playing';
    }
    return;
  }

  if (state.screen === 'gameOver') {
    if (input.keys.has('Enter') || input.mouse.clicked) {
      input.mouse.clicked = false;
      loadLevel(state, state.currentLevel);
      state.screen = 'playing';
    }
    return;
  }

  if (state.screen === 'levelComplete') {
    if (input.keys.has('Enter') || input.mouse.clicked) {
      input.mouse.clicked = false;
      const nextLevel = state.currentLevel + 1;
      loadLevel(state, nextLevel <= 5 ? nextLevel : 1);
      state.screen = 'playing';
    }
    return;
  }

  if (state.screen !== 'playing') return;

  updateFrictionToggle(state, input, dt);
  updatePlayer(state, input, dt);
  updateSolenoids(state, input);
  updatePlungers(state, dt);
  updatePinLocks(state, dt);
  updateSequence(state, dt);
  updateEnergy(state, dt);
  updateParticleTrails(state, dt);
  resolveCollisions(state, dt);
}
