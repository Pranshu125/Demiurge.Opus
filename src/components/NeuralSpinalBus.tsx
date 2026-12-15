import type { AccentColor } from "@/lib/concierge/types";

export function NeuralSpinalBus() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      <style>{`
        @keyframes neural-trunk-flow {
          0% {
            stroke-dashoffset: 0;
          }
          100% {
            stroke-dashoffset: -240;
          }
        }
        @keyframes neural-trunk-reverse {
          0% {
            stroke-dashoffset: 0;
          }
          100% {
            stroke-dashoffset: -180;
          }
        }
        .animate-neural-trunk {
          animation: neural-trunk-flow 4.2s linear infinite;
        }
        .animate-neural-trunk-slow {
          animation: neural-trunk-reverse 6.4s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-neural-trunk,
          .animate-neural-trunk-slow {
            animation: none !important;
          }
        }
      `}</style>

      {/* Soft central ambient spine luminescence */}
      <div className="absolute inset-y-0 left-1/2 w-[3px] -translate-x-1/2 bg-gradient-to-b from-[#ff6b2b]/35 via-[#2b7fff]/30 to-[#ff2e4c]/45 blur-[1px]" />
      <div className="absolute inset-y-0 left-1/2 w-56 -translate-x-1/2 bg-gradient-to-b from-[#ff6b2b]/[0.05] via-[#5b3df5]/[0.06] to-[#2b7fff]/[0.08] blur-3xl" />

      {/* Full-Height Dual Vertical & Undulating Neural Network SVG */}
      <svg
        viewBox="0 0 1200 2400"
        preserveAspectRatio="none"
        className="h-full w-full opacity-80"
      >
        <defs>
          <linearGradient id="spine-orange-blue" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ff6b2b" stopOpacity="0.85" />
            <stop offset="50%" stopColor="#2b7fff" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#5b3df5" stopOpacity="0.9" />
          </linearGradient>

          <linearGradient id="spine-red-indigo" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ff2e4c" stopOpacity="0.75" />
            <stop offset="50%" stopColor="#5b3df5" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#ff6b2b" stopOpacity="0.9" />
          </linearGradient>
        </defs>

        {/* Central Spinal Conduit Tracks */}
        <g fill="none">
          {/* Outer faint rail */}
          <line
            x1="586"
            y1="0"
            x2="586"
            y2="2400"
            stroke="rgba(255, 255, 255, 0.06)"
            strokeWidth="1"
          />
          <line
            x1="614"
            y1="0"
            x2="614"
            y2="2400"
            stroke="rgba(255, 255, 255, 0.06)"
            strokeWidth="1"
          />

          {/* Primary Orange Signal Trunk */}
          <line
            x1="594"
            y1="0"
            x2="594"
            y2="2400"
            stroke="#ff6b2b"
            strokeOpacity="0.24"
            strokeWidth="1.5"
          />
          <line
            x1="594"
            y1="0"
            x2="594"
            y2="2400"
            stroke="#ff6b2b"
            strokeOpacity="0.85"
            strokeWidth="2"
            strokeDasharray="24 96"
            className="animate-neural-trunk"
          />

          {/* Primary Electric Blue Signal Trunk */}
          <line
            x1="606"
            y1="0"
            x2="606"
            y2="2400"
            stroke="#2b7fff"
            strokeOpacity="0.24"
            strokeWidth="1.5"
          />
          <line
            x1="606"
            y1="0"
            x2="606"
            y2="2400"
            stroke="#2b7fff"
            strokeOpacity="0.85"
            strokeWidth="2"
            strokeDasharray="18 102"
            style={{ animationDelay: "-1.4s" }}
            className="animate-neural-trunk"
          />

          {/* Center Indigo / Crimson Sync Core */}
          <line
            x1="600"
            y1="0"
            x2="600"
            y2="2400"
            stroke="url(#spine-red-indigo)"
            strokeOpacity="0.35"
            strokeWidth="2"
          />
          <line
            x1="600"
            y1="0"
            x2="600"
            y2="2400"
            stroke="#e2e8f0"
            strokeOpacity="0.72"
            strokeWidth="1.5"
            strokeDasharray="12 108"
            style={{ animationDelay: "-2.6s" }}
            className="animate-neural-trunk"
          />

          {/* Undulating Left & Right Synaptic Waveguide Conduits */}
          <path
            d="M 594 120 C 440 240, 260 320, 220 520 C 180 720, 480 860, 594 1020 C 420 1160, 220 1280, 240 1500 C 260 1720, 480 1860, 594 2140 L 594 2400"
            stroke="#ff6b2b"
            strokeOpacity="0.16"
            strokeWidth="1.25"
          />
          <path
            d="M 594 120 C 440 240, 260 320, 220 520 C 180 720, 480 860, 594 1020 C 420 1160, 220 1280, 240 1500 C 260 1720, 480 1860, 594 2140 L 594 2400"
            stroke="#ff2e4c"
            strokeOpacity="0.48"
            strokeWidth="1.5"
            strokeDasharray="16 164"
            className="animate-neural-trunk-slow"
          />

          <path
            d="M 606 140 C 760 260, 940 340, 980 540 C 1020 740, 720 880, 606 1040 C 780 1180, 980 1300, 960 1520 C 940 1740, 720 1880, 606 2140 L 606 2400"
            stroke="#2b7fff"
            strokeOpacity="0.16"
            strokeWidth="1.25"
          />
          <path
            d="M 606 140 C 760 260, 940 340, 980 540 C 1020 740, 720 880, 606 1040 C 780 1180, 980 1300, 960 1520 C 940 1740, 720 1880, 606 2140 L 606 2400"
            stroke="#5b3df5"
            strokeOpacity="0.52"
            strokeWidth="1.5"
            strokeDasharray="16 164"
            style={{ animationDelay: "-2.2s" }}
            className="animate-neural-trunk-slow"
          />

          {/* Lateral Fork Traces feeding Section Cards */}
          {/* Flagship Section Forks */}
          <path
            d="M 594 580 C 460 580, 340 620, 160 640"
            stroke="#ff6b2b"
            strokeOpacity="0.2"
            strokeWidth="1"
          />
          <path
            d="M 606 580 C 740 580, 860 620, 1040 640"
            stroke="#2b7fff"
            strokeOpacity="0.2"
            strokeWidth="1"
          />

          {/* Telemetry & Stack Forks */}
          <path
            d="M 594 1180 C 440 1180, 310 1220, 150 1245"
            stroke="#ff2e4c"
            strokeOpacity="0.2"
            strokeWidth="1"
          />
          <path
            d="M 606 1180 C 760 1180, 890 1220, 1050 1245"
            stroke="#5b3df5"
            strokeOpacity="0.2"
            strokeWidth="1"
          />

          {/* Profile Section Forks */}
          <path
            d="M 594 1760 C 450 1760, 320 1795, 190 1820"
            stroke="#5b3df5"
            strokeOpacity="0.2"
            strokeWidth="1"
          />
          <path
            d="M 606 1760 C 750 1760, 880 1795, 1010 1820"
            stroke="#2b7fff"
            strokeOpacity="0.2"
            strokeWidth="1"
          />
        </g>
      </svg>
    </div>
  );
}

