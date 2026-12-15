"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  GitCommitHorizontal,
  RefreshCw,
  Search,
  SlidersHorizontal,
  Terminal,
} from "lucide-react";
import { ProjectCard } from "@/components/ProjectCard";
import type { AccentColor, ProjectRecord } from "@/lib/concierge/types";
import { formatDateLabel } from "@/lib/format";
import type { TelemetryResult } from "@/lib/github";

interface ProjectsDirectoryClientProps {
  initialTelemetry: TelemetryResult;
}

type TierTab = "flagship" | "all" | "cli";
type StatusFilter = "All" | "Live" | "In Development" | "CLI Utility";
type SortOption = "score" | "commits" | "recent";

const ACCENT_BAR: Record<AccentColor, string> = {
  orange: "from-[#ff6b2b] to-[#ff925e]",
  blue: "from-[#2b7fff] to-[#68a5ff]",
  red: "from-[#ff2e4c] to-[#ff6f83]",
  indigo: "from-[#5b3df5] to-[#8e7aff]",
};

function matchesSearch(project: ProjectRecord, query: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) {
    return true;
  }
  const haystack = [
    project.displayTitle,
    project.repoName,
    project.slug,
    project.category,
    project.tagline,
    project.architecturePattern,
    project.primaryLanguage,
    ...project.techStack,
    ...project.keywords,
    ...project.aliases,
  ]
    .join(" ")
    .toLowerCase();

  return haystack.includes(q);
}

