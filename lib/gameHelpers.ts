// Helper functions for game logic and keyboard handling

export const GAME_KEYS = {
  MOVEMENT: {
    UP: ["ArrowUp", "w", "W"],
    DOWN: ["ArrowDown", "s", "S"],
    LEFT: ["ArrowLeft", "a", "A"],
    RIGHT: ["ArrowRight", "d", "D"],
  },
  ACTIONS: {
    SPACE: " ",
    ESCAPE: ["Escape", "q", "Q"],
    ENTER: "Enter",
  },
} as const;

export const isMovementKey = (
  key: string,
  direction: keyof typeof GAME_KEYS.MOVEMENT
): boolean => {
  return GAME_KEYS.MOVEMENT[direction].includes(key as never);
};

export const isActionKey = (
  key: string,
  action: keyof typeof GAME_KEYS.ACTIONS
): boolean => {
  const actionKeys = GAME_KEYS.ACTIONS[action];
  return Array.isArray(actionKeys)
    ? actionKeys.includes(key)
    : actionKeys === key;
};

export const getOppositeDirection = (direction: { x: number; y: number }) => {
  return { x: -direction.x, y: -direction.y };
};

export const canChangeDirection = (
  currentDirection: { x: number; y: number },
  newDirection: { x: number; y: number }
): boolean => {
  // Prevent reversing direction (snake can't go backwards)
  return !(
    currentDirection.x === -newDirection.x &&
    currentDirection.y === -newDirection.y
  );
};

export const generateScoreMessage = (score: number): string => {
  if (score === 0) return "Better luck next time! 🐍";
  if (score < 50) return `Not bad! Score: ${score} 🐍`;
  if (score < 100) return `Good job! Score: ${score} 🐍🎉`;
  return `Excellent! Score: ${score} 🐍🏆`;
};

export const getGameSpeed = (level: number): number => {
  return Math.max(50, 500 - (level - 1) * 50);
};
