"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Cpu, Layers } from "lucide-react";
import type { AccentColor, ProjectRecord } from "@/lib/concierge/types";
import { formatBytes } from "@/lib/format";

interface ArchitectureTelemetryVisualProps {
  projects: ProjectRecord[];
}

interface CapabilityCluster {
  id: string;
  label: string;
  shortLabel: string;
  accent: AccentColor;
  hex: string;
  y: number;
  summary: string;
  slugs: string[];
}

const CAPABILITY_CLUSTERS: CapabilityCluster[] = [
  {
    id: "ai-spatial",
    label: "Flagship AI & Spatial",
    shortLabel: "AI & Spatial",
    accent: "orange",
    hex: "#ff6b2b",
    y: 42,
    summary:
      "Multi-LLM cascades, spatiotemporal Haversine deduplication, MapLibre 3D GIS, and bilingual voice/AR HUD orchestration.",
    slugs: ["civicgram", "jarvis", "exammind"],
  },
  {
    id: "edge-cv",
    label: "Edge CV & Safety",
    shortLabel: "Edge CV",
    accent: "red",
    hex: "#ff2e4c",
    y: 105,
    summary:
      "Sub-20ms ONNX Runtime pose inference, temporal safety hysteresis, Euro NCAP CPD, and SAE J1850 CAN-bus telemetry.",
    slugs: ["cabinsense-odc"],
  },
  {
    id: "cloud-pwa",
    label: "Cloud Media PWAs",
    shortLabel: "Cloud PWAs",
    accent: "blue",
    hex: "#2b7fff",
    y: 168,
    summary:
      "Zero-dependency serverless Node.js & React 19 progressive web apps deployed globally on Vercel with offline shell caching.",
    slugs: ["bookflix", "moviebox-cloud", "muzac"],
  },
  {
    id: "webgl-cli",
    label: "WebGL & CLI Systems",
    shortLabel: "WebGL & CLI",
    accent: "indigo",
    hex: "#5b3df5",
    y: 231,
    summary:
      "Deterministic Three.js telemetry sculpture rendering alongside zero-dependency Python ML and multithreaded Java CLI systems.",
    slugs: [
      "voidmapper",
      "finance-tracker",
      "bankingapp",
      "healthy-habit-tracker",
    ],
  },
];

const LANGUAGE_COLORS = [
  { bg: "bg-[#ff6b2b]", dot: "bg-[#ff6b2b]" },
  { bg: "bg-[#2b7fff]", dot: "bg-[#2b7fff]" },
  { bg: "bg-[#ff2e4c]", dot: "bg-[#ff2e4c]" },
  { bg: "bg-[#5b3df5]", dot: "bg-[#5b3df5]" },
  { bg: "bg-[#858da4]", dot: "bg-[#858da4]" },
];

