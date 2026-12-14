import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { getCultureByLanguage } from "../lib/cultures";
import { DUR_CHOREO, DUR_PRESS, EASE_EDITORIAL, SPRING_TACTILE } from "../lib/motion";
import {
  SpotCadenceSeal,
  SpotCulturalPlaces,
  SpotQuietCoach,
  SpotVoicePartner,
} from "./ParloSpots";

interface MethodStep {
  id: string;
  num: string;
  title: string;
  tagline: string;
  detail: string;
  metricLabel: string;
  metricValue: string;
  secondaryValue: string;
  renderSpot: () => React.ReactNode;
}

const METHOD_STEPS: MethodStep[] = [
  {
    id: "voice",
    num: "01",
    title: "Speak Aloud Immediately",
    tagline: "Zero awkward silence or robotic drill scripts.",
    detail:
      "Start a natural two-way exchange calibrated to your CEFR tier (A1–C1) and pace. Parlo listens while you pause to think, accepts quick rescue words, and tracks your real talk-time ratio.",
    metricLabel: "Typical 10-Min Balance",
    metricValue: "68% You Speaking",
    secondaryValue: "32% Native Partner",
    renderSpot: () => <SpotVoicePartner className="w-16 h-16" />,
  },
  {
    id: "places",
    num: "02",
    title: "Arrive in Real Places",
    tagline: "Madrid cafés, Shimokitazawa counters, Parisian bookshops.",
    detail:
      "Each destination shifts Parlo's typography, cultural motif, acoustic soundscape, and 3D room objects so vocabulary sticks to lived sensory scenes instead of blank flashcard decks.",
    metricLabel: "Cultural Immersions",
    metricValue: "08 Live Ateliers",
    secondaryValue: "3D + 2.5D Depth Portals",
    renderSpot: () => <SpotCulturalPlaces className="w-16 h-16" />,
  },
  {
    id: "coach",
    num: "03",
    title: "Quiet Phrasing Refinements",
    tagline: "Gentle inline notes without interrupting mid-sentence.",
    detail:
      "Never get stopped cold for tiny slips. Your side Coaching Deck captures cleaner idiomatic turns as you keep talking—letting you tap any phrase to save straight to spaced review.",
    metricLabel: "Natural Upgrade Example",
    metricValue: "«¿Me pones un cortado?»",
    secondaryValue: "Natural Iberian café order",
    renderSpot: () => <SpotQuietCoach className="w-16 h-16" />,
  },
  {
    id: "cadence",
    num: "04",
    title: "Prosody & Recall Imprints",
    tagline: "Tune pitch melody, stress, and long-term memory.",
    detail:
      "Visual pitch contours and SM-2 spaced review debriefs turn transient conversations into measurable habit streaks, cadence stamps, and reusable expressions.",
    metricLabel: "Cadence Telemetry",
    metricValue: "Pitch + Stress + Breath",
    secondaryValue: "SM-2 Retention Loop",
    renderSpot: () => <SpotCadenceSeal className="w-16 h-16" />,
  },
];

export interface MethodShowcaseStripProps {
  activeLanguageCode?: string;
}

/**
 * Interactive 4-Tab Method Showcase (Busuu /fr + Preply Telemetry Synthesis)
 * Allows learners to explore Parlo's pedagogical flow beside live visual telemetry.
 */
