import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, FolderGit2, Info } from "lucide-react";
import { ProjectsDirectoryClient } from "@/components/ProjectsDirectoryClient";
import { EXCLUDED_REPOS, STUDIO_PROFILE } from "@/data/projects";
import { getGitHubTelemetry } from "@/lib/github";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Projects Directory | Demiurge.Opus",
  description:
    "Explore 11 usable full-stack, AI agent, edge CV, WebGL, and CLI systems engineered by Pranshu Agarwal (Pranshu125).",
};

export default async function ProjectsPage() {
  const telemetry = await getGitHubTelemetry();
  const { metrics, source } = telemetry;

  const summaryTiles = [
    {
      label: "Flagship Systems",
      value: String(metrics.flagshipCount),
      detail: "Primary full-stack & AI builds",
      accent: "border-t-[#ff6b2b]/80",
    },
    {
      label: "Total Usable",
      value: String(metrics.usableCount),
      detail: `${metrics.flagshipCount} Flagship + ${metrics.usableCount - metrics.flagshipCount} CLI utilities`,
      accent: "border-t-[#2b7fff]/80",
    },
    {
      label: "Live Deployments",
      value: String(metrics.liveCount),
      detail: "Production apps on Vercel",
      accent: "border-t-[#4ade80]/80",
    },
    {
      label: "Total Commits",
      value: String(metrics.totalCommits),
      detail: `${metrics.languageCount} tracked languages`,
      accent: "border-t-[#5b3df5]/80",
    },
  ];

  return (
    <div className="mx-auto w-full max-w-7xl px-4 pb-24 pt-12 sm:px-6 sm:pt-16 lg:px-8">
      {/* Page Header */}
      <header className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#a1a8bc]">
            <FolderGit2 className="h-3.5 w-3.5 text-[#2b7fff]" aria-hidden="true" />
            <span>{STUDIO_PROFILE.brandName} Repository Directory</span>
            <span className="text-[#6c7388]">/</span>
            <span className={source === "live" ? "text-[#86efac]" : "text-[#ff9d73]"}>
              {source === "live" ? "Live Telemetry" : "Verified Baseline"}
            </span>
          </div>

          <h1 className="text-3xl font-semibold tracking-tight text-[#f4f6fb] sm:text-4xl">
            Engineered Systems & Architecture Catalog
          </h1>
          <p className="text-base leading-relaxed text-[#a1a8bc]">
            Interactive directory of all {metrics.usableCount} usable software builds by{" "}
            <span className="text-[#f4f6fb]">{STUDIO_PROFILE.name}</span> ({STUDIO_PROFILE.login}),
            combining curated architectural telemetry with live GitHub repository metrics.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href="#ranking"
            className="focus-ring inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-xs font-medium text-[#f4f6fb] transition-colors hover:bg-white/[0.12] sm:min-h-[38px]"
          >
            <span>Jump to Score Ranking</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
          <Link
            href="/profiles"
            className="focus-ring inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border border-[#5b3df5]/40 bg-[#5b3df5]/15 px-4 py-2 text-xs font-medium text-[#d4ccff] transition-colors hover:bg-[#5b3df5]/25 sm:min-h-[38px]"
          >
            <span>Developer Profile</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </header>

      {/* Summary Metric Tiles */}
      <section
        aria-label="Catalog telemetry metrics"
        className="mb-10 grid grid-cols-2 gap-4 lg:grid-cols-4"
      >
        {summaryTiles.map((tile) => (
          <div
            key={tile.label}
            className={`glass-card rounded-2xl border-t-2 ${tile.accent} p-5`}
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#858da4]">
              {tile.label}
            </p>
            <p className="tabular-nums mt-2 font-mono text-3xl font-semibold tracking-tight text-[#f4f6fb]">
              {tile.value}
            </p>
            <p className="mt-1 text-xs text-[#a1a8bc]">{tile.detail}</p>
          </div>
        ))}
      </section>

      {/* Interactive Directory + #ranking Table */}
      <ProjectsDirectoryClient initialTelemetry={telemetry} />

      {/* Excluded Coursework & Profile Repository Note */}
      <section
        aria-labelledby="excluded-repos-heading"
        className="glass-card mt-12 rounded-2xl p-6"
      >
        <div className="flex items-start gap-3">
          <div className="mt-0.5 rounded-lg border border-white/10 bg-white/[0.04] p-2 text-[#a1a8bc]">
            <Info className="h-4 w-4" aria-hidden="true" />
          </div>
          <div className="flex-1 space-y-3">
            <div>
              <h2
                id="excluded-repos-heading"
                className="text-sm font-semibold text-[#f4f6fb]"
              >
                Catalog Curation Scope ({STUDIO_PROFILE.publicReposCount} Public Repositories)
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-[#a1a8bc]">
                Of {STUDIO_PROFILE.publicReposCount} public GitHub repositories under{" "}
                {STUDIO_PROFILE.login}, {metrics.usableCount} are indexed as usable software
                builds. The following {EXCLUDED_REPOS.length} non-application repositories are
                intentionally excluded from the engineering catalog:
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {EXCLUDED_REPOS.map((repo) => (
                <a
                  key={repo.name}
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring flex min-h-[44px] cursor-pointer items-center justify-between rounded-xl border border-white/[0.08] bg-[#050507]/70 px-4 py-3 transition-colors hover:border-white/20"
                >
                  <div>
                    <p className="font-mono text-xs font-semibold text-[#f4f6fb]">
                      {repo.name}
                    </p>
                    <p className="mt-0.5 text-xs text-[#6c7388]">{repo.reason}</p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#a1a8bc]" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
