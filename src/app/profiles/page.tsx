import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Code2,
  Globe,
  GraduationCap,
  Mail,
  MapPin,
  Terminal,
} from "lucide-react";
import { STUDIO_PROFILE } from "@/data/projects";
import type { AccentColor } from "@/lib/concierge/types";
import { formatBytes } from "@/lib/format";
import { getGitHubTelemetry } from "@/lib/github";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Profiles & Identity | Demiurge.Opus",
  description:
    "Developer identity hub for Pranshu Agarwal (Pranshu125): B.Tech CSE AI & ML, live Vercel production apps, GitHub footprint, and language breakdown.",
};

const PLATFORM_ACCENTS: Record<
  AccentColor,
  { border: string; glow: string; badge: string }
> = {
  orange: {
    border: "border-t-[#ff6b2b]/80",
    glow: "bg-[#ff6b2b]/12",
    badge: "border-[#ff6b2b]/35 bg-[#ff6b2b]/12 text-[#ffb491]",
  },
  blue: {
    border: "border-t-[#2b7fff]/80",
    glow: "bg-[#2b7fff]/12",
    badge: "border-[#2b7fff]/35 bg-[#2b7fff]/12 text-[#9ec4ff]",
  },
  red: {
    border: "border-t-[#ff2e4c]/80",
    glow: "bg-[#ff2e4c]/12",
    badge: "border-[#ff2e4c]/35 bg-[#ff2e4c]/12 text-[#ff9aa9]",
  },
  indigo: {
    border: "border-t-[#5b3df5]/80",
    glow: "bg-[#5b3df5]/12",
    badge: "border-[#5b3df5]/35 bg-[#5b3df5]/12 text-[#c3b8ff]",
  },
};

const LANGUAGE_SWATCHES = [
  { bar: "bg-[#ff6b2b]", dot: "bg-[#ff6b2b]" },
  { bar: "bg-[#2b7fff]", dot: "bg-[#2b7fff]" },
  { bar: "bg-[#ff2e4c]", dot: "bg-[#ff2e4c]" },
  { bar: "bg-[#5b3df5]", dot: "bg-[#5b3df5]" },
];

