"use client";

import { useRef } from "react";
import { Info, Shield } from "lucide-react";
import WebGLBackground from "@/components/WebGLBackground";
import Header from "@/components/Header";
import CommandChips from "@/components/CommandChips";
import Terminal, { TerminalRef } from "@/components/Terminal";

export default function HomePage() {
  const terminalRef = useRef<TerminalRef>(null);

  const handleCommandClick = (command: string) => {
    if (terminalRef.current) {
      terminalRef.current.executeCommand(command);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <WebGLBackground />

      <Header />

      <main className="flex-1">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
          <CommandChips onCommandClick={handleCommandClick} />

          <Terminal ref={terminalRef} onCommandExecute={handleCommandClick} />

          {/* Footer help */}
          <div className="mt-4 flex items-center justify-between text-[11px] text-white/50 opacity-1 translate-y-1 transition-all duration-700 animate-fade-in-delay">
            <div className="flex items-center gap-2">
              <Info className="h-3.5 w-3.5" strokeWidth={1.5} />
              <span>
                Commands: help, about, experience, education, skills, projects,
                contact, social, resume, whoami, ls, clear, theme, snake
                (arcade)
              </span>
            </div>
            <div className="hidden sm:flex items-center gap-2">
              <Shield className="h-3.5 w-3.5" strokeWidth={1.5} />
              <span>All content © You</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
