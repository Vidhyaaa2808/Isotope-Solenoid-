import { CONFIG } from './config.js';
import { createInitialState } from './state.js';
import { createInputHandler } from './input.js';
import { update } from './game.js';
import { render } from './renderer.js';

/**
 * Game entry point.
 */
function init() {
  const canvas = document.getElementById('gameCanvas');
  if (!canvas) {
    throw new Error('Could not find #gameCanvas element.');
  }

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Could not initialize 2D rendering context.');
  }

  canvas.width = CONFIG.CANVAS_WIDTH;
  canvas.height = CONFIG.CANVAS_HEIGHT;

  const state = createInitialState();
  const input = createInputHandler(canvas);
  state.isRunning = true;

  function frame(timestamp) {
    const dt = state.lastTimestamp ? Math.min((timestamp - state.lastTimestamp) / 1000, 0.1) : 0;
    state.lastTimestamp = timestamp;
    state.deltaTime = dt;
    update(state, input, dt);
    render(ctx, state, input);
    if (state.isRunning) {
      requestAnimationFrame(frame);
    }
  }

  requestAnimationFrame(frame);
}

window.addEventListener('DOMContentLoaded', init);
