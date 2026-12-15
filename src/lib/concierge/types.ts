import type { UIMessage } from "ai";

export type ProjectTier = "flagship" | "cli";

export type ProjectDomain =
  | "ai-agents"
  | "full-stack"
  | "backend-api"
  | "systems-cli"
  | "data-ml";

export type ProjectStatus = "Live" | "In Development" | "CLI Utility";

export type AccentColor = "orange" | "blue" | "red" | "indigo";

export interface ProjectRecord {
  slug: string;
  repoName: string;
  displayTitle: string;
  tier: ProjectTier;
  domain: ProjectDomain;
  category: string;
  status: ProjectStatus;
  accent: AccentColor;
  score: number;
  popularityScore: number;
  scopeScore: number;
  tagline: string;
  description: string;
  architecturePattern: string;
  architectureDataFlow: string;
  architectureHighlights: string[];
  techStack: string[];
  aliases: string[];
  keywords: string[];
  primaryLanguage: string;
  languages: Record<string, number>;
  commits: number;
  stars: number;
  forks: number;
  diskUsage: number;
  license: string | null;
  githubUrl: string;
  liveUrl: string | null;
  pushedAt: string;
}

export interface StudioProfile {
  name: string;
  brandName: string;
  login: string;
  email: string;
  avatarUrl: string;
  githubUrl: string;
  location: string;
  degree: string;
  academicYears: string;
  registrationNote: string;
  bio: string;
  publicReposCount: number;
  totalFlagshipCount: number;
  totalCliCount: number;
  liveApps: { name: string; slug: string; url: string; category: string }[];
  platforms: {
    name: string;
    handle: string;
    url: string | null;
    description: string;
    accent: AccentColor;
  }[];
}

export type ConciergeMode = "deterministic" | "ai-gateway" | "google-direct";

export type ConciergeIntent =
  | "project-lookup"
  | "stack-filter"
  | "live-filter"
  | "domain-filter"
  | "architecture-compare"
  | "overview";

export interface ProjectRecommendation {
  slug: string;
  name: string;
  tagline: string;
  domain: ProjectDomain;
  status: ProjectStatus;
  liveUrl: string | null;
  githubUrl: string;
  matchedTokens: string[];
  score: number;
  matchScore?: number;
  stack: string[];
  architectureSummary: string;
  dataFlow: string;
}

export type ConciergeUIMessage = UIMessage<
  never,
  {
    recommendations: {
      query: string;
      intent: ConciergeIntent;
      items: ProjectRecommendation[];
      appliedFilters: { domain?: string; stack?: string; liveOnly?: boolean };
    };
    "concierge-meta": {
      mode: ConciergeMode;
      modelId?: string;
      fallbackReason?: string;
      totalCatalogCount: number;
    };
  }
>;
