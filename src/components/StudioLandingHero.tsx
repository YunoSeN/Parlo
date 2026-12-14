import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, PhoneOff, Volume2 } from "lucide-react";
import { LANGUAGES } from "../data/catalog";
import { speakWithBrowserTts } from "../lib/audio";
import { CountryFontSpec, getCultureByLanguage } from "../lib/cultures";
import {
  DUR_CHOREO,
  DUR_EDITORIAL,
  DUR_MICRO,
  DUR_PRESS,
  DUR_UI,
  EASE_EDITORIAL,
  getCultureCoordinates,
  runViewTransition,
  SPRING_TACTILE,
  STAGGER_TRACK,
} from "../lib/motion";
import { CefrLevel, LanguageOption, Scenario } from "../types";
import { DepthPortalCanvas } from "./DepthPortalCanvas";
import { EditorialTextReveal } from "./EditorialTextReveal";
import { GlowCtaButton } from "./GlowCtaButton";
import { LanguageFlagBadge } from "./LanguageFlagBadge";
import {
  IconAtlasCompass,
  IconSpatialPortal,
  IconStudioMic,
} from "./ParloIcons";

interface StudioLandingHeroProps {
  language: LanguageOption;
  level: CefrLevel;
  scenario: Scenario;
  isLive: boolean;
  isConnecting: boolean;
  categoryFont?: CountryFontSpec;
  onSelectLanguage: (code: string) => void;
  onStartSession?: () => void;
  onEndSession: () => void;
  onOpenScenarios: () => void;
  onOpenSpatial: () => void;
}

