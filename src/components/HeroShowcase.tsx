"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  GitCommitHorizontal,
  Layers,
  Pause,
  Play,
  Radio,
  Sparkles,
  Star,
} from "lucide-react";
import type { ProjectRecord } from "@/lib/concierge/types";
import { NeuralBrainCore } from "@/components/NeuralBrainCore";

interface HeroShowcaseProps {
  showcaseProjects: ProjectRecord[];
  metrics: {
    flagshipCount: number;
    usableCount: number;
    liveCount: number;
    totalStars: number;
    totalCommits: number;
    languageCount: number;
  };
  source: "live" | "fallback";
}

export function HeroShowcase({
  showcaseProjects,
  metrics,
  source,
}: HeroShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const items = showcaseProjects.slice(0, 6);
  const safeIndex = items.length > 0 ? activeIndex % items.length : 0;
  const activeProject = items[safeIndex];

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      setPrefersReducedMotion(media.matches);
      if (media.matches) setIsPaused(true);
    };
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (isPaused || prefersReducedMotion || items.length <= 1) return;
    const timer = window.setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % items.length);
    }, 6000);
    return () => window.clearTimeout(timer);
  }, [safeIndex, isPaused, prefersReducedMotion, items.length]);

  const handleSelectTab = useCallback((index: number) => {
    setActiveIndex(index);
  }, []);

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    if (items.length === 0) return;
    let nextIndex: number | null = null;
    if (event.key === "ArrowRight") {
      event.preventDefault();
      nextIndex = (index + 1) % items.length;
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      nextIndex = (index - 1 + items.length) % items.length;
    } else if (event.key === "Home") {
      event.preventDefault();
      nextIndex = 0;
    } else if (event.key === "End") {
      event.preventDefault();
      nextIndex = items.length - 1;
    }
    if (nextIndex !== null) {
      setActiveIndex(nextIndex);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  const openConcierge = (query?: string) => {
    window.dispatchEvent(
      new CustomEvent("demiurge-opus:open-concierge", {
        detail: query ? { query } : undefined,
      }),
    );
  };

  const flowSteps = activeProject
    ? activeProject.architectureDataFlow
        .split("->")
        .map((step) => step.trim().replace(/\.$/, ""))
        .filter(Boolean)
    : [];

  const telemetryTiles = [
    {
      label: "Flagship Projects",
      value: metrics.flagshipCount,
      detail: "Ranked studio systems",
      accent: "via-[#ff6b2b]/80",
    },
    {
      label: "Live on Vercel",
      value: metrics.liveCount,
      detail: "Production endpoints",
      accent: "via-[#4ade80]/80",
    },
    {
      label: "Usable Builds",
      value: metrics.usableCount,
      detail: "Flagship + CLI tools",
      accent: "via-[#2b7fff]/80",
    },
    {
      label: "Tracked Commits",
      value: metrics.totalCommits,
      detail: "Across curated repos",
      accent: "via-[#5b3df5]/80",
    },
    {
      label: "Languages",
      value: metrics.languageCount,
      detail: "Polyglot runtimes",
      accent: "via-[#ff2e4c]/80",
    },
  ];

  return (
    <section className="relative overflow-hidden border-b border-white/[0.08] pb-16 pt-10 sm:pb-24 sm:pt-16">
      {/* Subtle ambient prismatic glows */}
      <div
        className="pointer-events-none absolute -top-48 left-[12%] h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(255,107,43,0.14)_0%,transparent_70%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-36 right-[12%] h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(43,127,255,0.16)_0%,transparent_70%)]"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Asymmetric 2-Column Hero Centerpiece + Beating Neural Brain */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
          {/* Left Editorial Column */}
          <div className="min-w-0 lg:col-span-7">
            <div className="glass-card inline-flex items-center gap-2.5 rounded-full px-3.5 py-1.5">
              <span className="flex items-center gap-1" aria-hidden="true">
                <span className="h-1.5 w-1.5 rounded-full bg-[#ff6b2b]" />
                <span className="h-1.5 w-1.5 rounded-full bg-[#ff2e4c]" />
                <span className="h-1.5 w-1.5 rounded-full bg-[#5b3df5]" />
                <span className="h-1.5 w-1.5 rounded-full bg-[#2b7fff]" />
              </span>
              <span className="font-mono text-[11px] tracking-wide text-[#c7cddc]">
                Independent Developer Showcase &middot; Pranshu Agarwal
              </span>
            </div>

            <h1 className="font-display mt-6 text-4xl font-semibold leading-[1.03] tracking-[-0.03em] text-[#f4f6fb] sm:text-5xl md:text-6xl lg:text-[4rem]">
              Engineering projects built to ship and endure.
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#a1a8bc] sm:text-lg">
              Curated studio index for{" "}
              <span className="text-[#f4f6fb]">Pranshu Agarwal</span> spanning{" "}
              <span className="text-[#d6dce9]">CivicGram</span>,{" "}
              <span className="text-[#d6dce9]">J.A.R.V.I.S</span>,{" "}
              <span className="text-[#d6dce9]">CabinSense-ODC</span>,{" "}
              <span className="text-[#d6dce9]">Exammind</span>,{" "}
              <span className="text-[#d6dce9]">VoidMapper</span>,{" "}
              <span className="text-[#d6dce9]">Muzac</span>,{" "}
              <span className="text-[#d6dce9]">BookFlix</span>, and{" "}
              <span className="text-[#d6dce9]">MovieBox Cloud</span>.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/projects"
                className="focus-ring inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full bg-[#f4f6fb] px-5 py-2.5 text-sm font-semibold text-[#050507] shadow-[0_0_32px_rgba(255,255,255,0.18)] transition-all hover:bg-white"
              >
                <span>Explore Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                href="/profiles"
                className="glass-card focus-ring inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-[#f4f6fb]"
              >
                <span>View Profiles</span>
              </Link>

              <button
                type="button"
                onClick={() => openConcierge()}
                className="prism-border-glow focus-ring inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full bg-[#0b0c12]/80 px-5 py-2.5 text-sm font-medium text-[#f4f6fb] shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-xl transition-colors hover:bg-[#131624]"
              >
                <Sparkles className="h-4 w-4 text-[#ff6b2b]" aria-hidden="true" />
                <span>Ask Concierge</span>
                <span className="hidden rounded border border-white/15 bg-white/[0.06] px-1.5 py-0.5 font-mono text-[10px] text-[#a1a8bc] sm:inline-block">
                  Cmd K
                </span>
              </button>
            </div>
          </div>

          {/* Right Beating Neural Brain Centerpiece */}
          <div className="min-w-0 lg:col-span-5">
            <NeuralBrainCore
              projects={items}
              activeSlug={activeProject?.slug ?? ""}
              onSelectSlug={(slug) => {
                const idx = items.findIndex((p) => p.slug === slug);
                if (idx >= 0) handleSelectTab(idx);
              }}
            />
          </div>
        </div>

        {/* Interactive 6-Tab Showcase Console */}
        {activeProject && (
          <div className="mt-12 space-y-4">
            {/* Tab Bar + Pause/Play */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div
                role="tablist"
                aria-label="Featured flagship project showcase"
                className="grid flex-1 grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6"
              >
                {items.map((project, index) => {
                  const isActive = index === safeIndex;
                  return (
                    <button
                      key={project.slug}
                      ref={(el) => {
                        tabRefs.current[index] = el;
                      }}
                      type="button"
                      role="tab"
                      id={`hero-tab-${project.slug}`}
                      aria-selected={isActive}
                      aria-controls={`hero-panel-${project.slug}`}
                      tabIndex={isActive ? 0 : -1}
                      onClick={() => handleSelectTab(index)}
                      onKeyDown={(e) => handleTabKeyDown(e, index)}
                      className={`focus-ring group relative min-h-[48px] min-w-0 cursor-pointer overflow-hidden rounded-xl border px-3 py-2.5 text-left backdrop-blur-xl transition-all ${
                        isActive
                          ? "border-white/22 bg-[#11131e]/88 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]"
                          : "border-white/[0.08] bg-[#0b0c12]/60 text-[#a1a8bc] hover:border-white/15 hover:text-white"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1.5">
                        <span className="tabular-nums font-mono text-[10px] text-[#858da4]">
                          0{index + 1}
                        </span>
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            project.liveUrl ? "bg-[#4ade80]" : "bg-white/25"
                          }`}
                          aria-hidden="true"
                        />
                      </div>
                      <p className="mt-1 truncate text-xs font-semibold tracking-tight">
                        {project.displayTitle}
                      </p>

                      {isActive && (
                        <span
                          className="absolute inset-x-0 bottom-0 h-[2px] bg-white/10"
                          aria-hidden="true"
                        >
                          <span
                            key={`${project.slug}-${isPaused ? "paused" : "running"}`}
                            className={`prism-hairline-top block h-full w-full ${
                              !isPaused && !prefersReducedMotion
                                ? "animate-hero-progress"
                                : ""
                            }`}
                          />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setIsPaused((prev) => !prev)}
                aria-label={isPaused ? "Resume showcase auto-cycle" : "Pause showcase auto-cycle"}
                className="glass-card focus-ring inline-flex min-h-[44px] shrink-0 cursor-pointer items-center justify-center gap-1.5 self-start rounded-xl px-4 py-2.5 font-mono text-xs text-[#a1a8bc] transition-colors hover:text-white sm:self-auto"
              >
                {isPaused ? (
                  <>
                    <Play className="h-3.5 w-3.5 text-[#ff6b2b]" aria-hidden="true" />
                    <span>Play</span>
                  </>
                ) : (
                  <>
                    <Pause className="h-3.5 w-3.5 text-[#2b7fff]" aria-hidden="true" />
                    <span>Pause</span>
                  </>
                )}
              </button>
            </div>

            {/* Preview Stage */}
            <div
              role="tabpanel"
              id={`hero-panel-${activeProject.slug}`}
              aria-labelledby={`hero-tab-${activeProject.slug}`}
              className="glass-card-strong relative overflow-hidden rounded-2xl border border-white/12 p-6 sm:p-8"
            >
              {/* Layered Prismatic Smoked Glass Backdrop */}
              <Image
                src="/images/prism-hero-glass.jpg"
                alt="Smoked obsidian glass slabs refracting prismatic light"
                fill
                preload
                fetchPriority="high"
                sizes="(max-width: 1200px) 100vw, 1152px"
                className="pointer-events-none object-cover opacity-50"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#050507]/92 via-[#070911]/82 to-[#050507]/95"
                aria-hidden="true"
              />
              <div
                className="prism-hairline-top pointer-events-none absolute inset-x-0 top-0 h-[1px] opacity-80"
                aria-hidden="true"
              />

              <div className="relative z-10 flex flex-col gap-6">
                {/* Stage Top Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="tabular-nums rounded-md border border-white/15 bg-black/50 px-2.5 py-1 font-mono text-xs text-[#f4f6fb]">
                      0{safeIndex + 1} / 0{items.length}
                    </span>
                    <span className="rounded-full border border-white/12 bg-white/[0.05] px-3 py-1 font-mono text-xs text-[#c7cddc]">
                      {activeProject.category}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-xs ${
                        activeProject.status === "Live"
                          ? "border-[#4ade80]/30 bg-[#4ade80]/10 text-[#86efac]"
                          : "border-white/12 bg-white/[0.05] text-[#c7cddc]"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          activeProject.status === "Live"
                            ? "bg-[#4ade80] shadow-[0_0_8px_#4ade80]"
                            : "bg-[#a1a8bc]"
                        }`}
                        aria-hidden="true"
                      />
                      <span>{activeProject.status}</span>
                    </span>
                  </div>

                  <div className="tabular-nums flex items-center gap-3 font-mono text-xs text-[#a1a8bc]">
                    <span className="rounded-full border border-white/12 bg-black/50 px-3 py-1">
                      Score{" "}
                      <span className="font-semibold text-white">
                        {activeProject.score.toFixed(1)}
                      </span>
                    </span>
                    <span className="hidden items-center gap-1 sm:inline-flex">
                      <GitCommitHorizontal className="h-3.5 w-3.5 text-[#858da4]" aria-hidden="true" />
                      <span>{activeProject.commits} commits</span>
                    </span>
                    <span className="hidden items-center gap-1 sm:inline-flex">
                      <Star className="h-3.5 w-3.5 text-[#858da4]" aria-hidden="true" />
                      <span>{activeProject.stars}</span>
                    </span>
                  </div>
                </div>

                {/* Main Content Grid */}
                <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
                  <div className="space-y-3 lg:col-span-7">
                    <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                      {activeProject.displayTitle}
                    </h2>
                    <p className="text-base leading-relaxed text-[#d6dce9]">
                      {activeProject.tagline}
                    </p>
                    <p className="line-clamp-3 text-sm leading-relaxed text-[#a1a8bc]">
                      {activeProject.description}
                    </p>
                  </div>

                  <div className="space-y-3 lg:col-span-5">
                    <div className="rounded-xl border border-white/10 bg-[#050507]/80 p-4">
                      <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.12em] text-[#858da4]">
                        <span className="inline-flex items-center gap-1.5">
                          <Layers className="h-3.5 w-3.5 text-[#2b7fff]" aria-hidden="true" />
                          <span>System Pattern</span>
                        </span>
                        <span className="text-[#a1a8bc]">{activeProject.primaryLanguage}</span>
                      </div>
                      <p className="mt-2 font-mono text-xs leading-relaxed text-[#f4f6fb]">
                        {activeProject.architecturePattern}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {activeProject.techStack.slice(0, 7).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-white/10 bg-black/55 px-2.5 py-1 font-mono text-[11px] text-[#d6dce9]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Architecture Data-Flow Diagram Strip */}
                <div className="rounded-xl border border-white/10 bg-[#050507]/85 p-3.5">
                  <div className="mb-2 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#858da4]">
                    <Code2 className="h-3.5 w-3.5 text-[#ff6b2b]" aria-hidden="true" />
                    <span>Architecture Data Flow</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {flowSteps.map((step, idx) => (
                      <div key={`${activeProject.slug}-step-${idx}`} className="flex items-center gap-2">
                        <span className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-[#e4e8f2]">
                          {step}
                        </span>
                        {idx < flowSteps.length - 1 && (
                          <ArrowRight
                            className="h-3.5 w-3.5 shrink-0 text-[#6c7388]"
                            aria-hidden="true"
                          />
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Stage Action Row */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <Link
                      href={`/projects/${activeProject.slug}`}
                      className="focus-ring inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full bg-[#f4f6fb] px-4 py-2 text-xs font-semibold text-[#050507] transition-colors hover:bg-white sm:min-h-[38px]"
                    >
                      <span>Open Project</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>

                    {activeProject.liveUrl && (
                      <a
                        href={activeProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="focus-ring inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border border-[#4ade80]/35 bg-[#4ade80]/12 px-4 py-2 text-xs font-medium text-[#86efac] transition-colors hover:bg-[#4ade80]/20 sm:min-h-[38px]"
                      >
                        <span>Live App</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}

                    <a
                      href={activeProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="focus-ring inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-4 py-2 text-xs font-medium text-[#f4f6fb] transition-colors hover:bg-white/[0.1] sm:min-h-[38px]"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      openConcierge(`Explain the architecture of ${activeProject.displayTitle}`)
                    }
                    className="focus-ring inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-black/50 px-3.5 py-2 text-xs font-medium text-[#f4f6fb] transition-colors hover:border-[#ff6b2b]/50 hover:bg-[#141726] sm:min-h-[38px]"
                  >
                    <Sparkles className="h-3.5 w-3.5 text-[#ff6b2b]" aria-hidden="true" />
                    <span>Analyze with Concierge</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Telemetry on GitHub 5-Tile Strip */}
        <div className="mt-10">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-[#a1a8bc]">
              Telemetry on GitHub
            </h2>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[11px] text-[#a1a8bc]">
              <Radio
                className={`h-3 w-3 ${
                  source === "live" ? "text-[#4ade80]" : "text-[#2b7fff]"
                }`}
                aria-hidden="true"
              />
              <span>{source === "live" ? "Live GitHub Sync" : "Catalog Snapshot"}</span>
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {telemetryTiles.map((tile) => (
              <div
                key={tile.label}
                className="glass-card relative overflow-hidden rounded-xl p-4"
              >
                <div
                  className={`pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent ${tile.accent} to-transparent`}
                  aria-hidden="true"
                />
                <p className="font-mono text-[11px] text-[#a1a8bc]">{tile.label}</p>
                <p className="tabular-nums mt-2 font-mono text-2xl font-semibold tracking-tight text-[#f4f6fb]">
                  {tile.value}
                </p>
                <p className="mt-1 text-xs text-[#858da4]">{tile.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