const BRIDGE_ACCENT: Record<
  AccentColor,
  { dot: string; glow: string; text: string; line: string }
> = {
  orange: {
    dot: "bg-[#ff6b2b]",
    glow: "shadow-[0_0_12px_#ff6b2b]",
    text: "text-[#ffb491]",
    line: "via-[#ff6b2b]/55",
  },
  blue: {
    dot: "bg-[#2b7fff]",
    glow: "shadow-[0_0_12px_#2b7fff]",
    text: "text-[#9ec4ff]",
    line: "via-[#2b7fff]/55",
  },
  red: {
    dot: "bg-[#ff2e4c]",
    glow: "shadow-[0_0_12px_#ff2e4c]",
    text: "text-[#ff9aa9]",
    line: "via-[#ff2e4c]/55",
  },
  indigo: {
    dot: "bg-[#5b3df5]",
    glow: "shadow-[0_0_12px_#5b3df5]",
    text: "text-[#c3b8ff]",
    line: "via-[#5b3df5]/55",
  },
};

export function NeuralBridge({
  label,
  accent = "blue",
}: {
  label: string;
  accent?: AccentColor;
}) {
  const style = BRIDGE_ACCENT[accent];

  return (
    <div
      aria-hidden="true"
      className="relative z-10 mx-auto flex max-w-6xl items-center justify-center px-4 py-1 sm:px-6 lg:px-8"
    >
      <div
        className={`h-[1px] flex-1 bg-gradient-to-r from-transparent ${style.line} to-transparent`}
      />
      <div className="glass-card mx-3 inline-flex items-center gap-2 rounded-full border border-white/12 px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#a1a8bc]">
        <span className={`h-1.5 w-1.5 rounded-full ${style.dot} ${style.glow}`} />
        <span className={style.text}>{label}</span>
      </div>
      <div
        className={`h-[1px] flex-1 bg-gradient-to-r from-transparent ${style.line} to-transparent`}
      />
    </div>
  );
}