export function StudioLandingHero({
  language,
  level,
  scenario,
  isLive,
  isConnecting,
  onSelectLanguage,
  onStartSession,
  onEndSession,
  onOpenScenarios,
  onOpenSpatial,
}: StudioLandingHeroProps) {
  const locked = isLive || isConnecting;
  const prefersReducedMotion = useReducedMotion();
  const culture = getCultureByLanguage(language.code);
  const coords = getCultureCoordinates(language.code);

  const handleLanguagePick = (code: string) => {
    if (code === language.code) return;
    runViewTransition(() => {
      onSelectLanguage(code);
    }, {
      reducedMotion: Boolean(prefersReducedMotion),
      type: "culture",
    });
  };

  // Compact single-line studio bar while a live voice conversation is active
  if (locked) {
    return (
      <motion.section
        initial={{ opacity: 0, y: -6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: DUR_UI, ease: EASE_EDITORIAL }}
        aria-label="Active session header"
        className="mb-5 pb-4 border-b border-[var(--parlo-border)] flex flex-wrap items-center justify-between gap-4"
      >
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="inline-flex items-center gap-1.5 text-xs font-mono tracking-wide text-[var(--parlo-accent)]">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--parlo-accent)] animate-pulse" />
            {isConnecting ? "CONNECTING" : "ON AIR"}
          </span>
          <span className="text-[var(--parlo-border)]" aria-hidden="true">
            /
          </span>
          <p className="font-display text-lg font-medium text-[var(--parlo-ink)]">
            {scenario.title}
          </p>
          <span className="text-xs font-mono text-[var(--parlo-ink-muted)]">
            {language.name} · CEFR {level} · {coords.sector}
          </span>
        </div>

        <div className="flex items-center gap-3 text-xs font-mono text-[var(--parlo-ink-muted)]">
          <span className="hidden sm:inline">Press M to mute · H for hints</span>
          <motion.button
            type="button"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.97 }}
            onClick={onEndSession}
            className="min-h-[38px] inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-sans font-medium text-[var(--parlo-on-solid)] bg-[var(--parlo-ink)] hover:bg-[var(--parlo-primary)] rounded-lg transition-colors cursor-pointer"
          >
            <PhoneOff className="w-3.5 h-3.5" aria-hidden="true" />
            End Session
          </motion.button>
        </div>
      </motion.section>
    );
  }

  return (
    <section
      aria-label="Parlo Voice Studio introduction"
      className="relative mb-6 pb-6 border-b border-[var(--parlo-border)] space-y-6"
    >
      {/* Main Split Composition: Editorial Identity (Left) + Living 2.5D Depth Portal (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
        {/* Left: Coordinate Eyebrow, Optical Serif Display, Proverb & Direct Entry Actions */}
        <div className="lg:col-span-6 space-y-4">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: DUR_UI, ease: EASE_EDITORIAL }}
            className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--parlo-ink-muted)]"
          >
            <LanguageFlagBadge code={language.code} size="xs" />
            <span className="text-[var(--parlo-primary)] font-semibold">
              {culture.atelierName}
            </span>
            <span aria-hidden="true">·</span>
            <span>{coords.sector}</span>
            <span aria-hidden="true" className="hidden sm:inline">
              ·
            </span>
            <span className="hidden sm:inline tabular-nums">
              {coords.lat} {coords.lon}
            </span>
          </motion.div>

          {/* Clean Optical Serif Headline — strictly reflects the active language */}
          <h1 className="font-serif-editorial text-[36px] sm:text-[46px] lg:text-[54px] font-normal tracking-[-0.03em] text-[var(--parlo-ink)] leading-[1.04] [text-wrap:balance]">
            <EditorialTextReveal text="Speak naturally in" delay={0.03} />{" "}
            <span className="inline-block overflow-hidden align-bottom pb-[0.06em] -mb-[0.06em]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={language.code}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: "0.42em" }
                  }
                  animate={{ opacity: 1, y: "0em" }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: "-0.42em" }
                  }
                  transition={{ duration: DUR_UI, ease: EASE_EDITORIAL }}
                  className="inline-block italic font-medium text-[var(--parlo-primary)]"
                >
                  {language.name}.
                </motion.span>
              </AnimatePresence>
            </span>
            <span className="block mt-2 font-sans not-italic text-sm sm:text-base font-normal text-[var(--parlo-ink-secondary)] tracking-[-0.01em] leading-relaxed max-w-lg">
              Step into a real place, speak aloud with a native partner, and receive quiet phrasing guidance without breaking rhythm.
            </span>
          </h1>

          {/* Authentic Cultural Proverb Pull-Quote */}
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={`proverb-${language.code}`}
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
              transition={{ duration: DUR_UI, ease: EASE_EDITORIAL }}
              className="max-w-lg pl-3.5 border-l-2 border-[var(--parlo-primary)]/60 py-1 flex items-center justify-between gap-3"
            >
              <div className="min-w-0">
                <p
                  className="text-base sm:text-[17px] text-[var(--parlo-ink)] leading-snug truncate"
                  style={{ fontFamily: culture.displayFontFamily }}
                >
                  “{culture.culturalProverb}”
                </p>
                <p className="mt-0.5 text-xs text-[var(--parlo-ink-muted)] truncate">
                  {culture.culturalProverbMeaning} · {culture.greeting}
                </p>
              </div>
              <motion.button
                type="button"
                whileTap={
                  prefersReducedMotion
                    ? undefined
                    : { y: 1.5, transition: { duration: DUR_PRESS } }
                }
                onClick={() =>
                  speakWithBrowserTts(
                    culture.culturalProverb,
                    language.speechLocale
                  )
                }
                title={`Hear ${language.name} proverb`}
                className="parlo-keycap-surface min-h-[34px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--parlo-border)] bg-[var(--parlo-surface-solid)] hover:border-[var(--parlo-primary)] text-xs font-medium text-[var(--parlo-ink-secondary)] hover:text-[var(--parlo-primary)] shrink-0 cursor-pointer"
              >
                <Volume2
                  className="w-3.5 h-3.5 text-[var(--parlo-primary)]"
                  aria-hidden="true"
                />
                <span>Hear</span>
              </motion.button>
            </motion.div>
          </AnimatePresence>

          {/* Direct Entry Actions — 1 click into Voice or 3D Spatial Room */}
          <div className="pt-1 flex flex-wrap items-center gap-2.5">
            {onStartSession && (
              <GlowCtaButton
                onClick={onStartSession}
                leadingIcon={<IconStudioMic className="w-4 h-4" />}
              >
                Start Speaking
              </GlowCtaButton>
            )}

            <button
              type="button"
              onClick={() =>
                runViewTransition(onOpenSpatial, {
                  reducedMotion: Boolean(prefersReducedMotion),
                  type: "portal",
                })
              }
              className="parlo-keycap-surface group min-h-[42px] inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[var(--parlo-ink)] bg-[var(--parlo-surface-solid)] border border-[var(--parlo-border)] hover:border-[var(--parlo-primary)] rounded-xl cursor-pointer whitespace-nowrap"
            >
              <IconSpatialPortal className="w-4 h-4 text-[var(--parlo-primary)]" />
              <span>3D Room</span>
            </button>

            <button
              type="button"
              onClick={onOpenScenarios}
              className="group min-h-[42px] inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[var(--parlo-ink-secondary)] hover:text-[var(--parlo-ink)] rounded-xl transition-colors duration-200 cursor-pointer whitespace-nowrap"
            >
              <IconAtlasCompass className="w-4 h-4 text-[var(--parlo-primary)]" />
              <span>All Scenes</span>
            </button>
          </div>
        </div>

        {/* Right: WebGL 2.5D Depth-Map Cinema Portal + Staggered Atelier Plate */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: DUR_EDITORIAL, delay: STAGGER_TRACK.portal, ease: EASE_EDITORIAL }}
          className="lg:col-span-6"
        >
          <div
            style={{ viewTransitionName: "parlo-portal" }}
            className="group relative aspect-[4/3] w-full rounded-xl overflow-hidden border border-[var(--parlo-border)] parlo-editorial-frame bg-[#0b0a09]"
          >
            <DepthPortalCanvas
              imageUrl={scenario.imageUrl}
              depthMapUrl={scenario.depthMapUrl}
              alt={`${scenario.title} in ${scenario.city}`}
              title={scenario.title}
              fallbackGradient={scenario.fallbackGradient}
              className="w-full h-full"
              scrim
            />

            {/* Top bar: minimal scene plate + interactive Atelier Greeting Audio Plate (Babbel+Preply hybrid) */}
            <div className="absolute top-3.5 left-3.5 right-3.5 flex items-start justify-between gap-2">
              <span className="pointer-events-none inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-[#0b0a09]/76 backdrop-blur-md border border-white/14 font-mono text-[10px] uppercase tracking-[0.14em] text-[#f3efe7]/95">
                <span
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ backgroundColor: "var(--parlo-primary)" }}
                />
                {scenario.city} · CEFR {level}
              </span>

              <AnimatePresence mode="wait" initial={false}>
                <motion.button
                  key={`plate-${language.code}`}
                  type="button"
                  initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 4 }}
                  transition={{
                    duration: DUR_CHOREO,
                    delay: prefersReducedMotion ? 0 : STAGGER_TRACK.plate,
                    ease: EASE_EDITORIAL,
                  }}
                  onClick={() =>
                    speakWithBrowserTts(culture.greeting, language.speechLocale)
                  }
                  title={`Play authentic ${language.name} greeting`}
                  className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-[#faf7f1]/94 hover:bg-[#ffffff] text-[#141210] border border-black/10 shadow-sm cursor-pointer transition-transform duration-150 active:translate-y-0.5 max-w-[230px]"
                >
                  <Volume2
                    className="w-3 h-3 shrink-0"
                    style={{ color: culture.primaryHex }}
                    aria-hidden="true"
                  />
                  <span
                    className="text-[11px] font-semibold truncate"
                    style={{ fontFamily: culture.displayFontFamily }}
                  >
                    “{culture.greeting}”
                  </span>
                  <span
                    aria-hidden="true"
                    className="hidden sm:inline-flex items-end gap-[2px] h-2.5 shrink-0 pl-1"
                  >
                    {culture.prosodyContour.slice(0, 4).map((val, idx) => (
                      <span
                        key={idx}
                        className="w-[2px] rounded-full"
                        style={{
                          height: `${Math.max(32, Math.round(val * 100))}%`,
                          backgroundColor: culture.accentHex,
                        }}
                      />
                    ))}
                  </span>
                </motion.button>
              </AnimatePresence>
            </div>

            {/* Bottom portal destination caption + 3D entry trigger */}
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={`caption-${scenario.id}`}
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                transition={{
                  duration: DUR_CHOREO,
                  delay: prefersReducedMotion ? 0 : STAGGER_TRACK.copy,
                  ease: EASE_EDITORIAL,
                }}
                className="absolute inset-x-0 bottom-0 p-4 sm:p-5 flex items-end justify-between gap-3"
              >
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#f3efe7]/80">
                    Partner: {scenario.partnerName} · {scenario.partnerRole}
                  </p>
                  <p className="mt-0.5 font-serif-editorial text-lg sm:text-xl font-medium text-[#f3efe7] leading-tight line-clamp-2 sm:truncate">
                    {scenario.title}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    runViewTransition(onOpenSpatial, {
                      reducedMotion: Boolean(prefersReducedMotion),
                      type: "portal",
                    })
                  }
                  className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#f3efe7]/94 hover:bg-[#ffffff] text-[#0b0a09] text-xs font-semibold transition-all duration-150 cursor-pointer shadow-sm active:translate-y-0.5"
                >
                  <span>Enter 3D</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </button>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>

      {/* Language Meridian Scrubber — Calibrated Tactile Selector */}
      <div
        className="rounded-xl border border-[var(--parlo-border)] bg-[var(--parlo-surface-solid)] p-2 sm:p-2.5 parlo-editorial-frame"
        role="radiogroup"
        aria-label="Choose practice language"
      >
        <div className="flex items-center justify-between gap-3 px-2 pb-2 mb-2 border-b border-[var(--parlo-border)]/70">
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--parlo-ink-muted)]">
            Language Meridian · 08 Ateliers
          </span>
          <span className="font-mono text-[10px] text-[var(--parlo-ink-muted)] hidden sm:inline">
            Select to shift portal, palette &amp; cultural cadence
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-1.5">
          {LANGUAGES.map((lang) => {
            const selected = lang.code === language.code;
            const langCulture = getCultureByLanguage(lang.code);
            return (
              <motion.button
                key={lang.code}
                type="button"
                role="radio"
                aria-checked={selected}
                whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                whileTap={
                  prefersReducedMotion
                    ? undefined
                    : { y: 1.5, scale: 0.98, transition: { duration: DUR_PRESS } }
                }
                transition={SPRING_TACTILE}
                onClick={() => handleLanguagePick(lang.code)}
                className={`group relative flex flex-col justify-between gap-1.5 px-3 py-2 rounded-lg border text-left transition-colors duration-200 cursor-pointer ${
                  selected
                    ? "border-[var(--parlo-primary)]/75 text-[var(--parlo-ink)]"
                    : "border-[var(--parlo-border)]/65 bg-[var(--parlo-surface)] hover:border-[var(--parlo-primary)]/45 text-[var(--parlo-ink-secondary)] hover:text-[var(--parlo-ink)]"
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId="parlo-meridian-active"
                    transition={SPRING_TACTILE}
                    className="parlo-keycap-thumb absolute inset-0 rounded-lg bg-[var(--parlo-primary-soft)] border border-[var(--parlo-primary)]/50"
                  />
                )}

                <div className="relative z-10 flex items-center justify-between gap-2 w-full">
                  <LanguageFlagBadge code={lang.code} size="xs" />
                  <span
                    className={`font-mono text-[10px] uppercase tabular-nums ${
                      selected
                        ? "text-[var(--parlo-primary)] font-semibold"
                        : "text-[var(--parlo-ink-muted)]"
                    }`}
                  >
                    {lang.code}
                  </span>
                </div>

                <div className="relative z-10 min-w-0">
                  <p className="text-xs font-semibold truncate">
                    {lang.nativeName}
                  </p>
                  <p className="text-[10px] text-[var(--parlo-ink-muted)] truncate">
                    {langCulture.atelierName}
                  </p>
                </div>

                {/* Calibrated tick-mark prosody signature */}
                <div
                  aria-hidden="true"
                  className="relative z-10 flex items-end gap-[2px] h-2 pt-0.5"
                >
                  {langCulture.prosodyContour.slice(0, 7).map((val, idx) => (
                    <span
                      key={idx}
                      className="flex-1 rounded-full transition-colors"
                      style={{
                        height: `${Math.max(25, Math.round(val * 100))}%`,
                        backgroundColor: selected
                          ? "var(--parlo-primary)"
                          : "var(--parlo-border)",
                      }}
                    />
                  ))}
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default StudioLandingHero;
