"use client";

import KeyboardManager from "@/lib/keyboardManager";
import { useEffect, useRef, useState } from "react";

interface GameSelectorProps {
  onGameSelect: (game: "snake" | "tetris") => void;
  onExit: () => void;
}

const GAMES = [
  {
    id: "snake" as const,
    name: "Snake",
    description: "Classic snake game - eat food and grow!",
    icon: "🐍",
  },
  {
    id: "tetris" as const,
    name: "Tetris",
    description: "Stack falling blocks to clear lines!",
    icon: "🧩",
  },
];

const GameSelector: React.FC<GameSelectorProps> = ({
  onGameSelect,
  onExit,
}) => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selectorRef = useRef<HTMLDivElement>(null);
  const selectedIndexRef = useRef(selectedIndex);
  const onGameSelectRef = useRef(onGameSelect);
  const onExitRef = useRef(onExit);

  // Keep refs up to date
  useEffect(() => {
    selectedIndexRef.current = selectedIndex;
  }, [selectedIndex]);

  useEffect(() => {
    onGameSelectRef.current = onGameSelect;
  }, [onGameSelect]);

  useEffect(() => {
    onExitRef.current = onExit;
  }, [onExit]);

  // Focus the selector when component mounts
  useEffect(() => {
    if (selectorRef.current) {
      selectorRef.current.focus();
    }
  }, []);

  // Set up keyboard manager
  useEffect(() => {
    const keyboardManager = KeyboardManager.getInstance();

    keyboardManager.setGameSelectorCallbacks({
      onMoveUp: () =>
        setSelectedIndex((prev) => (prev === 0 ? GAMES.length - 1 : prev - 1)),
      onMoveDown: () =>
        setSelectedIndex((prev) => (prev === GAMES.length - 1 ? 0 : prev + 1)),
      onSelect: () =>
        onGameSelectRef.current(GAMES[selectedIndexRef.current].id),
      onExit: () => onExitRef.current(),
    });

    keyboardManager.startListening();

    return () => {
      keyboardManager.setGameSelectorCallbacks(null);
    };
  }, []);

  return (
    <div
      ref={selectorRef}
      className="flex flex-col items-center space-y-6 py-8 outline-none"
      tabIndex={0}
      autoFocus
    >
      <div className="text-center">
        <div className="text-xl font-bold text-emerald-400 mb-2">ARCADE</div>
        <div className="text-sm text-zinc-400">Select a game to play</div>
      </div>

      <div className="space-y-3">
        {GAMES.map((game, index) => (
          <div
            key={game.id}
            className={`
              flex items-center space-x-4 p-4 rounded-lg border transition-all duration-200 cursor-pointer
              ${
                index === selectedIndex
                  ? "border-emerald-400/50 bg-emerald-400/10 text-emerald-400"
                  : "border-zinc-700 bg-zinc-800/50 text-zinc-300 hover:border-zinc-600"
              }
            `}
            onClick={() => onGameSelect(game.id)}
          >
            <div className="text-2xl">{game.icon}</div>
            <div>
              <div className="font-semibold">{game.name}</div>
              <div className="text-sm text-zinc-500">{game.description}</div>
            </div>
            {index === selectedIndex && (
              <div className="ml-auto text-emerald-400">→</div>
            )}
          </div>
        ))}
      </div>

      <div className="text-center text-xs text-zinc-500 space-y-1">
        <div>
          Use <span className="text-zinc-400">↑↓</span> or{" "}
          <span className="text-zinc-400">WS</span> to navigate
        </div>
        <div>
          <span className="px-1 py-0.5 bg-zinc-800 rounded text-zinc-400">
            ENTER
          </span>{" "}
          or{" "}
          <span className="px-1 py-0.5 bg-zinc-800 rounded text-zinc-400">
            SPACE
          </span>{" "}
          to select •{" "}
          <span className="px-1 py-0.5 bg-zinc-800 rounded text-zinc-400">
            ESC
          </span>{" "}
          or{" "}
          <span className="px-1 py-0.5 bg-zinc-800 rounded text-zinc-400">
            Q
          </span>{" "}
          to exit
        </div>
      </div>
    </div>
  );
};

export default GameSelector;
