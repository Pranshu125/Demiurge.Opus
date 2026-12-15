import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, ChevronDown, Scale } from "lucide-react";
import { CLI_PROJECTS, FLAGSHIP_PROJECTS } from "@/data/projects";

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#050507] text-[#a1a8bc]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        {/* Top studio blurb */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/[0.08] pb-10 md:flex-row md:items-end">
          <div className="max-w-xl space-y-3">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="h-8 w-8 overflow-hidden rounded-lg ring-1 ring-white/15">
                <Image
                  src="/images/demiurge-opus-logo.png"
                  alt="Demiurge.Opus prism mark"
                  width={32}
                  height={32}
                  className="h-full w-full object-cover"
                />
              </div>
              <span className="text-base font-semibold tracking-tight text-[#f4f6fb]">
                Demiurge.Opus
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-[#a1a8bc]">
              Built by{" "}
              <span className="font-medium text-[#f4f6fb]">Pranshu Agarwal (Pranshu125)</span>.
              Independent engineering studio showcasing full-stack AI platforms, edge computer
              vision safety pipelines, 3D WebGL telemetry, and cloud progressive web applications.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[#6c7388]">
            <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[#a1a8bc]">
              B.Tech CSE AI &amp; ML (2025 - 2029)
            </span>
            <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1">
              8 Flagship · 3 CLIs
            </span>
          </div>
        </div>

        {/* 4 Editorial Columns */}
        <div className="grid grid-cols-2 gap-8 py-12 md:grid-cols-4">
          <div>
            <h2 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#858da4]">
              Flagship
            </h2>
            <ul className="mt-4 space-y-1 text-sm sm:space-y-2">
              {FLAGSHIP_PROJECTS.map((project) => (
                <li key={project.slug}>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="focus-ring inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-md text-[#a1a8bc] transition-colors hover:text-white sm:min-h-[26px]"
                  >
                    <span>{project.displayTitle}</span>
                    {project.liveUrl && (
                      <>
                        <span
                          className="h-1.5 w-1.5 rounded-full bg-[#4ade80]"
                          aria-hidden="true"
                        />
                        <span className="sr-only">(Live deployment)</span>
                      </>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#858da4]">
              Utility CLIs
            </h2>
            <ul className="mt-4 space-y-1 text-sm sm:space-y-2">
              {CLI_PROJECTS.map((project) => (
                <li key={project.slug}>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="focus-ring inline-flex min-h-[44px] cursor-pointer items-center rounded-md text-[#a1a8bc] transition-colors hover:text-white sm:min-h-[26px]"
                  >
                    {project.displayTitle}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  href="/projects"
                  className="focus-ring inline-flex min-h-[44px] cursor-pointer items-center gap-1 rounded-md font-mono text-xs text-[#f4f6fb] transition-colors hover:text-[#2b7fff] sm:min-h-[26px]"
                >
                  <span>Browse all projects</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#858da4]">
              Explore
            </h2>
            <ul className="mt-4 space-y-1 text-sm sm:space-y-2">
              <li>
                <Link
                  href="/"
                  className="focus-ring inline-flex min-h-[44px] cursor-pointer items-center rounded-md text-[#a1a8bc] transition-colors hover:text-white sm:min-h-[26px]"
                >
                  Overview
                </Link>
              </li>
              <li>
                <Link
                  href="/projects"
                  className="focus-ring inline-flex min-h-[44px] cursor-pointer items-center rounded-md text-[#a1a8bc] transition-colors hover:text-white sm:min-h-[26px]"
                >
                  All Projects
                </Link>
              </li>
              <li>
                <Link
                  href="/projects#ranking"
                  className="focus-ring inline-flex min-h-[44px] cursor-pointer items-center rounded-md text-[#a1a8bc] transition-colors hover:text-white sm:min-h-[26px]"
                >
                  Score Ranking
                </Link>
              </li>
              <li>
                <Link
                  href="/profiles"
                  className="focus-ring inline-flex min-h-[44px] cursor-pointer items-center rounded-md text-[#a1a8bc] transition-colors hover:text-white sm:min-h-[26px]"
                >
                  Profiles
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#858da4]">
              Connect
            </h2>
            <ul className="mt-4 space-y-1 text-sm sm:space-y-2">
              <li>
                <a
                  href="https://github.com/Pranshu125"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring inline-flex min-h-[44px] cursor-pointer items-center gap-1 rounded-md text-[#a1a8bc] transition-colors hover:text-white sm:min-h-[26px]"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-white/40" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="mailto:agarwalpranshu125@gmail.com"
                  className="focus-ring inline-flex min-h-[44px] cursor-pointer items-center break-all rounded-md text-[#a1a8bc] transition-colors hover:text-white sm:min-h-[26px]"
                >
                  agarwalpranshu125@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="https://civicgram-pranshu125.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring inline-flex min-h-[44px] cursor-pointer items-center gap-1 rounded-md text-[#a1a8bc] transition-colors hover:text-white sm:min-h-[26px]"
                >
                  <span>CivicGram Live</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-white/40" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="https://muzac.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring inline-flex min-h-[44px] cursor-pointer items-center gap-1 rounded-md text-[#a1a8bc] transition-colors hover:text-white sm:min-h-[26px]"
                >
                  <span>Muzac Live</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-white/40" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar + Native Disclosure */}
        <div className="border-t border-white/[0.08] pt-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
            <p className="font-mono text-xs text-[#858da4] sm:pt-1.5">
              &copy; 2026 Demiurge.Opus &middot; Pranshu Agarwal
            </p>

            <details className="group w-full sm:w-auto sm:max-w-xl">
              <summary className="focus-ring inline-flex min-h-[44px] cursor-pointer list-none items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 font-mono text-xs text-[#a1a8bc] transition-colors hover:border-white/20 hover:text-white sm:min-h-[36px] [&::-webkit-details-marker]:hidden">
                <Scale className="h-3.5 w-3.5 text-[#2b7fff]" aria-hidden="true" />
                <span>Ranking Methodology</span>
                <ChevronDown
                  className="h-3.5 w-3.5 transition-transform duration-200 group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>

              <div
                id="ranking-methodology-panel"
                className="glass-card mt-4 rounded-2xl p-5 text-xs leading-relaxed text-[#a1a8bc]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-3">
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#f4f6fb]">
                    Demiurge.Opus Composite Score (0 - 100)
                  </span>
                  <span className="font-mono text-[11px] text-[#ff6b2b]">
                    35% Popularity / 65% Engineering Scope
                  </span>
                </div>
                <div className="mt-3 grid gap-4 md:grid-cols-2">
                  <div>
                    <p className="font-medium text-[#f4f6fb]">
                      35% Popularity &amp; Production Presence
                    </p>
                    <p className="mt-1 text-[#a1a8bc]">
                      Measures public GitHub stars, forks, and verified production deployment
                      bonuses for live Vercel applications serving active client endpoints.
                    </p>
                  </div>
                  <div>
                    <p className="font-medium text-[#f4f6fb]">
                      65% Engineering Scope &amp; Depth
                    </p>
                    <p className="mt-1 text-[#a1a8bc]">
                      Evaluates codebase volume across languages, commit cadence, multi-layer
                      system architecture (RBAC, edge CV safety, WebGL shaders, multi-LLM routers),
                      and runtime security hardening.
                    </p>
                  </div>
                </div>
              </div>
            </details>
          </div>
        </div>
      </div>
    </footer>
  );
}
