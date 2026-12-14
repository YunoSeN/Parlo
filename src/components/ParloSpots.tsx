import React from "react";

export interface ParloSpotProps {
  className?: string;
}

/**
 * Custom Duotone Halftone Spot Illustrations (Drops & Babbel Editorial Craft)
 *
 * Crisp 1.6px architectural linework layered over primary/accent pigment washes
 * and delicate halftone grids—strictly adapted to Parlo's active cultural palette.
 */

export function SpotVoicePartner({ className = "w-14 h-14" }: ParloSpotProps) {
  return (
    <svg viewBox="0 0 72 72" fill="none" className={className} aria-hidden="true">
      <defs>
        <pattern id="parlo-dot-a" width="6" height="6" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1" fill="var(--parlo-primary)" fillOpacity="0.22" />
        </pattern>
      </defs>
      <circle cx="36" cy="36" r="28" fill="url(#parlo-dot-a)" />
      {/* Partner speech wave chamber */}
      <rect
        x="16"
        y="18"
        width="30"
        height="22"
        rx="6"
        fill="var(--parlo-surface-solid)"
        stroke="var(--parlo-ink)"
        strokeWidth="1.6"
      />
      <path
        d="M23 29v0M27 25.5v7M31 23v12M35 25.5v7M39 29v0"
        stroke="var(--parlo-primary)"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {/* Overlapping learner response pill */}
      <rect
        x="28"
        y="36"
        width="28"
        height="18"
        rx="5"
        fill="var(--parlo-primary-soft)"
        stroke="var(--parlo-primary)"
        strokeWidth="1.6"
      />
      <circle cx="36" cy="45" r="2.5" fill="var(--parlo-accent)" />
      <path
        d="M42 43h8M42 47h5"
        stroke="var(--parlo-ink)"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SpotCulturalPlaces({ className = "w-14 h-14" }: ParloSpotProps) {
  return (
    <svg viewBox="0 0 72 72" fill="none" className={className} aria-hidden="true">
      <circle
        cx="36"
        cy="36"
        r="26"
        fill="var(--parlo-primary)"
        fillOpacity="0.1"
      />
      {/* Architectural café awning / archway portal */}
      <path
        d="M17 53V29a19 19 0 0 1 38 0v24"
        fill="var(--parlo-surface-solid)"
        stroke="var(--parlo-ink)"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M25 53V34a11 11 0 0 1 22 0v19"
        fill="var(--parlo-primary)"
        fillOpacity="0.16"
        stroke="var(--parlo-primary)"
        strokeWidth="1.6"
      />
      <line
        x1="13"
        y1="53"
        x2="59"
        y2="53"
        stroke="var(--parlo-ink)"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      {/* Warm doorway lantern / sun */}
      <circle cx="36" cy="24" r="3" fill="var(--parlo-accent)" />
      <path
        d="M36 33v13M31.5 39.5h9"
        stroke="var(--parlo-ink)"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.7"
      />
    </svg>
  );
}

export function SpotQuietCoach({ className = "w-14 h-14" }: ParloSpotProps) {
  return (
    <svg viewBox="0 0 72 72" fill="none" className={className} aria-hidden="true">
      <rect
        x="14"
        y="16"
        width="44"
        height="40"
        rx="7"
        fill="var(--parlo-surface-solid)"
        stroke="var(--parlo-ink)"
        strokeWidth="1.6"
      />
      <path
        d="M14 26h44"
        stroke="var(--parlo-border)"
        strokeWidth="1.4"
      />
      <circle cx="21" cy="21" r="2" fill="var(--parlo-accent)" />
      <path
        d="M28 21h18"
        stroke="var(--parlo-ink)"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.45"
      />
      {/* Reframed phrasing highlight */}
      <rect
        x="20"
        y="32"
        width="32"
        height="9"
        rx="3"
        fill="var(--parlo-primary)"
        fillOpacity="0.16"
      />
      <path
        d="M23 36.5h14M20 47h24"
        stroke="var(--parlo-primary)"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M41 34.5l3 2-3 2"
        stroke="var(--parlo-accent)"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SpotSpatialRoom({ className = "w-14 h-14" }: ParloSpotProps) {
  return (
    <svg viewBox="0 0 72 72" fill="none" className={className} aria-hidden="true">
      {/* Isometric cultural chamber */}
      <polygon
        points="36,12 58,24 36,36 14,24"
        fill="var(--parlo-primary)"
        fillOpacity="0.16"
      />
      <polygon
        points="58,24 58,48 36,60 36,36"
        fill="var(--parlo-primary)"
        fillOpacity="0.08"
      />
      <polygon
        points="36,12 58,24 58,48 36,60 14,48 14,24"
        stroke="var(--parlo-ink)"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M14 24l22 12 22-12M36 36v24"
        stroke="var(--parlo-ink)"
        strokeWidth="1.35"
        strokeOpacity="0.7"
      />
      {/* Interactive artifact pin */}
      <circle cx="36" cy="24" r="4" fill="var(--parlo-accent)" />
      <circle cx="36" cy="24" r="7.5" stroke="var(--parlo-accent)" strokeWidth="1.2" strokeDasharray="2.5 2.5" />
    </svg>
  );
}

export function SpotCadenceSeal({ className = "w-14 h-14" }: ParloSpotProps) {
  return (
    <svg viewBox="0 0 72 72" fill="none" className={className} aria-hidden="true">
      <circle
        cx="36"
        cy="36"
        r="24"
        stroke="var(--parlo-ink)"
        strokeWidth="1.4"
        strokeOpacity="0.3"
      />
      <circle
        cx="36"
        cy="36"
        r="15"
        stroke="var(--parlo-primary)"
        strokeWidth="1.2"
        strokeDasharray="2.5 2.5"
      />
      {/* Radial prosody polygon */}
      <polygon
        points="36,14 49,23 53,39 43,53 26,50 18,36 25,21"
        fill="var(--parlo-primary)"
        fillOpacity="0.16"
        stroke="var(--parlo-primary)"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <polygon
        points="36,18 46,26 48,38 41,48 28,46 22,36 27,25"
        fill="none"
        stroke="var(--parlo-accent)"
        strokeWidth="1.5"
        strokeDasharray="3 2.5"
      />
      <circle cx="36" cy="36" r="4" fill="var(--parlo-surface-solid)" stroke="var(--parlo-ink)" strokeWidth="1.5" />
    </svg>
  );
}
