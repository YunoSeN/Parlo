import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { DUR_PRESS, SPRING_TACTILE } from "../lib/motion";

export interface GlowCtaButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "ink";
  leadingIcon?: React.ReactNode;
  showArrow?: boolean;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  children: React.ReactNode;
}

/**
 * GlowCtaButton — Tactile Architectural Primary CTA
 * Crisp pigment fill, 120ms keycap bottom-lip press depth, and dual-arrow glide.
 */
export function GlowCtaButton({
  variant = "primary",
  leadingIcon,
  showArrow = true,
  type = "button",
  className = "",
  style,
  children,
  onClick,
  disabled,
  ...props
}: GlowCtaButtonProps) {
  const prefersReducedMotion = useReducedMotion();

  const toneClass =
    variant === "ink"
      ? "bg-[var(--parlo-ink)] hover:bg-[var(--parlo-primary)]"
      : "bg-[var(--parlo-primary)] hover:bg-[var(--parlo-primary-hover)]";

  return (
    <motion.button
      type={type}
      disabled={disabled}
      onClick={onClick}
      style={style}
      whileHover={disabled || prefersReducedMotion ? undefined : { y: -1.5 }}
      whileTap={
        disabled || prefersReducedMotion
          ? undefined
          : { y: 2, scale: 0.99, transition: { duration: DUR_PRESS } }
      }
      transition={SPRING_TACTILE}
      className={`parlo-keycap-cta group inline-flex items-center justify-center gap-2.5 px-5 py-2.5 text-sm font-semibold text-[var(--parlo-on-solid)] rounded-xl whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--parlo-primary)] disabled:opacity-55 disabled:cursor-not-allowed ${toneClass} ${className}`}
      {...(props as Record<string, unknown>)}
    >
      {leadingIcon && (
        <span className="relative z-10 inline-flex items-center shrink-0">
          {leadingIcon}
        </span>
      )}
      <span className="relative z-10">{children}</span>
      {showArrow && (
        <span
          aria-hidden="true"
          className="relative z-10 inline-flex w-4 h-4 overflow-hidden shrink-0"
        >
          <svg
            className="w-4 h-4 shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-5"
            viewBox="0 0 16 16"
            fill="none"
          >
            <path
              d="M3.25 8H12.75M12.75 8L8.75 4M12.75 8L8.75 12"
              stroke="currentColor"
              strokeWidth="1.65"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <svg
            className="absolute inset-0 w-4 h-4 shrink-0 -translate-x-5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0"
            viewBox="0 0 16 16"
            fill="none"
          >
            <path
              d="M3.25 8H12.75M12.75 8L8.75 4M12.75 8L8.75 12"
              stroke="currentColor"
              strokeWidth="1.65"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      )}
    </motion.button>
  );
}

export default GlowCtaButton;
