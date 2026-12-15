"use client";

import Link from "next/link";
import { ArrowUpRight, Cpu, GitCommitHorizontal, Sparkles, Star } from "lucide-react";
import type { AccentColor, ProjectRecord } from "@/lib/concierge/types";
import { openConciergeWithQuery } from "@/lib/format";

interface ProjectCardProps {
  project: ProjectRecord;
  rank?: number;
  compact?: boolean;
}

const ACCENT_STYLES: Record<
  AccentColor,
  {
    topRim: string;
    ambientGlow: string;
    rankText: string;
    badgeBorder: string;
  }
> = {
  orange: {
    topRim: "from-transparent via-[#ff6b2b]/85 to-transparent",
    ambientGlow: "bg-[#ff6b2b]/12",
    rankText: "text-[#ff6b2b]",
    badgeBorder: "border-[#ff6b2b]/30 bg-[#ff6b2b]/10 text-[#ff9d73]",
  },
  blue: {
    topRim: "from-transparent via-[#2b7fff]/85 to-transparent",
    ambientGlow: "bg-[#2b7fff]/12",
    rankText: "text-[#2b7fff]",
    badgeBorder: "border-[#2b7fff]/30 bg-[#2b7fff]/10 text-[#86b6ff]",
  },
  red: {
    topRim: "from-transparent via-[#ff2e4c]/85 to-transparent",
    ambientGlow: "bg-[#ff2e4c]/12",
    rankText: "text-[#ff2e4c]",
    badgeBorder: "border-[#ff2e4c]/30 bg-[#ff2e4c]/10 text-[#ff8295]",
  },
  indigo: {
    topRim: "from-transparent via-[#5b3df5]/85 to-transparent",
    ambientGlow: "bg-[#5b3df5]/12",
    rankText: "text-[#8e7aff]",
    badgeBorder: "border-[#5b3df5]/35 bg-[#5b3df5]/12 text-[#b4a7ff]",
  },
};

export function ProjectCard({ project, rank, compact = false }: ProjectCardProps) {
  const accent = ACCENT_STYLES[project.accent] ?? ACCENT_STYLES.blue;
  const visibleStack = project.techStack.slice(0, 5);
  const overflowCount = Math.max(0, project.techStack.length - visibleStack.length);

  const handleAskAi = () => {
    openConciergeWithQuery(
      `Explain the architecture of ${project.displayTitle}`,
      project.slug
    );
  };

  return (
    <article
      className={`glass-card group relative flex flex-col justify-between overflow-hidden rounded-2xl ${
        compact ? "p-5" : "p-6"
      }`}
    >
      {/* Accent-tinted top specular rim */}
      <div
        className={`pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r ${accent.topRim}`}
        aria-hidden="true"
      />
      <div
        className={`pointer-events-none absolute -top-20 right-6 h-40 w-40 rounded-full blur-3xl opacity-45 transition-opacity duration-300 group-hover:opacity-75 ${accent.ambientGlow}`}
        aria-hidden="true"
      />

      <div className="relative z-10 flex flex-col gap-4">
        {/* Top Meta Row */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            {typeof rank === "number" && (
              <span
                className={`rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-xs font-semibold ${accent.rankText}`}
              >
                #{String(rank).padStart(2, "0")}
              </span>
            )}
            <span className="rounded-full border border-white/[0.09] bg-white/[0.03] px-2.5 py-0.5 font-mono text-[11px] text-[#a1a8bc]">
              {project.category}
            </span>
          </div>

          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] ${
              project.status === "Live"
                ? "border-[#4ade80]/30 bg-[#4ade80]/10 text-[#86efac]"
                : "border-white/12 bg-white/[0.04] text-[#a1a8bc]"
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                project.status === "Live"
                  ? "bg-[#4ade80] shadow-[0_0_8px_#4ade80]"
                  : "bg-[#a1a8bc]/70"
              }`}
              aria-hidden="true"
            />
            <span>{project.status}</span>
          </span>
        </div>

        {/* Title & Tagline */}
        <div className="space-y-1.5">
          <h3 className="text-xl font-semibold tracking-tight text-[#f4f6fb] transition-colors group-hover:text-white">
            <Link
              href={`/projects/${project.slug}`}
              className="focus-visible:outline-none focus-visible:underline"
            >
              {project.displayTitle}
            </Link>
          </h3>
          <p
            className={`text-sm leading-relaxed text-[#a1a8bc] ${
              compact ? "line-clamp-2" : "line-clamp-3"
            }`}
          >
            {project.tagline}
          </p>
        </div>

        {/* Architecture Pattern Strip */}
        <div className="rounded-xl border border-white/[0.07] bg-[#050507]/70 px-3.5 py-2.5">
          <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#858da4]">
            <Cpu className="h-3 w-3 text-[#a1a8bc]" aria-hidden="true" />
            <span>Architecture</span>
          </div>
          <p className="mt-1 truncate font-mono text-xs text-[#d6dce9]" title={project.architecturePattern}>
            {project.architecturePattern}
          </p>
        </div>

        {/* Top 5 Tech Stack Pills */}
        <div className="flex flex-wrap items-center gap-1.5">
          {visibleStack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-[#c7cddc]"
            >
              {tech}
            </span>
          ))}
          {overflowCount > 0 && (
            <span
              className={`rounded-md border px-2 py-0.5 font-mono text-[11px] ${accent.badgeBorder}`}
            >
              +{overflowCount}
            </span>
          )}
        </div>
      </div>

      {/* Telemetry & Actions */}
      <div className="relative z-10 mt-5 border-t border-white/[0.08] pt-4">
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[#a1a8bc]">
          <div className="flex flex-wrap items-center gap-3">
            <span title="Composite score">
              <span className="text-[#6c7388]">score </span>
              <span className="font-semibold text-[#f4f6fb]">{project.score.toFixed(1)}</span>
            </span>
            <span className="inline-flex items-center gap-1" title="Commits">
              <GitCommitHorizontal className="h-3.5 w-3.5 text-[#6c7388]" aria-hidden="true" />
              <span>{project.commits}</span>
            </span>
            <span className="inline-flex items-center gap-1" title="GitHub stars">
              <Star className="h-3.5 w-3.5 text-[#6c7388]" aria-hidden="true" />
              <span>{project.stars}</span>
            </span>
          </div>
          <span className="rounded bg-white/[0.04] px-2 py-0.5 text-[11px] text-[#d6dce9]">
            {project.primaryLanguage}
          </span>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.08] px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-white/[0.15] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2b7fff]/70"
          >
            <span>Inspect</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-full border border-[#4ade80]/30 bg-[#4ade80]/10 px-3 py-1.5 text-xs font-medium text-[#86efac] transition-colors hover:bg-[#4ade80]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4ade80]/60"
            >
              <span>Live</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}

          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-[#a1a8bc] transition-colors hover:border-white/20 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2b7fff]/70"
          >
            <span>GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={handleAskAi}
            className="ml-auto inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-[#0b0c12]/90 px-3 py-1.5 text-xs font-medium text-[#f4f6fb] transition-colors hover:border-[#ff6b2b]/50 hover:bg-[#141726] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff6b2b]/70"
          >
            <Sparkles className="h-3 w-3 text-[#ff6b2b]" aria-hidden="true" />
            <span>Ask AI</span>
          </button>
        </div>
      </div>
    </article>
  );
}
