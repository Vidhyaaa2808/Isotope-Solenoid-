import { CONFIG } from './config.js';
import { LEVELS } from './levels.js';

/**
 * Draws the futuristic scientific laboratory background and grid.
 */
function drawLabBackground(ctx) {
  const { CANVAS_WIDTH, CANVAS_HEIGHT, COLORS, LAB } = CONFIG;

  ctx.fillStyle = COLORS.BACKGROUND;
  ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

  // Subtle laboratory floor grid
  ctx.strokeStyle = COLORS.LAB_GRID;
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let x = 0; x <= CANVAS_WIDTH; x += LAB.GRID_SIZE) {
    ctx.moveTo(x, 0);
    ctx.lineTo(x, CANVAS_HEIGHT);
  }
  for (let y = 0; y <= CANVAS_HEIGHT; y += LAB.GRID_SIZE) {
    ctx.moveTo(0, y);
    ctx.lineTo(CANVAS_WIDTH, y);
  }
  ctx.stroke();

  // Containment chamber floor
  const pad = LAB.CHAMBER_PADDING;
  ctx.fillStyle = COLORS.CHAMBER_BG;
  ctx.fillRect(pad, pad, CANVAS_WIDTH - pad * 2, CANVAS_HEIGHT - pad * 2);

  ctx.strokeStyle = COLORS.CHAMBER_BORDER;
  ctx.lineWidth = 2;
  ctx.strokeRect(pad, pad, CANVAS_WIDTH - pad * 2, CANVAS_HEIGHT - pad * 2);
}

/**
 * Draws concentric cyclotron containment rings with subtle energy glow.
 */
function drawCyclotronRings(ctx, timeSeconds) {
  const { COLORS, LAB } = CONFIG;
  const { RING_CENTER_X: cx, RING_CENTER_Y: cy, RING_RADII } = LAB;

  const pulse = 0.75 + 0.25 * Math.sin(timeSeconds * 2.0);

  RING_RADII.forEach((radius, index) => {
    // Outer structural ring
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.strokeStyle = COLORS.RING_OUTER;
    ctx.lineWidth = 10 - index * 2;
    ctx.stroke();

    // Glowing magnetic conduit
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.strokeStyle = COLORS.RING_INNER;
    ctx.globalAlpha = (0.35 + index * 0.1) * pulse;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();

    // Segmented arc markers
    const segments = 8;
    const rotation = timeSeconds * (index % 2 === 0 ? 0.15 : -0.15);
    ctx.save();
    ctx.strokeStyle = COLORS.ACCENT_CYAN;
    ctx.globalAlpha = 0.45;
    ctx.lineWidth = 2;
    for (let i = 0; i < segments; i++) {
      const startAngle = rotation + (i * Math.PI * 2) / segments;
      const endAngle = startAngle + 0.16;
      ctx.beginPath();
      ctx.arc(cx, cy, radius + 8, startAngle, endAngle);
      ctx.stroke();
    }
    ctx.restore();
  });

  // Central cyclotron core glow
  const gradient = ctx.createRadialGradient(cx, cy, 8, cx, cy, 90);
  gradient.addColorStop(0, 'rgba(0, 216, 255, 0.28)');
  gradient.addColorStop(1, 'rgba(0, 216, 255, 0)');
  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.arc(cx, cy, 90, 0, Math.PI * 2);
  ctx.fill();

  // Central core ring
  ctx.beginPath();
  ctx.arc(cx, cy, 26, 0, Math.PI * 2);
  ctx.fillStyle = '#112238';
  ctx.fill();
  ctx.strokeStyle = COLORS.ACCENT_CYAN;
  ctx.lineWidth = 2;
  ctx.stroke();
}

/**
 * Draws radial conduits and solenoid mounting pads on the containment rings.
 */
