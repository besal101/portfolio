"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import KeyboardManager from "@/lib/keyboardManager";
import {
  isMovementKey,
  isActionKey,
  canChangeDirection,
  generateScoreMessage,
} from "@/lib/gameHelpers";

interface Position {
  x: number;
  y: number;
}

interface SnakeGameProps {
  onGameEnd: (score: number) => void;
  onExit: () => void;
}

const BOARD_SIZE = 20;
const INITIAL_SNAKE = [{ x: 10, y: 10 }];
const INITIAL_DIRECTION = { x: 0, y: -1 };
const GAME_SPEED = 150;

const SnakeGame: React.FC<SnakeGameProps> = ({ onGameEnd, onExit }) => {
  const [snake, setSnake] = useState<Position[]>(INITIAL_SNAKE);
  const [food, setFood] = useState<Position>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<Position>(INITIAL_DIRECTION);
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [gameStarted, setGameStarted] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const gameLoopRef = useRef<NodeJS.Timeout | null>(null);
  const directionRef = useRef(direction);

  // Generate random food position
  const generateFood = useCallback(() => {
    let newFood: Position;
    do {
      newFood = {
        x: Math.floor(Math.random() * BOARD_SIZE),
        y: Math.floor(Math.random() * BOARD_SIZE),
      };
    } while (
      snake.some(
        (segment) => segment.x === newFood.x && segment.y === newFood.y
      )
    );
    return newFood;
  }, [snake]);

  // Check collision
  const checkCollision = useCallback(
    (head: Position, snakeBody: Position[]) => {
      // Wall collision
      if (
        head.x < 0 ||
        head.x >= BOARD_SIZE ||
        head.y < 0 ||
        head.y >= BOARD_SIZE
      ) {
        return true;
      }
      // Self collision
      return snakeBody.some(
        (segment) => segment.x === head.x && segment.y === head.y
      );
    },
    []
  );

  // Game loop
  const moveSnake = useCallback(() => {
    if (gameOver || isPaused || !gameStarted) return;

    setSnake((prevSnake) => {
      const newSnake = [...prevSnake];
      const head = { ...newSnake[0] };

      head.x += directionRef.current.x;
      head.y += directionRef.current.y;

      if (checkCollision(head, newSnake)) {
        setGameOver(true);
        return prevSnake;
      }

      newSnake.unshift(head);

      // Check if food is eaten
      if (head.x === food.x && head.y === food.y) {
        setScore((prev) => prev + 10);
        setFood(generateFood());
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [gameOver, isPaused, gameStarted, food, checkCollision, generateFood]);

  // Start game loop
  useEffect(() => {
    if (gameStarted && !gameOver && !isPaused) {
      gameLoopRef.current = setInterval(moveSnake, GAME_SPEED);
    } else {
      if (gameLoopRef.current) {
        clearInterval(gameLoopRef.current);
      }
    }

    return () => {
      if (gameLoopRef.current) {
        clearInterval(gameLoopRef.current);
      }
    };
  }, [moveSnake, gameStarted, gameOver, isPaused]);

  // Handle keyboard input
  useEffect(() => {
    const keyboardManager = KeyboardManager.getInstance();

    const keyboardHandler = (key: string) => {
      if (isActionKey(key, "ESCAPE")) {
        onExit();
        return;
      }

      if (isActionKey(key, "SPACE")) {
        if (!gameStarted) {
          setGameStarted(true);
        } else {
          setIsPaused((prev) => !prev);
        }
        return;
      }

      if (!gameStarted || gameOver) return;

      const newDirection = { ...directionRef.current };

      if (isMovementKey(key, "UP") && directionRef.current.y === 0) {
        newDirection.x = 0;
        newDirection.y = -1;
      } else if (isMovementKey(key, "DOWN") && directionRef.current.y === 0) {
        newDirection.x = 0;
        newDirection.y = 1;
      } else if (isMovementKey(key, "LEFT") && directionRef.current.x === 0) {
        newDirection.x = -1;
        newDirection.y = 0;
      } else if (isMovementKey(key, "RIGHT") && directionRef.current.x === 0) {
        newDirection.x = 1;
        newDirection.y = 0;
      }

      directionRef.current = newDirection;
      setDirection(newDirection);
    };

    // Register with KeyboardManager
    keyboardManager.setGamePlayingCallbacks({
      onKeyPress: keyboardHandler,
    });

    return () => {
      keyboardManager.setGamePlayingCallbacks(null);
    };
  }, [gameStarted, gameOver, onExit]);

  // Handle game end
  useEffect(() => {
    if (gameOver) {
      setTimeout(() => onGameEnd(score), 1000);
    }
  }, [gameOver, score, onGameEnd]);

  // Update direction ref
  useEffect(() => {
    directionRef.current = direction;
  }, [direction]);

  // Render game board
  const renderBoard = () => {
    const board = [];

    for (let y = 0; y < BOARD_SIZE; y++) {
      const row = [];
      for (let x = 0; x < BOARD_SIZE; x++) {
        let cellType = "empty";

        // Check if snake head
        if (snake[0] && snake[0].x === x && snake[0].y === y) {
          cellType = "head";
        }
        // Check if snake body
        else if (
          snake.slice(1).some((segment) => segment.x === x && segment.y === y)
        ) {
          cellType = "body";
        }
        // Check if food
        else if (food.x === x && food.y === y) {
          cellType = "food";
        }

        row.push(
          <div
            key={`${x}-${y}`}
            className={`w-3 h-3 border border-zinc-700/30 ${
              cellType === "head"
                ? "bg-emerald-400 shadow-[0_0_4px_rgba(16,185,129,0.6)]"
                : cellType === "body"
                ? "bg-emerald-600"
                : cellType === "food"
                ? "bg-rose-400 shadow-[0_0_4px_rgba(251,113,133,0.6)] animate-pulse"
                : "bg-zinc-900/20"
            }`}
          />
        );
      }
      board.push(
        <div key={y} className="flex">
          {row}
        </div>
      );
    }

    return board;
  };

  return (
    <div className="flex flex-col items-center space-y-4 py-4">
      {/* Game Header */}
      <div className="text-center">
        <div className="text-lg font-bold text-emerald-400">
          🐍 SNAKE GAME 🐍
        </div>
        <div className="text-sm text-zinc-400">
          Score: <span className="text-emerald-400">{score}</span>
        </div>
      </div>

      {/* Game Board */}
      <div className="relative">
        <div className="bg-zinc-950/60 border border-zinc-700 p-2 rounded-lg shadow-lg">
          <div className="flex flex-col gap-0">{renderBoard()}</div>
        </div>

        {/* Game Overlays */}
        {!gameStarted && (
          <div className="absolute inset-0 bg-zinc-950/80 backdrop-blur-sm rounded-lg flex items-center justify-center">
            <div className="text-center text-zinc-300">
              <div className="text-lg font-semibold text-emerald-400 mb-2">
                Ready to Play?
              </div>
              <div className="text-sm">
                Press{" "}
                <span className="px-1 py-0.5 bg-zinc-800 rounded text-emerald-400">
                  SPACE
                </span>{" "}
                to start
              </div>
            </div>
          </div>
        )}

        {isPaused && gameStarted && !gameOver && (
          <div className="absolute inset-0 bg-zinc-950/80 backdrop-blur-sm rounded-lg flex items-center justify-center">
            <div className="text-center text-zinc-300">
              <div className="text-lg font-semibold text-amber-400 mb-2">
                PAUSED
              </div>
              <div className="text-sm">
                Press{" "}
                <span className="px-1 py-0.5 bg-zinc-800 rounded text-amber-400">
                  SPACE
                </span>{" "}
                to resume
              </div>
            </div>
          </div>
        )}

        {gameOver && (
          <div className="absolute inset-0 bg-zinc-950/80 backdrop-blur-sm rounded-lg flex items-center justify-center">
            <div className="text-center text-zinc-300">
              <div className="text-lg font-semibold text-rose-400 mb-2">
                GAME OVER!
              </div>
              <div className="text-sm">
                Final Score: <span className="text-emerald-400">{score}</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Controls */}
      <div className="text-center text-xs text-zinc-500 space-y-1">
        <div>
          Controls: <span className="text-zinc-400">↑↓←→</span> or{" "}
          <span className="text-zinc-400">WASD</span>
        </div>
        <div>
          <span className="px-1 py-0.5 bg-zinc-800 rounded text-zinc-400">
            SPACE
          </span>{" "}
          to pause/resume •{" "}
          <span className="px-1 py-0.5 bg-zinc-800 rounded text-zinc-400">
            ESC
          </span>{" "}
          or{" "}
          <span className="px-1 py-0.5 bg-zinc-800 rounded text-zinc-400">
            Q
          </span>{" "}
          to quit
        </div>
      </div>
    </div>
  );
};

export default SnakeGame;
