// Global keyboard event manager for centralized keyboard handling
class KeyboardManager {
  private static instance: KeyboardManager;
  private isListening = false;
  private currentMode: "terminal" | "game-selector" | "game-playing" | null =
    null;
  private gameSelectorCallbacks: {
    onMoveUp: () => void;
    onMoveDown: () => void;
    onSelect: () => void;
    onExit: () => void;
  } | null = null;
  private gamePlayingCallbacks: {
    onKeyPress: (key: string) => void;
  } | null = null;

  private constructor() {
    this.handleKeyDown = this.handleKeyDown.bind(this);
  }

  static getInstance(): KeyboardManager {
    if (!KeyboardManager.instance) {
      KeyboardManager.instance = new KeyboardManager();
    }
    return KeyboardManager.instance;
  }

  private handleKeyDown(e: KeyboardEvent) {
    if (this.currentMode === "game-selector" && this.gameSelectorCallbacks) {
      e.preventDefault();
      e.stopPropagation();

      switch (e.key) {
        case "ArrowUp":
        case "w":
        case "W":
          this.gameSelectorCallbacks.onMoveUp();
          break;
        case "ArrowDown":
        case "s":
        case "S":
          this.gameSelectorCallbacks.onMoveDown();
          break;
        case "Enter":
        case " ":
          this.gameSelectorCallbacks.onSelect();
          break;
        case "Escape":
        case "q":
          this.gameSelectorCallbacks.onExit();
          break;
      }
    } else if (
      this.currentMode === "game-playing" &&
      this.gamePlayingCallbacks
    ) {
      e.preventDefault();
      e.stopPropagation();
      this.gamePlayingCallbacks.onKeyPress(e.key);
    }
  }

  startListening() {
    if (!this.isListening) {
      document.addEventListener("keydown", this.handleKeyDown, true);
      this.isListening = true;
    }
  }

  stopListening() {
    if (this.isListening) {
      document.removeEventListener("keydown", this.handleKeyDown, true);
      this.isListening = false;
    }
  }

  setMode(mode: "terminal" | "game-selector" | "game-playing" | null) {
    this.currentMode = mode;
  }

  setGameSelectorCallbacks(
    callbacks: {
      onMoveUp: () => void;
      onMoveDown: () => void;
      onSelect: () => void;
      onExit: () => void;
    } | null
  ) {
    this.gameSelectorCallbacks = callbacks;
  }

  setGamePlayingCallbacks(
    callbacks: {
      onKeyPress: (key: string) => void;
    } | null
  ) {
    this.gamePlayingCallbacks = callbacks;
  }
}

export default KeyboardManager;
