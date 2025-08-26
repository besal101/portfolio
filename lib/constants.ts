import { CommandData } from "../types";

export const COMMANDS = [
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
  "games",
  "sudo",
] as const;

export const ALIASES = {
  exp: "experience",
  edu: "education",
  proj: "projects",
  cv: "resume",
  mail: "contact",
} as const;

export const COMMAND_DATA: CommandData = {
  projects: [
    {
      name: "Pulseboard",
      tag: "Realtime analytics dashboard",
      url: "https://pulseboard.azhark.com",
      code: "#",
      points: [
        "Streamed metrics with websockets; resilient offline caching.",
        "Composable charts and widgets; theming and i18n support.",
      ],
    },
    {
      name: "Atlas UI",
      tag: "Design system + docs",
      url: "https://web620-end.azhark.com",
      code: "#",
      points: [
        "250+ accessible components with tokens and theming.",
        "Automated a11y tests and visual diffs in CI.",
      ],
    },
    {
      name: "EdgeNotes",
      tag: "Edge-first notes app",
      url: "https://nextjs.web620-end.azhark.com",
      code: "#",
      points: [
        "Instant sync via CRDT; optimistic updates and undo/redo.",
        "Sub-30ms TTFB globally using edge runtimes.",
      ],
    },
  ],
  roles: [
    {
      title: "Senior Frontend Engineer",
      org: "Acme Cloud",
      time: "2022 — Present",
      desc: [
        "Led migration to a component-driven architecture; cut build times by 45%.",
        "Built CI previews and visual regression suite; reduced regressions by 60%.",
        "Partnered with Design to ship an accessible, cohesive UI library.",
      ],
    },
    {
      title: "Frontend Engineer",
      org: "Nova Labs",
      time: "2019 — 2022",
      desc: [
        "Delivered a realtime analytics dashboard used by 50k+ users.",
        "Optimized rendering to reach 60fps interactions on modest devices.",
        "Mentored interns and hosted weekly frontend guild.",
      ],
    },
  ],
  skillGroups: [
    { category: "Languages", skills: "TypeScript, JavaScript, Python, Go" },
    {
      category: "Frontend",
      skills: "React, Next.js, Zustand, TanStack, Tailwind, CSS-in-JS",
    },
    {
      category: "Backend",
      skills: "Node.js, Express, GraphQL, REST, PostgreSQL, Redis",
    },
    {
      category: "Infra",
      skills: "Docker, CI/CD, Vercel, Netlify, Cloudflare, AWS (basic)",
    },
    { category: "Testing", skills: "Jest, Vitest, Playwright, Storybook" },
    {
      category: "Other",
      skills: "Accessibility, Performance, Design Systems, DX tooling",
    },
  ],
  socialLinks: [
    { name: "GitHub", url: "https://github.com/yourhandle", icon: "github" },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/yourhandle",
      icon: "linkedin",
    },
    { name: "Twitter", url: "https://twitter.com/yourhandle", icon: "twitter" },
  ],
  personalInfo: {
    email: "you@example.com",
    location: "Remote · GMT-5",
    status: "Open to interesting opportunities",
    resumeUrl: "#",
  },
};