export function MethodShowcaseStrip({
  activeLanguageCode = "es",
}: MethodShowcaseStripProps) {
  const [activeId, setActiveId] = useState<string>("voice");
  const prefersReducedMotion = useReducedMotion();
  const culture = getCultureByLanguage(activeLanguageCode);
  const activeStep =
    METHOD_STEPS.find((s) => s.id === activeId) ?? METHOD_STEPS[0];

  return (
    <section
      aria-label="How Parlo builds spoken fluency"
      className="mt-10 rounded-xl border border-[var(--parlo-border)] bg-[var(--parlo-surface-solid)] p-5 sm:p-7 parlo-editorial-frame"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 pb-5 border-b border-[var(--parlo-border)]">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--parlo-primary)] font-semibold">
            {culture.atelierName} · Practice Architecture
          </p>
          <h2 className="mt-1 font-serif-editorial text-2xl sm:text-3xl font-medium text-[var(--parlo-ink)] tracking-[-0.02em]">
            Four quiet loops that build <span className="italic">real confidence.</span>
          </h2>
        </div>
        <span className="font-mono text-[11px] text-[var(--parlo-ink-muted)]">
          Select a stage to inspect
        </span>
      </div>

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: 4 Interactive Morphing Tabs */}
        <div
          role="tablist"
          aria-label="Parlo fluency stages"
          className="lg:col-span-6 flex flex-col gap-2"
        >
          {METHOD_STEPS.map((step) => {
            const selected = step.id === activeStep.id;
            return (
              <motion.button
                key={step.id}
                type="button"
                role="tab"
                aria-selected={selected}
                whileTap={
                  prefersReducedMotion
                    ? undefined
                    : { scale: 0.99, transition: { duration: DUR_PRESS } }
                }
                transition={SPRING_TACTILE}
                onClick={() => setActiveId(step.id)}
                className={`relative text-left px-4 py-3.5 rounded-xl border transition-colors cursor-pointer ${
                  selected
                    ? "border-[var(--parlo-primary)]/55 text-[var(--parlo-ink)]"
                    : "border-[var(--parlo-border)]/75 bg-[var(--parlo-surface)] hover:border-[var(--parlo-primary)]/40 text-[var(--parlo-ink-secondary)]"
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId="parlo-method-tab"
                    transition={SPRING_TACTILE}
                    className="absolute inset-0 rounded-xl bg-[var(--parlo-primary-soft)] border border-[var(--parlo-primary)]/40"
                  />
                )}
                <div className="relative z-10 flex items-start gap-3">
                  <span
                    className={`font-mono text-xs font-semibold mt-0.5 tabular-nums ${
                      selected
                        ? "text-[var(--parlo-primary)]"
                        : "text-[var(--parlo-ink-muted)]"
                    }`}
                  >
                    {step.num}
                  </span>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold leading-snug">
                      {step.title}
                    </div>
                    <div className="text-xs text-[var(--parlo-ink-muted)] mt-0.5">
                      {step.tagline}
                    </div>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Right: Synced Stage Preview & Micro-Telemetry */}
        <div
          role="tabpanel"
          className="lg:col-span-6 rounded-xl border border-[var(--parlo-border)] bg-[var(--parlo-canvas)] p-5 sm:p-6 flex flex-col justify-between gap-5 overflow-hidden"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeStep.id}
              initial={
                prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }
              }
              animate={{ opacity: 1, y: 0 }}
              exit={
                prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }
              }
              transition={{ duration: DUR_CHOREO, ease: EASE_EDITORIAL }}
              className="flex-1 flex flex-col justify-between gap-5"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-2">
                  <span className="inline-block font-mono text-[10px] uppercase tracking-[0.18em] px-2 py-0.5 rounded bg-[var(--parlo-surface-solid)] border border-[var(--parlo-border)] text-[var(--parlo-primary)]">
                    Stage {activeStep.num}
                  </span>
                  <h3 className="font-serif-editorial text-xl sm:text-2xl font-medium text-[var(--parlo-ink)]">
                    {activeStep.title}
                  </h3>
                  <p className="text-sm text-[var(--parlo-ink-secondary)] leading-relaxed">
                    {activeStep.detail}
                  </p>
                </div>
                <div className="shrink-0 p-2 rounded-xl bg-[var(--parlo-surface-solid)] border border-[var(--parlo-border)]">
                  {activeStep.renderSpot()}
                </div>
              </div>

              {/* Crisp Product Telemetry Strip */}
              <div className="rounded-lg border border-[var(--parlo-border)] bg-[var(--parlo-surface-solid)] p-3.5 space-y-2.5">
                <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-[var(--parlo-ink-muted)]">
                  <span>{activeStep.metricLabel}</span>
                  <span className="text-[var(--parlo-accent)] font-semibold">
                    {activeStep.metricValue}
                  </span>
                </div>
                {activeStep.id === "voice" ? (
                  <div className="h-2 rounded-full bg-[var(--parlo-canvas)] overflow-hidden flex">
                    <div
                      className="h-full bg-[var(--parlo-primary)]"
                      style={{ width: "68%" }}
                    />
                    <div
                      className="h-full bg-[var(--parlo-accent)]/70"
                      style={{ width: "32%" }}
                    />
                  </div>
                ) : (
                  <div className="flex items-center justify-between text-xs text-[var(--parlo-ink-secondary)] pt-0.5 border-t border-[var(--parlo-border)]/70">
                    <span>Active Atelier</span>
                    <span className="font-mono text-[11px] text-[var(--parlo-primary)]">
                      {activeStep.secondaryValue}
                    </span>
                  </div>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

export default MethodShowcaseStrip;
