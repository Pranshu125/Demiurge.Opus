"use client";

import { useEffect, useState, type KeyboardEvent } from "react";
import { Activity, Cpu } from "lucide-react";
import type { AccentColor, ProjectRecord } from "@/lib/concierge/types";

interface NeuralBrainCoreProps {
  projects: ProjectRecord[];
  activeSlug: string;
  onSelectSlug?: (slug: string) => void;
}

interface NodeSlot {
  nx: number;
  ny: number;
  ax: number;
  ay: number;
  cx1: number;
  cy1: number;
  cx2: number;
  cy2: number;
  labelAlign: "start" | "end";
  labelDx: number;
}

const NODE_SLOTS: NodeSlot[] = [
  {
    nx: 62,
    ny: 68,
    ax: 156,
    ay: 118,
    cx1: 122,
    cy1: 92,
    cx2: 94,
    cy2: 68,
    labelAlign: "start",
    labelDx: 0,
  },
  {
    nx: 46,
    ny: 170,
    ax: 132,
    ay: 170,
    cx1: 102,
    cy1: 158,
    cx2: 76,
    cy2: 170,
    labelAlign: "start",
    labelDx: 0,
  },
  {
    nx: 68,
    ny: 268,
    ax: 154,
    ay: 218,
    cx1: 126,
    cy1: 242,
    cx2: 96,
    cy2: 266,
    labelAlign: "start",
    labelDx: 0,
  },
  {
    nx: 358,
    ny: 68,
    ax: 264,
    ay: 118,
    cx1: 298,
    cy1: 92,
    cx2: 326,
    cy2: 68,
    labelAlign: "end",
    labelDx: 0,
  },
  {
    nx: 374,
    ny: 170,
    ax: 288,
    ay: 170,
    cx1: 318,
    cy1: 158,
    cx2: 344,
    cy2: 170,
    labelAlign: "end",
    labelDx: 0,
  },
  {
    nx: 352,
    ny: 268,
    ax: 266,
    ay: 218,
    cx1: 294,
    cy1: 242,
    cx2: 324,
    cy2: 266,
    labelAlign: "end",
    labelDx: 0,
  },
];

const ACCENT_HEX: Record<AccentColor, string> = {
  orange: "#ff6b2b",
  blue: "#2b7fff",
  red: "#ff2e4c",
  indigo: "#5b3df5",
};