function drawSolenoidMounts(ctx, mounts, timeSeconds) {
  const { RING_CENTER_X: cx, RING_CENTER_Y: cy } = CONFIG.LAB;

  mounts.forEach((mount) => {
    // Radial conduit connecting core to mount
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(mount.x, mount.y);
    ctx.strokeStyle = 'rgba(0, 216, 255, 0.14)';
    ctx.lineWidth = 3;
    ctx.setLineDash([8, 8]);
    ctx.lineDashOffset = -timeSeconds * 18;
    ctx.stroke();
    ctx.restore();

    // Mounting pad base
    ctx.beginPath();
    ctx.arc(mount.x, mount.y, 22, 0, Math.PI * 2);
    ctx.fillStyle = '#13243a';
    ctx.fill();
    ctx.strokeStyle = '#2d5a7b';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Mount label
    ctx.fillStyle = 'rgba(226, 236, 247, 0.65)';
    ctx.font = 'bold 11px "Segoe UI", system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(mount.id, mount.x, mount.y);
  });
}

/**
 * Draws moving decaying particle trails along the cyclotron ring.
 */
function drawParticleTrails(ctx, particleTrails) {
  const { RING_CENTER_X: cx, RING_CENTER_Y: cy } = CONFIG.LAB;
  const { ORBIT_RADIUS, HAZARD_RADIUS, COLOR } = CONFIG.PARTICLES;

  for (const emitter of particleTrails) {
    for (const p of emitter.particles) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(p.x, p.y, HAZARD_RADIUS * 0.75 * p.life, 0, Math.PI * 2);
      ctx.fillStyle = COLOR;
      ctx.globalAlpha = p.life * 0.55;
      ctx.fill();
      ctx.restore();
    }

    // Emitter head
    const headX = cx + Math.cos(emitter.angle) * ORBIT_RADIUS;
    const headY = cy + Math.sin(emitter.angle) * ORBIT_RADIUS;
    ctx.beginPath();
    ctx.arc(headX, headY, HAZARD_RADIUS, 0, Math.PI * 2);
    ctx.fillStyle = COLOR;
    ctx.fill();
    ctx.strokeStyle = '#ffd6de';
    ctx.lineWidth = 2;
    ctx.stroke();
  // Level tutorial / objective hint
  const levelCfg = LEVELS[state.currentLevel];
  if (levelCfg && levelCfg.tutorialHint) {
    ctx.fillStyle = 'rgba(226, 236, 247, 0.78)';
    ctx.font = '12px "Segoe UI", system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(levelCfg.tutorialHint, CONFIG.LAB.RING_CENTER_X, CONFIG.LAB.CHAMBER_PADDING + 24);
  }

  // Screen overlays (Menu, Paused, Game Over, Level Complete)
  if (state.screen === 'menu') {
    ctx.fillStyle = 'rgba(7, 11, 18, 0.86)';
    ctx.fillRect(0, 0, CONFIG.CANVAS_WIDTH, CONFIG.CANVAS_HEIGHT);

    ctx.textAlign = 'center';
    ctx.fillStyle = CONFIG.COLORS.ACCENT_CYAN;
    ctx.font = 'bold 42px "Segoe UI", system-ui, sans-serif';
    ctx.fillText(CONFIG.TITLE, CONFIG.LAB.RING_CENTER_X, CONFIG.LAB.RING_CENTER_Y - 60);

    ctx.fillStyle = CONFIG.COLORS.TEXT_PRIMARY;
    ctx.font = '16px "Segoe UI", system-ui, sans-serif';
    ctx.fillText(
      'Pulse magnetic plungers in sequence before half-life energy decays.',
      CONFIG.LAB.RING_CENTER_X,
      CONFIG.LAB.RING_CENTER_Y - 14
    );

    ctx.fillStyle = CONFIG.SEQUENCE.TARGET_COLOR;
    ctx.font = 'bold 18px "Segoe UI", system-ui, sans-serif';
    ctx.fillText(
      'Press [Enter] or Click to Start Level 1  |  Select Level: [1] [2] [3] [4] [5]',
      CONFIG.LAB.RING_CENTER_X,
      CONFIG.LAB.RING_CENTER_Y + 36
    );
  } else if (state.screen === 'paused') {
    ctx.fillStyle = 'rgba(7, 11, 18, 0.72)';
    ctx.fillRect(0, 0, CONFIG.CANVAS_WIDTH, CONFIG.CANVAS_HEIGHT);

    ctx.textAlign = 'center';
    ctx.fillStyle = CONFIG.COLORS.ACCENT_CYAN;
    ctx.font = 'bold 36px "Segoe UI", system-ui, sans-serif';
    ctx.fillText('PAUSED', CONFIG.LAB.RING_CENTER_X, CONFIG.LAB.RING_CENTER_Y - 16);

    ctx.fillStyle = CONFIG.COLORS.TEXT_PRIMARY;
    ctx.font = '16px "Segoe UI", system-ui, sans-serif';
    ctx.fillText(
      'Press [P] or [Esc] to Resume  |  Press [R] to Restart',
      CONFIG.LAB.RING_CENTER_X,
      CONFIG.LAB.RING_CENTER_Y + 24
    );
  } else if (state.screen === 'gameOver') {
    ctx.fillStyle = 'rgba(20, 6, 10, 0.82)';
    ctx.fillRect(0, 0, CONFIG.CANVAS_WIDTH, CONFIG.CANVAS_HEIGHT);

    ctx.textAlign = 'center';
    ctx.fillStyle = CONFIG.SEQUENCE.FAIL_COLOR;
    ctx.font = 'bold 38px "Segoe UI", system-ui, sans-serif';
    ctx.fillText('CONTAINMENT FAILURE — ENERGY DEPLETED', CONFIG.LAB.RING_CENTER_X, CONFIG.LAB.RING_CENTER_Y - 20);

    ctx.fillStyle = CONFIG.COLORS.TEXT_PRIMARY;
    ctx.font = '16px "Segoe UI", system-ui, sans-serif';
    ctx.fillText(
      'Press [R], [Enter], or Click to Restart Level',
      CONFIG.LAB.RING_CENTER_X,
      CONFIG.LAB.RING_CENTER_Y + 24
    );
  } else if (state.screen === 'levelComplete') {
    ctx.fillStyle = 'rgba(7, 11, 18, 0.78)';
    ctx.fillRect(0, 0, CONFIG.CANVAS_WIDTH, CONFIG.CANVAS_HEIGHT);

    ctx.textAlign = 'center';
    ctx.fillStyle = CONFIG.PIN_LOCK.UNLOCKED_COLOR;
    ctx.font = 'bold 34px "Segoe UI", system-ui, sans-serif';
    const title = state.currentLevel < Object.keys(LEVELS).length
      ? `LEVEL ${state.currentLevel} COMPLETE`
      : 'ALL LEVELS COMPLETE — CONTAINMENT SECURED!';
    ctx.fillText(title, CONFIG.LAB.RING_CENTER_X, CONFIG.LAB.RING_CENTER_Y - 20);

    ctx.fillStyle = CONFIG.COLORS.TEXT_PRIMARY;
    ctx.font = '16px "Segoe UI", system-ui, sans-serif';
    const nextCfg = LEVELS[state.currentLevel + 1];
    const prompt = nextCfg
      ? `Press [Enter] or Click to launch Level ${nextCfg.id}: ${nextCfg.name}`
      : 'Press [Enter] or Click to replay from Level 1';
    ctx.fillText(prompt, CONFIG.LAB.RING_CENTER_X, CONFIG.LAB.RING_CENTER_Y + 24);
  }
}

