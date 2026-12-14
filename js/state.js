/**
 * Custom game-state variables and state factory.
 */
export function createInitialState() {
  return {
    screen: 'menu', // 'menu' | 'playing' | 'paused' | 'levelComplete' | 'gameOver'
    currentLevel: 1,
    isRunning: false,
    lastTimestamp: 0,
  };
}