export function NeuralBrainCore({
  projects,
  activeSlug,
  onSelectSlug,
}: NeuralBrainCoreProps) {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPrefersReducedMotion(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  const nodes = projects.slice(0, 6);
  const activeProject =
    nodes.find((project) => project.slug === activeSlug) ?? nodes[0];
  const activeHex = activeProject
    ? ACCENT_HEX[activeProject.accent] ?? "#ff6b2b"
    : "#ff6b2b";

  const handleNodeKeyDown = (
    event: KeyboardEvent<SVGGElement>,
    slug: string
  ) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onSelectSlug?.(slug);
    }
  };

  return (
    <div className="glass-card-strong prism-border-glow relative overflow-hidden rounded-2xl p-4 sm:p-5">
      <style>{`
        @keyframes brain-beat-fallback {
          0%, 100% { transform: scale(1); opacity: 0.92; }
          18% { transform: scale(1.09); opacity: 1; }
          34% { transform: scale(0.98); opacity: 0.88; }
          52% { transform: scale(1.05); opacity: 0.98; }
        }
        @keyframes brain-shockwave-fallback {
          0% { transform: scale(0.72); opacity: 0.68; }
          100% { transform: scale(1.85); opacity: 0; }
        }
        @keyframes brain-packet-fallback {
          to { stroke-dashoffset: -76; }
        }
        .animate-neural-beat {
          transform-origin: 210px 170px;
          animation: brain-beat-fallback 2.4s cubic-bezier(0.22, 1, 0.36, 1) infinite;
        }
        .animate-neural-shockwave {
          transform-origin: 210px 170px;
          animation: brain-shockwave-fallback 2.4s cubic-bezier(0.16, 1, 0.3, 1) infinite;
        }
        .animate-neural-packet {
          animation: brain-packet-fallback 1.35s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-neural-beat,
          .animate-neural-shockwave,
          .animate-neural-packet {
            animation: none !important;
          }
        }
      `}</style>

      {/* Top specular prism hairline */}
      <div
        className="prism-hairline-top pointer-events-none absolute inset-x-0 top-0 h-[1px] opacity-85"
        aria-hidden="true"
      />

      {/* Ambient radial nucleus aura */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl transition-colors duration-500"
        style={{ backgroundColor: `${activeHex}24` }}
        aria-hidden="true"
      />

      {/* Instrument Header */}
      <div className="relative z-10 flex items-center justify-between gap-2 border-b border-white/[0.08] pb-3">
        <div className="flex items-center gap-2">
          <Cpu className="h-3.5 w-3.5 text-[#ff6b2b]" aria-hidden="true" />
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#f4f6fb]">
            Synaptic Core // MK-IV
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#4ade80]/30 bg-[#4ade80]/10 px-2.5 py-0.5 font-mono text-[10px] text-[#86efac]">
          <Activity className="h-3 w-3" aria-hidden="true" />
          <span>BPM SYNC 72</span>
        </span>
      </div>

      {/* Beating Neural Brain SVG */}
      <div className="relative z-10 mt-2">
        <svg
          viewBox="0 0 420 390"
          role="img"
          aria-label="Interactive Beating Neural Brain connecting 6 flagship project synaptic nodes"
          className="mx-auto block h-auto w-full max-w-[420px] select-none overflow-visible"
        >
          <defs>
            <radialGradient id="brain-nucleus-grad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
              <stop offset="30%" stopColor={activeHex} stopOpacity="0.9" />
              <stop offset="70%" stopColor="#5b3df5" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#050507" stopOpacity="0" />
            </radialGradient>

            <linearGradient id="brain-lobe-left" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ff6b2b" />
              <stop offset="55%" stopColor="#ff2e4c" />
              <stop offset="100%" stopColor="#e2e8f0" />
            </linearGradient>

            <linearGradient id="brain-lobe-right" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#2b7fff" />
              <stop offset="55%" stopColor="#5b3df5" />
              <stop offset="100%" stopColor="#e2e8f0" />
            </linearGradient>

            <linearGradient id="brain-stem-grad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={activeHex} stopOpacity="0.95" />
              <stop offset="55%" stopColor="#5b3df5" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#2b7fff" stopOpacity="0.95" />
            </linearGradient>

            <filter id="neural-glow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Outer Coordinate Reticle */}
          <circle
            cx="210"
            cy="170"
            r="116"
            fill="none"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="1"
            strokeDasharray="3 7"
          />
          <circle
            cx="210"
            cy="170"
            r="96"
            fill="none"
            stroke="rgba(226,232,240,0.08)"
            strokeWidth="1"
          />

          {/* Cortical Glow Backplate */}
          <ellipse
            cx="210"
            cy="170"
            rx="84"
            ry="76"
            fill="rgba(11, 12, 18, 0.72)"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="1"
          />

          {/* Left Cortical Hemisphere */}
          <path
            d="M 206 94
               C 178 90, 152 104, 140 126
               C 126 132, 120 152, 126 172
               C 120 192, 130 214, 148 224
               C 158 242, 182 252, 206 246 Z"
            fill="rgba(255,107,43,0.05)"
            stroke="url(#brain-lobe-left)"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />

          {/* Right Cortical Hemisphere */}
          <path
            d="M 214 94
               C 242 90, 268 104, 280 126
               C 294 132, 300 152, 294 172
               C 300 192, 290 214, 272 224
               C 262 242, 238 252, 214 246 Z"
            fill="rgba(43,127,255,0.05)"
            stroke="url(#brain-lobe-right)"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />

          {/* Cortical Fold Circuits (Sulci / Gyri traces) */}
          <g fill="none" strokeLinecap="round" strokeWidth="1.35">
            {/* Left folds */}
            <path
              d="M 196 112 C 174 114, 160 128, 156 144 C 152 158, 166 168, 182 162"
              stroke="#ff6b2b"
              strokeOpacity="0.82"
            />
            <path
              d="M 142 152 C 148 176, 162 192, 184 190"
              stroke="#e2e8f0"
              strokeOpacity="0.55"
            />
            <path
              d="M 198 206 C 176 206, 162 216, 164 230"
              stroke="#ff2e4c"
              strokeOpacity="0.78"
            />
            <path
              d="M 176 132 L 194 146 L 182 162"
              stroke="#e2e8f0"
              strokeOpacity="0.45"
            />

            {/* Right folds */}
            <path
              d="M 224 112 C 246 114, 260 128, 264 144 C 268 158, 254 168, 238 162"
              stroke="#2b7fff"
              strokeOpacity="0.82"
            />
            <path
              d="M 278 152 C 272 176, 258 192, 236 190"
              stroke="#e2e8f0"
              strokeOpacity="0.55"
            />
            <path
              d="M 222 206 C 244 206, 258 216, 256 230"
              stroke="#5b3df5"
              strokeOpacity="0.82"
            />
            <path
              d="M 244 132 L 226 146 L 238 162"
              stroke="#e2e8f0"
              strokeOpacity="0.45"
            />

            {/* Corpus Callosum Bridge */}
            <path
              d="M 194 146 Q 210 136 226 146"
              stroke="#e2e8f0"
              strokeOpacity="0.8"
            />
            <path
              d="M 190 194 Q 210 206 230 194"
              stroke="#e2e8f0"
              strokeOpacity="0.65"
            />
          </g>

          {/* Expanding Synaptic Shockwave Rings */}
          <circle
            cx="210"
            cy="170"
            r="34"
            fill="none"
            stroke={activeHex}
            strokeWidth="1.25"
            className="animate-neural-shockwave"
          />
          <circle
            cx="210"
            cy="170"
            r="24"
            fill="none"
            stroke="#e2e8f0"
            strokeWidth="1"
            style={{ animationDelay: "1.2s" }}
            className="animate-neural-shockwave"
          />

          {/* Beating Inner Synaptic Nucleus */}
          <g className="animate-neural-beat" filter="url(#neural-glow)">
            <circle cx="210" cy="170" r="28" fill="url(#brain-nucleus-grad)" />
            <circle
              cx="210"
              cy="170"
              r="14"
              fill="#0b0c12"
              stroke={activeHex}
              strokeWidth="2"
            />
            <polygon
              points="210,160 218,170 210,180 202,170"
              fill={activeHex}
              fillOpacity="0.9"
            />
            <circle cx="210" cy="170" r="3" fill="#ffffff" />
          </g>

          {/* Primary Downlink Conduit (Brain Stem Exit -> Page Spine) */}
          <g>
            {/* Flanking auxiliary conduits */}
            <path
              d="M 198 244 C 198 286, 202 328, 202 390"
              fill="none"
              stroke="#ff6b2b"
              strokeOpacity="0.35"
              strokeWidth="1.25"
            />
            <path
              d="M 222 244 C 222 286, 218 328, 218 390"
              fill="none"
              stroke="#2b7fff"
              strokeOpacity="0.35"
              strokeWidth="1.25"
            />
            {/* Central high-energy downlink spine */}
            <path
              id="brain-downlink-path"
              d="M 210 242 L 210 390"
              fill="none"
              stroke="url(#brain-stem-grad)"
              strokeWidth="2.5"
              filter="url(#neural-glow)"
            />
            <path
              d="M 210 242 L 210 390"
              fill="none"
              stroke="#ffffff"
              strokeOpacity="0.85"
              strokeWidth="1.5"
              strokeDasharray="10 28"
              className="animate-neural-packet"
            />
            {!prefersReducedMotion && (
              <>
                <circle r="3.2" fill="#ff6b2b" filter="url(#neural-glow)">
                  <animateMotion dur="1.4s" repeatCount="indefinite">
                    <mpath href="#brain-downlink-path" />
                  </animateMotion>
                </circle>
                <circle r="2.8" fill="#2b7fff" filter="url(#neural-glow)">
                  <animateMotion dur="1.4s" begin="0.7s" repeatCount="indefinite">
                    <mpath href="#brain-downlink-path" />
                  </animateMotion>
                </circle>
              </>
            )}

            {/* Downlink junction collar */}
            <rect
              x="194"
              y="302"
              width="32"
              height="14"
              rx="7"
              fill="#0b0c12"
              stroke="rgba(255,255,255,0.2)"
              strokeWidth="1"
            />
            <circle cx="210" cy="309" r="2.5" fill={activeHex} />
          </g>

          {/* 6 Radial Axonal Conduits + Interactive Project Synaptic Nodes */}
          {nodes.map((project, index) => {
            const slot = NODE_SLOTS[index];
            if (!slot) return null;

            const isActive = project.slug === activeProject?.slug;
            const nodeHex = ACCENT_HEX[project.accent] ?? "#2b7fff";
            const pathId = `axon-path-${project.slug}`;
            const pathD = `M ${slot.ax} ${slot.ay} C ${slot.cx1} ${slot.cy1}, ${slot.cx2} ${slot.cy2}, ${slot.nx} ${slot.ny}`;

            const shortTitle =
              project.displayTitle.length > 13
                ? `${project.displayTitle.slice(0, 12)}..`
                : project.displayTitle;

            const labelY = slot.ny + 28;
            const labelX = slot.labelAlign === "start" ? slot.nx - 14 : slot.nx + 14;

            return (
              <g key={project.slug}>
                {/* Base axonal wire */}
                <path
                  id={pathId}
                  d={pathD}
                  fill="none"
                  stroke={isActive ? nodeHex : "rgba(255,255,255,0.16)"}
                  strokeOpacity={isActive ? 0.9 : 0.75}
                  strokeWidth={isActive ? 2 : 1.15}
                  filter={isActive ? "url(#neural-glow)" : undefined}
                />

                {/* Animated synaptic pulse dashes */}
                <path
                  d={pathD}
                  fill="none"
                  stroke={isActive ? "#ffffff" : nodeHex}
                  strokeOpacity={isActive ? 0.95 : 0.45}
                  strokeWidth={isActive ? 1.6 : 1}
                  strokeDasharray="10 28"
                  className="animate-neural-packet"
                />

                {/* Traveling photon packet on active link */}
                {isActive && !prefersReducedMotion && (
                  <circle r="3.4" fill="#ffffff" filter="url(#neural-glow)">
                    <animateMotion dur="1.15s" repeatCount="indefinite">
                      <mpath href={`#${pathId}`} />
                    </animateMotion>
                  </circle>
                )}

                {/* Interactive Synaptic Node Button (48px diameter touch target) */}
                <g
                  role="button"
                  tabIndex={0}
                  aria-label={`Select project 0${index + 1}: ${project.displayTitle}`}
                  aria-pressed={isActive}
                  onClick={() => onSelectSlug?.(project.slug)}
                  onKeyDown={(event) => handleNodeKeyDown(event, project.slug)}
                  className="cursor-pointer outline-none focus-visible:opacity-100"
                >
                  {/* Invisible 48px minimum hit target */}
                  <circle cx={slot.nx} cy={slot.ny} r="24" fill="transparent" />

                  {isActive && (
                    <circle
                      cx={slot.nx}
                      cy={slot.ny}
                      r="19"
                      fill={nodeHex}
                      fillOpacity="0.22"
                      stroke={nodeHex}
                      strokeWidth="1"
                      strokeOpacity="0.7"
                      filter="url(#neural-glow)"
                    />
                  )}

                  <circle
                    cx={slot.nx}
                    cy={slot.ny}
                    r="13.5"
                    fill={isActive ? "#121524" : "#0b0c12"}
                    stroke={isActive ? nodeHex : "rgba(255,255,255,0.22)"}
                    strokeWidth={isActive ? 2 : 1.15}
                  />

                  <text
                    x={slot.nx}
                    y={slot.ny + 3.5}
                    textAnchor="middle"
                    fill={isActive ? "#ffffff" : "#a1a8bc"}
                    fontSize="9.5"
                    fontWeight="600"
                    fontFamily="var(--font-mono), monospace"
                  >
                    0{index + 1}
                  </text>

                  <text
                    x={labelX}
                    y={labelY}
                    textAnchor={slot.labelAlign}
                    fill={isActive ? "#f4f6fb" : "#858da4"}
                    fontSize="10"
                    fontWeight={isActive ? "600" : "500"}
                    fontFamily="var(--font-mono), monospace"
                  >
                    {shortTitle}
                  </text>
                </g>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Bottom Signal Status Readout */}
      <div className="relative z-10 mt-1 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/[0.08] bg-[#050507]/85 px-3.5 py-2 font-mono text-[10px] tracking-wider text-[#a1a8bc]">
        <span className="inline-flex items-center gap-1.5 text-[#f4f6fb]">
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{
              backgroundColor: activeHex,
              boxShadow: `0 0 8px ${activeHex}`,
            }}
            aria-hidden="true"
          />
          <span>SYNAPTIC PULSE ACTIVE</span>
        </span>
        <span className="truncate text-[#858da4]">
          NODE:{" "}
          <span className="text-[#e2e8f0]">
            {activeProject ? activeProject.displayTitle.toUpperCase() : "STANDBY"}
          </span>
        </span>
      </div>
    </div>
  );
}
