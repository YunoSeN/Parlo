import React from "react";

export interface ParloIconProps extends React.SVGProps<SVGSVGElement> {
  className?: string;
}

/**
 * Parlo Precision Duotone Architectural Iconography
 *
 * 1.45px stroke weight, subtle cultural primary wash fills, accent calibration dots,
 * and CSS group-hover / button-hover micro-motion classes (`parlo-icon-*`).
 */

export function IconStudioMic({ className = "w-4 h-4", ...props }: ParloIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.45"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`parlo-icon-mic ${className}`}
      aria-hidden="true"
      {...props}
    >
      <rect
        x="9"
        y="3.2"
        width="6"
        height="10.4"
        rx="3"
        fill="var(--parlo-primary)"
        fillOpacity="0.16"
        stroke="none"
      />
      <rect x="9" y="3.2" width="6" height="10.4" rx="3" />
      <path d="M5.5 10.5a6.5 6.5 0 0 0 13 0" />
      <path d="M12 17v3.8M8.5 20.8h7" />
      <circle
        cx="12"
        cy="7.4"
        r="1.15"
        fill="var(--parlo-accent)"
        stroke="none"
        className="parlo-mic-core"
      />
    </svg>
  );
}

export function IconAtlasCompass({ className = "w-4 h-4", ...props }: ParloIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.45"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`parlo-icon-compass ${className}`}
      aria-hidden="true"
      {...props}
    >
      <circle
        cx="12"
        cy="12"
        r="8.6"
        fill="var(--parlo-primary)"
        fillOpacity="0.12"
      />
      <path d="M12 3.4v2M12 18.6v2M3.4 12h2M18.6 12h2" />
      <g className="parlo-compass-needle">
        <polygon points="15.4 8.6 13.3 13.3 8.6 15.4 10.7 10.7" />
        <polygon
          points="15.4 8.6 13.3 13.3 10.7 10.7"
          fill="var(--parlo-accent)"
          stroke="none"
        />
      </g>
      <circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function IconSpatialPortal({ className = "w-4 h-4", ...props }: ParloIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.45"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`parlo-icon-portal ${className}`}
      aria-hidden="true"
      {...props}
    >
      <path
        d="M8.2 20v-8.8a3.8 3.8 0 0 1 7.6 0V20Z"
        fill="var(--parlo-primary)"
        fillOpacity="0.16"
        stroke="none"
      />
      <path d="M4.5 20V10.8a7.5 7.5 0 0 1 15 0V20" />
      <path d="M8.2 20v-8.8a3.8 3.8 0 0 1 7.6 0V20" />
      <path d="M3 20h18" />
      <circle
        cx="12"
        cy="11.2"
        r="1.25"
        fill="var(--parlo-accent)"
        stroke="none"
        opacity="0.85"
        className="parlo-portal-core"
      />
    </svg>
  );
}

export function IconPhraseArchive({ className = "w-4 h-4", ...props }: ParloIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.45"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path
        d="M10.5 4.5h6a2 2 0 0 1 2 2V19.5l-4-2.6-4 2.6V4.5Z"
        fill="var(--parlo-primary)"
        fillOpacity="0.14"
        stroke="none"
      />
      <path d="M5 4.5h11.5a2 2 0 0 1 2 2V19.5l-4-2.6-4 2.6V6.5" />
      <path d="M5 4.5v13.5h5.5" />
      <path d="M8 9h7M8 12.5h4.5" stroke="var(--parlo-accent)" />
    </svg>
  );
}

export function IconProgressPulse({ className = "w-4 h-4", ...props }: ParloIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.45"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path
        d="M4.5 18.5v-4l4.2-4 3.4 2.8 4.4-6.3 3 2.5v9Z"
        fill="var(--parlo-primary)"
        fillOpacity="0.14"
        stroke="none"
      />
      <path d="M3.5 18.5h17" />
      <path d="M4.5 14.5l4.2-4 3.4 2.8 4.4-6.3 3 2.5" />
      <circle cx="16.5" cy="7" r="1.4" fill="var(--parlo-accent)" stroke="none" />
    </svg>
  );
}

export function IconTutorDialog({ className = "w-4 h-4", ...props }: ParloIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.45"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path
        d="M4.5 6.5a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H10l-4.2 3.2V16.5a2 2 0 0 1-1.3-1.9V6.5Z"
        fill="var(--parlo-primary)"
        fillOpacity="0.13"
      />
      <path d="M8.5 9.5h7M8.5 12.5h4.5" stroke="var(--parlo-accent)" />
    </svg>
  );
}

export function IconSoundscapeWave({ className = "w-4 h-4", ...props }: ParloIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`parlo-icon-wave ${className}`}
      aria-hidden="true"
      {...props}
    >
      <path d="M4 12v0M8 8.5v7M12 5.2v13.6M16 8.5v7M20 12v0" />
      <circle cx="12" cy="12" r="1.4" fill="var(--parlo-accent)" stroke="none" />
    </svg>
  );
}

export function IconCommandKey({ className = "w-4 h-4", ...props }: ParloIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.45"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path
        d="M9 9h6v6H9z"
        fill="var(--parlo-primary)"
        fillOpacity="0.16"
      />
      <path d="M9 9V6.8a2.3 2.3 0 1 0-2.3 2.2H9ZM15 9V6.8a2.3 2.3 0 1 1 2.3 2.2H15ZM9 15v2.2A2.3 2.3 0 1 1 6.7 15H9ZM15 15v2.2a2.3 2.3 0 1 0 2.3-2.2H15Z" />
    </svg>
  );
}

export function IconSwitchScene({ className = "w-4 h-4", ...props }: ParloIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.45"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <rect
        x="4"
        y="5.5"
        width="12.5"
        height="9.5"
        rx="1.6"
        fill="var(--parlo-primary)"
        fillOpacity="0.14"
      />
      <path d="M8.5 18.5h11.5V9" />
      <circle cx="8" cy="9.2" r="1.15" fill="var(--parlo-accent)" stroke="none" />
    </svg>
  );
}

export function IconAcousticRing({ className = "w-4 h-4", ...props }: ParloIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.45"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <circle
        cx="12"
        cy="12"
        r="8.5"
        fill="var(--parlo-primary)"
        fillOpacity="0.1"
        strokeDasharray="2.5 2.5"
      />
      <circle cx="12" cy="12" r="4.8" />
      <circle cx="12" cy="12" r="1.5" fill="var(--parlo-accent)" stroke="none" />
    </svg>
  );
}

export function IconSunPaper({ className = "w-4 h-4", ...props }: ParloIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.45"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <circle
        cx="12"
        cy="12"
        r="4.2"
        fill="var(--parlo-accent)"
        fillOpacity="0.22"
      />
      <path d="M12 3.2v1.8M12 19v1.8M3.2 12H5M19 12h1.8M5.8 5.8l1.3 1.3M16.9 16.9l1.3 1.3M18.2 5.8l-1.3 1.3M7.1 16.9l-1.3 1.3" />
    </svg>
  );
}

export function IconMoonNocturne({ className = "w-4 h-4", ...props }: ParloIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.45"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path
        d="M19.2 14.3A7.6 7.6 0 0 1 9.7 4.8a7.8 7.8 0 1 0 9.5 9.5Z"
        fill="var(--parlo-primary)"
        fillOpacity="0.16"
      />
      <circle cx="16.5" cy="6.8" r="1.1" fill="var(--parlo-accent)" stroke="none" />
    </svg>
  );
}