/**
 * Draws mechanical pin-locks on the inner cyclotron ring.
 */
function drawPinLocks(ctx, pinLocks, solenoids) {
  const { PIN_LOCK } = CONFIG;

  pinLocks.forEach((lock) => {
    const solenoid = solenoids.find((s) => s.id === lock.solenoidId);
    if (solenoid && (lock.unlocked || lock.pulseFlash > 0)) {
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(solenoid.x, solenoid.y);
      ctx.lineTo(lock.x, lock.y);
      ctx.strokeStyle = PIN_LOCK.UNLOCKED_COLOR;
      ctx.globalAlpha = 0.25 + lock.pulseFlash * 0.55;
      ctx.lineWidth = 2 + lock.pulseFlash * 2;
      ctx.stroke();
      ctx.restore();
    }

    ctx.save();
    ctx.translate(lock.x, lock.y);

    if (lock.pulseFlash > 0) {
      ctx.beginPath();
      ctx.arc(0, 0, PIN_LOCK.RADIUS + 8 * lock.pulseFlash, 0, Math.PI * 2);
      ctx.strokeStyle = PIN_LOCK.UNLOCKED_COLOR;
      ctx.globalAlpha = lock.pulseFlash;
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.globalAlpha = 1;
    }

    ctx.beginPath();
    ctx.rect(-PIN_LOCK.RADIUS, -PIN_LOCK.RADIUS, PIN_LOCK.RADIUS * 2, PIN_LOCK.RADIUS * 2);
    ctx.fillStyle = lock.unlocked ? '#123828' : '#2a1f16';
    ctx.fill();
    ctx.strokeStyle = lock.unlocked ? PIN_LOCK.UNLOCKED_COLOR : PIN_LOCK.LOCKED_COLOR;
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = lock.unlocked ? PIN_LOCK.UNLOCKED_COLOR : PIN_LOCK.LOCKED_COLOR;
    ctx.font = 'bold 10px "Segoe UI", system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(lock.id, 0, 0);

    ctx.restore();
  });
}

