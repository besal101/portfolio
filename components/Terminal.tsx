"use client";

import KeyboardManager from "@/lib/keyboardManager";
import { findCommandMatch } from "@/lib/terminalHelpers";
import { ArrowUp, CornerDownLeft, Server, Zap } from "lucide-react";
import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import { useTerminal } from "../hooks/useTerminal";
import GameSelector from "./GameSelector";
import SnakeGame from "./SnakeGame";
import TerminalOutput from "./TerminalOutput";
import TetrisGame from "./TetrisGame";

interface TerminalProps {
  onCommandExecute?: (command: string) => void;
}

export interface TerminalRef {
  executeCommand: (command: string) => void;
}

const Terminal = forwardRef<TerminalRef, TerminalProps>(
  ({ onCommandExecute }, ref) => {
    const [input, setInput] = useState("");
    const [ghost, setGhost] = useState("");
    const inputRef = useRef<HTMLInputElement>(null);
    const screenRef = useRef<HTMLDivElement>(null);

    const {
      output,
      history,
      historyIndex,
      executeCommand,
      updateHistoryIndex,
      isGameActive,
      gameType,
      handleGameSelect,
      handleGameEnd,
      handleGameExit,
    } = useTerminal();

    // Expose executeCommand to parent component
    useImperativeHandle(ref, () => ({
      executeCommand,
    }));

    // Focus input when terminal is clicked
    const handleTerminalClick = () => {
      inputRef.current?.focus();
    };

    // Auto-scroll to bottom
    useEffect(() => {
      if (screenRef.current) {
        screenRef.current.scrollTo({
          top: screenRef.current.scrollHeight,
          behavior: "smooth",
        });
      }
    }, [output]);

    // Manage keyboard manager modes based on game state
    useEffect(() => {
      const keyboardManager = KeyboardManager.getInstance();

      if (isGameActive) {
        if (gameType === "selector") {
          keyboardManager.setMode("game-selector");
        } else if (gameType === "snake" || gameType === "tetris") {
          keyboardManager.setMode("game-playing");
        }
        if (inputRef.current) {
          inputRef.current.blur();
        }
      } else {
        keyboardManager.setMode("terminal");
        if (inputRef.current) {
          inputRef.current.focus();
        }
      }
    }, [isGameActive, gameType]);

    // Tab key handler for autocompletion
    useEffect(() => {
      const handleGlobalKeyDown = (e: KeyboardEvent) => {
        if (
          e.key === "Tab" &&
          !isGameActive &&
          document.activeElement === inputRef.current
        ) {
          e.preventDefault();
          e.stopPropagation();

          if (ghost) {
            const newValue = input + ghost;
            setInput(newValue + " ");
            setGhost("");
          }
        }
      };

      document.addEventListener("keydown", handleGlobalKeyDown, true);
      return () => {
        document.removeEventListener("keydown", handleGlobalKeyDown, true);
      };
    }, [input, ghost, isGameActive]);

    // Handle command execution
    const handleSubmit = () => {
      if (!input.trim()) return;

      executeCommand(input.trim());
      onCommandExecute?.(input.trim());
      setInput("");
      setGhost("");
    };

    // Handle input changes and ghost text
    const handleInputChange = (value: string) => {
      setInput(value);
      updateGhostText(value);
    };

    const updateGhostText = (value: string) => {
      const ghostText = findCommandMatch(value);
      setGhost(ghostText);
    };

    // Handle keyboard events
    const handleKeyDown = (e: React.KeyboardEvent) => {
      if (isGameActive) {
        return;
      }

      switch (e.key) {
        case "Enter":
          e.preventDefault();
          handleSubmit();
          break;

        case "ArrowUp":
          e.preventDefault();
          if (history.length > 0) {
            const newIndex = Math.max(0, historyIndex - 1);
            updateHistoryIndex(newIndex);
            const command = history[newIndex] || "";
            setInput(command);
            updateGhostText(command);
          }
          break;

        case "ArrowDown":
          e.preventDefault();
          if (history.length > 0) {
            const newIndex = Math.min(history.length, historyIndex + 1);
            updateHistoryIndex(newIndex);
            const command =
              newIndex === history.length ? "" : history[newIndex] || "";
            setInput(command);
            updateGhostText(command);
          }
          break;

        case "Tab":
          e.preventDefault();
          if (ghost) {
            const newValue = input + ghost;
            setInput(newValue + " ");
            setGhost("");
          }
          break;
      }
    };

    return (
      <section
        className="relative rounded-xl border border-zinc-800 bg-zinc-950/50 backdrop-blur-xl ring-1 ring-white/5 shadow-[0_0_0_1px_rgba(24,24,27,0.6),0_20px_60px_-20px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.04)] overflow-hidden animate-fade-in-delay cursor-text"
        onClick={handleTerminalClick}
      >
        {/* Subtle inner light sweep */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(150%_60%_at_50%_-20%,rgba(255,255,255,0.06),transparent_60%)]" />

        {/* Title bar */}
        <div className="relative flex items-center justify-between px-3 sm:px-4 py-2 border-b border-zinc-800 bg-zinc-950/40 backdrop-blur-xl">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-red-500/80 border border-red-400/50 shadow-[0_0_0_1px_rgba(255,255,255,0.06)]" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80 border border-amber-300/60 shadow-[0_0_0_1px_rgba(255,255,255,0.06)]" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80 border border-emerald-400/60 shadow-[0_0_0_1px_rgba(255,255,255,0.06)]" />
            </div>
            <div className="ml-2 flex items-center gap-2 text-xs text-zinc-400">
              <Server className="h-3.5 w-3.5" strokeWidth={1.5} />
              <span>guest@portfolio:~</span>
            </div>
          </div>

          <div className="hidden sm:flex items-center gap-3 text-[11px] text-zinc-500">
            <div className="hidden md:flex items-center gap-1">
              <ArrowUp className="h-3.5 w-3.5" strokeWidth={1.5} />
              <span>history</span>
            </div>
            <div className="hidden md:flex items-center gap-1">
              <CornerDownLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
              <span>run</span>
            </div>
            <div className="flex items-center gap-1">
              <Zap className="h-3.5 w-3.5" strokeWidth={1.5} />
              <span>tab to autocomplete</span>
            </div>
          </div>
        </div>

        {/* Screen */}
        <div
          ref={screenRef}
          className="relative h-[60vh] sm:h-[64vh] overflow-y-auto px-3 sm:px-4 py-4 font-mono text-[13px] leading-6 tracking-tight scroll-smooth"
        >
          {/* Boot banner */}
          {!isGameActive && (
            <pre className="whitespace-pre-wrap text-zinc-400 mb-4">
              <span className="text-emerald-400">/\</span> Terminal Portfolio
              v1.0
              {"\n"}
              Type <span className="text-emerald-400">help</span> to list
              commands. Try: <span className="text-emerald-400">about</span>,{" "}
              <span className="text-emerald-400">experience</span>,{" "}
              <span className="text-emerald-400">skills</span>,{" "}
              <span className="text-emerald-400">projects</span>,{" "}
              <span className="text-emerald-400">snake</span>.
            </pre>
          )}

          {/* Game Area */}
          {isGameActive && gameType === "selector" && (
            <GameSelector
              onGameSelect={handleGameSelect}
              onExit={handleGameExit}
            />
          )}

          {isGameActive && gameType === "snake" && (
            <SnakeGame onGameEnd={handleGameEnd} onExit={handleGameExit} />
          )}

          {isGameActive && gameType === "tetris" && (
            <TetrisGame onGameEnd={handleGameEnd} onExit={handleGameExit} />
          )}

          {/* Output */}
          {!isGameActive && <TerminalOutput output={output} />}

          {/* Input prompt */}
          {!isGameActive && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSubmit();
              }}
              className="mt-3 flex items-center gap-2"
            >
              <div className="shrink-0 text-emerald-400">
                <span className="text-emerald-400">guest@portfolio</span>
                <span className="text-zinc-500">:</span>
                <span className="text-sky-400">~</span>
                <span className="text-zinc-500">$</span>
              </div>
              <div className="relative flex-1">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => handleInputChange(e.target.value)}
                  onKeyDown={(e) => {
                    if (isGameActive) {
                      return;
                    }

                    if (e.key === "Tab") {
                      e.preventDefault();
                      e.stopPropagation();
                    }
                    handleKeyDown(e);
                  }}
                  className="w-full bg-transparent border-none outline-none text-zinc-100 placeholder-zinc-600 terminal-input"
                  placeholder="Type a command and press Enter..."
                  spellCheck={false}
                  autoComplete="off"
                  autoFocus
                  tabIndex={0}
                />
                {ghost && (
                  <div className="absolute inset-0 pointer-events-none text-zinc-600 select-none">
                    <span className="invisible">{input}</span>
                    <span>{ghost}</span>
                  </div>
                )}
              </div>
            </form>
          )}
        </div>
      </section>
    );
  }
);

Terminal.displayName = "Terminal";

export default Terminal;
