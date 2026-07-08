/**
 * Content types — these describe every shape that lives in content.json.
 * Keep this file in sync with content.json. Every field is optional unless noted.
 *
 * All placeholders are clearly marked with the word "REPLACE" in content.json.
 * To customize the portfolio, edit /src/data/content.json — no code changes required.
 */

export type SocialLinks = {
  github?: string;
  linkedin?: string;
  twitter?: string;
  discord?: string;
  email?: string;
  cal?: string; // Calendly URL
};

export type Stat = {
  /** Numeric value used for the counter animation. */
  value: number;
  /** Optional unit shown next to the number (e.g. "+", "%"). */
  suffix?: string;
  /** Short label rendered under the number. */
  label: string;
};

export type Profile = {
  name: string;
  fullName: string;
  role: string;
  tagline: string;
  /** Strings that rotate in the hero subtitle. */
  expertise: string[];
  /** Bio paragraphs revealed progressively in the About section. */
  bio: string[];
  stats: Stat[];
  /** Path under /public or remote URL. */
  portrait: string;
  location: string;
  pronouns?: string;
};

export type Skill = {
  id: string;
  title: string;
  /** Lucide icon name. See https://lucide.dev for the full list. */
  icon: string;
  bullets: string[];
  /** 0-100, used to drive the animated progress ring. */
  progress: number;
  category: SkillCategory;
};

export type SkillCategory =
  | "Orchestrators & Agent Frameworks"
  | "Prompt Engineering & Architectures"
  | "EdTech & Learning Systems"
  | "Workflow Optimization & Decision Trees"
  | "Digital Marketing Systems"
  | "Instruction-Based Video Editing";

export type ProjectCategory =
  | "Orchestration"
  | "EdTech"
  | "Workflow"
  | "Decision Trees"
  | "Marketing"
  | "Video"
  | "Prompt";

export type ProjectMetric = {
  label: string;
  value: string;
};

export type Project = {
  id: string;
  title: string;
  /** One-line impact, used on the card. */
  impact: string;
  category: ProjectCategory;
  /** Short stack pills shown on the card. */
  stack: string[];
  /** Detailed metrics displayed in the modal. */
  metrics: ProjectMetric[];
  /** Path under /public or remote URL. */
  thumbnail: string;
  /** Optional video for the modal hero. */
  video?: string;
  /** Three-step narrative for the modal. */
  problem: string;
  approach: string;
  architecture: string;
  /** Tech logos / labels for the modal footer. */
  tech: string[];
  liveDemoUrl?: string;
  caseStudyUrl?: string;
  /** Optional accent gradient used on the card. */
  accent?: string;
};

export type TimelineEntry = {
  date: string;
  role: string;
  org: string;
  description: string;
  /** Optional accent color override. */
  accent?: string;
};

export type Insight = {
  title: string;
  excerpt: string;
  category: string;
  url: string;
  readTime: string;
};

export type TwinQAPair = {
  /** Lowercase keywords / phrases that trigger this response. Matched client-side. */
  patterns: string[];
  /** Response text. Supports basic {{name}} interpolation. */
  response: string;
};

export type PromptExample = {
  label: string;
  input: string;
  structured: {
    intent: string;
    steps: string[];
    output: string;
  };
};

export type Content = {
  profile: Profile;
  skills: Skill[];
  projects: Project[];
  categories: ProjectCategory[] | string[];
  timeline: TimelineEntry[];
  insights: Insight[];
  twin: {
    name: string;
    tagline: string;
    knowledgeBase: TwinQAPair[];
    prompts: PromptExample[];
  };
  contact: {
    heading: string;
    subheading: string;
    projectTypes: string[];
  };
};
