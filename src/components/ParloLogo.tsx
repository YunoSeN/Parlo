import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  MotionValue,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";
import {
  getCultureByLanguage,
  PARLO_BASE_LOGO_MORPH,
} from "../lib/cultures";
import { DUR_PRESS, EASE_PORTAL, SPRING_LOGO_MORPH } from "../lib/motion";

export interface ParloLogoProps {
  /** Active language code drives the hover & click cultural SVG path morph */
  languageCode?: string;
  /** Incremented whenever the user explicitly selects a language */
  selectionCount?: number;
  /** Compact variant for footer or secondary placements */
  size?: "md" | "sm";
  /** Gently breathes the acoustic aperture when a voice session is live */
  isLive?: boolean;
  /** Activates acoustic resonance pulse when the AI partner is speaking */
  isSpeaking?: boolean;
  /** Normalized (-1 to 1) horizontal pointer position from parent header container */
  parallaxX?: MotionValue<number>;
  /** Normalized (-1 to 1) vertical pointer position from parent header container */
  parallaxY?: MotionValue<number>;
  /** Optional click handler (renders as button when provided) */
  onClick?: () => void;
  className?: string;
}

const PATH_MORPH_TRANSITION = {
  duration: 0.44,
  ease: EASE_PORTAL,
};

/**
 * ParloLogo
 *
 * Sculptural kinetic brand mark with dual hover + click SVG path morphing:
 * - At Rest: clean keycap emblem holding the geometric 'P' acoustic monogram.
 * - On Hover / Click: tactile spring morphs the 'P' strokes directly into the active
 *   language's cultural landmark (Alhambra arch, Eiffel spire, Torii gate, Bauhaus portal,
 *   Duomo cupola, Suzhou lantern, Bukchon Hanok, Lisboa azulejo), triggers an expanding
 *   acoustic ring pulse on click, and reveals the active atelier tag on desktop.
 */
