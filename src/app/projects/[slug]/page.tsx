import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  Cpu,
  GitBranch,
  GitCommitHorizontal,
  HardDrive,
  Layers,
  Scale,
  Star,
  Workflow,
} from "lucide-react";
import { AskConciergeButton } from "@/components/AskConciergeButton";
import { PROJECTS, getProjectBySlug } from "@/data/projects";
import type { AccentColor } from "@/lib/concierge/types";
import { formatBytes, formatDateLabel, formatSizeKB } from "@/lib/format";
import { getGitHubTelemetry } from "@/lib/github";

export const revalidate = 3600;

interface ProjectDetailPageProps {
  params: Promise<{ slug: string }>;
}

const ACCENT_THEME: Record<
  AccentColor,
  {
    rim: string;
    glow: string;
    pill: string;
    bar: string;
    text: string;
  }
> = {
  orange: {
    rim: "from-transparent via-[#ff6b2b]/85 to-transparent",
    glow: "bg-[#ff6b2b]/15",
    pill: "border-[#ff6b2b]/35 bg-[#ff6b2b]/12 text-[#ffb491]",
    bar: "from-[#ff6b2b] to-[#ff9868]",
    text: "text-[#ff6b2b]",
  },
  blue: {
    rim: "from-transparent via-[#2b7fff]/85 to-transparent",
    glow: "bg-[#2b7fff]/15",
    pill: "border-[#2b7fff]/35 bg-[#2b7fff]/12 text-[#9ec4ff]",
    bar: "from-[#2b7fff] to-[#6da6ff]",
    text: "text-[#2b7fff]",
  },
  red: {
    rim: "from-transparent via-[#ff2e4c]/85 to-transparent",
    glow: "bg-[#ff2e4c]/15",
    pill: "border-[#ff2e4c]/35 bg-[#ff2e4c]/12 text-[#ff9aa9]",
    bar: "from-[#ff2e4c] to-[#ff7287]",
    text: "text-[#ff2e4c]",
  },
  indigo: {
    rim: "from-transparent via-[#5b3df5]/85 to-transparent",
    glow: "bg-[#5b3df5]/15",
    pill: "border-[#5b3df5]/35 bg-[#5b3df5]/12 text-[#c3b8ff]",
    bar: "from-[#5b3df5] to-[#8e7aff]",
    text: "text-[#8e7aff]",
  },
};

