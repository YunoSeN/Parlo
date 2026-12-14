import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Copy,
  Info,
  Minus,
  Plus,
} from "lucide-react";
import { CountryFontSpec, getCultureByLanguage } from "../lib/cultures";
import { CulturalMotifArt } from "./CulturalMotifArt";
import { EditorialTextReveal } from "./EditorialTextReveal";
import { GlowCtaButton } from "./GlowCtaButton";
import { GlowingEdgeCard } from "./GlowingEdgeCard";
import { LanguageFlagBadge } from "./LanguageFlagBadge";
import { MethodShowcaseStrip } from "./MethodShowcaseStrip";
import { OdometerNumber } from "./OdometerNumber";
import {
  SpotCadenceSeal,
  SpotCulturalPlaces,
  SpotQuietCoach,
  SpotSpatialRoom,
  SpotVoicePartner,
} from "./ParloSpots";

type BillingCycle = "annual" | "monthly";

export interface PricingSectionProps {
  onBookCall?: (planId: string) => void;
  activePlanId?: string;
  activeLanguageCode?: string;
  categoryFont?: CountryFontSpec;
  onSelectLanguage?: (code: string) => void;
  className?: string;
}

interface ComparisonRow {
  category: string;
  feature: string;
  listener: string;
  conversationalist: string;
  cohort: string;
}

const COMPARISON_ROWS: ComparisonRow[] = [
  {
    category: "Live Voice & Immersion",
    feature: "Real-time voice conversations",
    listener: "Daily fair-use sessions (up to 15 min)",
    conversationalist: "Extended priority sessions",
    cohort: "Unlimited per seat",
  },
  {
    category: "Live Voice & Immersion",
    feature: "Languages & CEFR calibration (A1–C1)",
    listener: "All 8 languages",
    conversationalist: "All 8 languages",
    cohort: "All 8 + custom rubrics",
  },
  {
    category: "Live Voice & Immersion",
    feature: "Curated & custom scenario builder",
    listener: "All 8 cultural scenes",
    conversationalist: "Full catalog + custom",
    cohort: "Syllabus-matched scenes",
  },
  {
    category: "Coaching & Spatial Practice",
    feature: "Turn-by-turn natural phrasing coach",
    listener: "On-demand checks",
    conversationalist: "Live automatic coaching",
    cohort: "Live + rubric alignment",
  },
  {
    category: "Coaching & Spatial Practice",
    feature: "Interactive 3D Spatial Stage",
    listener: "Preview mode",
    conversationalist: "Full 3D immersion",
    cohort: "Full 3D immersion",
  },
  {
    category: "Progress & Cohort Controls",
    feature: "Daily streak, weekly goals & Phrasebook",
    listener: "Up to 50 phrases",
    conversationalist: "Unlimited + cloud sync",
    cohort: "Unlimited + cohort analytics",
  },
];

const FAQ_ITEMS = [
  {
    q: "What if I am a complete beginner (A1/A2) and get stuck mid-sentence?",
    a: "Every conversation tunes vocabulary and speaking pace to your selected CEFR level (A1–C1). At A1, your partner speaks slowly and understands brief English rescue words—plus you can use Hold-to-Talk, inline translation, or Suggest Reply anytime.",
  },
  {
    q: "Will live coaching interrupt me every time I make a small mistake?",
    a: "No. You choose between Gentle, Active, or Immersive correction styles. Phrasing refinements appear quietly in the side Coaching Deck while you keep speaking naturally.",
  },
  {
    q: "How is my voice handled, and can I practice without a microphone?",
    a: "Audio streams through Parlo’s server proxy rather than exposing keys in the browser. If a microphone is unavailable or you are in a quiet space, you can switch seamlessly to typed conversation turns.",
  },
  {
    q: "How is Parlo different from flashcard apps or private tutors?",
    a: "Flashcards train passive recognition; tutors require scheduling and high hourly rates. Parlo bridges the gap with immediate, judgment-free daily speaking rehearsal backed by structured debriefs.",
  },
  {
    q: "Is billing active right now, or can I explore everything in preview?",
    a: "Parlo is currently in open studio preview—every language, 3D room, custom scenario, and live coaching feature is available to try right now with no payment or card required. Sign in with Google to sync your streak, weekly goals, and Phrasebook across devices.",
  },
];