export default async function ProfilesPage() {
  const telemetry = await getGitHubTelemetry();
  const { projects, metrics } = telemetry;

  const languageTotals = new Map<string, number>();
  for (const project of projects) {
    for (const [lang, bytes] of Object.entries(project.languages)) {
      languageTotals.set(lang, (languageTotals.get(lang) ?? 0) + bytes);
    }
  }

  const sortedLanguages = Array.from(languageTotals.entries()).sort(
    ([, a], [, b]) => b - a
  );
  const totalBytes = sortedLanguages.reduce((sum, [, bytes]) => sum + bytes, 0);

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-24 pt-12 sm:px-6 sm:pt-16 lg:px-8">
      {/* Identity Hero */}
      <section className="glass-card-strong prism-border-glow relative overflow-hidden rounded-3xl p-6 sm:p-10">
        <div
          className="prism-hairline-top pointer-events-none absolute inset-x-0 top-0 h-[1px] opacity-90"
          aria-hidden="true"
        />

        <div className="relative z-10 flex flex-col gap-8 md:flex-row md:items-center">
          <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-2xl border border-white/15 bg-[#050507] shadow-[0_0_40px_rgba(43,127,255,0.22)]">
            <Image
              src={STUDIO_PROFILE.avatarUrl}
              alt={`${STUDIO_PROFILE.name} (${STUDIO_PROFILE.login}) GitHub avatar`}
              width={112}
              height={112}
              loading="eager"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="flex-1 space-y-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-full border border-[#2b7fff]/35 bg-[#2b7fff]/12 px-3 py-1 font-mono text-xs text-[#9ec4ff]">
                @{STUDIO_PROFILE.login}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs text-[#a1a8bc]">
                <GraduationCap className="h-3.5 w-3.5 text-[#ff6b2b]" aria-hidden="true" />
                <span>B.Tech CSE AI &amp; ML ({STUDIO_PROFILE.academicYears})</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs text-[#a1a8bc]">
                <MapPin className="h-3.5 w-3.5 text-[#5b3df5]" aria-hidden="true" />
                <span>{STUDIO_PROFILE.location}</span>
              </span>
            </div>

            <h1 className="text-3xl font-semibold tracking-tight text-[#f4f6fb] sm:text-4xl">
              {STUDIO_PROFILE.name}
            </h1>

            <p className="max-w-3xl text-sm leading-relaxed text-[#c7cddc] sm:text-base">
              {STUDIO_PROFILE.bio}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={STUDIO_PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.08] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-white/[0.15] sm:min-h-[38px]"
              >
                <span>GitHub Profile</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${STUDIO_PROFILE.email}`}
                className="focus-ring inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border border-[#ff6b2b]/40 bg-[#ff6b2b]/15 px-4 py-2 text-xs font-medium text-[#ffd0ba] transition-colors hover:bg-[#ff6b2b]/25 sm:min-h-[38px]"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{STUDIO_PROFILE.email}</span>
              </a>
              <Link
                href="/projects"
                className="focus-ring inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-medium text-[#a1a8bc] transition-colors hover:border-white/20 hover:text-white sm:min-h-[38px]"
              >
                <span className="tabular-nums">Browse {metrics.usableCount} Projects</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Platform Identity Cards */}
      <section aria-labelledby="platforms-heading" className="mt-10">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#2b7fff]">
              Identity & Channels
            </p>
            <h2
              id="platforms-heading"
              className="mt-1 text-xl font-semibold tracking-tight text-[#f4f6fb]"
            >
              Engineering Platforms & Academic Track
            </h2>
          </div>
          <span className="font-mono text-xs text-[#6c7388]">
            ID: {STUDIO_PROFILE.registrationNote}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STUDIO_PROFILE.platforms.map((platform) => {
            const style = PLATFORM_ACCENTS[platform.accent] ?? PLATFORM_ACCENTS.blue;
            return (
              <div
                key={platform.name}
                className={`glass-card relative flex min-w-0 flex-col justify-between overflow-hidden rounded-2xl border-t-2 ${style.border} p-5`}
              >
                <div
                  className={`pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full blur-2xl ${style.glow}`}
                  aria-hidden="true"
                />
                <div className="relative z-10 min-w-0 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-base font-semibold text-[#f4f6fb]">
                      {platform.name}
                    </h3>
                    <span
                      className={`max-w-full truncate rounded-full border px-2.5 py-0.5 font-mono text-[11px] ${style.badge}`}
                      title={platform.handle}
                    >
                      {platform.handle}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-[#a1a8bc]">
                    {platform.description}
                  </p>
                </div>

                {platform.url ? (
                  <a
                    href={platform.url}
                    target={platform.url.startsWith("mailto:") ? undefined : "_blank"}
                    rel={platform.url.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                    className="focus-ring relative z-10 mt-4 inline-flex min-h-[44px] w-fit cursor-pointer items-center gap-1 rounded-md font-mono text-xs text-[#f4f6fb] hover:underline sm:min-h-0"
                  >
                    <span>Open Channel</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="relative z-10 mt-4 inline-flex items-center gap-1.5 font-mono text-xs text-[#6c7388]">
                    <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{STUDIO_PROFILE.degree}</span>
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Live Production Deployments Grid */}
      <section aria-labelledby="deployments-heading" className="mt-12">
        <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#4ade80]">
              Vercel Cloud Production
            </p>
            <h2
              id="deployments-heading"
              className="mt-1 text-xl font-semibold tracking-tight text-[#f4f6fb]"
            >
              Live Production Deployments ({STUDIO_PROFILE.liveApps.length})
            </h2>
          </div>
          <p className="font-mono text-xs text-[#a1a8bc]">
            Verified public HTTPS endpoints served globally
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {STUDIO_PROFILE.liveApps.map((app) => {
            const matched = projects.find((p) => p.slug === app.slug);
            return (
              <div
                key={app.slug}
                className="glass-card flex min-w-0 flex-col justify-between rounded-2xl p-5"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs text-[#a1a8bc]">
                      {app.category}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#4ade80]/30 bg-[#4ade80]/10 px-2.5 py-0.5 font-mono text-[11px] text-[#86efac]">
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-[#4ade80] shadow-[0_0_8px_#4ade80]"
                        aria-hidden="true"
                      />
                      <span>Live</span>
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold text-[#f4f6fb]">
                    {app.name}
                  </h3>

                  {matched && (
                    <p className="text-xs leading-relaxed text-[#a1a8bc]">
                      {matched.tagline}
                    </p>
                  )}

                  <p className="truncate font-mono text-xs text-[#86b6ff]">
                    {app.url}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-white/[0.07] pt-3.5">
                  <a
                    href={app.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-ring inline-flex min-h-[44px] cursor-pointer items-center gap-1 rounded-full border border-[#4ade80]/35 bg-[#4ade80]/12 px-3.5 py-1.5 text-xs font-medium text-[#a7f3c1] transition-colors hover:bg-[#4ade80]/22 sm:min-h-[36px]"
                  >
                    <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Launch App</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>

                  <Link
                    href={`/projects/${app.slug}`}
                    className="focus-ring inline-flex min-h-[44px] cursor-pointer items-center gap-1 rounded-full border border-white/12 bg-white/[0.05] px-3.5 py-1.5 text-xs font-medium text-[#f4f6fb] transition-colors hover:bg-white/[0.12] sm:min-h-[36px]"
                  >
                    <span>Architecture Deep Dive</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Aggregated Language Footprint */}
      <section
        aria-labelledby="languages-heading"
        className="glass-card mt-12 rounded-2xl p-6"
      >
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex items-center gap-2.5">
            <Code2 className="h-5 w-5 text-[#ff6b2b]" aria-hidden="true" />
            <div>
              <h2
                id="languages-heading"
                className="text-lg font-semibold text-[#f4f6fb]"
              >
                Aggregated Language Footprint Across {metrics.usableCount} Repositories
              </h2>
              <p className="text-xs text-[#a1a8bc]">
                Byte-weighted distribution spanning backend AI, web interfaces, and concurrent CLI systems
              </p>
            </div>
          </div>

          <span className="tabular-nums font-mono text-xs text-[#a1a8bc]">
            Total Indexed: {formatBytes(totalBytes)} | {metrics.totalCommits} Commits
          </span>
        </div>

        {/* Multi-segment bar */}
        <div
          className="mt-5 flex h-3.5 w-full overflow-hidden rounded-full bg-white/[0.06]"
          role="img"
          aria-label="Aggregated language distribution bar"
        >
          {sortedLanguages.map(([lang, bytes], idx) => {
            const pct = totalBytes > 0 ? (bytes / totalBytes) * 100 : 0;
            const swatch = LANGUAGE_SWATCHES[idx % LANGUAGE_SWATCHES.length];
            return (
              <div
                key={lang}
                className={`${swatch.bar} h-full border-r border-[#050507]/70 last:border-r-0`}
                style={{ width: `${pct}%` }}
                title={`${lang}: ${pct.toFixed(1)}%`}
              />
            );
          })}
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {sortedLanguages.map(([lang, bytes], idx) => {
            const pct = totalBytes > 0 ? (bytes / totalBytes) * 100 : 0;
            const swatch = LANGUAGE_SWATCHES[idx % LANGUAGE_SWATCHES.length];
            return (
              <div
                key={lang}
                className="rounded-xl border border-white/[0.08] bg-[#050507]/75 p-3.5"
              >
                <div className="flex items-center gap-2">
                  <span
                    className={`h-2.5 w-2.5 rounded-full ${swatch.dot}`}
                    aria-hidden="true"
                  />
                  <span className="font-mono text-xs font-semibold text-[#f4f6fb]">
                    {lang}
                  </span>
                </div>
                <p className="tabular-nums mt-2 font-mono text-lg font-semibold text-[#e2e7f4]">
                  {pct.toFixed(1)}%
                </p>
                <p className="tabular-nums font-mono text-[11px] text-[#858da4]">
                  {formatBytes(bytes)}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
