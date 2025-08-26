"use client";

import { Moon, Sun, Terminal, FileText } from "lucide-react";
import { COMMAND_DATA } from "../lib/constants";

import { useTheme } from "next-themes";

const Header: React.FC = () => {
  const { theme, setTheme } = useTheme();

  const handleResumeClick = () => {
    if (
      COMMAND_DATA.personalInfo.resumeUrl &&
      COMMAND_DATA.personalInfo.resumeUrl !== "#"
    ) {
      window.open(COMMAND_DATA.personalInfo.resumeUrl, "_blank");
    }
  };

  return (
    <header className="w-full border-b border-zinc-800/80 backdrop-blur-xl bg-zinc-950/30 supports-[backdrop-filter]:bg-zinc-950/30 transition-all duration-700 animate-fade-in">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-14">
          <div className="flex items-center gap-3">
            <div className="h-7 w-7 rounded-md bg-zinc-900/60 border border-zinc-800/80 ring-1 ring-white/5 flex items-center justify-center tracking-tight text-xs font-semibold text-zinc-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.03)]">
              <span aria-hidden="true">TP</span>
            </div>
            <div className="flex items-center gap-2 text-zinc-300">
              <Terminal className="h-4 w-4" strokeWidth={1.5} />
              <span className="text-sm font-medium">~/portfolio</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setTheme(theme === "light" ? "dark" : "light")}
              className="group inline-flex items-center gap-2 rounded-md border border-zinc-800/70 bg-zinc-900/30 backdrop-blur-md px-3 py-1.5 text-sm text-zinc-300 hover:text-white hover:border-zinc-700/80 hover:bg-zinc-900/50 transition-colors ring-1 ring-white/5"
              aria-label="Toggle theme"
            >
              {theme === "light" ? (
                <Sun className="h-4 w-4" strokeWidth={1.5} />
              ) : (
                <Moon className="h-4 w-4" strokeWidth={1.5} />
              )}
              <span className="hidden sm:inline">Theme</span>
            </button>

            <button
              onClick={handleResumeClick}
              className="inline-flex items-center gap-2 rounded-md border border-emerald-700/30 bg-emerald-500/10 backdrop-blur-md px-3 py-1.5 text-sm text-emerald-400 hover:text-emerald-300 hover:border-emerald-700/50 hover:bg-emerald-500/15 transition-colors ring-1 ring-white/5"
            >
              <FileText className="h-4 w-4" strokeWidth={1.5} />
              <span className="hidden sm:inline">Resume</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
