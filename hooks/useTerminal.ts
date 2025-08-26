import { useState, useCallback, useMemo } from "react";
import { CommandOutput } from "@/types";
import { COMMANDS, ALIASES, COMMAND_DATA } from "@/lib/constants";

export const useTerminal = () => {
  const [output, setOutput] = useState<CommandOutput[]>([]);
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [isGameActive, setIsGameActive] = useState(false);
  const [gameType, setGameType] = useState<
    "selector" | "snake" | "tetris" | null
  >(null);

  const escapeHtml = (str: string): string => {
    return str.replace(/[&<>"']/g, (match) => {
      const escapeMap: Record<string, string> = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      };
      return escapeMap[match] || match;
    });
  };

  const addOutput = useCallback((items: CommandOutput[]) => {
    setOutput((prev) => {
      const newOutput = [...prev, ...items];
      return newOutput;
    });
  }, []);

  const clearOutput = useCallback(() => {
    setOutput([]);
  }, []);

  const handleHelp = useCallback(() => {
    const helpItems: CommandOutput[] = [
      {
        type: "output",
        content: "Available commands:",
        className: "text-zinc-400",
      },
      { type: "divider", content: "" },
    ];

    const commands = [
      ["about", "Short bio and focus."],
      ["experience", "Roles, companies, impact."],
      ["education", "Degrees and certifications."],
      ["skills", "Tech stack and tools."],
      ["projects", "Selected work with links."],
      ["contact", "Email and availability."],
      ["social", "Profiles and links."],
      ["resume", "Open my resume."],
      ["games", "Open terminal arcade (Snake, Tetris)."],
      ["whoami", "Fun little identity check."],
      ["ls", "List top-level sections."],
      ["theme [dark|light]", "Switch theme."],
      ["clear", "Clear the screen."],
    ];

    commands.forEach(([cmd, desc]) => {
      helpItems.push({
        type: "output",
        content: `<span class="text-emerald-400">${cmd.padEnd(
          20,
          " "
        )}</span> ${desc}`,
        className: "text-zinc-300",
      });
    });

    addOutput(helpItems);
  }, [addOutput]);

  const handleAbout = useCallback(() => {
    addOutput([
      { type: "output", content: "About:", className: "text-zinc-400" },
      { type: "divider", content: "" },
      {
        type: "output",
        content:
          "I'm a software engineer specializing in building fast, accessible web experiences and robust design systems. I care about clarity, quality, and measurable impact.",
        className: "text-zinc-300",
      },
      {
        type: "output",
        content:
          "Currently exploring performance tooling, edge compute, and delightful developer UX.",
        className: "text-zinc-300",
      },
    ]);
  }, [addOutput]);

  const handleExperience = useCallback(() => {
    const items: CommandOutput[] = [
      { type: "output", content: "Experience:", className: "text-zinc-400" },
      { type: "divider", content: "" },
    ];

    COMMAND_DATA.roles.forEach((role) => {
      items.push({
        type: "output",
        content: `<span class="text-zinc-100">${role.title}</span> · <span class="text-zinc-400">${role.org}</span> <span class="text-zinc-500">(${role.time})</span>`,
        className: "text-zinc-300",
      });

      role.desc.forEach((point) => {
        items.push({
          type: "output",
          content: `  • ${point}`,
          className: "text-zinc-500",
        });
      });

      items.push({ type: "output", content: "", className: "" }); // spacer
    });

    addOutput(items);
  }, [addOutput]);

  const handleEducation = useCallback(() => {
    addOutput([
      { type: "output", content: "Education:", className: "text-zinc-400" },
      { type: "divider", content: "" },
      {
        type: "output",
        content:
          '<span class="text-zinc-100">B.S. in Computer Science</span> · <span class="text-zinc-400">State University</span> <span class="text-zinc-500">(2015 — 2019)</span>',
        className: "text-zinc-300",
      },
      {
        type: "output",
        content:
          "  • Coursework: Algorithms, Systems, HCI, Networks, Databases",
        className: "text-zinc-500",
      },
      {
        type: "output",
        content: "  • Honors: Dean's List, Programming Contest Team",
        className: "text-zinc-500",
      },
    ]);
  }, [addOutput]);

  const handleSudo = useCallback(() => {
    addOutput([
      { type: "output", content: "Sudo:", className: "text-zinc-400" },
      { type: "divider", content: "" },
      {
        type: "output",
        content:
          '<span class="text-zinc-100">You are not authorized to access this command.</span>',
        className: "text-zinc-300",
      },
      {
        type: "output",
        content:
          "  • May be Bishal is open to hire. Hire him and he will tell you how to get root access. 🤣 🤣 🤣",
        className: "text-zinc-500",
      },
    ]);
  }, [addOutput]);

  const handleSkills = useCallback(() => {
    const items: CommandOutput[] = [
      { type: "output", content: "Skills:", className: "text-zinc-400" },
      { type: "divider", content: "" },
    ];

    COMMAND_DATA.skillGroups.forEach((group) => {
      items.push({
        type: "output",
        content: `<span class="text-zinc-100">${group.category}:</span> ${group.skills}`,
        className: "text-zinc-300",
      });
    });

    addOutput(items);
  }, [addOutput]);

  const handleProjects = useCallback(() => {
    const items: CommandOutput[] = [
      { type: "output", content: "Projects:", className: "text-zinc-400" },
      { type: "divider", content: "" },
    ];

    COMMAND_DATA.projects.forEach((project) => {
      items.push({
        type: "output",
        content: `<span class="text-zinc-100">${project.name}</span> · <span class="text-zinc-400">${project.tag}</span>`,
        className: "text-zinc-300",
      });

      items.push({
        type: "output",
        content: `  • <a href="${project.url}" target="_blank" rel="noopener noreferrer" class="text-emerald-400 hover:underline">live</a>  <a href="${project.code}" target="_blank" rel="noopener noreferrer" class="text-emerald-400 hover:underline">code</a>`,
        className: "text-zinc-500",
      });

      project.points.forEach((point) => {
        items.push({
          type: "output",
          content: `  • ${point}`,
          className: "text-zinc-500",
        });
      });

      items.push({ type: "output", content: "", className: "" });
    });

    addOutput(items);
  }, [addOutput]);

  const handleContact = useCallback(() => {
    const { email, location, status } = COMMAND_DATA.personalInfo;

    addOutput([
      { type: "output", content: "Contact:", className: "text-zinc-400" },
      { type: "divider", content: "" },
      {
        type: "output",
        content: `<span class="text-zinc-100">Email:</span> <span class="text-zinc-300">${email}</span>`,
        className: "text-zinc-300",
      },
      {
        type: "output",
        content: `<span class="text-zinc-100">Location:</span> ${location}`,
        className: "text-zinc-300",
      },
      {
        type: "output",
        content: `<span class="text-zinc-100">Status:</span> ${status}`,
        className: "text-zinc-300",
      },
    ]);
  }, [addOutput]);

  const handleSocial = useCallback(() => {
    const items: CommandOutput[] = [
      { type: "output", content: "Social:", className: "text-zinc-400" },
      { type: "divider", content: "" },
    ];

    COMMAND_DATA.socialLinks.forEach((link) => {
      items.push({
        type: "output",
        content: `<a href="${link.url}" target="_blank" rel="noopener noreferrer" class="text-emerald-400 hover:underline">${link.name}</a>`,
        className: "text-zinc-300",
      });
    });

    addOutput(items);
  }, [addOutput]);

  const handleResume = useCallback(() => {
    addOutput([
      {
        type: "output",
        content: "Opening resume…",
        className: "text-zinc-400",
      },
    ]);

    if (
      COMMAND_DATA.personalInfo.resumeUrl &&
      COMMAND_DATA.personalInfo.resumeUrl !== "#"
    ) {
      window.open(COMMAND_DATA.personalInfo.resumeUrl, "_blank");
    } else {
      addOutput([
        {
          type: "output",
          content: "No resume URL set. Update the link in the constants file.",
          className: "text-amber-400",
        },
      ]);
    }
  }, [addOutput]);

  const handleWhoami = useCallback(() => {
    addOutput([
      {
        type: "output",
        content:
          "You are a curious visitor. I am a product-focused engineer who ships thoughtfully and fast.",
        className: "text-zinc-400",
      },
    ]);
  }, [addOutput]);

  const handleLs = useCallback(() => {
    addOutput([
      {
        type: "output",
        content:
          "about  experience  education  skills  projects  contact  social  resume  help  clear  theme  games  sudo",
        className: "text-zinc-400",
      },
    ]);
  }, [addOutput]);

  const handleTheme = useCallback(
    (arg?: string) => {
      const mode = (arg || "").toLowerCase();
      if (mode === "light") {
        addOutput([
          {
            type: "output",
            content: "Theme switching temporarily disabled.",
            className: "text-amber-400",
          },
        ]);
      } else if (mode === "dark") {
        addOutput([
          {
            type: "output",
            content: "Theme switching temporarily disabled.",
            className: "text-amber-400",
          },
        ]);
      } else {
        addOutput([
          {
            type: "output",
            content: "Usage: theme [light|dark] (temporarily disabled)",
            className: "text-zinc-400",
          },
        ]);
      }
    },
    [addOutput]
  );

  const handleSnake = useCallback(() => {
    addOutput([
      {
        type: "output",
        content: "Starting Games Arcade...",
        className: "text-emerald-400",
      },
    ]);

    setIsGameActive(true);
    setGameType("selector");
  }, [addOutput]);

  const handleGameSelect = useCallback(
    (game: "snake" | "tetris") => {
      setGameType(game);
      addOutput([
        {
          type: "output",
          content: `Starting ${game === "snake" ? "Snake" : "Tetris"} game...`,
          className: "text-emerald-400",
        },
        {
          type: "output",
          content: "Loading game engine...",
          className: "text-zinc-400",
        },
      ]);
    },
    [addOutput]
  );

  const handleGameEnd = useCallback(
    (score: number) => {
      setIsGameActive(false);
      setGameType(null);

      addOutput([
        { type: "divider", content: "" },
        { type: "output", content: "Game ended!", className: "text-zinc-400" },
        {
          type: "output",
          content: `Final Score: ${score}`,
          className: "text-emerald-400",
        },
        {
          type: "output",
          content:
            'Type "snake" to play again or any other command to continue.',
          className: "text-zinc-500",
        },
      ]);
    },
    [addOutput]
  );

  const handleGameExit = useCallback(() => {
    setIsGameActive(false);
    setGameType(null);
    addOutput([
      {
        type: "output",
        content: "Game exited. Thanks for playing! 🐍",
        className: "text-zinc-400",
      },
    ]);
  }, [addOutput]);

  const handleUnknownCommand = useCallback(
    (command: string) => {
      addOutput([
        {
          type: "error",
          content: `command not found: <span class="text-zinc-200">${escapeHtml(
            command
          )}</span>`,
          className: "text-rose-400",
        },
        {
          type: "output",
          content:
            'Type <span class="text-emerald-400">help</span> to see available commands.',
          className: "text-zinc-500",
        },
      ]);
    },
    [addOutput]
  );

  const executeCommand = useCallback(
    (input: string) => {
      const trimmed = input.trim();
      if (!trimmed) return;

      // Add to history
      setHistory((prev) => [...prev, trimmed]);
      setHistoryIndex((prev) => prev + 1);

      // Add prompt line
      addOutput([{ type: "prompt", content: trimmed }]);

      // Parse command
      const [commandName, ...args] = trimmed.split(/\s+/);
      const resolvedCommand =
        ALIASES[commandName as keyof typeof ALIASES] || commandName;

      // Execute command
      switch (resolvedCommand.toLowerCase()) {
        case "help":
          handleHelp();
          break;
        case "about":
          handleAbout();
          break;
        case "experience":
          handleExperience();
          break;
        case "education":
          handleEducation();
          break;
        case "skills":
          handleSkills();
          break;
        case "projects":
          handleProjects();
          break;
        case "contact":
          handleContact();
          break;
        case "social":
          handleSocial();
          break;
        case "resume":
          handleResume();
          break;
        case "whoami":
          handleWhoami();
          break;
        case "ls":
          handleLs();
          break;
        case "clear":
          clearOutput();
          break;
        case "theme":
          handleTheme(args[0]);
          break;
        case "games":
          handleSnake();
          break;
        case "sudo":
          handleSudo();
          break;
        default:
          handleUnknownCommand(commandName);
      }
    },
    [
      addOutput,
      clearOutput,
      handleHelp,
      handleAbout,
      handleExperience,
      handleEducation,
      handleSkills,
      handleProjects,
      handleContact,
      handleSocial,
      handleResume,
      handleWhoami,
      handleLs,
      handleTheme,
      handleSnake,
      handleSudo,
      handleUnknownCommand,
    ]
  );

  const updateHistoryIndex = useCallback((newIndex: number) => {
    setHistoryIndex(newIndex);
  }, []);

  // Memoize the return object to prevent unnecessary re-renders
  const terminalState = useMemo(
    () => ({
      output,
      history,
      historyIndex,
      executeCommand,
      updateHistoryIndex,
      clearOutput,
      isGameActive,
      gameType,
      handleGameSelect,
      handleGameEnd,
      handleGameExit,
    }),
    [
      output,
      history,
      historyIndex,
      executeCommand,
      updateHistoryIndex,
      clearOutput,
      isGameActive,
      gameType,
      handleGameSelect,
      handleGameEnd,
      handleGameExit,
    ]
  );

  return terminalState;
};
