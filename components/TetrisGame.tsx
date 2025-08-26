"use client";

import KeyboardManager from "@/lib/keyboardManager";
import { useCallback, useEffect, useRef, useState } from "react";

interface TetrisGameProps {
  onGameEnd: (score: number) => void;
  onExit: () => void;
}

type TetrominoType = "I" | "O" | "T" | "S" | "Z" | "J" | "L";

interface Position {
  x: number;
  y: number;
}

interface Tetromino {
  type: TetrominoType;
  shape: number[][];
  position: Position;
  color: string;
}

const BOARD_WIDTH = 10;
const BOARD_HEIGHT = 20;
const EMPTY_CELL = 0;

const TETROMINOS: Record<
  TetrominoType,
  { shape: number[][][]; color: string }
> = {
  I: {
    shape: [[[1, 1, 1, 1]], [[1], [1], [1], [1]]],
    color: "bg-cyan-400",
  },
  O: {
    shape: [
      [
        [1, 1],
        [1, 1],
      ],
    ],
    color: "bg-yellow-400",
  },
  T: {
    shape: [
      [
        [0, 1, 0],
        [1, 1, 1],
      ],
      [
        [1, 0],
        [1, 1],
        [1, 0],
      ],
      [
        [1, 1, 1],
        [0, 1, 0],
      ],
      [
        [0, 1],
        [1, 1],
        [0, 1],
      ],
    ],
    color: "bg-purple-400",
  },
  S: {
    shape: [
      [
        [0, 1, 1],
        [1, 1, 0],
      ],
      [
        [1, 0],
        [1, 1],
        [0, 1],
      ],
    ],
    color: "bg-green-400",
  },
  Z: {
    shape: [
      [
        [1, 1, 0],
        [0, 1, 1],
      ],
      [
        [0, 1],
        [1, 1],
        [1, 0],
      ],
    ],
    color: "bg-red-400",
  },
  J: {
    shape: [
      [
        [1, 0, 0],
        [1, 1, 1],
      ],
      [
        [1, 1],
        [1, 0],
        [1, 0],
      ],
      [
        [1, 1, 1],
        [0, 0, 1],
      ],
      [
        [0, 1],
        [0, 1],
        [1, 1],
      ],
    ],
    color: "bg-blue-400",
  },
  L: {
    shape: [
      [
        [0, 0, 1],
        [1, 1, 1],
      ],
      [
        [1, 0],
        [1, 0],
        [1, 1],
      ],
      [
        [1, 1, 1],
        [1, 0, 0],
      ],
      [
        [1, 1],
        [0, 1],
        [0, 1],
      ],
    ],
    color: "bg-orange-400",
  },
};

