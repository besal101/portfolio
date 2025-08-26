// Helper functions for terminal functionality

export const TERMINAL_COMMANDS = [
  "help",
  "about",
  "experience",
  "education",
  "skills",
  "projects",
  "contact",
  "social",
  "resume",
  "whoami",
  "ls",
  "clear",
  "theme",
  "snake",
] as const;

export type TerminalCommand = (typeof TERMINAL_COMMANDS)[number];

export const findCommandMatch = (input: string): string => {
  const trimmed = input.trim();

  if (!trimmed) return "";

  const matches = TERMINAL_COMMANDS.filter((cmd) => cmd.startsWith(trimmed));

  if (matches.length === 1 && trimmed.length < matches[0].length) {
    return matches[0].slice(trimmed.length);
  }

  return "";
};

export const isValidCommand = (command: string): command is TerminalCommand => {
  return TERMINAL_COMMANDS.includes(command as TerminalCommand);
};

export const escapeHtml = (str: string): string => {
  const escapeMap: Record<string, string> = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  };

  return str.replace(/[&<>"']/g, (match) => escapeMap[match] || match);
};