export function ProjectsDirectoryClient({
  initialTelemetry,
}: ProjectsDirectoryClientProps) {
  const [telemetry, setTelemetry] = useState<TelemetryResult>(initialTelemetry);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [refreshError, setRefreshError] = useState<string | null>(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [tierTab, setTierTab] = useState<TierTab>("all");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("All");
  const [languageFilter, setLanguageFilter] = useState<string>("All");
  const [sortBy, setSortBy] = useState<SortOption>("score");

  const projects = telemetry.projects;

  const counts = useMemo(() => {
    const flagship = projects.filter((p) => p.tier === "flagship").length;
    const cli = projects.filter((p) => p.tier === "cli").length;
    return {
      flagship,
      all: projects.length,
      cli,
    };
  }, [projects]);

  const languages = useMemo(() => {
    const unique = new Set<string>();
    for (const project of projects) {
      unique.add(project.primaryLanguage);
    }
    return ["All", ...Array.from(unique)];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    const list = projects.filter((project) => {
      if (tierTab === "flagship" && project.tier !== "flagship") {
        return false;
      }
      if (tierTab === "cli" && project.tier !== "cli") {
        return false;
      }
      if (statusFilter !== "All" && project.status !== statusFilter) {
        return false;
      }
      if (languageFilter !== "All" && project.primaryLanguage !== languageFilter) {
        return false;
      }
      return matchesSearch(project, searchQuery);
    });

    return [...list].sort((a, b) => {
      if (sortBy === "commits") {
        return b.commits - a.commits || b.score - a.score;
      }
      if (sortBy === "recent") {
        const timeA = new Date(a.pushedAt).getTime();
        const timeB = new Date(b.pushedAt).getTime();
        return (Number.isFinite(timeB) ? timeB : 0) - (Number.isFinite(timeA) ? timeA : 0);
      }
      return b.score - a.score || b.commits - a.commits;
    });
  }, [projects, tierTab, statusFilter, languageFilter, searchQuery, sortBy]);

  const rankingRows = useMemo(
    () => [...projects].sort((a, b) => b.score - a.score || b.commits - a.commits),
    [projects]
  );

  const catalogRankMap = useMemo(() => {
    const map = new Map<string, number>();
    rankingRows.forEach((project, idx) => {
      map.set(project.slug, idx + 1);
    });
    return map;
  }, [rankingRows]);

  async function handleRefreshTelemetry() {
    if (isRefreshing) {
      return;
    }
    setIsRefreshing(true);
    setRefreshError(null);

    try {
      const response = await fetch(`/api/github/refresh?t=${Date.now()}`, {
        cache: "no-store",
      });
      if (!response.ok) {
        throw new Error(`Telemetry endpoint returned HTTP ${response.status}`);
      }
      const nextTelemetry = (await response.json()) as TelemetryResult;
      if (Array.isArray(nextTelemetry.projects)) {
        setTelemetry(nextTelemetry);
      }
    } catch (err) {
      setRefreshError(
        err instanceof Error ? err.message : "Unable to refresh live GitHub telemetry."
      );
    } finally {
      setIsRefreshing(false);
    }
  }

  function handleTierChange(nextTier: TierTab) {
    setTierTab(nextTier);
    if (nextTier === "cli" && statusFilter !== "All") {
      setStatusFilter("All");
    }
  }

  function handleResetFilters() {
    setSearchQuery("");
    setTierTab("all");
    setStatusFilter("All");
    setLanguageFilter("All");
    setSortBy("score");
  }

  return (
    <div className="space-y-14">
      {/* Control Bar */}
      <section
        aria-label="Project directory controls"
        className="glass-card-strong relative overflow-hidden rounded-2xl p-5 sm:p-6"
      >
        <div
          className="prism-hairline-top pointer-events-none absolute inset-x-0 top-0 h-[1px] opacity-80"
          aria-hidden="true"
        />

        <div className="flex flex-col gap-5">
          {/* Top Row: Search + Refresh Live GitHub */}
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6c7388]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search by project, stack (FastAPI, WebGL, ONNX), or architecture..."
                aria-label="Search projects"
                className="min-h-[44px] w-full rounded-xl border border-white/10 bg-[#050507]/85 py-2.5 pl-10 pr-4 text-sm text-[#f4f6fb] placeholder:text-[#858da4] focus:border-[#2b7fff]/60 focus:outline-none focus:ring-2 focus:ring-[#2b7fff]/50"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-xs text-[#a1a8bc]">
                <span
                  className={`h-2 w-2 rounded-full ${
                    telemetry.source === "live"
                      ? "bg-[#4ade80] shadow-[0_0_8px_#4ade80]"
                      : "bg-[#ff6b2b]"
                  }`}
                  aria-hidden="true"
                />
                <span>
                  {telemetry.source === "live" ? "Live GitHub" : "Curated Baseline"}
                </span>
                <span className="text-[#6c7388]">|</span>
                <span>{formatDateLabel(telemetry.fetchedAt)}</span>
              </div>

              <button
                type="button"
                onClick={handleRefreshTelemetry}
                disabled={isRefreshing}
                className="focus-ring inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-[#2b7fff]/35 bg-[#2b7fff]/15 px-4 py-2 text-xs font-medium text-[#cfe2ff] transition-colors hover:bg-[#2b7fff]/25 disabled:cursor-not-allowed disabled:opacity-60 sm:min-h-[38px]"
              >
                <RefreshCw
                  className={`h-3.5 w-3.5 ${isRefreshing ? "animate-spin" : ""}`}
                  aria-hidden="true"
                />
                <span>{isRefreshing ? "Syncing..." : "Refresh Live GitHub"}</span>
              </button>
            </div>
          </div>

          {refreshError && (
            <p className="rounded-xl border border-[#ff2e4c]/30 bg-[#ff2e4c]/10 px-3.5 py-2 font-mono text-xs text-[#ff9aa9]">
              {refreshError}
            </p>
          )}

          {/* Middle Row: Tier Group + Status Filter + Sort */}
          <div className="flex flex-col gap-3 border-t border-white/[0.07] pt-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Project tiers">
              {(
                [
                  { id: "flagship", label: `Flagship (${counts.flagship})` },
                  { id: "all", label: `All Usable (${counts.all})` },
                  { id: "cli", label: `CLI Utilities (${counts.cli})` },
                ] as const
              ).map((tab) => {
                const active = tierTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => handleTierChange(tab.id)}
                    className={`focus-ring min-h-[44px] cursor-pointer rounded-full border px-3.5 py-1.5 font-mono text-xs transition-colors sm:min-h-[36px] ${
                      active
                        ? "border-white/25 bg-white/[0.12] font-semibold text-white"
                        : "border-white/[0.08] bg-white/[0.03] text-[#a1a8bc] hover:border-white/20 hover:text-white"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="flex flex-wrap items-center gap-1 rounded-full border border-white/[0.08] bg-[#050507]/70 p-1">
                {(["All", "Live", "In Development", "CLI Utility"] as const).map((status) => {
                  const active = statusFilter === status;
                  return (
                    <button
                      key={status}
                      type="button"
                      onClick={() => setStatusFilter(status)}
                      className={`focus-ring min-h-[44px] cursor-pointer rounded-full px-3 py-1 font-mono text-[11px] transition-colors sm:min-h-[32px] ${
                        active
                          ? "bg-white/[0.13] text-white"
                          : "text-[#a1a8bc] hover:text-white"
                      }`}
                    >
                      {status}
                    </button>
                  );
                })}
              </div>

              <label className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-white/[0.08] bg-[#050507]/70 px-3 py-1.5 font-mono text-xs text-[#a1a8bc] sm:min-h-[36px]">
                <SlidersHorizontal className="h-3.5 w-3.5 text-[#858da4]" aria-hidden="true" />
                <span>Sort</span>
                <select
                  value={sortBy}
                  onChange={(event) => setSortBy(event.target.value as SortOption)}
                  aria-label="Sort projects"
                  className="cursor-pointer bg-transparent font-mono text-xs text-[#f4f6fb] focus:outline-none"
                >
                  <option value="score" className="bg-[#0b0c12]">
                    Score
                  </option>
                  <option value="commits" className="bg-[#0b0c12]">
                    Commits
                  </option>
                  <option value="recent" className="bg-[#0b0c12]">
                    Recent
                  </option>
                </select>
              </label>
            </div>
          </div>

          {/* Language Pills */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#6c7388]">
              Language:
            </span>
            {languages.map((lang) => {
              const active = languageFilter === lang;
              return (
                <button
                  key={lang}
                  type="button"
                  onClick={() => setLanguageFilter(lang)}
                  className={`focus-ring min-h-[44px] cursor-pointer rounded-md border px-2.5 py-1 font-mono text-[11px] transition-colors sm:min-h-[32px] ${
                    active
                      ? "border-[#ff6b2b]/50 bg-[#ff6b2b]/15 text-[#ffb491]"
                      : "border-white/[0.08] bg-white/[0.03] text-[#a1a8bc] hover:border-white/20 hover:text-white"
                  }`}
                >
                  {lang}
                </button>
              );
            })}

            <span className="ml-auto font-mono text-xs text-[#6c7388]">
              Showing {filteredProjects.length} of {projects.length}
            </span>
          </div>
        </div>
      </section>

      {/* Project Grid */}
      {filteredProjects.length > 0 ? (
        <section aria-label="Filtered projects" className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              rank={catalogRankMap.get(project.slug)}
            />
          ))}
        </section>
      ) : (
        <div className="glass-card rounded-2xl p-10 text-center">
          <Terminal className="mx-auto h-7 w-7 text-[#6c7388]" aria-hidden="true" />
          <h3 className="mt-3 text-base font-semibold text-[#f4f6fb]">
            No projects match the active filter combination
          </h3>
          <p className="mt-1 text-sm text-[#a1a8bc]">
            Clear the search term or reset tier, status, and language filters to view the full catalog.
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="focus-ring mt-5 inline-flex min-h-[44px] cursor-pointer items-center rounded-full border border-white/15 bg-white/[0.08] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-white/[0.15]"
          >
            Reset All Filters
          </button>
        </div>
      )}

      {/* Sideband-Style #ranking Composite Score Breakdown Table */}
      <section
        id="ranking"
        aria-labelledby="ranking-heading"
        className="glass-card scroll-mt-24 overflow-hidden rounded-2xl"
      >
        <div className="flex flex-col gap-2 border-b border-white/[0.08] px-6 py-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#ff6b2b]">
              Sideband Telemetry Index
            </p>
            <h2 id="ranking-heading" className="mt-1 text-xl font-semibold tracking-tight text-[#f4f6fb]">
              Composite Engineering Score Breakdown
            </h2>
          </div>
          <p className="font-mono text-xs text-[#a1a8bc]">
            Composite = Popularity Weight + Scope & Architecture Weight
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] border-collapse text-left">
            <thead>
              <tr className="border-b border-white/[0.07] bg-[#050507]/60 font-mono text-[11px] uppercase tracking-[0.12em] text-[#6c7388]">
                <th className="px-6 py-3.5 font-medium">Rank</th>
                <th className="px-4 py-3.5 font-medium">Project</th>
                <th className="px-4 py-3.5 font-medium">Status</th>
                <th className="px-4 py-3.5 font-medium">Popularity</th>
                <th className="px-4 py-3.5 font-medium">Scope</th>
                <th className="px-4 py-3.5 font-medium">Composite</th>
                <th className="px-4 py-3.5 font-medium">Commits</th>
                <th className="px-6 py-3.5 text-right font-medium">Inspect</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06] text-sm">
              {rankingRows.map((project, idx) => {
                const barGradient = ACCENT_BAR[project.accent] ?? ACCENT_BAR.blue;
                return (
                  <tr
                    key={project.slug}
                    className="transition-colors hover:bg-white/[0.03]"
                  >
                    <td className="tabular-nums px-6 py-4 font-mono text-xs font-semibold text-[#a1a8bc]">
                      #{String(idx + 1).padStart(2, "0")}
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex flex-col">
                        <Link
                          href={`/projects/${project.slug}`}
                          className="focus-ring inline-block w-fit cursor-pointer rounded font-semibold text-[#f4f6fb] hover:text-white hover:underline"
                        >
                          {project.displayTitle}
                        </Link>
                        <span className="font-mono text-[11px] text-[#858da4]">
                          {project.category} | {project.primaryLanguage}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <span
                        className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[11px] ${
                          project.status === "Live"
                            ? "border-[#4ade80]/30 bg-[#4ade80]/10 text-[#86efac]"
                            : "border-white/12 bg-white/[0.04] text-[#a1a8bc]"
                        }`}
                      >
                        {project.status}
                      </span>
                    </td>
                    <td className="tabular-nums px-4 py-4 font-mono text-xs text-[#c7cddc]">
                      {project.popularityScore.toFixed(1)}
                    </td>
                    <td className="tabular-nums px-4 py-4 font-mono text-xs text-[#c7cddc]">
                      {project.scopeScore.toFixed(1)}
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        <span className="tabular-nums w-10 font-mono text-xs font-semibold text-[#f4f6fb]">
                          {project.score.toFixed(1)}
                        </span>
                        <div className="h-1.5 w-24 overflow-hidden rounded-full bg-white/[0.08]">
                          <div
                            className={`h-full rounded-full bg-gradient-to-r ${barGradient}`}
                            style={{ width: `${Math.min(100, Math.max(4, project.score))}%` }}
                          />
                        </div>
                      </div>
                    </td>
                    <td className="tabular-nums px-4 py-4 font-mono text-xs text-[#a1a8bc]">
                      <span className="inline-flex items-center gap-1">
                        <GitCommitHorizontal className="h-3.5 w-3.5 text-[#858da4]" aria-hidden="true" />
                        {project.commits}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="focus-ring inline-flex min-h-[44px] cursor-pointer items-center gap-1 rounded-full border border-white/12 bg-white/[0.05] px-3 py-1 font-mono text-[11px] text-[#f4f6fb] transition-colors hover:bg-white/[0.14] sm:min-h-[32px]"
                      >
                        <span>Deep Dive</span>
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
