import { CONFIG } from './config.js';

/**
 * Renders the current game state to the HTML5 Canvas.
 */
export function render(ctx, state) {
  ctx.fillStyle = CONFIG.COLORS.BACKGROUND;
  ctx.fillRect(0, 0, CONFIG.CANVAS_WIDTH, CONFIG.CANVAS_HEIGHT);

  ctx.fillStyle = CONFIG.COLORS.ACCENT_CYAN;
  ctx.font = 'bold 28px "Segoe UI", system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(CONFIG.TITLE, CONFIG.CANVAS_WIDTH / 2, CONFIG.CANVAS_HEIGHT / 2 - 16);

  ctx.fillStyle = CONFIG.COLORS.TEXT_PRIMARY;
  ctx.font = '16px "Segoe UI", system-ui, sans-serif';
  ctx.fillText(
    `Phase 01 Ready — Screen: ${state.screen} | Level: ${state.currentLevel}`,
    CONFIG.CANVAS_WIDTH / 2,
    CONFIG.CANVAS_HEIGHT / 2 + 20
  );
}
