import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  GitCommitHorizontal,
  Globe,
  Layers,
  Mail,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import { getGitHubTelemetry } from "@/lib/github";
import { HERO_SHOWCASE_PROJECTS, STUDIO_PROFILE } from "@/data/projects";
import { HeroShowcase } from "@/components/HeroShowcase";
import { ProjectCard } from "@/components/ProjectCard";
import { ConciergeLaunchButton } from "@/components/ProjectConcierge";
import { ArchitectureTelemetryVisual } from "@/components/ArchitectureTelemetryVisual";

export const revalidate = 3600;

const OPEN_SOURCE_SLUGS = [
  "civicgram",
  "voidmapper",
  "moviebox-cloud",
  "jarvis",
  "cabinsense-odc",
  "exammind",
] as const;

export default async function HomePage() {
  const { projects, metrics, source } = await getGitHubTelemetry();

  const projectBySlug = new Map(projects.map((p) => [p.slug, p]));

  const showcaseProjects = HERO_SHOWCASE_PROJECTS.map(
    (fallback) => projectBySlug.get(fallback.slug) ?? fallback,
  );

  const topFlagships = projects
    .filter((p) => p.tier === "flagship")
    .slice(0, 4);

  const openSourceRepos = OPEN_SOURCE_SLUGS.map((slug) =>
    projectBySlug.get(slug),
  ).filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div>
      {/* 1. Hero + 6-Tab Showcase Console + GitHub Telemetry Strip */}
      <HeroShowcase
        showcaseProjects={showcaseProjects}
        metrics={metrics}
        source={source}
      />

      {/* 2. Ranked Flagship Projects */}
      <section
        id="projects"
        className="border-b border-white/[0.08] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl space-y-3">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#ff6b2b]">
                Curated Ranking
              </p>
              <h2 className="text-3xl font-semibold tracking-tight text-[#f4f6fb] sm:text-4xl">
                Worthy projects, ranked by scope and execution.
              </h2>
              <p className="text-sm leading-relaxed text-[#a1a8bc] sm:text-base">
                Every repository is evaluated across production uptime, system
                architecture depth, commit velocity, and multi-runtime code
                footprint.
              </p>
            </div>

            <Link
              href="/projects"
              className="glass-card focus-ring inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-2 self-start rounded-full px-5 py-2.5 text-xs font-medium text-[#f4f6fb] transition-colors hover:text-white md:self-auto"
            >
              <span className="tabular-nums">View all {metrics.usableCount} usable projects</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {topFlagships.map((project, index) => (
              <ProjectCard
                key={project.slug}
                project={project}
                rank={index + 1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 3. Open Source & Live Deployments Split */}
      <section
        id="stack"
        className="border-b border-white/[0.08] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-6xl space-y-12 px-4 sm:px-6 lg:px-8">
          <ArchitectureTelemetryVisual projects={projects} />

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left Editorial Philosophy Column */}
            <div className="min-w-0 space-y-6 lg:col-span-5">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#2b7fff]">
                Systems &amp; Deployment
              </p>
              <h2 className="text-3xl font-semibold tracking-tight text-[#f4f6fb] sm:text-4xl">
                Open source &amp; live deployments.
              </h2>
              <p className="text-sm leading-relaxed text-[#a1a8bc] sm:text-base">
                Demiurge.Opus ships across two complementary tracks: zero-dependency
                serverless web apps running live on Vercel edge infrastructure,
                and deep technical microservices spanning FastAPI, ONNX Runtime,
                WebGL shaders, and multi-model AI cascades.
              </p>

              <div className="glass-card min-w-0 space-y-3 rounded-2xl p-5">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#f4f6fb]">
                  <Layers className="h-3.5 w-3.5 shrink-0 text-[#ff6b2b]" aria-hidden="true" />
                  <span>Core Engineering Principles</span>
                </div>
                <ul className="space-y-2 text-xs leading-relaxed text-[#a1a8bc]">
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#ff6b2b]" aria-hidden="true" />
                    <span className="min-w-0">
                      Closed-loop verification from sensor or social ingestion to
                      audited state resolution.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#2b7fff]" aria-hidden="true" />
                    <span className="min-w-0">
                      Lean runtime dependencies paired with hardened CSP, HSTS,
                      and deterministic fallbacks.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#5b3df5]" aria-hidden="true" />
                    <span className="min-w-0">
                      Clear data-flow boundaries across Python, TypeScript,
                      React 19, and native hardware buses.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={STUDIO_PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full bg-[#f4f6fb] px-5 py-2.5 text-xs font-semibold text-[#050507] transition-colors hover:bg-white sm:min-h-[38px]"
                >
                  <span>github.com/Pranshu125</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <Link
                  href="/projects"
                  className="glass-card focus-ring inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-medium text-[#d6dce9] hover:text-white sm:min-h-[38px]"
                >
                  <span>Full Repository Index</span>
                </Link>
              </div>
            </div>

            {/* Right Column: 4 Live Vercel Deployments + Key Open-Source Repos */}
            <div className="min-w-0 space-y-6 lg:col-span-7">
              {/* Live Vercel Deployments */}
              <div className="glass-card min-w-0 rounded-2xl p-5 sm:p-6">
                <div className="flex items-center justify-between gap-2 border-b border-white/[0.08] pb-3.5">
                  <div className="flex items-center gap-2">
                    <Globe className="h-4 w-4 text-[#4ade80]" aria-hidden="true" />
                    <h3 className="tabular-nums font-mono text-xs uppercase tracking-[0.12em] text-[#f4f6fb]">
                      Live Vercel Deployments ({STUDIO_PROFILE.liveApps.length})
                    </h3>
                  </div>
                  <span className="font-mono text-[11px] text-[#86efac]">
                    24/7 Cloud Endpoints
                  </span>
                </div>

                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {STUDIO_PROFILE.liveApps.map((app) => (
                    <div
                      key={app.slug}
                      className="flex min-w-0 flex-col justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#050507]/75 p-4 transition-colors hover:border-white/15"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <Link
                            href={`/projects/${app.slug}`}
                            className="focus-ring inline-flex min-h-[44px] cursor-pointer items-center rounded text-sm font-semibold text-[#f4f6fb] hover:underline sm:min-h-0"
                          >
                            {app.name}
                          </Link>
                          <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#86efac]">
                            <span
                              className="h-1.5 w-1.5 rounded-full bg-[#4ade80] shadow-[0_0_8px_#4ade80]"
                              aria-hidden="true"
                            />
                            Live
                          </span>
                        </div>
                        <p className="mt-1 font-mono text-[11px] text-[#858da4]">
                          {app.category}
                        </p>
                      </div>

                      <div className="flex items-center justify-between gap-2 border-t border-white/[0.06] pt-2.5">
                        <a
                          href={app.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="focus-ring inline-flex min-h-[44px] w-full cursor-pointer items-center gap-1 truncate rounded font-mono text-[11px] text-[#a1a8bc] transition-colors hover:text-white sm:min-h-0"
                        >
                          <span className="truncate">
                            {app.url.replace("https://", "")}
                          </span>
                          <ArrowUpRight className="h-3 w-3 shrink-0" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Key Open-Source Repositories */}
              <div className="glass-card min-w-0 rounded-2xl p-5 sm:p-6">
                <div className="flex items-center justify-between gap-2 border-b border-white/[0.08] pb-3.5">
                  <div className="flex items-center gap-2">
                    <Terminal className="h-4 w-4 text-[#2b7fff]" aria-hidden="true" />
                    <h3 className="font-mono text-xs uppercase tracking-[0.12em] text-[#f4f6fb]">
                      Key Open-Source Repositories
                    </h3>
                  </div>
                  <span className="font-mono text-[11px] text-[#858da4]">
                    Source &amp; Licenses
                  </span>
                </div>

                <div className="mt-3 divide-y divide-white/[0.07]">
                  {openSourceRepos.map((repo) => (
                    <div
                      key={repo.slug}
                      className="flex flex-col justify-between gap-3 py-3.5 first:pt-1 last:pb-1 sm:flex-row sm:items-center"
                    >
                      <div className="min-w-0 space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <Link
                            href={`/projects/${repo.slug}`}
                            className="focus-ring inline-flex min-h-[44px] cursor-pointer items-center rounded text-sm font-semibold text-[#f4f6fb] hover:text-[#2b7fff] sm:min-h-0"
                          >
                            {repo.displayTitle}
                          </Link>
                          {repo.license && (
                            <span className="inline-flex items-center gap-1 rounded border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-[#c7cddc]">
                              <ShieldCheck className="h-2.5 w-2.5 text-[#5b3df5]" aria-hidden="true" />
                              <span>{repo.license.replace(" License", "")}</span>
                            </span>
                          )}
                        </div>
                        <p className="truncate text-xs text-[#a1a8bc]">
                          {repo.architecturePattern}
                        </p>
                      </div>

                      <div className="tabular-nums flex shrink-0 items-center gap-3 font-mono text-[11px] text-[#a1a8bc]">
                        <span className="rounded bg-white/[0.04] px-2 py-0.5 text-[#d6dce9]">
                          {repo.primaryLanguage}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <GitCommitHorizontal className="h-3.5 w-3.5 text-[#858da4]" aria-hidden="true" />
                          <span>{repo.commits}</span>
                        </span>
                        <a
                          href={repo.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open ${repo.displayTitle} on GitHub`}
                          className="focus-ring inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-[#a1a8bc] transition-colors hover:border-white/25 hover:text-white sm:h-8 sm:w-8"
                        >
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Builder Profile & Platforms Spotlight */}
      <section
        id="profiles"
        className="border-b border-white/[0.08] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="space-y-2">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#5b3df5]">
                Studio Identity
              </p>
              <h2 className="text-3xl font-semibold tracking-tight text-[#f4f6fb] sm:text-4xl">
                Builder profile &amp; platforms.
              </h2>
            </div>
            <Link
              href="/profiles"
              className="focus-ring inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-md font-mono text-xs text-[#a1a8bc] transition-colors hover:text-white sm:min-h-0"
            >
              <span>Inspect full developer dossier</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="glass-card-strong relative overflow-hidden rounded-2xl p-6 sm:p-8">
            <div
              className="prism-hairline-top pointer-events-none absolute inset-x-0 top-0 h-[1px] opacity-70"
              aria-hidden="true"
            />
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="flex min-w-0 flex-col gap-5 sm:flex-row sm:items-start lg:col-span-7">
                <div className="h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-white/15 bg-[#0b0c12] shadow-[0_0_30px_rgba(43,127,255,0.2)]">
                  <Image
                    src={STUDIO_PROFILE.avatarUrl}
                    alt="Pranshu Agarwal GitHub avatar"
                    width={80}
                    height={80}
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-2xl font-semibold tracking-tight text-[#f4f6fb]">
                      {STUDIO_PROFILE.name}
                    </h3>
                    <span className="rounded-full border border-[#5b3df5]/35 bg-[#5b3df5]/12 px-2.5 py-0.5 font-mono text-[11px] text-[#b4a7ff]">
                      B.Tech CSE AI &amp; ML ({STUDIO_PROFILE.academicYears})
                    </span>
                  </div>

                  <p className="text-sm leading-relaxed text-[#a1a8bc]">
                    {STUDIO_PROFILE.bio}
                  </p>

                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <a
                      href={STUDIO_PROFILE.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="focus-ring inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 font-mono text-xs text-[#d6dce9] transition-colors hover:border-white/25 hover:text-white sm:min-h-[34px]"
                    >
                      <span>GitHub @{STUDIO_PROFILE.login}</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>

                    <a
                      href="https://civicgram-pranshu125.vercel.app"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="focus-ring inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 font-mono text-xs text-[#d6dce9] transition-colors hover:border-white/25 hover:text-white sm:min-h-[34px]"
                    >
                      <span>Vercel pranshu125</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>

                    <a
                      href={`mailto:${STUDIO_PROFILE.email}`}
                      className="focus-ring inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 font-mono text-xs text-[#d6dce9] transition-colors hover:border-white/25 hover:text-white sm:min-h-[34px]"
                    >
                      <Mail className="h-3 w-3 text-[#ff6b2b]" aria-hidden="true" />
                      <span>{STUDIO_PROFILE.email}</span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex min-w-0 flex-col justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[#050507]/75 p-5 lg:col-span-5">
                <div className="tabular-nums grid grid-cols-2 gap-4 font-mono">
                  <div>
                    <p className="text-[11px] text-[#858da4]">Public Repos</p>
                    <p className="mt-1 text-xl font-semibold text-[#f4f6fb]">
                      {STUDIO_PROFILE.publicReposCount}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] text-[#858da4]">Live Vercel Apps</p>
                    <p className="mt-1 text-xl font-semibold text-[#86efac]">
                      {metrics.liveCount}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] text-[#858da4]">Flagship Systems</p>
                    <p className="mt-1 text-xl font-semibold text-[#f4f6fb]">
                      {metrics.flagshipCount}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] text-[#858da4]">Utility CLIs</p>
                    <p className="mt-1 text-xl font-semibold text-[#f4f6fb]">
                      {metrics.usableCount - metrics.flagshipCount}
                    </p>
                  </div>
                </div>

                <Link
                  href="/profiles"
                  className="focus-ring inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-full bg-[#f4f6fb] px-4 py-2.5 text-xs font-semibold text-[#050507] transition-colors hover:bg-white sm:min-h-[38px]"
                >
                  <span>Open Profiles &amp; Credentials</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Bottom Obsidian Mesh CTA */}
      <section className="relative overflow-hidden py-20 sm:py-28">
        <Image
          src="/images/obsidian-mesh.jpg"
          alt="Obsidian dark ambient mesh backdrop"
          fill
          sizes="100vw"
          className="pointer-events-none object-cover opacity-45"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050507] via-[#050507]/75 to-[#050507]"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#ff6b2b]">
            Collaborate or Inspect
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#f4f6fb] sm:text-5xl">
            Explore the codebases or interrogate any architecture live.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#a1a8bc] sm:text-base">
            Available for AI systems engineering, full-stack product builds, and
            edge computer vision research. Launch the Command-K Concierge to
            query stacks and data flows instantly.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <ConciergeLaunchButton label="Launch Concierge (Cmd K)" />

            <Link
              href="/projects"
              className="focus-ring inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full bg-[#f4f6fb] px-5 py-2.5 text-sm font-semibold text-[#050507] transition-colors hover:bg-white"
            >
              <span>Inspect All Projects</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <a
              href={`mailto:${STUDIO_PROFILE.email}`}
              className="glass-card focus-ring inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-[#f4f6fb]"
            >
              <Mail className="h-4 w-4 text-[#2b7fff]" aria-hidden="true" />
              <span>Get in Touch</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