export function ParloLogo({
  languageCode = "es",
  selectionCount = 0,
  size = "md",
  isLive = false,
  isSpeaking = false,
  parallaxX,
  parallaxY,
  onClick,
  className = "",
}: ParloLogoProps) {
  const [hovered, setHovered] = useState(false);
  const [culturePulse, setCulturePulse] = useState(false);
  const [clickPulse, setClickPulse] = useState(false);
  const [clickSeq, setClickSeq] = useState(0);

  const pulseTimerRef = useRef<number | null>(null);
  const clickTimerRef = useRef<number | null>(null);
  const prevLangRef = useRef(languageCode);
  const prevSelectionRef = useRef(selectionCount);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    return () => {
      if (pulseTimerRef.current !== null) {
        window.clearTimeout(pulseTimerRef.current);
      }
      if (clickTimerRef.current !== null) {
        window.clearTimeout(clickTimerRef.current);
      }
    };
  }, []);

  // Gentle spring acknowledgment on the 'P' vessel when switching culture
  useEffect(() => {
    const langChanged = prevLangRef.current !== languageCode;
    const selectionChanged =
      selectionCount > 0 && prevSelectionRef.current !== selectionCount;
    prevLangRef.current = languageCode;
    prevSelectionRef.current = selectionCount;

    if (!langChanged && !selectionChanged) return;
    if (size === "sm" || prefersReducedMotion) return;

    if (pulseTimerRef.current !== null) {
      window.clearTimeout(pulseTimerRef.current);
    }
    setCulturePulse(true);
    pulseTimerRef.current = window.setTimeout(() => {
      setCulturePulse(false);
    }, 460);
  }, [languageCode, prefersReducedMotion, selectionCount, size]);

  const fallbackX = useMotionValue(0);
  const fallbackY = useMotionValue(0);
  const px = parallaxX ?? fallbackX;
  const py = parallaxY ?? fallbackY;

  const isSmall = size === "sm";
  const motionScale = prefersReducedMotion ? 0 : isSmall ? 0.45 : 1;

  // Crisp subtle 3D vessel tilt linked to pointer position
  const rotateY = useTransform(
    px,
    [-1, 1],
    [-10 * motionScale, 10 * motionScale]
  );
  const rotateX = useTransform(
    py,
    [-1, 1],
    [8 * motionScale, -8 * motionScale]
  );
  const vesselX = useTransform(
    px,
    [-1, 1],
    [-2 * motionScale, 2 * motionScale]
  );
  const vesselY = useTransform(
    py,
    [-1, 1],
    [-1.5 * motionScale, 1.5 * motionScale]
  );
  const coreX = useTransform(
    px,
    [-1, 1],
    [-2.4 * motionScale, 2.4 * motionScale]
  );
  const coreY = useTransform(
    py,
    [-1, 1],
    [-1.8 * motionScale, 1.8 * motionScale]
  );
  const textX = useTransform(
    px,
    [-1, 1],
    [-1.2 * motionScale, 1.2 * motionScale]
  );

  const culture = getCultureByLanguage(languageCode);
  const cultureMorph = culture.logoMorph;

  // 'P' at rest; morphs into active cultural landmark on hover OR click impulse
  const showingCulturalShape = hovered || clickPulse;
  const activeMorph = showingCulturalShape
    ? cultureMorph
    : PARLO_BASE_LOGO_MORPH;
  const isAccentActive = showingCulturalShape || isLive || culturePulse;

  const boxSize = isSmall ? "w-6 h-6 rounded-[7px]" : "w-8 h-8 rounded-[10px]";
  const svgSize = isSmall ? 15 : 19;
  const textSize = isSmall ? "text-[15px]" : "text-[22px]";

  const triggerClickPulse = () => {
    if (!prefersReducedMotion) {
      setClickSeq((s) => s + 1);
      setClickPulse(true);
      if (clickTimerRef.current !== null) {
        window.clearTimeout(clickTimerRef.current);
      }
      clickTimerRef.current = window.setTimeout(() => {
        setClickPulse(false);
      }, 620);
    }
    onClick?.();
  };

  const content = (
    <span
      className={`group inline-flex items-center ${
        isSmall ? "gap-2" : "gap-2.5"
      } whitespace-nowrap shrink-0 select-none ${className}`}
      style={{ perspective: "420px" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Tactile Keycap Emblem Vessel */}
      <motion.span
        aria-hidden="true"
        style={{
          rotateX,
          rotateY,
          x: vesselX,
          y: vesselY,
          transformStyle: "preserve-3d",
        }}
        animate={
          prefersReducedMotion
            ? undefined
            : hovered
            ? { scale: 1.07, rotate: -3 }
            : culturePulse || clickPulse
            ? { scale: 1.06, rotate: 3 }
            : { scale: 1, rotate: 0 }
        }
        whileTap={
          prefersReducedMotion
            ? undefined
            : { scale: 0.92, y: 1.5, transition: { duration: DUR_PRESS } }
        }
        transition={SPRING_LOGO_MORPH}
        className={`parlo-logo-vessel relative inline-flex items-center justify-center shrink-0 overflow-hidden ${boxSize} ${
          isAccentActive ? "is-live" : ""
        }`}
      >
        {/* Path-Morphing SVG Mark ('P' <-> Cultural Motif + Acoustic Click Ripple) */}
        <motion.span
          style={{
            x: coreX,
            y: coreY,
            transformStyle: "preserve-3d",
            translateZ: 6,
          }}
          animate={
            prefersReducedMotion
              ? undefined
              : isSpeaking
              ? { scale: [1, 1.09, 1] }
              : showingCulturalShape
              ? { scale: 1.06 }
              : { scale: 1 }
          }
          transition={
            isSpeaking
              ? {
                  type: "tween",
                  duration: 1.1,
                  repeat: Infinity,
                  ease: "easeInOut",
                }
              : SPRING_LOGO_MORPH
          }
          className="relative z-10 inline-flex items-center justify-center"
        >
          <svg
            width={svgSize}
            height={svgSize}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Expanding Acoustic Pulse Ring on Click */}
            <AnimatePresence>
              {clickSeq > 0 && !prefersReducedMotion && (
                <motion.circle
                  key={`ripple-${clickSeq}`}
                  cx="12"
                  cy="12"
                  r="4"
                  stroke="var(--parlo-accent)"
                  strokeWidth="1.6"
                  initial={{ r: 4, opacity: 0.85 }}
                  animate={{ r: 11.5, opacity: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.42, ease: EASE_PORTAL }}
                />
              )}
            </AnimatePresence>

            {/* Primary Contour: 'P' Monogram at rest -> Cultural Motif Silhouette */}
            <motion.path
              initial={false}
              animate={{ d: activeMorph.primaryPath }}
              transition={
                prefersReducedMotion
                  ? { duration: 0.01 }
                  : PATH_MORPH_TRANSITION
              }
              stroke="var(--parlo-on-solid)"
              strokeWidth="2.15"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Secondary Cultural Rib / Acoustic Resonance Contour */}
            <motion.path
              initial={false}
              animate={{
                d: activeMorph.secondaryPath,
                opacity: showingCulturalShape ? 0.92 : 0.45,
              }}
              transition={
                prefersReducedMotion
                  ? { duration: 0.01 }
                  : { ...PATH_MORPH_TRANSITION, duration: 0.48 }
              }
              stroke="var(--parlo-on-solid)"
              strokeWidth="1.55"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Accent Focal Jewel / Vocal Aperture Core */}
            <motion.path
              initial={false}
              animate={{
                d: activeMorph.accentPath,
                scale: showingCulturalShape ? 1.14 : 1,
              }}
              transition={
                prefersReducedMotion
                  ? { duration: 0.01 }
                  : {
                      d: PATH_MORPH_TRANSITION,
                      scale: { type: "spring", stiffness: 420, damping: 18 },
                    }
              }
              style={{ transformOrigin: "12px 12px" }}
              fill="var(--parlo-accent)"
            />
          </svg>
        </motion.span>
      </motion.span>

      {/* Locked Signature Wordmark + Subtle Hover Atelier Tag */}
      <motion.span
        style={{ x: textX }}
        className={`relative font-display font-semibold tracking-[-0.028em] ${textSize} leading-[1.12] inline-flex items-baseline text-[var(--parlo-ink)]`}
        aria-label="Parlo"
      >
        <span
          className={`transition-colors duration-200 ${
            showingCulturalShape
              ? "text-[var(--parlo-accent)]"
              : "text-[var(--parlo-ink)]"
          }`}
        >
          P
        </span>
        <span
          className={`transition-colors duration-200 ${
            showingCulturalShape
              ? "text-[var(--parlo-primary)]"
              : "text-[var(--parlo-ink)]"
          }`}
        >
          arlo
        </span>

        {!isSmall && (
          <motion.span
            aria-hidden="true"
            initial={false}
            animate={
              prefersReducedMotion
                ? { opacity: 0, width: 0 }
                : hovered
                ? { opacity: 1, width: "auto", marginLeft: 8 }
                : { opacity: 0, width: 0, marginLeft: 0 }
            }
            transition={{ duration: 0.22, ease: EASE_PORTAL }}
            className="hidden md:inline-flex items-center overflow-hidden font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--parlo-ink-muted)] align-middle"
          >
            · {culture.atelierName}
          </motion.span>
        )}

        {/* Hairline underline drawn smoothly in active culture pigments on hover/click */}
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute left-0 right-0 -bottom-[2px] h-[1.5px] rounded-full origin-left"
          style={{
            background:
              "linear-gradient(90deg, var(--parlo-accent) 0%, var(--parlo-primary) 100%)",
          }}
          animate={
            prefersReducedMotion
              ? { scaleX: 0 }
              : {
                  scaleX: showingCulturalShape ? 1 : 0,
                  opacity: showingCulturalShape ? 0.95 : 0,
                }
          }
          transition={{ duration: 0.24, ease: EASE_PORTAL }}
        />
      </motion.span>
    </span>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={triggerClickPulse}
        title={`Parlo · Hover or click to morph into ${cultureMorph.motifLabel}`}
        aria-label="Parlo — Return to Voice Studio"
        className="inline-flex items-center whitespace-nowrap shrink-0 cursor-pointer rounded-lg py-1 pr-1.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--parlo-primary)]"
      >
        {content}
      </button>
    );
  }

  return content;
}

export default ParloLogo;