const TetrisGame: React.FC<TetrisGameProps> = ({ onGameEnd, onExit }) => {
  const [board, setBoard] = useState<number[][]>(() =>
    Array(BOARD_HEIGHT)
      .fill(null)
      .map(() => Array(BOARD_WIDTH).fill(EMPTY_CELL))
  );
  const [currentPiece, setCurrentPiece] = useState<Tetromino | null>(null);
  const [nextPiece, setNextPiece] = useState<TetrominoType | null>(null);
  const [score, setScore] = useState(0);
  const [level, setLevel] = useState(1);
  const [lines, setLines] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [gameStarted, setGameStarted] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const gameLoopRef = useRef<NodeJS.Timeout | null>(null);
  const dropSpeed = useRef(Math.max(50, 500 - (level - 1) * 50));

  const getRandomTetromino = (): TetrominoType => {
    const types: TetrominoType[] = ["I", "O", "T", "S", "Z", "J", "L"];
    return types[Math.floor(Math.random() * types.length)];
  };

  const createTetromino = (type: TetrominoType): Tetromino => {
    const tetrominoData = TETROMINOS[type];
    return {
      type,
      shape: tetrominoData.shape[0],
      position: { x: Math.floor(BOARD_WIDTH / 2) - 1, y: 0 },
      color: tetrominoData.color,
    };
  };

  const isValidPosition = useCallback(
    (piece: Tetromino, newBoard?: number[][]) => {
      const boardToCheck = newBoard || board;

      for (let y = 0; y < piece.shape.length; y++) {
        for (let x = 0; x < piece.shape[y].length; x++) {
          if (piece.shape[y][x]) {
            const newX = piece.position.x + x;
            const newY = piece.position.y + y;

            if (
              newX < 0 ||
              newX >= BOARD_WIDTH ||
              newY >= BOARD_HEIGHT ||
              (newY >= 0 && boardToCheck[newY][newX])
            ) {
              return false;
            }
          }
        }
      }
      return true;
    },
    [board]
  );

  const placePiece = useCallback(
    (piece: Tetromino) => {
      const newBoard = board.map((row) => [...row]);

      for (let y = 0; y < piece.shape.length; y++) {
        for (let x = 0; x < piece.shape[y].length; x++) {
          if (piece.shape[y][x]) {
            const boardY = piece.position.y + y;
            const boardX = piece.position.x + x;
            if (boardY >= 0) {
              newBoard[boardY][boardX] = 1;
            }
          }
        }
      }

      return newBoard;
    },
    [board]
  );

  const clearLines = useCallback(
    (newBoard: number[][]) => {
      let linesCleared = 0;
      const clearedBoard = newBoard.filter((row) => {
        const isFull = row.every((cell) => cell !== EMPTY_CELL);
        if (isFull) linesCleared++;
        return !isFull;
      });

      while (clearedBoard.length < BOARD_HEIGHT) {
        clearedBoard.unshift(Array(BOARD_WIDTH).fill(EMPTY_CELL));
      }

      if (linesCleared > 0) {
        const points = [0, 100, 300, 500, 800][linesCleared] * level;
        setScore((prev) => prev + points);
        setLines((prev) => prev + linesCleared);
        setLevel((prev) => Math.floor((lines + linesCleared) / 10) + 1);
      }

      return clearedBoard;
    },
    [level, lines]
  );

  const movePiece = useCallback(
    (direction: "left" | "right" | "down") => {
      if (!currentPiece || gameOver || !gameStarted || isPaused) return;

      const newPiece = {
        ...currentPiece,
        position: { ...currentPiece.position },
      };

      switch (direction) {
        case "left":
          newPiece.position.x--;
          break;
        case "right":
          newPiece.position.x++;
          break;
        case "down":
          newPiece.position.y++;
          break;
      }

      if (isValidPosition(newPiece)) {
        setCurrentPiece(newPiece);
      } else if (direction === "down") {
        // Piece can't move down, place it
        const newBoard = placePiece(currentPiece);
        const clearedBoard = clearLines(newBoard);
        setBoard(clearedBoard);

        // Check for game over
        if (currentPiece.position.y <= 0) {
          setGameOver(true);
          return;
        }

        // Spawn new piece
        if (nextPiece) {
          const newCurrentPiece = createTetromino(nextPiece);
          if (!isValidPosition(newCurrentPiece, clearedBoard)) {
            setGameOver(true);
          } else {
            setCurrentPiece(newCurrentPiece);
            setNextPiece(getRandomTetromino());
          }
        }
      }
    },
    [
      currentPiece,
      gameOver,
      gameStarted,
      isPaused,
      isValidPosition,
      placePiece,
      clearLines,
      nextPiece,
    ]
  );

  const rotatePiece = useCallback(() => {
    if (!currentPiece || gameOver || !gameStarted || isPaused) return;

    const currentRotation = TETROMINOS[currentPiece.type].shape.findIndex(
      (shape) => JSON.stringify(shape) === JSON.stringify(currentPiece.shape)
    );
    const nextRotationIndex =
      (currentRotation + 1) % TETROMINOS[currentPiece.type].shape.length;
    const newShape = TETROMINOS[currentPiece.type].shape[nextRotationIndex];

    const rotatedPiece = { ...currentPiece, shape: newShape };

    if (isValidPosition(rotatedPiece)) {
      setCurrentPiece(rotatedPiece);
    }
  }, [currentPiece, gameOver, gameStarted, isPaused, isValidPosition]);

  // Game loop
  useEffect(() => {
    dropSpeed.current = Math.max(50, 500 - (level - 1) * 50);

    if (gameStarted && !gameOver && !isPaused) {
      gameLoopRef.current = setInterval(() => {
        movePiece("down");
      }, dropSpeed.current);
    }

    return () => {
      if (gameLoopRef.current) {
        clearInterval(gameLoopRef.current);
      }
    };
  }, [gameStarted, gameOver, isPaused, level, movePiece]);

  // Initialize game
  useEffect(() => {
    if (!currentPiece && !nextPiece) {
      setNextPiece(getRandomTetromino());
    }
  }, [currentPiece, nextPiece]);

  // Handle keyboard input via KeyboardManager
  useEffect(() => {
    const keyboardManager = KeyboardManager.getInstance();

    const keyboardHandler = (key: string) => {
      if (key === "Escape" || key === "q") {
        onExit();
        return;
      }

      if (key === " ") {
        if (!gameStarted) {
          setGameStarted(true);
          if (nextPiece) {
            setCurrentPiece(createTetromino(nextPiece));
            setNextPiece(getRandomTetromino());
          }
        } else {
          setIsPaused((prev) => !prev);
        }
        return;
      }

      if (!gameStarted || gameOver || isPaused) return;

      switch (key) {
        case "ArrowLeft":
        case "a":
        case "A":
          movePiece("left");
          break;
        case "ArrowRight":
        case "d":
        case "D":
          movePiece("right");
          break;
        case "ArrowDown":
        case "s":
        case "S":
          movePiece("down");
          break;
        case "ArrowUp":
        case "w":
        case "W":
          rotatePiece();
          break;
      }
    };

    // Register with KeyboardManager
    keyboardManager.setGamePlayingCallbacks({
      onKeyPress: keyboardHandler,
    });

    return () => {
      keyboardManager.setGamePlayingCallbacks(null);
    };
  }, [
    gameStarted,
    gameOver,
    isPaused,
    movePiece,
    rotatePiece,
    onExit,
    nextPiece,
  ]);

  // Handle game end
  useEffect(() => {
    if (gameOver) {
      setTimeout(() => onGameEnd(score), 1000);
    }
  }, [gameOver, score, onGameEnd]);

  const renderBoard = () => {
    const displayBoard = board.map((row) => [...row]);

    // Add current piece to display
    if (currentPiece) {
      for (let y = 0; y < currentPiece.shape.length; y++) {
        for (let x = 0; x < currentPiece.shape[y].length; x++) {
          if (currentPiece.shape[y][x]) {
            const boardY = currentPiece.position.y + y;
            const boardX = currentPiece.position.x + x;
            if (
              boardY >= 0 &&
              boardY < BOARD_HEIGHT &&
              boardX >= 0 &&
              boardX < BOARD_WIDTH
            ) {
              displayBoard[boardY][boardX] = 2; // Current piece
            }
          }
        }
      }
    }

    return displayBoard.map((row, y) => (
      <div key={y} className="flex">
        {row.map((cell, x) => (
          <div
            key={x}
            className={`w-4 h-4 border border-zinc-700/30 ${
              cell === 0
                ? "bg-zinc-900/20"
                : cell === 1
                ? "bg-zinc-400"
                : currentPiece?.color || "bg-white"
            }`}
          />
        ))}
      </div>
    ));
  };

  return (
    <div className="flex flex-col lg:flex-row items-center justify-center gap-6 py-4">
      {/* Game Board */}
      <div className="relative">
        <div className="bg-zinc-950/60 border border-zinc-700 p-2 rounded-lg shadow-lg">
          <div className="flex flex-col">{renderBoard()}</div>
        </div>

        {/* Game Overlays */}
        {!gameStarted && (
          <div className="absolute inset-0 bg-zinc-950/80 backdrop-blur-sm rounded-lg flex items-center justify-center">
            <div className="text-center text-zinc-300">
              <div className="text-lg font-semibold text-emerald-400 mb-2">
                🧩 TETRIS 🧩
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

      {/* Game Info */}
      <div className="text-center lg:text-left space-y-4">
        <div className="bg-zinc-950/40 border border-zinc-700 rounded-lg p-4 space-y-2">
          <div className="text-lg font-bold text-emerald-400">TETRIS</div>
          <div className="text-sm text-zinc-300">
            <div>
              Score: <span className="text-emerald-400">{score}</span>
            </div>
            <div>
              Level: <span className="text-blue-400">{level}</span>
            </div>
            <div>
              Lines: <span className="text-purple-400">{lines}</span>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="bg-zinc-950/40 border border-zinc-700 rounded-lg p-4">
          <div className="text-sm font-semibold text-zinc-300 mb-2">
            Controls:
          </div>
          <div className="text-xs text-zinc-500 space-y-1">
            <div>
              <span className="text-zinc-400">↑/W</span> - Rotate
            </div>
            <div>
              <span className="text-zinc-400">←→/AD</span> - Move
            </div>
            <div>
              <span className="text-zinc-400">↓/S</span> - Drop
            </div>
            <div>
              <span className="px-1 py-0.5 bg-zinc-800 rounded text-zinc-400">
                SPACE
              </span>{" "}
              - Pause
            </div>
            <div>
              <span className="px-1 py-0.5 bg-zinc-800 rounded text-zinc-400">
                ESC/Q
              </span>{" "}
              - Quit
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TetrisGame;