/**
 * Draws functional solenoid rigs with active/inactive and selection states.
 */
function drawSolenoids(ctx, solenoids, player, timeSeconds) {
  const { SOLENOID } = CONFIG;

  solenoids.forEach((s) => {
    const distToPlayer = Math.hypot(player.x - s.x, player.y - s.y);
    const inRange = distToPlayer <= SOLENOID.INTERACT_RANGE;

    ctx.save();
    ctx.translate(s.x, s.y);

    // Active magnetic glow
    if (s.active) {
      const glowRadius = SOLENOID.RADIUS + 10 + Math.sin(timeSeconds * 6) * 3;
      ctx.beginPath();
      ctx.arc(0, 0, glowRadius, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(0, 229, 255, 0.16)';
      ctx.fill();
    }

    // Selection ring
    if (s.selected) {
      ctx.beginPath();
      ctx.arc(0, 0, SOLENOID.RADIUS + 5, 0, Math.PI * 2);
      ctx.strokeStyle = SOLENOID.SELECTED_COLOR;
      ctx.lineWidth = 2;
      ctx.stroke();
    }

    // Solenoid housing
    ctx.beginPath();
    ctx.arc(0, 0, SOLENOID.RADIUS, 0, Math.PI * 2);
    ctx.fillStyle = s.active ? '#10354d' : '#162538';
    ctx.fill();
    ctx.strokeStyle = s.active ? SOLENOID.ACTIVE_COLOR : SOLENOID.INACTIVE_COLOR;
    ctx.lineWidth = 3;
    ctx.stroke();

    // Coil indicator bars
    ctx.strokeStyle = s.active ? SOLENOID.ACTIVE_COLOR : '#4a6b8a';
    ctx.lineWidth = 2;
    for (let offset = -8; offset <= 8; offset += 8) {
      ctx.beginPath();
      ctx.moveTo(-10, offset);
      ctx.lineTo(10, offset);
      ctx.stroke();
    }

    // Magnetic plunger & alignment target (pointing inward toward cyclotron core)
    const inwardAngle = s.angle + Math.PI;
    const strokeDist = s.plungerPos * CONFIG.PLUNGER.MAX_STROKE;
    const targetDist = CONFIG.PLUNGER.ALIGN_TARGET * CONFIG.PLUNGER.MAX_STROKE;

    ctx.save();
    ctx.rotate(inwardAngle);

    // Alignment target marker
    ctx.beginPath();
    ctx.arc(SOLENOID.RADIUS + targetDist, 0, 5, 0, Math.PI * 2);
    ctx.strokeStyle = s.aligned ? CONFIG.PLUNGER.ALIGNED_COLOR : 'rgba(255, 209, 102, 0.55)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Plunger rod
    ctx.beginPath();
    ctx.moveTo(SOLENOID.RADIUS - 4, 0);
    ctx.lineTo(SOLENOID.RADIUS + strokeDist, 0);
    ctx.strokeStyle = s.aligned ? CONFIG.PLUNGER.ALIGNED_COLOR : '#9cc2e6';
    ctx.lineWidth = 4;
    ctx.stroke();

    // Plunger head
    ctx.beginPath();
    ctx.arc(SOLENOID.RADIUS + strokeDist, 0, 4, 0, Math.PI * 2);
    ctx.fillStyle = s.aligned ? CONFIG.PLUNGER.ALIGNED_COLOR : '#e2ecf7';
    ctx.fill();

    ctx.restore();

    // Proximity prompt
    if (inRange) {
      ctx.fillStyle = '#ffd166';
      ctx.font = 'bold 11px "Segoe UI", system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('[E / Click]', 0, -SOLENOID.RADIUS - 12);
    }

    ctx.restore();
  });
}

/**
 * Draws the player unit with movement animation.
 */
function drawPlayer(ctx, player, timeSeconds) {
  const { PLAYER } = CONFIG;

  ctx.save();
  ctx.translate(player.x, player.y);
  if (player.hitCooldown > 0 && Math.floor(player.hitCooldown * 16) % 2 === 0) {
    ctx.globalAlpha = 0.45;
  }

  // Movement thruster / pulse aura
  if (player.isMoving) {
    const pulseRadius = player.radius + 6 + Math.sin(timeSeconds * 16) * 2.5;
    ctx.beginPath();
    ctx.arc(0, 0, pulseRadius, 0, Math.PI * 2);
    ctx.strokeStyle = PLAYER.THRUSTER_COLOR;
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  ctx.rotate(player.angle);

  // Outer chassis
  ctx.beginPath();
  ctx.arc(0, 0, player.radius, 0, Math.PI * 2);
  ctx.fillStyle = '#182b44';
  ctx.fill();
  ctx.strokeStyle = PLAYER.COLOR;
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // Inner magnetic core
  ctx.beginPath();
  ctx.arc(0, 0, player.radius * 0.45, 0, Math.PI * 2);
  ctx.fillStyle = PLAYER.CORE_COLOR;
  ctx.fill();

  // Directional emitter / visor
  ctx.beginPath();
  ctx.moveTo(player.radius * 0.55, -5);
  ctx.lineTo(player.radius + 4, 0);
  ctx.lineTo(player.radius * 0.55, 5);
  ctx.closePath();
  ctx.fillStyle = PLAYER.CORE_COLOR;
  ctx.fill();

  ctx.restore();
}

/**
 * Draws the polished laboratory HUD (level, friction, solenoid status, pin-locks, energy, sequence).
 */
function drawHUD(ctx, state) {
  const pad = CONFIG.LAB.CHAMBER_PADDING;
  const levelCfg = LEVELS[state.currentLevel];
  const frictionCfg = state.frictionMode === 'zero' ? CONFIG.FRICTION.ZERO : CONFIG.FRICTION.HIGH;
  const activeSolenoids = state.solenoids.filter((s) => s.active).length;
  const unlockedLocks = state.pinLocks.filter((p) => p.unlocked).length;

  // Top-left: Level & Friction state
  ctx.textAlign = 'left';
  ctx.fillStyle = CONFIG.COLORS.TEXT_PRIMARY;
  ctx.font = 'bold 14px "Segoe UI", system-ui, sans-serif';
  const totalLevels = Object.keys(LEVELS).length;
  ctx.fillText(
    `LEVEL ${state.currentLevel}/${totalLevels} — ${levelCfg ? levelCfg.name : ''}`,
    pad + 14,
    pad + 22
  );

  ctx.fillStyle = frictionCfg.COLOR;
  ctx.font = 'bold 12px "Segoe UI", system-ui, sans-serif';
  ctx.fillText(`FRICTION: ${frictionCfg.LABEL} [F]`, pad + 14, pad + 42);

  // Top-center: Solenoid & Pin-Lock progress
  ctx.textAlign = 'center';
  ctx.fillStyle = CONFIG.COLORS.ACCENT_CYAN;
  ctx.font = 'bold 12px "Segoe UI", system-ui, sans-serif';
  ctx.fillText(
    `SOLENOIDS: ${activeSolenoids}/${state.solenoids.length} ACTIVE   |   PIN-LOCKS: ${unlockedLocks}/${state.pinLocks.length} UNLOCKED`,
    CONFIG.LAB.RING_CENTER_X,
    pad + 22
  );

  if (levelCfg && levelCfg.tutorialHint) {
    ctx.fillStyle = 'rgba(226, 236, 247, 0.72)';
    ctx.font = '11px "Segoe UI", system-ui, sans-serif';
    ctx.fillText(levelCfg.tutorialHint, CONFIG.LAB.RING_CENTER_X, pad + 42);
  }

  // Top-right: Pulse Energy & Half-Life bar
  const barX = CONFIG.CANVAS_WIDTH - pad - 216;
  const barY = pad + 12;
  const barW = 200;
  const barH = 14;
  const ratio = state.energy / state.maxEnergy;

  ctx.fillStyle = 'rgba(11, 18, 30, 0.85)';
  ctx.fillRect(barX - 4, barY - 4, barW + 8, barH + 8);
  ctx.strokeStyle = CONFIG.COLORS.CHAMBER_BORDER;
  ctx.lineWidth = 1;
  ctx.strokeRect(barX - 4, barY - 4, barW + 8, barH + 8);

  ctx.fillStyle = state.energy <= CONFIG.ENERGY.LOW_THRESHOLD ? '#ff5c5c' : '#00e5ff';
  ctx.fillRect(barX, barY, barW * ratio, barH);

  ctx.fillStyle = CONFIG.COLORS.TEXT_PRIMARY;
  ctx.font = 'bold 12px "Segoe UI", system-ui, sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText(`ENERGY ${Math.ceil(state.energy)}% (t½ ${state.halfLife}s)`, barX, barY + 30);

  // Bottom-center: Rhythmic Sequence indicator
  const { sequence } = state;
  const seqX = CONFIG.LAB.RING_CENTER_X;
  const seqY = CONFIG.CANVAS_HEIGHT - pad - 18;
  const nextId = sequence.order[sequence.index] || 'DONE';
  ctx.textAlign = 'center';
  ctx.font = 'bold 13px "Segoe UI", system-ui, sans-serif';
  if (sequence.status === 'failed') {
    ctx.fillStyle = CONFIG.SEQUENCE.FAIL_COLOR;
    ctx.fillText('SEQUENCE RESET — ALIGN IN ORDER!', seqX, seqY);
  } else if (sequence.status === 'stageClear') {
    ctx.fillStyle = CONFIG.PIN_LOCK.UNLOCKED_COLOR;
    ctx.fillText(`STAGE ${sequence.stageIndex}/${sequence.stages.length} COMPLETE — NEXT STAGE ACTIVE!`, seqX, seqY);
  } else if (sequence.status === 'success') {
    ctx.fillStyle = CONFIG.PIN_LOCK.UNLOCKED_COLOR;
    ctx.fillText('SEQUENCE COMPLETE — ALL PIN-LOCKS ACTUATED', seqX, seqY);
  } else {
    ctx.fillStyle = CONFIG.SEQUENCE.TARGET_COLOR;
    const stagePrefix = sequence.stages ? `STAGE ${sequence.stageIndex + 1}/${sequence.stages.length}  |  ` : '';
    ctx.fillText(
      `${stagePrefix}SEQUENCE: ${sequence.order.join(' → ')}  |  NEXT: ${nextId}  (${sequence.timer.toFixed(1)}s)`,
      seqX,
      seqY
    );
  }
}

/**
 * Renders the current game state to the HTML5 Canvas.
 */
export function render(ctx, state) {
  const timeSeconds = state.lastTimestamp * 0.001;

  drawLabBackground(ctx);
  drawCyclotronRings(ctx, timeSeconds);
  drawSolenoidMounts(ctx, state.solenoidMounts, timeSeconds);
  drawParticleTrails(ctx, state.particleTrails);
  drawPinLocks(ctx, state.pinLocks, state.solenoids);
  drawSolenoids(ctx, state.solenoids, state.player, timeSeconds);
  drawPlayer(ctx, state.player, timeSeconds);
  drawHUD(ctx, state);

  // Screen overlays (Menu, Paused, Game Over, Level Complete)
  if (state.screen === 'menu') {
    ctx.fillStyle = 'rgba(7, 11, 18, 0.86)';
    ctx.fillRect(0, 0, CONFIG.CANVAS_WIDTH, CONFIG.CANVAS_HEIGHT);

    ctx.textAlign = 'center';
    ctx.fillStyle = CONFIG.COLORS.ACCENT_CYAN;
    ctx.font = 'bold 42px "Segoe UI", system-ui, sans-serif';
    ctx.fillText(CONFIG.TITLE, CONFIG.LAB.RING_CENTER_X, CONFIG.LAB.RING_CENTER_Y - 60);

    ctx.fillStyle = CONFIG.COLORS.TEXT_PRIMARY;
    ctx.font = '16px "Segoe UI", system-ui, sans-serif';
    ctx.fillText(
      'Pulse magnetic plungers in sequence before half-life energy decays.',
      CONFIG.LAB.RING_CENTER_X,
      CONFIG.LAB.RING_CENTER_Y - 14
    );

    ctx.fillStyle = CONFIG.SEQUENCE.TARGET_COLOR;
    ctx.font = 'bold 18px "Segoe UI", system-ui, sans-serif';
    ctx.fillText(
      'Press [Enter] or Click to Start Level 1  |  Select Level: [1] [2] [3] [4] [5]',
      CONFIG.LAB.RING_CENTER_X,
      CONFIG.LAB.RING_CENTER_Y + 36
    );
  } else if (state.screen === 'paused') {
    ctx.fillStyle = 'rgba(7, 11, 18, 0.72)';
    ctx.fillRect(0, 0, CONFIG.CANVAS_WIDTH, CONFIG.CANVAS_HEIGHT);

    ctx.textAlign = 'center';
    ctx.fillStyle = CONFIG.COLORS.ACCENT_CYAN;
    ctx.font = 'bold 36px "Segoe UI", system-ui, sans-serif';
    ctx.fillText('PAUSED', CONFIG.LAB.RING_CENTER_X, CONFIG.LAB.RING_CENTER_Y - 16);

    ctx.fillStyle = CONFIG.COLORS.TEXT_PRIMARY;
    ctx.font = '16px "Segoe UI", system-ui, sans-serif';
    ctx.fillText(
      'Press [P] or [Esc] to Resume  |  Press [R] to Restart',
      CONFIG.LAB.RING_CENTER_X,
      CONFIG.LAB.RING_CENTER_Y + 24
    );
  } else if (state.screen === 'gameOver') {
    ctx.fillStyle = 'rgba(20, 6, 10, 0.82)';
    ctx.fillRect(0, 0, CONFIG.CANVAS_WIDTH, CONFIG.CANVAS_HEIGHT);

    ctx.textAlign = 'center';
    ctx.fillStyle = CONFIG.SEQUENCE.FAIL_COLOR;
    ctx.font = 'bold 38px "Segoe UI", system-ui, sans-serif';
    ctx.fillText('CONTAINMENT FAILURE — ENERGY DEPLETED', CONFIG.LAB.RING_CENTER_X, CONFIG.LAB.RING_CENTER_Y - 20);

    ctx.fillStyle = CONFIG.COLORS.TEXT_PRIMARY;
    ctx.font = '16px "Segoe UI", system-ui, sans-serif';
    ctx.fillText(
      'Press [R], [Enter], or Click to Restart Level',
      CONFIG.LAB.RING_CENTER_X,
      CONFIG.LAB.RING_CENTER_Y + 24
    );
  } else if (state.screen === 'levelComplete') {
    ctx.fillStyle = 'rgba(7, 11, 18, 0.78)';
    ctx.fillRect(0, 0, CONFIG.CANVAS_WIDTH, CONFIG.CANVAS_HEIGHT);

    ctx.textAlign = 'center';
    ctx.fillStyle = CONFIG.PIN_LOCK.UNLOCKED_COLOR;
    ctx.font = 'bold 34px "Segoe UI", system-ui, sans-serif';
    const title = state.currentLevel < Object.keys(LEVELS).length
      ? `LEVEL ${state.currentLevel} COMPLETE`
      : 'ALL LEVELS COMPLETE — CONTAINMENT SECURED!';
    ctx.fillText(title, CONFIG.LAB.RING_CENTER_X, CONFIG.LAB.RING_CENTER_Y - 20);

    ctx.fillStyle = CONFIG.COLORS.TEXT_PRIMARY;
    ctx.font = '16px "Segoe UI", system-ui, sans-serif';
    const nextCfg = LEVELS[state.currentLevel + 1];
    const prompt = nextCfg
      ? `Press [Enter] or Click to launch Level ${nextCfg.id}: ${nextCfg.name}`
      : 'Press [Enter] or Click to replay from Level 1';
    ctx.fillText(prompt, CONFIG.LAB.RING_CENTER_X, CONFIG.LAB.RING_CENTER_Y + 24);
  }
}
