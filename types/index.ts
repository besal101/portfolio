export interface CommandOutput {
  type: "prompt" | "output" | "divider" | "error";
  content: string;
  className?: string;
}

export interface Project {
  name: string;
  tag: string;
  url: string;
  code: string;
  points: string[];
}

export interface Role {
  title: string;
  org: string;
  time: string;
  desc: string[];
}

export interface SkillGroup {
  category: string;
  skills: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}

export interface CommandData {
  projects: Project[];
  roles: Role[];
  skillGroups: SkillGroup[];
  socialLinks: SocialLink[];
  personalInfo: {
    email: string;
    location: string;
    status: string;
    resumeUrl: string;
  };
}

export type GameType = "selector" | "snake" | "tetris" | null;
