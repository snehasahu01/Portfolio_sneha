"use client";

import type { ProjectVisualType } from "@/data/portfolio";

interface ProjectVisualProps {
  type: ProjectVisualType;
}

export default function ProjectVisual({ type }: ProjectVisualProps) {
  if (type === "healthcare") {
    return (
      <svg viewBox="0 0 260 88" className="w-full h-24" aria-hidden="true">
        <rect x="24" y="38" width="24" height="42" rx="4" fill="#b3202c" opacity="0.58" className="bar-pulse" />
        <rect x="64" y="18" width="24" height="62" rx="4" fill="#b3202c" opacity="0.9" className="bar-pulse" style={{ animationDelay: "0.25s" }} />
        <rect x="104" y="48" width="24" height="32" rx="4" fill="#ede6df" opacity="0.34" className="bar-pulse" style={{ animationDelay: "0.5s" }} />
        <rect x="144" y="14" width="24" height="66" rx="4" fill="#9d212c" opacity="0.95" className="bar-pulse" style={{ animationDelay: "0.75s" }} />
        <rect x="184" y="30" width="24" height="50" rx="4" fill="#ede6df" opacity="0.46" className="bar-pulse" style={{ animationDelay: "1s" }} />
        <rect x="224" y="42" width="16" height="38" rx="4" fill="#b3202c" opacity="0.6" className="bar-pulse" style={{ animationDelay: "1.2s" }} />
        <line x1="12" y1="80" x2="248" y2="80" stroke="rgba(237,230,223,0.18)" strokeWidth="1" />
        <circle cx="76" cy="18" r="3" fill="#ede6df" className="node-pulse" />
      </svg>
    );
  }

  if (type === "sales") {
    return (
      <svg viewBox="0 0 260 88" className="w-full h-24" aria-hidden="true">
        <line x1="16" y1="74" x2="244" y2="74" stroke="rgba(237,230,223,0.14)" strokeWidth="1" />
        <line x1="16" y1="46" x2="244" y2="46" stroke="rgba(237,230,223,0.08)" strokeDasharray="4 5" strokeWidth="1" />
        <path
          d="M20 66 L64 48 L112 56 L160 28 L200 34 L240 16"
          fill="none"
          stroke="#b3202c"
          strokeWidth="2.8"
          strokeDasharray="10 6"
          className="dash-flow"
        />
        <circle cx="64" cy="48" r="4" fill="#ede6df" className="node-pulse" />
        <circle cx="160" cy="28" r="4.5" fill="#b3202c" className="node-pulse" style={{ animationDelay: "0.5s" }} />
        <circle cx="240" cy="16" r="4" fill="#ede6df" className="node-pulse" style={{ animationDelay: "1s" }} />
      </svg>
    );
  }

  if (type === "railway") {
    return (
      <svg viewBox="0 0 260 88" className="w-full h-24" aria-hidden="true">
        <path
          d="M22 60 Q92 14 152 54 T238 30"
          fill="none"
          stroke="rgba(237,230,223,0.28)"
          strokeWidth="2"
        />
        <path
          d="M22 60 Q92 14 152 54 T238 30"
          fill="none"
          stroke="#b3202c"
          strokeWidth="2.5"
          strokeDasharray="9 8"
          className="dash-flow"
        />
        <circle cx="22" cy="60" r="5" fill="#b3202c" />
        <circle cx="152" cy="54" r="4" fill="#ede6df" className="node-pulse" />
        <rect x="176" y="14" width="28" height="28" rx="4" fill="none" stroke="rgba(237,230,223,0.52)" strokeWidth="1.5" />
        <rect x="183" y="21" width="14" height="14" rx="2" fill="#b3202c" opacity="0.78" />
      </svg>
    );
  }

  if (type === "nlp") {
    return (
      <svg viewBox="0 0 260 88" className="w-full h-24" aria-hidden="true">
        <rect x="30" y="16" width="200" height="7" rx="3.5" fill="#ede6df" opacity="0.22" />
        <rect x="30" y="33" width="154" height="7" rx="3.5" fill="#ede6df" opacity="0.18" />
        <rect x="30" y="50" width="182" height="7" rx="3.5" fill="#ede6df" opacity="0.22" />
        <rect x="30" y="67" width="118" height="7" rx="3.5" fill="#b3202c" opacity="0.7" />
        <line
          x1="18"
          y1="14"
          x2="242"
          y2="14"
          stroke="#b3202c"
          strokeWidth="2.2"
          className="scan-beam"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 260 88" className="w-full h-24" aria-hidden="true">
      <path
        d="M20 70 C82 66, 128 28, 240 16"
        fill="none"
        stroke="#b3202c"
        strokeWidth="2.4"
      />
      <circle cx="44" cy="64" r="3.5" fill="#ede6df" opacity="0.7" className="node-pulse" />
      <circle cx="88" cy="52" r="4" fill="#b3202c" className="node-pulse" style={{ animationDelay: "0.35s" }} />
      <circle cx="128" cy="40" r="3.5" fill="#ede6df" opacity="0.8" className="node-pulse" style={{ animationDelay: "0.7s" }} />
      <circle cx="176" cy="26" r="4" fill="#b3202c" className="node-pulse" style={{ animationDelay: "1.05s" }} />
      <circle cx="218" cy="19" r="3.5" fill="#ede6df" opacity="0.85" className="node-pulse" style={{ animationDelay: "1.4s" }} />
    </svg>
  );
}