export function PricingSection({
  onBookCall,
  activePlanId = "starter",
  activeLanguageCode = "es",
  categoryFont,
  className = "",
}: PricingSectionProps) {
  const activeCulture = getCultureByLanguage(activeLanguageCode);
  const [billing, setBilling] = useState<BillingCycle>("annual");
  const [selectedPlan, setSelectedPlan] = useState<string>(activePlanId);
  const [cohortSeats, setCohortSeats] = useState<number>(15);
  const [briefCopied, setBriefCopied] = useState(false);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [showCompare, setShowCompare] = useState<boolean>(false);

  useEffect(() => {
    setSelectedPlan(activePlanId);
  }, [activePlanId]);

  const plusPrice = billing === "annual" ? 14 : 18;
  const plusAnnualTotal = 14 * 12;

  const cohortPricing = useMemo(() => {
    const basePerSeat =
      cohortSeats >= 50 ? 9 : cohortSeats >= 25 ? 10 : 12;
    const perSeat = billing === "annual" ? basePerSeat : basePerSeat + 3;
    const discountLabel =
      cohortSeats >= 50
        ? "Volume tier · 25% institutional discount"
        : cohortSeats >= 25
        ? "Department tier · 17% cohort discount"
        : "Standard cohort rate · 5–24 seats";
    return {
      perSeat,
      monthlyTotal: perSeat * cohortSeats,
      discountLabel,
    };
  }, [billing, cohortSeats]);

  const handlePlanSelect = (planId: string) => {
    setSelectedPlan(planId);
    setBriefCopied(false);
    onBookCall?.(planId);
  };

  const handleCopyCohortBrief = async () => {
    const summary = [
      `Parlo Immersion Studio Cohort Estimate`,
      `Seats: ${cohortSeats}`,
      `Billing Cycle: ${billing === "annual" ? "Annual" : "Monthly"}`,
      `Estimated Rate: $${cohortPricing.perSeat}/seat/mo ($${cohortPricing.monthlyTotal}/mo total)`,
      `Tier: ${cohortPricing.discountLabel}`,
    ].join("\n");
    try {
      await navigator.clipboard.writeText(summary);
      setBriefCopied(true);
    } catch {
      setBriefCopied(false);
    }
  };

  return (
    <div
      className={`max-w-[1200px] mx-auto px-4 sm:px-6 py-6 sm:py-8 text-[var(--parlo-ink)] ${className}`}
    >
      {/* Cultural Editorial Page Header matching ReviewView & ScenariosView */}
      <div className="relative overflow-hidden rounded-2xl border border-[var(--parlo-border)] bg-[var(--parlo-surface)] parlo-machined-frame p-6 sm:p-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div
          aria-hidden="true"
          data-culture={activeLanguageCode}
          className="parlo-motif-overlay parlo-motif-header"
        />
        <CulturalMotifArt
          languageCode={activeLanguageCode}
          variant="ambient"
          className="hidden md:block absolute right-48 -bottom-6 w-36 h-36 z-0"
        />
        <div className="relative z-10">
          <p className="flex flex-wrap items-center gap-2 font-tech text-[10px] uppercase tracking-[0.22em] text-[var(--parlo-ink-muted)] font-semibold">
            <LanguageFlagBadge code={activeLanguageCode} size="xs" />
            <span className="text-[var(--parlo-primary)]">
              {activeCulture.atelierName}
            </span>
            <span aria-hidden="true">·</span>
            <span>Membership &amp; Studio Plans</span>
          </p>
          <h1 className="mt-2.5 font-serif-editorial text-3xl sm:text-5xl font-medium tracking-[-0.025em] leading-[1.08] text-[var(--parlo-ink)]">
            <EditorialTextReveal text="Invest in" delay={0.03} />{" "}
            <span className="italic text-[var(--parlo-primary)]">
              real spoken fluency.
            </span>
          </h1>
          <p className="mt-2 text-base text-[var(--parlo-ink-secondary)] max-w-2xl leading-relaxed">
            Transparent categories matched to how you practice—start free to build a daily streak, unlock unlimited live voice coaching, or run structured language cohorts.
          </p>
        </div>

        {/* Tactile Billing Cycle Toggle with recessed well & keycap thumb */}
        <div
          className="relative z-10 inline-flex items-center gap-1 p-1 bg-[var(--parlo-canvas)] border border-[var(--parlo-border)] parlo-well-recessed rounded-xl shrink-0 self-start md:self-auto"
          role="group"
          aria-label="Billing frequency"
        >
          <button
            type="button"
            onClick={() => setBilling("monthly")}
            className={`relative px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
              billing === "monthly"
                ? "text-[var(--parlo-on-solid)]"
                : "text-[var(--parlo-ink-muted)] hover:text-[var(--parlo-ink)]"
            }`}
          >
            {billing === "monthly" && (
              <motion.span
                layoutId="parlo-billing-pill"
                transition={{ type: "spring", stiffness: 480, damping: 32 }}
                className="absolute inset-0 rounded-lg bg-[var(--parlo-primary)] parlo-keycap-thumb"
              />
            )}
            <span className="relative z-10">Monthly</span>
          </button>
          <button
            type="button"
            onClick={() => setBilling("annual")}
            className={`relative inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
              billing === "annual"
                ? "text-[var(--parlo-on-solid)]"
                : "text-[var(--parlo-ink-muted)] hover:text-[var(--parlo-ink)]"
            }`}
          >
            {billing === "annual" && (
              <motion.span
                layoutId="parlo-billing-pill"
                transition={{ type: "spring", stiffness: 460, damping: 34 }}
                className="absolute inset-0 rounded-lg bg-[var(--parlo-primary)]"
              />
            )}
            <span className="relative z-10">Annual</span>
            <span
              className={`relative z-10 font-mono text-[11px] ${
                billing === "annual"
                  ? "text-[var(--parlo-on-solid)]/85"
                  : "text-[var(--parlo-accent)]"
              }`}
            >
              −22%
            </span>
          </button>
        </div>
      </div>

      {/* Honest Open-Preview & Estimate Strip (No simulated checkout or fake form submission) */}
      <div className="mt-6 bg-[var(--parlo-surface)] border border-[var(--parlo-border)] rounded-xl p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <Info
            className="w-5 h-5 text-[var(--parlo-primary)] shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <div>
            <p className="text-sm font-semibold text-[var(--parlo-ink)]">
              {selectedPlan === "schools-teams"
                ? `Cohort estimate preview (${cohortSeats} seats · $${cohortPricing.monthlyTotal}/mo ${billing})`
                : selectedPlan === "parlo-plus"
                ? `Previewing Conversationalist ($${plusPrice}/mo ${billing === "annual" ? "annual" : "monthly"})`
                : "Open Studio Preview — No billing or card required"}
            </p>
            <p className="text-xs text-[var(--parlo-ink-muted)] mt-0.5 leading-relaxed">
              {selectedPlan === "schools-teams"
                ? "Online checkout and institutional sales forms are not connected in this preview. Copy your seat estimate below to share with your team or department."
                : "Checkout is not enabled yet. All voice practice, 3D rooms, custom scenarios, and Phrasebook features are unlocked for preview right now."}
            </p>
          </div>
        </div>

        {selectedPlan === "schools-teams" && (
          <button
            type="button"
            onClick={() => void handleCopyCohortBrief()}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium text-[var(--parlo-on-solid)] bg-[var(--parlo-primary)] hover:bg-[var(--parlo-primary-hover)] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {briefCopied ? (
              <>
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                Estimate Copied
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                Copy Cohort Estimate
              </>
            )}
          </button>
        )}
      </div>

      {/* 3-Column Editorial Pricing Architecture (Drops + Busuu Clarity) */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        {/* Category 01: Listener (Free) */}
        <div
          className={`bg-[var(--parlo-surface-solid)] rounded-xl border flex flex-col overflow-hidden parlo-editorial-frame transition-colors duration-200 ${
            selectedPlan === "starter"
              ? "border-[var(--parlo-primary)]"
              : "border-[var(--parlo-border)] hover:border-[var(--parlo-primary)]/55"
          }`}
        >
          <div className="p-6 border-b border-[var(--parlo-border)]">
            <div className="flex items-center justify-between gap-2 text-xs font-mono text-[var(--parlo-ink-muted)]">
              <span>01 · INDIVIDUAL</span>
              <span>FREE FOREVER</span>
            </div>
            <h2 className="mt-2 font-display text-2xl font-semibold text-[var(--parlo-ink)]">
              Listener
            </h2>
            <p className="mt-1.5 text-sm text-[var(--parlo-ink-muted)] leading-relaxed">
              Build a consistent daily speaking ritual across all 8 languages before committing.
            </p>

            <div className="mt-6 flex items-baseline gap-2">
              <span className="font-mono text-4xl font-semibold tracking-tight text-[var(--parlo-ink)] tabular-nums">
                $0
              </span>
              <span className="text-xs font-mono text-[var(--parlo-ink-muted)]">
                / month
              </span>
            </div>
            <p className="mt-2 text-xs text-[var(--parlo-ink-muted)]">
              No card required · Daily fair-use voice sessions
            </p>
          </div>

          <div className="p-6 flex-1 flex flex-col">
            <ul className="space-y-3.5 text-sm text-[var(--parlo-ink-secondary)]">
              {[
                "Daily live real-time voice sessions (up to 15 min per session)",
                "All 8 languages with A1–C1 CEFR tuning, Hold-to-Talk & pace control",
                "All 8 curated neighborhood & cultural immersion scenarios",
                "Daily streak tracker, weekly goal widget & Phrasebook flashcards",
                "On-demand turn translations, word dictionary & pronunciation playback",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-0.5 w-4 h-4 rounded-full bg-[var(--parlo-canvas)] border border-[var(--parlo-border)] flex items-center justify-center shrink-0">
                    <Check
                      className="w-2.5 h-2.5 text-[var(--parlo-primary)] stroke-[3]"
                      aria-hidden="true"
                    />
                  </span>
                  <span className="leading-snug">{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-auto pt-6 border-t border-[var(--parlo-border)]">
              <button
                type="button"
                onClick={() => handlePlanSelect("starter")}
                className={`w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium rounded-lg border cursor-pointer ${
                  selectedPlan === "starter"
                    ? "parlo-keycap-cta bg-[var(--parlo-primary)] border-[var(--parlo-primary)] text-[var(--parlo-on-solid)] hover:bg-[var(--parlo-primary-hover)]"
                    : "parlo-keycap-surface bg-[var(--parlo-canvas)] border-[var(--parlo-border)] text-[var(--parlo-ink)] hover:border-[var(--parlo-primary)]"
                }`}
              >
                <span>
                  {selectedPlan === "starter"
                    ? "Active Plan — Open Studio"
                    : "Start Practicing Free"}
                </span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Category 02: Conversationalist (Raycast-Inspired Architecturally Raised Center Plan) */}
        <GlowingEdgeCard
          introSweep
          className="h-full lg:-mt-3 lg:mb-3"
          contentClassName={`border-2 ${
            selectedPlan === "parlo-plus"
              ? "border-[var(--parlo-primary)]"
              : "border-[var(--parlo-primary)]/85"
          }`}
        >
          <div className="px-6 py-2.5 bg-[var(--parlo-primary)] text-[var(--parlo-on-solid)] flex items-center justify-between text-xs font-mono">
            <span>02 · MOST POPULAR</span>
            <span>FOUNDING RATE</span>
          </div>

          <div className="relative overflow-hidden p-6 bg-[var(--parlo-primary-soft)]/55 border-b border-[var(--parlo-border)]">
            <div
              aria-hidden="true"
              data-culture={activeLanguageCode}
              className="parlo-motif-overlay parlo-motif-corner"
            />
            <h2 className="relative z-10 font-display text-2xl font-semibold text-[var(--parlo-ink)]">
              Conversationalist
            </h2>
            <p className="relative z-10 mt-1.5 text-sm text-[var(--parlo-ink-secondary)] leading-relaxed">
              Unlimited live voice immersion, instant natural-phrasing feedback, and 3D spatial practice.
            </p>

            <div className="relative z-10 mt-6 flex items-baseline flex-wrap gap-2">
              {billing === "annual" && (
                <span className="font-mono text-xl text-[var(--parlo-ink-muted)] line-through tabular-nums">
                  $18
                </span>
              )}
              <OdometerNumber
                value={plusPrice}
                prefix="$"
                className="font-mono text-4xl font-semibold tracking-tight text-[var(--parlo-ink)]"
              />
              <span className="text-xs font-mono text-[var(--parlo-ink-muted)]">
                / month
              </span>
            </div>
            <p className="relative z-10 mt-2 text-xs font-medium text-[var(--parlo-accent)] tabular-nums">
              {billing === "annual"
                ? `Billed $${plusAnnualTotal}/year · saves $48 annually`
                : "Switch to Annual to save $48/year · 14-day fluency guarantee"}
            </p>
          </div>

          <div className="p-6 flex-1 flex flex-col">
            <ul className="space-y-3.5 text-sm text-[var(--parlo-ink-secondary)]">
              {[
                "Unlimited real-time voice conversations with all 5 studio personas",
                "Automatic turn-by-turn grammar & natural phrasing coaching",
                "Full interactive 3D Spatial Stage & unlimited custom scenario builder",
                "Structured post-session debriefs, talk-time charts & unlimited Phrasebook",
                "Automatic cross-device cloud sync with Google Sign-In",
                "14-day full refund guarantee if your speaking confidence doesn't grow",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-0.5 w-4 h-4 rounded-full bg-[var(--parlo-accent)] flex items-center justify-center shrink-0">
                    <Check
                      className="w-2.5 h-2.5 text-[var(--parlo-on-solid)] stroke-[3]"
                      aria-hidden="true"
                    />
                  </span>
                  <span className="leading-snug">{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-auto pt-6 border-t border-[var(--parlo-border)]">
              <GlowCtaButton
                onClick={() => handlePlanSelect("parlo-plus")}
                className="w-full"
              >
                {selectedPlan === "parlo-plus"
                  ? "Previewing — Open Studio"
                  : "Preview Conversationalist"}
              </GlowCtaButton>
            </div>
          </div>
        </GlowingEdgeCard>

        {/* Category 03: Immersion Studio (Cohorts, Schools & Teams) */}
        <div
          className={`bg-[var(--parlo-surface-solid)] rounded-xl border flex flex-col overflow-hidden parlo-editorial-frame transition-colors duration-200 ${
            selectedPlan === "schools-teams"
              ? "border-[var(--parlo-primary)]"
              : "border-[var(--parlo-border)] hover:border-[var(--parlo-primary)]/55"
          }`}
        >
          <div className="p-6 border-b border-[var(--parlo-border)]">
            <div className="flex items-center justify-between gap-2 text-xs font-mono text-[var(--parlo-ink-muted)]">
              <span>03 · COHORTS & SCHOOLS</span>
              <span>5–100+ SEATS</span>
            </div>
            <h2 className="mt-2 font-display text-2xl font-semibold text-[var(--parlo-ink)]">
              Immersion Studio
            </h2>
            <p className="mt-1.5 text-sm text-[var(--parlo-ink-muted)] leading-relaxed">
              Equip language departments, academies, or global teams with shared speaking benchmarks.
            </p>

            <div className="mt-6 flex items-baseline flex-wrap gap-2">
              <OdometerNumber
                value={cohortPricing.perSeat}
                prefix="$"
                className="font-mono text-4xl font-semibold tracking-tight text-[var(--parlo-ink)]"
              />
              <span className="text-xs font-mono text-[var(--parlo-ink-muted)]">
                / seat / month
              </span>
            </div>

            {/* Interactive Live Seat Estimator */}
            <div className="mt-4 p-3 rounded-lg bg-[var(--parlo-canvas)] border border-[var(--parlo-border)]">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-medium text-[var(--parlo-ink)]">
                  Estimate cohort size
                </span>
                <div className="inline-flex items-center gap-1.5 font-mono text-[var(--parlo-ink)] tabular-nums">
                  <button
                    type="button"
                    onClick={() => setCohortSeats((s) => Math.max(5, s - 5))}
                    aria-label="Decrease seats by 5"
                    className="w-6 h-6 rounded border border-[var(--parlo-border)] bg-[var(--parlo-surface)] inline-flex items-center justify-center hover:border-[var(--parlo-ink)] cursor-pointer"
                  >
                    <Minus className="w-3 h-3" aria-hidden="true" />
                  </button>
                  <span className="min-w-[54px] text-center font-medium">
                    {cohortSeats} seats
                  </span>
                  <button
                    type="button"
                    onClick={() => setCohortSeats((s) => Math.min(100, s + 5))}
                    aria-label="Increase seats by 5"
                    className="w-6 h-6 rounded border border-[var(--parlo-border)] bg-[var(--parlo-surface)] inline-flex items-center justify-center hover:border-[var(--parlo-ink)] cursor-pointer"
                  >
                    <Plus className="w-3 h-3" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <input
                type="range"
                min={5}
                max={100}
                step={5}
                value={cohortSeats}
                onChange={(e) => setCohortSeats(Number(e.target.value))}
                aria-label="Cohort seat count"
                className="mt-2.5 w-full accent-[var(--parlo-primary)] cursor-pointer"
              />

              <div className="mt-1.5 flex items-center justify-between text-[11px] font-mono text-[var(--parlo-ink-muted)] tabular-nums">
                <span>{cohortPricing.discountLabel}</span>
                <OdometerNumber
                  value={cohortPricing.monthlyTotal}
                  prefix="$"
                  suffix="/mo"
                  className="font-semibold text-[var(--parlo-ink)]"
                />
              </div>
            </div>
          </div>

          <div className="p-6 flex-1 flex flex-col">
            <ul className="space-y-3.5 text-sm text-[var(--parlo-ink-secondary)]">
              {[
                "Every Conversationalist capability for every learner or team member",
                "Custom scenario libraries tailored to your syllabus or workplace domain",
                "Cohort talk-time progression, daily streak & CEFR readiness reports",
                "Dedicated pedagogical onboarding & voice persona configuration",
                "Automatic 17–25% volume pricing built directly into seat tiers",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-0.5 w-4 h-4 rounded-full bg-[var(--parlo-canvas)] border border-[var(--parlo-border)] flex items-center justify-center shrink-0">
                    <Check
                      className="w-2.5 h-2.5 text-[var(--parlo-primary)] stroke-[3]"
                      aria-hidden="true"
                    />
                  </span>
                  <span className="leading-snug">{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-auto pt-6 border-t border-[var(--parlo-border)]">
              <GlowCtaButton
                variant="ink"
                onClick={() => handlePlanSelect("schools-teams")}
                className="w-full"
              >
                Preview Cohort Estimate
              </GlowCtaButton>
            </div>
          </div>
        </div>
      </div>

      {/* 5-Column Bespoke Duotone Perks Strip (Drops /premium Inspiration) */}
      <section
        aria-label="Included across Parlo Studio"
        className="mt-8 rounded-xl border border-[var(--parlo-border)] bg-[var(--parlo-surface)] p-5 sm:p-6"
      >
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
          {[
            {
              title: "Live Voice AI",
              caption: "Real-time turn taking at natural rhythm",
              spot: <SpotVoicePartner className="w-12 h-12" />,
            },
            {
              title: "08 Cultural Places",
              caption: "Neighborhood scenes tuned to dialect",
              spot: <SpotCulturalPlaces className="w-12 h-12" />,
            },
            {
              title: "Quiet Phrasing",
              caption: "Inline grammar notes without cutting you off",
              spot: <SpotQuietCoach className="w-12 h-12" />,
            },
            {
              title: "3D Spatial Stage",
              caption: "Interactive ambient rooms & scene objects",
              spot: <SpotSpatialRoom className="w-12 h-12" />,
            },
            {
              title: "Prosody & Recall",
              caption: "Spaced repetition + cadence imprints",
              spot: <SpotCadenceSeal className="w-12 h-12" />,
            },
          ].map((perk) => (
            <div
              key={perk.title}
              className="flex flex-col items-center text-center gap-2 px-2"
            >
              <div className="p-1.5 rounded-xl bg-[var(--parlo-surface-solid)] border border-[var(--parlo-border)]">
                {perk.spot}
              </div>
              <p className="text-xs font-semibold text-[var(--parlo-ink)]">
                {perk.title}
              </p>
              <p className="text-[11px] text-[var(--parlo-ink-muted)] leading-snug">
                {perk.caption}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive 4-Tab Practice Architecture Strip */}
      <MethodShowcaseStrip activeLanguageCode={activeLanguageCode} />

      {/* Expandable Full Capability Comparison Matrix */}
      <section className="mt-10 bg-[var(--parlo-surface)] border border-[var(--parlo-border)] rounded-xl overflow-hidden">
        <button
          type="button"
          onClick={() => setShowCompare((prev) => !prev)}
          aria-expanded={showCompare}
          className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-[var(--parlo-canvas)]/60 transition-colors cursor-pointer"
        >
          <div>
            <h2 className="font-display text-lg font-semibold text-[var(--parlo-ink)]">
              Compare All Capabilities
            </h2>
            <p className="text-xs text-[var(--parlo-ink-muted)] mt-0.5">
              Side-by-side breakdown across voice minutes, coaching depth, 3D stage, and cohort reporting
            </p>
          </div>
          <ChevronDown
            className={`w-4 h-4 text-[var(--parlo-ink-muted)] transition-transform ${
              showCompare ? "rotate-180" : ""
            }`}
            aria-hidden="true"
          />
        </button>

        <AnimatePresence initial={false}>
          {showCompare && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="border-t border-[var(--parlo-border)] overflow-hidden"
            >
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-[var(--parlo-canvas)]/70 border-b border-[var(--parlo-border)] text-xs font-mono text-[var(--parlo-ink-muted)]">
                      <th className="py-3 px-6 font-medium">Capability</th>
                      <th className="py-3 px-4 font-medium">Listener</th>
                      <th className="py-3 px-4 font-medium text-[var(--parlo-primary)]">
                        Conversationalist
                      </th>
                      <th className="py-3 px-6 font-medium">Immersion Studio</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--parlo-border)]/70">
                    {COMPARISON_ROWS.map((row) => (
                      <tr key={row.feature} className="hover:bg-[var(--parlo-canvas)]/35">
                        <td className="py-3.5 px-6">
                          <span className="block text-xs font-mono text-[var(--parlo-ink-muted)]">
                            {row.category}
                          </span>
                          <span className="text-sm font-medium text-[var(--parlo-ink)]">
                            {row.feature}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-xs text-[var(--parlo-ink-muted)]">
                          {row.listener}
                        </td>
                        <td className="py-3.5 px-4 text-xs font-medium text-[var(--parlo-ink)]">
                          {row.conversationalist}
                        </td>
                        <td className="py-3.5 px-6 text-xs text-[var(--parlo-ink-secondary)]">
                          {row.cohort}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* 5-Question Objection-Handling FAQ Accordion */}
      <section aria-label="Frequently asked questions" className="mt-10">
        <div className="mb-5">
          <h2 className="font-display text-2xl font-semibold text-[var(--parlo-ink)]">
            Questions before you start speaking
          </h2>
          <p className="mt-1 text-sm text-[var(--parlo-ink-muted)]">
            Straight answers on proficiency tuning, live corrections, audio privacy, and billing.
          </p>
        </div>

        <div className="bg-[var(--parlo-surface)] border border-[var(--parlo-border)] rounded-xl divide-y divide-[var(--parlo-border)]">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openFaqIdx === idx;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left hover:bg-[var(--parlo-canvas)]/50 transition-colors cursor-pointer"
                >
                  <span className="text-sm font-semibold text-[var(--parlo-ink)]">
                    <span className="font-mono text-xs text-[var(--parlo-accent)] mr-2.5">
                      0{idx + 1}.
                    </span>
                    {item.q}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`w-7 h-7 rounded-full border inline-flex items-center justify-center shrink-0 transition-colors ${
                      isOpen
                        ? "bg-[var(--parlo-primary)] border-[var(--parlo-primary)] text-[var(--parlo-on-solid)]"
                        : "bg-[var(--parlo-surface-alt)] border-[var(--parlo-border)] text-[var(--parlo-ink-muted)]"
                    }`}
                  >
                    {isOpen ? (
                      <Minus className="w-3.5 h-3.5" />
                    ) : (
                      <Plus className="w-3.5 h-3.5" />
                    )}
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-5 text-sm text-[var(--parlo-ink-secondary)] leading-relaxed">
                        {item.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export default PricingSection;
