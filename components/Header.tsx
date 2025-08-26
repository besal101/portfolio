"use client";

import { FileText, Moon, Sun, Terminal, Circle } from "lucide-react";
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
    <header className="relative w-full border-b border-white/[0.08] backdrop-blur-2xl bg-gradient-to-r from-zinc-950/40 via-zinc-950/60 to-zinc-950/40 supports-[backdrop-filter]:bg-gradient-to-r supports-[backdrop-filter]:from-zinc-950/40 supports-[backdrop-filter]:via-zinc-950/60 supports-[backdrop-filter]:to-zinc-950/40 transition-all duration-700 animate-fade-in">
      {/* Subtle gradient line at top */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Left side - Branding */}
          <div className="flex items-center gap-4">
            {/* Name badge with improved styling */}
            <div className="relative group">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500/20 via-purple-500/20 to-cyan-500/20 rounded-lg blur opacity-30 group-hover:opacity-50 transition duration-300" />

              <span className="text-sm font-semibold bg-gradient-to-r from-white to-zinc-300  text-zinc-500 bg-clip-text  tracking-tight">
                Bishal <span className="text-xs">Khatri</span>
              </span>
            </div>

            {/* Terminal path with enhanced styling */}
            <div className="flex items-center gap-2.5 text-zinc-400 group">
              <div className="relative">
                <Terminal
                  className="h-4 w-4 transition-colors group-hover:text-cyan-400"
                  strokeWidth={1.5}
                />
                <div className="absolute -inset-1 bg-cyan-500/10 rounded blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <span className="text-sm font-mono font-medium tracking-wide group-hover:text-zinc-300 transition-colors">
                ~/portfolio
              </span>
            </div>

            {/* Status indicator */}
            <div className="hidden md:flex items-center gap-2 text-xs text-zinc-500">
              <div className="relative">
                <Circle className="h-2 w-2 fill-emerald-400 text-emerald-400" />
                <Circle className="absolute inset-0 h-2 w-2 fill-emerald-400 text-emerald-400 animate-ping opacity-30" />
              </div>
              <span className="font-medium">Available</span>
            </div>
          </div>

          {/* Right side - Actions */}
          <div className="flex items-center gap-2">
            {/* Theme toggle button */}
            <button
              onClick={() => setTheme(theme === "light" ? "dark" : "light")}
              className="relative group inline-flex items-center gap-2.5 rounded-xl border border-white/[0.08] bg-zinc-900/40 backdrop-blur-md px-4 py-2.5 text-sm text-zinc-300 hover:text-white hover:border-white/[0.12] hover:bg-zinc-900/60 transition-all duration-200 ring-1 ring-white/[0.02] hover:ring-white/[0.05]"
              aria-label="Toggle theme"
            >
              <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-xl opacity-0 group-hover:opacity-100 transition duration-200 blur-sm" />
              <div className="relative flex items-center gap-2.5">
                {theme === "light" ? (
                  <Sun
                    className="h-4 w-4 transition-transform group-hover:rotate-12"
                    strokeWidth={1.5}
                  />
                ) : (
                  <Moon
                    className="h-4 w-4 transition-transform group-hover:-rotate-12"
                    strokeWidth={1.5}
                  />
                )}
                <span className="hidden sm:inline font-medium">Theme</span>
              </div>
            </button>

            {/* Resume button */}
            <button
              onClick={handleResumeClick}
              className="relative group inline-flex items-center gap-2.5 rounded-xl border border-emerald-500/20 bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 backdrop-blur-md px-4 py-2.5 text-sm text-emerald-400 hover:text-emerald-300 hover:border-emerald-500/30 hover:from-emerald-500/15 hover:to-cyan-500/15 transition-all duration-200 ring-1 ring-emerald-500/10 hover:ring-emerald-500/20"
            >
              <div className="absolute -inset-0.5 bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 rounded-xl opacity-0 group-hover:opacity-100 transition duration-200 blur-sm" />
              <div className="relative flex items-center gap-2.5">
                <FileText
                  className="h-4 w-4 transition-transform group-hover:scale-105"
                  strokeWidth={1.5}
                />
                <span className="hidden sm:inline font-medium">Resume</span>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom gradient line */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/[0.05] to-transparent" />
    </header>
  );
};

export default Header;