export function ArchitectureTelemetryVisual({
  projects,
}: ArchitectureTelemetryVisualProps) {
  const [selectedId, setSelectedId] = useState<string>(CAPABILITY_CLUSTERS[0].id);

  const projectMap = useMemo(
    () => new Map(projects.map((p) => [p.slug, p])),
    [projects]
  );

  const activeCluster =
    CAPABILITY_CLUSTERS.find((c) => c.id === selectedId) ?? CAPABILITY_CLUSTERS[0];

  const activeProjects = useMemo(
    () =>
      activeCluster.slugs
        .map((slug) => projectMap.get(slug))
        .filter((p): p is ProjectRecord => Boolean(p)),
    [activeCluster, projectMap]
  );

  const languageStats = useMemo(() => {
    const totals = new Map<string, number>();
    for (const p of projects) {
      for (const [lang, bytes] of Object.entries(p.languages)) {
        totals.set(lang, (totals.get(lang) ?? 0) + bytes);
      }
    }
    const sorted = Array.from(totals.entries()).sort(([, a], [, b]) => b - a);
    const totalBytes = sorted.reduce((acc, [, b]) => acc + b, 0);
    return {
      top: sorted.slice(0, 5),
      totalBytes,
    };
  }, [projects]);

  return (
    <div className="glass-card-strong relative overflow-hidden rounded-2xl p-5 sm:p-7">
      <div
        className="prism-hairline-top pointer-events-none absolute inset-x-0 top-0 h-[1px] opacity-80"
        aria-hidden="true"
      />

      {/* Header + Cluster Selector */}
      <div className="flex flex-col gap-4 border-b border-white/[0.08] pb-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#a1a8bc]">
            <Layers className="h-3.5 w-3.5 text-[#ff6b2b]" aria-hidden="true" />
            <span>System Topology &amp; Language Telemetry</span>
          </div>
          <p className="text-sm text-[#c7cddc]">
            Select a capability domain to inspect linked repositories and runtime composition.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Engineering capability clusters"
          className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap"
        >
          {CAPABILITY_CLUSTERS.map((cluster) => {
            const isSelected = cluster.id === activeCluster.id;
            return (
              <button
                key={cluster.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedId(cluster.id)}
                className={`focus-ring inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-xl border px-3 py-2 font-mono text-xs transition-colors sm:min-h-[36px] sm:rounded-full ${
                  isSelected
                    ? "border-white/25 bg-white/[0.11] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]"
                    : "border-white/[0.08] bg-[#050507]/70 text-[#a1a8bc] hover:border-white/18 hover:text-white"
                }`}
              >
                <span
                  className="h-2 w-2 shrink-0 rounded-full"
                  style={{ backgroundColor: cluster.hex }}
                  aria-hidden="true"
                />
                <span className="truncate">{cluster.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Split: SVG Constellation + Cluster Details */}
      <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-center">
        {/* Bespoke Monoline SVG Topology */}
        <div className="rounded-xl border border-white/[0.08] bg-[#050507]/85 p-3 sm:p-4 lg:col-span-7">
          <svg
            viewBox="0 0 640 272"
            role="img"
            aria-label={`Architectural capability map highlighting ${activeCluster.label}`}
            className="h-auto w-full select-none"
          >
            <defs>
              <pattern
                id="obsidian-telemetry-grid"
                width="24"
                height="24"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 24 0 L 0 0 0 24"
                  fill="none"
                  stroke="rgba(255,255,255,0.035)"
                  strokeWidth="1"
                />
              </pattern>
            </defs>

            <rect
              x="0"
              y="0"
              width="640"
              height="272"
              rx="10"
              fill="url(#obsidian-telemetry-grid)"
            />

            {/* Connecting Bus Lines from Hub (x=156, y=136) to 4 Cluster Nodes (x=344) */}
            {CAPABILITY_CLUSTERS.map((cluster) => {
              const isSelected = cluster.id === activeCluster.id;
              const d = `M 156 136 C 240 136, 250 ${cluster.y}, 340 ${cluster.y}`;
              return (
                <g key={`path-${cluster.id}`}>
                  <path
                    d={d}
                    fill="none"
                    stroke={isSelected ? cluster.hex : "rgba(255,255,255,0.12)"}
                    strokeWidth={isSelected ? 2 : 1}
                    strokeOpacity={isSelected ? 0.95 : 0.7}
                  />
                  <circle
                    cx="340"
                    cy={cluster.y}
                    r={isSelected ? 4 : 2.5}
                    fill={isSelected ? cluster.hex : "rgba(255,255,255,0.35)"}
                  />
                </g>
              );
            })}

            {/* Central Studio Hub Node */}
            <g>
              <rect
                x="18"
                y="96"
                width="138"
                height="80"
                rx="12"
                fill="#0b0c12"
                stroke="rgba(255,255,255,0.18)"
                strokeWidth="1"
              />
              <line
                x1="28"
                y1="97"
                x2="146"
                y2="97"
                stroke={activeCluster.hex}
                strokeWidth="1.5"
                strokeOpacity="0.85"
              />
              <text
                x="32"
                y="124"
                fill="#858da4"
                fontSize="10"
                fontFamily="ui-monospace, SFMono-Regular, monospace"
                letterSpacing="1.2"
              >
                CORE BUS
              </text>
              <text
                x="32"
                y="144"
                fill="#f4f6fb"
                fontSize="14"
                fontWeight="600"
                fontFamily="ui-sans-serif, system-ui, sans-serif"
              >
                Demiurge.Opus
              </text>
              <text
                x="32"
                y="162"
                fill="#a1a8bc"
                fontSize="10"
                fontFamily="ui-monospace, SFMono-Regular, monospace"
              >
                {projects.length} indexed systems
              </text>
            </g>

            {/* 4 Capability Domain Nodes */}
            {CAPABILITY_CLUSTERS.map((cluster) => {
              const isSelected = cluster.id === activeCluster.id;
              const clusterProjects = cluster.slugs
                .map((s) => projectMap.get(s))
                .filter((p): p is ProjectRecord => Boolean(p));
              const avgScore =
                clusterProjects.length > 0
                  ? (
                      clusterProjects.reduce((acc, p) => acc + p.score, 0) /
                      clusterProjects.length
                    ).toFixed(1)
                  : "0.0";

              return (
                <g
                  key={`node-${cluster.id}`}
                  onClick={() => setSelectedId(cluster.id)}
                  className="cursor-pointer"
                >
                  <rect
                    x="346"
                    y={cluster.y - 22}
                    width="274"
                    height="44"
                    rx="10"
                    fill={isSelected ? "rgba(22, 26, 40, 0.96)" : "#0b0c12"}
                    stroke={isSelected ? cluster.hex : "rgba(255,255,255,0.1)"}
                    strokeWidth={isSelected ? 1.25 : 1}
                    strokeOpacity={isSelected ? 0.9 : 1}
                  />
                  <circle cx="364" cy={cluster.y} r="4" fill={cluster.hex} />
                  <text
                    x="378"
                    y={cluster.y + 4}
                    fill={isSelected ? "#ffffff" : "#c7cddc"}
                    fontSize="12"
                    fontWeight={isSelected ? "600" : "500"}
                    fontFamily="ui-sans-serif, system-ui, sans-serif"
                  >
                    {cluster.label}
                  </text>
                  <text
                    x="606"
                    y={cluster.y + 4}
                    textAnchor="end"
                    fill={isSelected ? "#f4f6fb" : "#858da4"}
                    fontSize="10"
                    fontFamily="ui-monospace, SFMono-Regular, monospace"
                  >
                    {clusterProjects.length} repos | {avgScore}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Active Cluster Breakdown + Linked Repos */}
        <div className="flex flex-col justify-between gap-4 lg:col-span-5">
          <div className="rounded-xl border border-white/[0.08] bg-[#050507]/75 p-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: activeCluster.hex }}
                  aria-hidden="true"
                />
                <h3 className="text-base font-semibold text-[#f4f6fb]">
                  {activeCluster.label}
                </h3>
              </div>
              <span className="tabular-nums font-mono text-[11px] text-[#858da4]">
                {activeProjects.length}{" "}
                {activeProjects.length === 1 ? "system" : "systems"}
              </span>
            </div>

            <p className="mt-2 text-xs leading-relaxed text-[#a1a8bc]">
              {activeCluster.summary}
            </p>
          </div>

          <div className="space-y-2">
            {activeProjects.map((project) => (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                className="focus-ring flex min-h-[44px] cursor-pointer items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-white/[0.03] px-3.5 py-2.5 transition-colors hover:border-white/20 hover:bg-white/[0.06]"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="truncate text-xs font-semibold text-[#f4f6fb]">
                      {project.displayTitle}
                    </span>
                    <span
                      className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                        project.liveUrl ? "bg-[#4ade80]" : "bg-[#858da4]"
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                  <p className="truncate font-mono text-[11px] text-[#858da4]">
                    {project.primaryLanguage} &middot; {project.category}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2 font-mono text-xs">
                  <span className="tabular-nums text-[#d6dce9]">
                    {project.score.toFixed(1)}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#858da4]" aria-hidden="true" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Aggregated Language Byte Distribution Strip */}
      <div className="mt-6 border-t border-white/[0.08] pt-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#a1a8bc]">
            <Cpu className="h-3.5 w-3.5 text-[#2b7fff]" aria-hidden="true" />
            <span>Byte-Weighted Language Distribution</span>
          </div>
          <span className="tabular-nums font-mono text-xs text-[#858da4]">
            {formatBytes(languageStats.totalBytes)} indexed
          </span>
        </div>

        <div
          className="mt-3 flex h-2.5 w-full overflow-hidden rounded-full bg-white/[0.06]"
          role="img"
          aria-label="Language byte distribution across indexed repositories"
        >
          {languageStats.top.map(([lang, bytes], idx) => {
            const pct =
              languageStats.totalBytes > 0
                ? (bytes / languageStats.totalBytes) * 100
                : 0;
            const swatch = LANGUAGE_COLORS[idx % LANGUAGE_COLORS.length];
            return (
              <div
                key={lang}
                className={`${swatch.bg} h-full border-r border-[#050507]/70 last:border-r-0`}
                style={{ width: `${pct}%` }}
                title={`${lang}: ${pct.toFixed(1)}%`}
              />
            );
          })}
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
          {languageStats.top.map(([lang, bytes], idx) => {
            const pct =
              languageStats.totalBytes > 0
                ? (bytes / languageStats.totalBytes) * 100
                : 0;
            const swatch = LANGUAGE_COLORS[idx % LANGUAGE_COLORS.length];
            return (
              <div
                key={lang}
                className="flex items-center justify-between gap-2 rounded-lg border border-white/[0.07] bg-[#050507]/70 px-3 py-2"
              >
                <span className="inline-flex min-w-0 items-center gap-2 font-mono text-xs text-[#d6dce9]">
                  <span
                    className={`h-2 w-2 shrink-0 rounded-full ${swatch.dot}`}
                    aria-hidden="true"
                  />
                  <span className="truncate">{lang}</span>
                </span>
                <span className="tabular-nums shrink-0 font-mono text-[11px] text-[#a1a8bc]">
                  {pct.toFixed(1)}%
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
