import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { STUDIO_PROFILE } from "@/data/projects";
import { ConciergeLaunchButton } from "@/components/ProjectConcierge";

interface NeuralChipCoreProps {
  metrics: {
    flagshipCount: number;
    usableCount: number;
    liveCount: number;
    totalStars: number;
    totalCommits: number;
    languageCount: number;
  };
}

const PIN_COLORS = [
  "#ff6b2b",
  "#ff2e4c",
  "#5b3df5",
  "#2b7fff",
  "#e2a84b",
  "#ff6b2b",
  "#2b7fff",
  "#5b3df5",
];

const CORE_PALETTE = [
  "#ff6b2b",
  "#ff2e4c",
  "#5b3df5",
  "#2b7fff",
  "#2b7fff",
  "#ff6b2b",
  "#ff2e4c",
  "#5b3df5",
  "#5b3df5",
  "#2b7fff",
  "#ff6b2b",
  "#ff2e4c",
  "#ff2e4c",
  "#5b3df5",
  "#2b7fff",
  "#ff6b2b",
];

export function NeuralChipCore({ metrics }: NeuralChipCoreProps) {
  const readoutPills = [
    {
      label: "Projects Powered",
      value: `${metrics.usableCount} Builds`,
      dot: "bg-[#ff6b2b] shadow-[0_0_8px_#ff6b2b]",
    },
    {
      label: "Commits Indexed",
      value: `${metrics.totalCommits} Commits`,
      dot: "bg-[#2b7fff] shadow-[0_0_8px_#2b7fff]",
    },
    {
      label: "Live Endpoints",
      value: `${metrics.liveCount} on Vercel`,
      dot: "bg-[#4ade80] shadow-[0_0_8px_#4ade80]",
    },
    {
      label: "Direct Signal",
      value: STUDIO_PROFILE.email,
      href: `mailto:${STUDIO_PROFILE.email}`,
      dot: "bg-[#5b3df5] shadow-[0_0_8px_#5b3df5]",
    },
  ];

  return (
    <section
      aria-labelledby="neural-chip-heading"
      className="relative z-10 overflow-hidden pb-20 pt-6 sm:pb-28 sm:pt-10"
    >
      <style>{`
        @keyframes chip-core-glow {
          0%, 100% {
            opacity: 0.42;
            transform: scale(0.96);
          }
          50% {
            opacity: 1;
            transform: scale(1.04);
          }
        }
        @keyframes chip-beam-flow {
          0% {
            stroke-dashoffset: 0;
          }
          100% {
            stroke-dashoffset: -72;
          }
        }
        .animate-chip-glow {
          transform-box: fill-box;
          transform-origin: center;
          animation: chip-core-glow 2.6s ease-in-out infinite;
        }
        .animate-chip-dock {
          animation: chip-beam-flow 1.4s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-chip-glow,
          .animate-chip-dock {
            animation: none !important;
          }
        }
      `}</style>

      {/* Upward & Radial Chromatic Illumination Halo Lighting the Page Spine */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 flex justify-center"
      >
        {/* Wide upward volumetric fan */}
        <div className="h-[460px] w-[min(100vw,860px)] -translate-y-8 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,107,43,0.18)_0%,rgba(91,61,245,0.15)_36%,rgba(43,127,255,0.1)_62%,transparent_76%)] blur-3xl" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-24 h-72 w-72 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,46,76,0.2)_0%,rgba(43,127,255,0.16)_48%,transparent_72%)] blur-2xl"
      />
      {/* Upward vertical light column beaming back up the spinal bus */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-52 w-36 -translate-x-1/2 bg-gradient-to-t from-[#ff6b2b]/25 via-[#5b3df5]/12 to-transparent blur-2xl"
      />

      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Top-Center Docking Conduit & Obsidian Neural Silicon Chip (DEMIURGE // NPU-01) */}
        <div className="flex flex-col items-center">
          <div className="w-full max-w-[320px]">
            <svg
              viewBox="0 0 320 260"
              role="img"
              aria-label="Demiurge NPU-01 neural silicon chip receiving page-wide synaptic trunks"
              className="mx-auto block h-auto w-full select-none overflow-visible"
            >
              <defs>
                <linearGradient id="chip-die-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="rgba(255,107,43,0.32)" />
                  <stop offset="35%" stopColor="rgba(255,46,76,0.22)" />
                  <stop offset="70%" stopColor="rgba(91,61,245,0.28)" />
                  <stop offset="100%" stopColor="rgba(43,127,255,0.34)" />
                </linearGradient>

                <linearGradient id="chip-lid-sheen" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="rgba(255,255,255,0.16)" />
                  <stop offset="45%" stopColor="rgba(255,255,255,0.03)" />
                  <stop offset="100%" stopColor="rgba(255,255,255,0.09)" />
                </linearGradient>

                <filter id="chip-halo" x="-30%" y="-30%" width="160%" height="160%">
                  <feGaussianBlur stdDeviation="4" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Incoming Vertical Spinal Conduits Docking Into Top Socket */}
              <g fill="none">
                <line
                  x1="150"
                  y1="0"
                  x2="150"
                  y2="56"
                  stroke="#ff6b2b"
                  strokeOpacity="0.45"
                  strokeWidth="2"
                />
                <line
                  x1="150"
                  y1="0"
                  x2="150"
                  y2="56"
                  stroke="#ff6b2b"
                  strokeWidth="2"
                  strokeDasharray="10 14"
                  className="animate-chip-dock"
                />
                <line
                  x1="157"
                  y1="0"
                  x2="157"
                  y2="56"
                  stroke="#ff2e4c"
                  strokeOpacity="0.6"
                  strokeWidth="1.75"
                />
                <line
                  x1="163"
                  y1="0"
                  x2="163"
                  y2="56"
                  stroke="#5b3df5"
                  strokeOpacity="0.6"
                  strokeWidth="1.75"
                />
                <line
                  x1="170"
                  y1="0"
                  x2="170"
                  y2="56"
                  stroke="#2b7fff"
                  strokeOpacity="0.45"
                  strokeWidth="2"
                />
                <line
                  x1="170"
                  y1="0"
                  x2="170"
                  y2="56"
                  stroke="#2b7fff"
                  strokeWidth="2"
                  strokeDasharray="10 14"
                  style={{ animationDelay: "-0.7s" }}
                  className="animate-chip-dock"
                />
              </g>

              {/* Docking Header Bridge */}
              <rect
                x="136"
                y="46"
                width="48"
                height="10"
                rx="4"
                fill="#0b0c12"
                stroke="rgba(255,255,255,0.22)"
                strokeWidth="1"
              />

              {/* Multi-Pin Array on All 4 Sides (8 pins per side) */}
              {PIN_COLORS.map((color, idx) => {
                const offset = 96 + idx * 18;
                return (
                  <g key={`pins-${idx}`}>
                    {/* Top pins */}
                    <rect
                      x={offset - 2}
                      y="56"
                      width="4"
                      height="14"
                      rx="1"
                      fill={color}
                      fillOpacity="0.85"
                    />
                    {/* Bottom pins */}
                    <rect
                      x={offset - 2}
                      y="222"
                      width="4"
                      height="14"
                      rx="1"
                      fill={color}
                      fillOpacity="0.85"
                    />
                  </g>
                );
              })}

              {PIN_COLORS.map((color, idx) => {
                const offset = 82 + idx * 18;
                return (
                  <g key={`side-pins-${idx}`}>
                    {/* Left pins */}
                    <rect
                      x="68"
                      y={offset - 2}
                      width="14"
                      height="4"
                      rx="1"
                      fill={color}
                      fillOpacity="0.85"
                    />
                    {/* Right pins */}
                    <rect
                      x="238"
                      y={offset - 2}
                      width="14"
                      height="4"
                      rx="1"
                      fill={color}
                      fillOpacity="0.85"
                    />
                  </g>
                );
              })}

              {/* Outer Chip Substrate Housing */}
              <rect
                x="82"
                y="68"
                width="156"
                height="156"
                rx="18"
                fill="#08090f"
                stroke="url(#chip-die-grad)"
                strokeWidth="2"
                filter="url(#chip-halo)"
              />

              {/* Frosted Glass Heatsink Lid */}
              <rect
                x="90"
                y="76"
                width="140"
                height="140"
                rx="13"
                fill="url(#chip-lid-sheen)"
                stroke="rgba(255,255,255,0.16)"
                strokeWidth="1"
              />

              {/* Corner Fiducial Bolts */}
              <circle cx="99" cy="85" r="2" fill="rgba(255,255,255,0.35)" />
              <circle cx="221" cy="85" r="2" fill="rgba(255,255,255,0.35)" />
              <circle cx="99" cy="207" r="2" fill="rgba(255,255,255,0.35)" />
              <circle cx="221" cy="207" r="2" fill="rgba(255,255,255,0.35)" />

              {/* Etched Silkscreen Header */}
              <text
                x="160"
                y="96"
                textAnchor="middle"
                fill="#e2e8f0"
                fontSize="8.5"
                fontWeight="600"
                letterSpacing="1.6"
                fontFamily="var(--font-mono), monospace"
              >
                D.O // NPU-01
              </text>

              {/* 4x4 Internal Pulsing Logic Core Matrix */}
              <g>
                {CORE_PALETTE.map((hex, index) => {
                  const row = Math.floor(index / 4);
                  const col = index % 4;
                  const cx = 114 + col * 24;
                  const cy = 110 + row * 21;
                  const delay = `${((row + col) * 0.22).toFixed(2)}s`;

                  return (
                    <g
                      key={`core-${index}`}
                      className="animate-chip-glow"
                      style={{ animationDelay: delay }}
                    >
                      <rect
                        x={cx}
                        y={cy}
                        width="17"
                        height="15"
                        rx="3.5"
                        fill="#0e111b"
                        stroke={hex}
                        strokeWidth="1.15"
                      />
                      <rect
                        x={cx + 4.5}
                        y={cy + 4}
                        width="8"
                        height="7"
                        rx="1.5"
                        fill={hex}
                        fillOpacity="0.88"
                      />
                    </g>
                  );
                })}
              </g>

              {/* Bottom Silkscreen Readout */}
              <text
                x="160"
                y="206"
                textAnchor="middle"
                fill="#858da4"
                fontSize="7"
                letterSpacing="1.4"
                fontFamily="var(--font-mono), monospace"
              >
                DEMIURGE // NPU-01
              </text>
            </svg>
          </div>
        </div>

        {/* Frosted Glass Illumination Bay Card */}
        <div className="glass-card-strong prism-border-glow relative -mt-2 overflow-hidden rounded-3xl p-6 text-center sm:p-10">
          <div
            className="prism-hairline-top pointer-events-none absolute inset-x-0 top-0 h-[1px] opacity-90"
            aria-hidden="true"
          />

          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#ff6b2b]">
            Neural Silicon Illumination Bay &middot; DEMIURGE // NPU-01
          </p>

          <h2
            id="neural-chip-heading"
            className="font-display mx-auto mt-3 max-w-3xl text-3xl font-semibold tracking-tight text-[#f4f6fb] sm:text-5xl"
          >
            Explore the codebases or interrogate any architecture live.
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#a1a8bc] sm:text-base">
            Every system in the Demiurge.Opus index converges here. Available for AI
            systems engineering, full-stack product builds, and edge computer vision
            research.
          </p>

          {/* Live Chip Readout Pills */}
          <div className="mx-auto mt-7 grid max-w-4xl grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {readoutPills.map((pill) => {
              const content = (
                <div className="glass-card flex min-w-0 flex-col items-start gap-1 rounded-xl border border-white/10 px-4 py-3 text-left">
                  <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[#858da4]">
                    <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${pill.dot}`} aria-hidden="true" />
                    <span className="truncate">{pill.label}</span>
                  </div>
                  <p className="tabular-nums w-full truncate font-mono text-xs font-semibold text-[#f4f6fb]">
                    {pill.value}
                  </p>
                </div>
              );

              if (pill.href) {
                return (
                  <a
                    key={pill.label}
                    href={pill.href}
                    className="focus-ring block min-h-[44px] min-w-0 rounded-xl transition-transform hover:-translate-y-0.5"
                  >
                    {content}
                  </a>
                );
              }

              return (
                <div key={pill.label} className="min-w-0">
                  {content}
                </div>
              );
            })}
          </div>

          {/* Illuminated Final CTA Controls */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <ConciergeLaunchButton label="Launch Concierge (Cmd K)" />

            <Link
              href="/projects"
              className="focus-ring inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full bg-[#f4f6fb] px-5 py-2.5 text-sm font-semibold text-[#050507] shadow-[0_0_28px_rgba(255,255,255,0.18)] transition-colors hover:bg-white"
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
      </div>
    </section>
  );
}
