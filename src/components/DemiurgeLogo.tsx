import { useId } from "react";

interface DemiurgeLogoProps {
  size?: number;
  className?: string;
}

export function DemiurgeLogo({ size = 34, className = "" }: DemiurgeLogoProps) {
  const uid = useId().replace(/:/g, "");
  const leftFacetId = `demiurge-left-${uid}`;
  const rightFacetId = `demiurge-right-${uid}`;
  const beamId = `demiurge-beam-${uid}`;
  const silverGradId = `demiurge-silver-${uid}`;
  const rimId = `demiurge-rim-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`shrink-0 ${className}`.trim()}
    >
      <defs>
        <linearGradient
          id={leftFacetId}
          x1="2"
          y1="4"
          x2="22"
          y2="36"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.24" />
          <stop offset="48%" stopColor="#5b3df5" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#090b12" stopOpacity="0.88" />
        </linearGradient>

        <linearGradient
          id={rightFacetId}
          x1="38"
          y1="4"
          x2="18"
          y2="36"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#2b7fff" stopOpacity="0.4" />
          <stop offset="52%" stopColor="#ff2e4c" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#090b12" stopOpacity="0.9" />
        </linearGradient>

        <linearGradient
          id={beamId}
          x1="3"
          y1="33"
          x2="37"
          y2="7"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#ff6b2b" />
          <stop offset="36%" stopColor="#ff2e4c" />
          <stop offset="70%" stopColor="#5b3df5" />
          <stop offset="100%" stopColor="#2b7fff" />
        </linearGradient>

        <linearGradient
          id={silverGradId}
          x1="10"
          y1="10"
          x2="30"
          y2="30"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="55%" stopColor="#e2e8f0" />
          <stop offset="100%" stopColor="#c7d2fe" />
        </linearGradient>

        <linearGradient
          id={rimId}
          x1="2"
          y1="2"
          x2="38"
          y2="38"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.58" />
          <stop offset="50%" stopColor="#c7d2fe" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#2b7fff" stopOpacity="0.45" />
        </linearGradient>
      </defs>

      {/* Edge-to-edge smoked obsidian prism field */}
      <rect
        x="1"
        y="1"
        width="38"
        height="38"
        rx="9"
        fill="#08090f"
        fillOpacity="0.88"
        stroke={`url(#${rimId})`}
        strokeWidth="1.2"
      />

      {/* Hybrid 1+2 faceted smoked-glass prism chevrons < > */}
      <polygon
        points="16.5,4.5 3.5,20 16.5,35.5 20,28.5 11.5,20 20,11.5"
        fill={`url(#${leftFacetId})`}
        stroke="#ffffff"
        strokeOpacity="0.28"
        strokeWidth="0.9"
        strokeLinejoin="round"
      />
      <polygon
        points="23.5,4.5 36.5,20 23.5,35.5 20,28.5 28.5,20 20,11.5"
        fill={`url(#${rightFacetId})`}
        stroke="#ffffff"
        strokeOpacity="0.24"
        strokeWidth="0.9"
        strokeLinejoin="round"
      />

      {/* Vibrant diagonal optical dispersion beam */}
      <line
        x1="4.5"
        y1="32.5"
        x2="35.5"
        y2="7.5"
        stroke={`url(#${beamId})`}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <line
        x1="4.5"
        y1="32.5"
        x2="35.5"
        y2="7.5"
        stroke="#ffffff"
        strokeOpacity="0.45"
        strokeWidth="0.7"
        strokeLinecap="round"
      />

      {/* High-contrast architectural D & O monogram */}
      <path
        d="M9.5 13.5H13.8C17.2 13.5 19.4 15.8 19.4 20C19.4 24.2 17.2 26.5 13.8 26.5H9.5V13.5Z"
        fill="#07080d"
        fillOpacity="0.58"
        stroke={`url(#${silverGradId})`}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <circle
        cx="26.2"
        cy="20"
        r="5.6"
        fill="#07080d"
        fillOpacity="0.58"
        stroke={`url(#${silverGradId})`}
        strokeWidth="2.2"
      />

      {/* Specular prism corner highlights */}
      <circle cx="35.5" cy="7.5" r="1.4" fill="#2b7fff" />
      <circle cx="4.5" cy="32.5" r="1.4" fill="#ff6b2b" />
    </svg>
  );
}

interface DemiurgeWordmarkProps {
  size?: "sm" | "lg";
  className?: string;
}

export function DemiurgeWordmark({
  size = "sm",
  className = "",
}: DemiurgeWordmarkProps) {
  const sizeClass =
    size === "lg"
      ? "text-[26px] sm:text-[30px] leading-none"
      : "text-[20px] sm:text-[22px] leading-none";

  return (
    <span
      className={`font-display inline-flex items-baseline tracking-[-0.01em] ${sizeClass} ${className}`.trim()}
    >
      <span className="font-semibold text-[#f8f9fc]">Demiurge</span>
      <span className="mx-[1px] font-bold text-[#ff6b2b]">.</span>
      <span className="font-medium italic text-[#c7d2fe]">Opus</span>
    </span>
  );
}
