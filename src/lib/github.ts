import { cache } from "react";
import { PROJECTS, getCatalogMetrics } from "@/data/projects";
import type { ProjectRecord } from "@/lib/concierge/types";
export { formatBytes, formatDateLabel, formatSizeKB } from "@/lib/format";

export interface TelemetryResult {
  projects: ProjectRecord[];
  metrics: ReturnType<typeof getCatalogMetrics>;
  source: "live" | "fallback";
  fetchedAt: string;
}

interface GitHubRepoPayload {
  name: string;
  stargazers_count?: number;
  forks_count?: number;
  pushed_at?: string;
  homepage?: string | null;
  language?: string | null;
}

function isGitHubRepoPayload(value: unknown): value is GitHubRepoPayload {
  if (typeof value !== "object" || value === null) {
    return false;
  }
  const record = value as Record<string, unknown>;
  return typeof record.name === "string";
}

function normalizeHomepage(homepage: string | null | undefined): string | null {
  if (typeof homepage !== "string") {
    return null;
  }
  const trimmed = homepage.trim();
  if (!trimmed) {
    return null;
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "https:") {
      return parsed.toString().replace(/\/$/, "");
    }
    return null;
  } catch {
    return null;
  }
}

async function fetchGitHubTelemetryInternal(
  bypassCache = false
): Promise<TelemetryResult> {
  const fetchedAt = new Date().toISOString();

  try {
    const fetchInit: RequestInit & {
      next?: { revalidate?: number; tags?: string[] };
    } = {
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "DemiurgeOpus-Showcase",
        ...(process.env.GITHUB_TOKEN
          ? { Authorization: "Bearer " + process.env.GITHUB_TOKEN }
          : {}),
      },
      signal: AbortSignal.timeout(5000),
      ...(bypassCache
        ? { cache: "no-store" }
        : { next: { revalidate: 3600, tags: ["github-telemetry"] } }),
    };

    const response = await fetch(
      "https://api.github.com/users/Pranshu125/repos?per_page=100&sort=updated",
      fetchInit
    );

    if (!response.ok) {
      return {
        projects: PROJECTS,
        metrics: getCatalogMetrics(PROJECTS),
        source: "fallback",
        fetchedAt,
      };
    }

    const rawJson: unknown = await response.json();
    if (!Array.isArray(rawJson)) {
      return {
        projects: PROJECTS,
        metrics: getCatalogMetrics(PROJECTS),
        source: "fallback",
        fetchedAt,
      };
    }

    const repoMap = new Map<string, GitHubRepoPayload>();
    for (const item of rawJson) {
      if (isGitHubRepoPayload(item)) {
        repoMap.set(item.name.toLowerCase(), item);
      }
    }

    const mergedProjects: ProjectRecord[] = PROJECTS.map((project) => {
      const liveRepo = repoMap.get(project.repoName.toLowerCase());
      if (!liveRepo) {
        return project;
      }

      const liveHomepage = normalizeHomepage(liveRepo.homepage);
      const liveLanguage =
        typeof liveRepo.language === "string" && liveRepo.language.trim().length > 0
          ? liveRepo.language.trim()
          : project.primaryLanguage;

      return {
        ...project,
        stars:
          typeof liveRepo.stargazers_count === "number"
            ? liveRepo.stargazers_count
            : project.stars,
        forks:
          typeof liveRepo.forks_count === "number"
            ? liveRepo.forks_count
            : project.forks,
        pushedAt:
          typeof liveRepo.pushed_at === "string" && liveRepo.pushed_at.length > 0
            ? liveRepo.pushed_at
            : project.pushedAt,
        liveUrl: liveHomepage ?? project.liveUrl,
        primaryLanguage: liveLanguage,
      };
    });

    return {
      projects: mergedProjects,
      metrics: getCatalogMetrics(mergedProjects),
      source: "live",
      fetchedAt,
    };
  } catch {
    return {
      projects: PROJECTS,
      metrics: getCatalogMetrics(PROJECTS),
      source: "fallback",
      fetchedAt,
    };
  }
}

export const getGitHubTelemetry = cache(async (): Promise<TelemetryResult> => {
  return fetchGitHubTelemetryInternal(false);
});

export async function getFreshGitHubTelemetry(): Promise<TelemetryResult> {
  return fetchGitHubTelemetryInternal(true);
}