const LANGUAGE_SWATCHES = [
  { bg: "bg-[#ff6b2b]", dot: "bg-[#ff6b2b]", text: "text-[#ffb491]" },
  { bg: "bg-[#2b7fff]", dot: "bg-[#2b7fff]", text: "text-[#9ec4ff]" },
  { bg: "bg-[#ff2e4c]", dot: "bg-[#ff2e4c]", text: "text-[#ff9aa9]" },
  { bg: "bg-[#5b3df5]", dot: "bg-[#5b3df5]", text: "text-[#c3b8ff]" },
];

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return {
      title: "Project Not Found | Demiurge.Opus",
    };
  }
  return {
    title: `${project.displayTitle} | Demiurge.Opus Architecture Deep Dive`,
    description: project.tagline,
  };
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  const { slug } = await params;
  const baseProject = getProjectBySlug(slug);
  if (!baseProject) {
    notFound();
  }

  const telemetry = await getGitHubTelemetry();
  const project =
    telemetry.projects.find((item) => item.slug === slug) ?? baseProject;

  const theme = ACCENT_THEME[project.accent] ?? ACCENT_THEME.blue;

  const languageEntries = Object.entries(project.languages).sort(
    ([, bytesA], [, bytesB]) => bytesB - bytesA
  );
  const totalBytes = languageEntries.reduce((sum, [, bytes]) => sum + bytes, 0);

  const currentIndex = telemetry.projects.findIndex((p) => p.slug === project.slug);
  const nextProject =
    currentIndex >= 0
      ? telemetry.projects[(currentIndex + 1) % telemetry.projects.length]
      : telemetry.projects[0];

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-24 pt-12 sm:px-6 sm:pt-16 lg:px-8">
      {/* Back Breadcrumb */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/projects"
          className="focus-ring inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 font-mono text-xs text-[#a1a8bc] transition-colors hover:border-white/20 hover:text-white sm:min-h-[36px]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Directory</span>
        </Link>

        <span className="font-mono text-xs text-[#6c7388]">
          {project.repoName} | {telemetry.source === "live" ? "Live GitHub Sync" : "Verified Baseline"}
        </span>
      </div>

      {/* Hero Header Card */}
      <section className="glass-card-strong relative overflow-hidden rounded-3xl p-6 sm:p-9">
        <div
          className={`pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r ${theme.rim}`}
          aria-hidden="true"
        />
        <div
          className={`pointer-events-none absolute -right-12 -top-20 h-64 w-64 rounded-full blur-3xl ${theme.glow}`}
          aria-hidden="true"
        />

        <div className="relative z-10 flex flex-col gap-6">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className={`rounded-full border px-3 py-1 font-mono text-xs ${theme.pill}`}>
              {project.category}
            </span>
            <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs uppercase tracking-wider text-[#a1a8bc]">
              {project.tier === "flagship" ? "Flagship Tier" : "CLI Utility"}
            </span>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-xs ${
                project.status === "Live"
                  ? "border-[#4ade80]/30 bg-[#4ade80]/10 text-[#86efac]"
                  : "border-white/12 bg-white/[0.04] text-[#a1a8bc]"
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  project.status === "Live"
                    ? "bg-[#4ade80] shadow-[0_0_8px_#4ade80]"
                    : "bg-[#a1a8bc]"
                }`}
                aria-hidden="true"
              />
              <span>{project.status}</span>
            </span>
          </div>

          <div className="space-y-3">
            <h1 className="text-3xl font-semibold tracking-tight text-[#f4f6fb] sm:text-5xl">
              {project.displayTitle}
            </h1>
            <p className="max-w-3xl text-base leading-relaxed text-[#c7cddc] sm:text-lg">
              {project.tagline}
            </p>
            <p className="max-w-3xl text-sm leading-relaxed text-[#a1a8bc]">
              {project.description}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border border-[#4ade80]/40 bg-[#4ade80]/15 px-5 py-2.5 text-xs font-semibold text-[#a7f3c1] transition-colors hover:bg-[#4ade80]/25"
              >
                <span>Open Live Deployment</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}

            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.08] px-5 py-2.5 text-xs font-medium text-white transition-colors hover:bg-white/[0.15]"
            >
              <span>View GitHub Source</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <AskConciergeButton projectTitle={project.displayTitle} slug={project.slug} />
          </div>
        </div>
      </section>

      {/* Main Content Grid */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left 8 Columns: Architecture & Highlights */}
        <div className="space-y-6 lg:col-span-8">
          {/* Architecture Pattern & Data Flow */}
          <section className="glass-card rounded-2xl p-6">
            <div className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#a1a8bc]">
              <Workflow className={`h-4 w-4 ${theme.text}`} aria-hidden="true" />
              <span>System Architecture & Data Flow</span>
            </div>

            <div className="space-y-4">
              <div className="rounded-xl border border-white/[0.08] bg-[#050507]/80 p-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#6c7388]">
                  Architecture Pattern
                </p>
                <p className="mt-1.5 font-mono text-sm font-semibold text-[#f4f6fb]">
                  {project.architecturePattern}
                </p>
              </div>

              <div className="rounded-xl border border-white/[0.08] bg-[#050507]/80 p-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#6c7388]">
                  End-to-End Data Flow
                </p>
                <p className="mt-1.5 font-mono text-xs leading-relaxed text-[#d6dce9]">
                  {project.architectureDataFlow}
                </p>
              </div>
            </div>
          </section>

          {/* Engineering Highlights */}
          <section className="glass-card rounded-2xl p-6">
            <div className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#a1a8bc]">
              <Cpu className={`h-4 w-4 ${theme.text}`} aria-hidden="true" />
              <span>Architecture Highlights</span>
            </div>

            <ol className="space-y-3">
              {project.architectureHighlights.map((highlight, idx) => (
                <li
                  key={highlight}
                  className="flex gap-3.5 rounded-xl border border-white/[0.07] bg-white/[0.02] p-4"
                >
                  <span
                    className={`mt-0.5 font-mono text-xs font-semibold ${theme.text}`}
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <p className="text-sm leading-relaxed text-[#c7cddc]">{highlight}</p>
                </li>
              ))}
            </ol>
          </section>

          {/* Tech Stack */}
          <section className="glass-card rounded-2xl p-6">
            <div className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#a1a8bc]">
              <Layers className={`h-4 w-4 ${theme.text}`} aria-hidden="true" />
              <span>Verified Technology Stack</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-xs text-[#e2e7f4]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>
        </div>

        {/* Right 4 Columns: Composite Score, Language Bar, GitHub Stats */}
        <aside className="space-y-6 lg:col-span-4">
          {/* Composite Score Breakdown */}
          <section className="glass-card rounded-2xl p-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6c7388]">
              Composite Score Breakdown
            </p>
            <div className="tabular-nums mt-3 flex items-baseline gap-2">
              <span className="font-mono text-4xl font-semibold text-[#f4f6fb]">
                {project.score.toFixed(1)}
              </span>
              <span className="font-mono text-xs text-[#858da4]">/ 100.0</span>
            </div>

            <div className="tabular-nums mt-5 space-y-4">
              <div>
                <div className="mb-1.5 flex justify-between font-mono text-xs">
                  <span className="text-[#a1a8bc]">Composite Index</span>
                  <span className="text-[#f4f6fb]">{project.score.toFixed(1)}</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-white/[0.08]">
                  <div
                    className={`h-full rounded-full bg-gradient-to-r ${theme.bar}`}
                    style={{ width: `${Math.min(100, project.score)}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="mb-1.5 flex justify-between font-mono text-xs">
                  <span className="text-[#a1a8bc]">Scope & Depth</span>
                  <span className="text-[#f4f6fb]">{project.scopeScore.toFixed(1)}</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.08]">
                  <div
                    className="h-full rounded-full bg-[#2b7fff]"
                    style={{ width: `${Math.min(100, (project.scopeScore / 70) * 100)}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="mb-1.5 flex justify-between font-mono text-xs">
                  <span className="text-[#a1a8bc]">Popularity & Reach</span>
                  <span className="text-[#f4f6fb]">
                    {project.popularityScore.toFixed(1)}
                  </span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.08]">
                  <div
                    className="h-full rounded-full bg-[#ff6b2b]"
                    style={{
                      width: `${Math.min(100, (project.popularityScore / 30) * 100)}%`,
                    }}
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Proportional Multi-Language Byte Bar */}
          <section className="glass-card rounded-2xl p-6">
            <div className="flex items-center justify-between">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6c7388]">
                Language Footprint
              </p>
              <span className="font-mono text-xs text-[#a1a8bc]">
                {formatBytes(totalBytes)}
              </span>
            </div>

            {/* Multi-segment bar in orange / blue / red / indigo */}
            <div
              className="mt-4 flex h-3 w-full overflow-hidden rounded-full bg-white/[0.06]"
              role="img"
              aria-label={`Language breakdown for ${project.displayTitle}`}
            >
              {languageEntries.map(([lang, bytes], idx) => {
                const pct = totalBytes > 0 ? (bytes / totalBytes) * 100 : 0;
                const swatch = LANGUAGE_SWATCHES[idx % LANGUAGE_SWATCHES.length];
                return (
                  <div
                    key={lang}
                    className={`${swatch.bg} h-full border-r border-[#050507]/60 last:border-r-0`}
                    style={{ width: `${pct}%` }}
                    title={`${lang}: ${pct.toFixed(1)}%`}
                  />
                );
              })}
            </div>

            <ul className="mt-4 space-y-2">
              {languageEntries.map(([lang, bytes], idx) => {
                const pct = totalBytes > 0 ? (bytes / totalBytes) * 100 : 0;
                const swatch = LANGUAGE_SWATCHES[idx % LANGUAGE_SWATCHES.length];
                return (
                  <li
                    key={lang}
                    className="flex items-center justify-between font-mono text-xs"
                  >
                    <span className="inline-flex items-center gap-2 text-[#d6dce9]">
                      <span
                        className={`h-2 w-2 rounded-full ${swatch.dot}`}
                        aria-hidden="true"
                      />
                      <span>{lang}</span>
                    </span>
                    <span className="text-[#a1a8bc]">
                      {pct.toFixed(1)}% ({formatBytes(bytes)})
                    </span>
                  </li>
                );
              })}
            </ul>
          </section>

          {/* GitHub Repository Telemetry */}
          <section className="glass-card rounded-2xl p-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6c7388]">
              GitHub Telemetry
            </p>
            <dl className="tabular-nums mt-4 space-y-3 font-mono text-xs">
              <div className="flex items-center justify-between border-b border-white/[0.06] pb-2.5">
                <dt className="inline-flex items-center gap-2 text-[#a1a8bc]">
                  <GitCommitHorizontal className="h-3.5 w-3.5 text-[#6c7388]" aria-hidden="true" />
                  <span>Commits</span>
                </dt>
                <dd className="font-semibold text-[#f4f6fb]">{project.commits}</dd>
              </div>

              <div className="flex items-center justify-between border-b border-white/[0.06] pb-2.5">
                <dt className="inline-flex items-center gap-2 text-[#a1a8bc]">
                  <Star className="h-3.5 w-3.5 text-[#6c7388]" aria-hidden="true" />
                  <span>Stars</span>
                </dt>
                <dd className="font-semibold text-[#f4f6fb]">{project.stars}</dd>
              </div>

              <div className="flex items-center justify-between border-b border-white/[0.06] pb-2.5">
                <dt className="inline-flex items-center gap-2 text-[#a1a8bc]">
                  <GitBranch className="h-3.5 w-3.5 text-[#6c7388]" aria-hidden="true" />
                  <span>Forks</span>
                </dt>
                <dd className="font-semibold text-[#f4f6fb]">{project.forks}</dd>
              </div>

              <div className="flex items-center justify-between border-b border-white/[0.06] pb-2.5">
                <dt className="inline-flex items-center gap-2 text-[#a1a8bc]">
                  <HardDrive className="h-3.5 w-3.5 text-[#6c7388]" aria-hidden="true" />
                  <span>Repository Size</span>
                </dt>
                <dd className="font-semibold text-[#f4f6fb]">
                  {formatSizeKB(project.diskUsage)}
                </dd>
              </div>

              <div className="flex items-center justify-between border-b border-white/[0.06] pb-2.5">
                <dt className="inline-flex items-center gap-2 text-[#a1a8bc]">
                  <Scale className="h-3.5 w-3.5 text-[#6c7388]" aria-hidden="true" />
                  <span>License</span>
                </dt>
                <dd className="font-semibold text-[#f4f6fb]">
                  {project.license ?? "Unlicensed"}
                </dd>
              </div>

              <div className="flex items-center justify-between">
                <dt className="inline-flex items-center gap-2 text-[#a1a8bc]">
                  <Calendar className="h-3.5 w-3.5 text-[#6c7388]" aria-hidden="true" />
                  <span>Last Push</span>
                </dt>
                <dd className="font-semibold text-[#f4f6fb]">
                  {formatDateLabel(project.pushedAt)}
                </dd>
              </div>
            </dl>
          </section>
        </aside>
      </div>

      {/* Next Project Footer Strip */}
      {nextProject && nextProject.slug !== project.slug && (
        <section className="mt-12">
          <Link
            href={`/projects/${nextProject.slug}`}
            className="glass-card focus-ring flex min-h-[44px] cursor-pointer items-center justify-between rounded-2xl p-5 transition-transform hover:-translate-y-0.5"
          >
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6c7388]">
                Next System in Catalog
              </p>
              <p className="mt-1 text-lg font-semibold text-[#f4f6fb]">
                {nextProject.displayTitle}
              </p>
              <p className="text-xs text-[#a1a8bc]">{nextProject.category}</p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.07] px-4 py-2 font-mono text-xs text-white">
              <span>Inspect</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </Link>
        </section>
      )}
    </div>
  );
}
