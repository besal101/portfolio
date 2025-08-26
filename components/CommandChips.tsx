"use client";

import {
  Command,
  Search,
  Briefcase,
  Code2,
  Rocket,
  GraduationCap,
  Mail,
  Bot,
  Gamepad2,
} from "lucide-react";

interface CommandChipsProps {
  onCommandClick: (command: string) => void;
}

const COMMAND_BUTTONS = [
  { command: "help", icon: Command, label: "help" },
  { command: "about", icon: Search, label: "about" },
  { command: "experience", icon: Briefcase, label: "experience" },
  { command: "skills", icon: Code2, label: "skills" },
  { command: "projects", icon: Rocket, label: "projects" },
  { command: "snake", icon: Gamepad2, label: "snake" },
  { command: "tetris", icon: Gamepad2, label: "tetris" },
  { command: "education", icon: GraduationCap, label: "education" },
  { command: "contact", icon: Mail, label: "contact" },
] as const;

const CommandChips: React.FC<CommandChipsProps> = ({ onCommandClick }) => {
  return (
    <div className="mb-5 sm:mb-6 animate-fade-in-delay">
      <div className="flex items-center gap-2 text-xs text-zinc-400 mb-2">
        <Bot className="h-4 w-4" strokeWidth={1.5} />
        <span>Tip: Type help or click a command</span>
      </div>

      <div className="flex flex-wrap gap-2">
        {COMMAND_BUTTONS.map(({ command, icon: Icon, label }) => (
          <button
            key={command}
            onClick={() => onCommandClick(command)}
            className="inline-flex items-center gap-2 rounded-md border border-zinc-800 bg-zinc-900/40 backdrop-blur-md px-3 py-1.5 text-xs text-zinc-300 hover:text-white hover:border-zinc-700 hover:bg-zinc-900/60 transition-colors ring-1 ring-white/5 shadow-[0_1px_0_rgba(255,255,255,0.03)]"
          >
            <Icon className="h-3.5 w-3.5" strokeWidth={1.5} />
            {label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default CommandChips;
