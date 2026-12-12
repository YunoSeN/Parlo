import React from "react";

export interface GlowingEdgeCardProps
  extends React.HTMLAttributes<HTMLDivElement> {
  tone?: "surface" | "ink";
  introSweep?: boolean;
  tilt3d?: boolean;
  contentClassName?: string;
  children?: React.ReactNode;
}

/**
 * Refined Architectural Surface Frame (replaces rainbow-sweeping glow card)
 * Preserves component name & props for seamless compatibility across views.
 */
export function GlowingEdgeCard({
  tone = "surface",
  className = "",
  contentClassName = "",
  style,
  children,
  ...props
}: GlowingEdgeCardProps) {
  const surfaceClasses =
    tone === "ink"
      ? "bg-[var(--parlo-ink)] text-[var(--parlo-on-solid)] border border-[var(--parlo-ink)]"
      : "bg-[var(--parlo-surface-solid)] text-[var(--parlo-ink)] border border-[var(--parlo-border)]";

  return (
    <div
      style={style}
      className={`rounded-2xl parlo-editorial-frame ${surfaceClasses} ${className}`}
      {...props}
    >
      <div
        className={`relative w-full h-full rounded-[inherit] overflow-hidden flex flex-col ${contentClassName}`}
      >
        {children}
      </div>
    </div>
  );
}

export default GlowingEdgeCard;
