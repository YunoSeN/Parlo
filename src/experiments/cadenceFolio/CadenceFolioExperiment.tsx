import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { LANGUAGES, getLanguageByCode } from "../../data/catalog";
import { getCultureByLanguage } from "../../lib/cultures";
import { getCultureCoordinates } from "../../lib/motion";
import { LanguageFlagBadge } from "../../components/LanguageFlagBadge";
import {
  IconMoonNocturne,
  IconSoundscapeWave,
  IconStudioMic,
  IconSunPaper,
} from "../../components/ParloIcons";
import {
  CADENCE_PHRASES,
  computeAlignmentScore,
  generateDemoImprint,
  getCadencePhrasesForLanguage,
  type CadencePhrase,
  type VocalImprintSample,
} from "./cadenceData";
import { ProsodyStamp } from "./ProsodyStamp";
import {
  playCadenceMelody,
  playSyllableTone,
  speakPhraseWithSweep,
  startMicImprintSession,
  type LiveMicCaptureHandle,
} from "./prosodyAudio";

export interface CadenceFolioExperimentProps {
  initialLanguageCode: string;
  onSelectLanguage: (code: string) => void;
  onClose: () => void;
}

const SPEECH_LOCALE_BY_CODE: Record<string, string> = {
  es: "es-ES",
  fr: "fr-FR",
  ja: "ja-JP",
  de: "de-DE",
  it: "it-IT",
  zh: "zh-CN",
  ko: "ko-KR",
  pt: "pt-PT",
};

function buildSmoothContourPath(points: { x: number; y: number }[]): string {
  if (points.length === 0) return "";
  if (points.length === 1) return `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
  let d = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i];
    const p1 = points[i + 1];
    const midX = ((p0.x + p1.x) / 2).toFixed(1);
    d += ` C ${midX} ${p0.y.toFixed(1)}, ${midX} ${p1.y.toFixed(1)}, ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`;
  }
  return d;
}

export const CadenceFolioExperiment: React.FC<CadenceFolioExperimentProps> = ({
  initialLanguageCode,
  onSelectLanguage,
  onClose,
}) => {
  const [languageCode, setLanguageCode] = useState<string>(initialLanguageCode || "es");
  const [phraseIndex, setPhraseIndex] = useState<number>(0);
  const [paperMode, setPaperMode] = useState<"paper" | "nocturne">("paper");
  const [activeSyllableIdx, setActiveSyllableIdx] = useState<number | null>(0);
  const [playbackMode, setPlaybackMode] = useState<"idle" | "melody" | "voice" | "mic">("idle");
  const [micError, setMicError] = useState<string | null>(null);
  const [liveMicPitches, setLiveMicPitches] = useState<number[]>([]);
  const [imprints, setImprints] = useState<VocalImprintSample[]>([]);
  const [selectedImprintId, setSelectedImprintId] = useState<string | null>(null);
  const [attemptCountByPhrase, setAttemptCountByPhrase] = useState<Record<string, number>>({});

  const cleanupRef = useRef<(() => void) | null>(null);
  const micHandleRef = useRef<LiveMicCaptureHandle | null>(null);
  const staffScrollRef = useRef<HTMLDivElement | null>(null);
  const langBtnRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [staffViewportWidth, setStaffViewportWidth] = useState<number>(740);

  useEffect(() => {
    const el = staffScrollRef.current;
    if (!el) return;
    const measure = () => {
      if (el.clientWidth > 0) {
        setStaffViewportWidth(el.clientWidth);
      }
    };
    measure();
    if (typeof ResizeObserver !== "undefined") {
      const ro = new ResizeObserver(() => measure());
      ro.observe(el);
      return () => ro.disconnect();
    }
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  useEffect(() => {
    const btn = langBtnRefs.current[languageCode];
    btn?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  }, [languageCode]);

  useEffect(() => {
    if (initialLanguageCode && initialLanguageCode !== languageCode) {
      setLanguageCode(initialLanguageCode);
      setPhraseIndex(0);
    }
  }, [initialLanguageCode]);

  const stopActivePlayback = useCallback(() => {
    cleanupRef.current?.();
    cleanupRef.current = null;
    micHandleRef.current?.stop();
    micHandleRef.current = null;
    setPlaybackMode("idle");
  }, []);

  useEffect(() => {
    return () => {
      cleanupRef.current?.();
      micHandleRef.current?.stop();
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        stopActivePlayback();
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose, stopActivePlayback]);

  const language = useMemo(() => getLanguageByCode(languageCode), [languageCode]);
  const culture = useMemo(() => getCultureByLanguage(languageCode), [languageCode]);
  const coords = useMemo(() => getCultureCoordinates(languageCode), [languageCode]);
  const phrasesForLang = useMemo(
    () => getCadencePhrasesForLanguage(languageCode),
    [languageCode]
  );
  const phrase: CadencePhrase = phrasesForLang[phraseIndex] || phrasesForLang[0];

  useEffect(() => {
    setActiveSyllableIdx(0);
    setLiveMicPitches([]);
    setMicError(null);
  }, [phrase.id]);

  const isDark = paperMode === "nocturne";
  const primaryHex = isDark ? culture.darkPrimaryHex : culture.primaryHex;
  const accentHex = isDark ? culture.darkAccentHex : culture.accentHex;

  // Palette strictly derived from archival broadsheet materiality
  const surfaceBg = isDark ? "#0F0E0C" : "#F5F0E6";
  const surfaceElevated = isDark ? "#171512" : "#FAF6EE";
  const inkPrimary = isDark ? "#F2EDE3" : "#181613";
  const inkMuted = isDark ? "rgba(242,237,227,0.68)" : "rgba(24,22,19,0.66)";
  const hairline = isDark ? "rgba(242,237,227,0.14)" : "rgba(24,22,19,0.14)";
  const hairlineStrong = isDark ? "rgba(242,237,227,0.28)" : "rgba(24,22,19,0.28)";

  const phraseImprints = useMemo(
    () => imprints.filter((item) => item.phraseId === phrase.id),
    [imprints, phrase.id]
  );

  const activeImprint = useMemo(() => {
    if (selectedImprintId) {
      const found = phraseImprints.find((item) => item.id === selectedImprintId);
      if (found) return found;
    }
    return phraseImprints[0] || null;
  }, [phraseImprints, selectedImprintId]);

  const handleLanguageChange = (code: string) => {
    stopActivePlayback();
    setLanguageCode(code);
    setPhraseIndex(0);
    setSelectedImprintId(null);
    onSelectLanguage(code);
  };

  const handlePhraseSwitch = (idx: number) => {
    stopActivePlayback();
    setPhraseIndex(idx);
    setSelectedImprintId(null);
  };

  const handleHearMelody = () => {
    if (playbackMode === "melody") {
      stopActivePlayback();
      return;
    }
    stopActivePlayback();
    setMicError(null);
    setPlaybackMode("melody");
    cleanupRef.current = playCadenceMelody(
      phrase,
      (idx) => setActiveSyllableIdx(idx),
      () => {
        cleanupRef.current = null;
        setPlaybackMode("idle");
      }
    );
  };

  const handleHearVoice = () => {
    if (playbackMode === "voice") {
      stopActivePlayback();
      return;
    }
    stopActivePlayback();
    setMicError(null);
    setPlaybackMode("voice");
    const locale = SPEECH_LOCALE_BY_CODE[phrase.languageCode] || "en-US";
    cleanupRef.current = speakPhraseWithSweep(
      phrase,
      locale,
      (idx) => setActiveSyllableIdx(idx),
      () => {
        cleanupRef.current = null;
        setPlaybackMode("idle");
      }
    );
  };

  const handleDemoImprint = () => {
    stopActivePlayback();
    setMicError(null);
    const attempt = attemptCountByPhrase[phrase.id] || 0;
    const sample = generateDemoImprint(phrase, attempt);
    setAttemptCountByPhrase((prev) => ({ ...prev, [phrase.id]: attempt + 1 }));
    setImprints((prev) => [sample, ...prev].slice(0, 12));
    setSelectedImprintId(sample.id);
    // Briefly sweep across phrase with melody so the learner hears & sees what was stamped
    setPlaybackMode("melody");
    cleanupRef.current = playCadenceMelody(
      phrase,
      (idx) => setActiveSyllableIdx(idx),
      () => {
        cleanupRef.current = null;
        setPlaybackMode("idle");
      }
    );
  };

  const handleSpeakImprint = async () => {
    if (playbackMode === "mic") {
      stopActivePlayback();
      return;
    }
    stopActivePlayback();
    setMicError(null);
    setLiveMicPitches(new Array(phrase.syllables.length).fill(0.5));
    setPlaybackMode("mic");

    const handle = await startMicImprintSession(
      phrase,
      (idx, pitch) => {
        setActiveSyllableIdx(idx);
        setLiveMicPitches((prev) => {
          const next = [...prev];
          next[idx] = pitch;
          return next;
        });
      },
      (pitches, stresses) => {
        micHandleRef.current = null;
        setPlaybackMode("idle");
        const metrics = computeAlignmentScore(phrase, pitches, stresses);
        const sample: VocalImprintSample = {
          id: `imprint-${phrase.id}-${Date.now()}`,
          phraseId: phrase.id,
          languageCode: phrase.languageCode,
          timestamp: Date.now(),
          source: "microphone",
          learnerPitches: pitches,
          learnerStresses: stresses,
          ...metrics,
        };
        setImprints((prev) => [sample, ...prev].slice(0, 12));
        setSelectedImprintId(sample.id);
        setLiveMicPitches([]);
      },
      (message) => {
        micHandleRef.current = null;
        setPlaybackMode("idle");
        setLiveMicPitches([]);
        setMicError(message);
      }
    );
    micHandleRef.current = handle;
  };

  const handleSelectSyllable = (idx: number) => {
    setActiveSyllableIdx(idx);
    const syl = phrase.syllables[idx];
    if (syl) {
      playSyllableTone(syl);
    }
  };

  const handleStaffKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      const next = Math.min(phrase.syllables.length - 1, idx + 1);
      handleSelectSyllable(next);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      const prev = Math.max(0, idx - 1);
      handleSelectSyllable(prev);
    }
  };

  // Staff SVG geometry aligned 1:1 with syllable column centers (fits desktop edge-to-edge without clipping)
  const isWideStaff = staffViewportWidth >= 640;
  const minCol = isWideStaff ? 54 : 78;
  const sidePad = isWideStaff ? 8 : 14;
  const availableInner = Math.max(0, staffViewportWidth - sidePad * 2);
  const colWidth =
    availableInner > 0
      ? Math.max(minCol, Math.floor(availableInner / Math.max(1, phrase.syllables.length)))
      : 68;
  const staffWidth = sidePad * 2 + phrase.syllables.length * colWidth;
  const isStaffScrollable = staffWidth > staffViewportWidth + 4;
  const staffHeight = 148;
  const pitchTop = 22;
  const pitchBottom = 124;

  const nativeCoords = useMemo(() => {
    return phrase.syllables.map((syl, i) => ({
      x: sidePad + i * colWidth + colWidth / 2,
      y: pitchBottom - syl.pitch * (pitchBottom - pitchTop),
      syl,
    }));
  }, [colWidth, phrase.syllables, sidePad]);

  const learnerCoords = useMemo(() => {
    const sourcePitches =
      playbackMode === "mic" && liveMicPitches.length > 0
        ? liveMicPitches
        : activeImprint?.learnerPitches;

    if (!sourcePitches || sourcePitches.length === 0) return [];
    return phrase.syllables.map((syl, i) => {
      const p = sourcePitches[i] ?? syl.pitch;
      return {
        x: sidePad + i * colWidth + colWidth / 2,
        y: pitchBottom - p * (pitchBottom - pitchTop),
      };
    });
  }, [activeImprint, colWidth, liveMicPitches, phrase.syllables, playbackMode, sidePad]);

  const nativePath = useMemo(() => buildSmoothContourPath(nativeCoords), [nativeCoords]);
  const learnerPath = useMemo(() => buildSmoothContourPath(learnerCoords), [learnerCoords]);

  const inspectedSyllable =
    activeSyllableIdx !== null && phrase.syllables[activeSyllableIdx]
      ? phrase.syllables[activeSyllableIdx]
      : phrase.syllables[0];

  return (
    <div
      className="min-h-screen w-full relative transition-colors duration-300"
      style={{ backgroundColor: surfaceBg, color: inkPrimary }}
    >
      {/* Cotton-rag archival grain overlay (static SVG filter, zero animated GPU noise) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 opacity-[0.035]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative z-10 max-w-[1320px] mx-auto px-4 sm:px-8 pt-5 pb-16">
        {/* ─── MASTHEAD ─────────────────────────────────────────────────────── */}
        <header
          className="pb-4 mb-5 border-b flex flex-wrap items-center justify-between gap-4"
          style={{ borderColor: hairlineStrong }}
        >
          <div className="flex flex-wrap items-baseline gap-x-5 gap-y-1">
            <div className="flex items-center gap-2.5">
              <span
                className="inline-block w-2.5 h-2.5 rounded-full"
                style={{ backgroundColor: primaryHex }}
              />
              <span
                className="text-[11px] uppercase tracking-[0.22em] font-semibold"
                style={{ fontFamily: "ui-monospace, SFMono-Regular, monospace" }}
              >
                Parlo Creative Lab · Specimen N° 01
              </span>
            </div>
            <h1
              className="text-xl sm:text-2xl font-bold tracking-tight"
              style={{ fontFamily: "var(--font-serif, Georgia, serif)" }}
            >
              Cadence Folio
            </h1>
            <span
              className="hidden md:inline text-[11px] uppercase tracking-[0.16em]"
              style={{
                color: inkMuted,
                fontFamily: "ui-monospace, SFMono-Regular, monospace",
              }}
            >
              {coords.lat} · {coords.lon} · Prosody As Printed Sculpture
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setPaperMode((m) => (m === "paper" ? "nocturne" : "paper"))}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border transition-colors cursor-pointer"
              style={{
                borderColor: hairlineStrong,
                backgroundColor: surfaceElevated,
                color: inkPrimary,
              }}
              aria-label={`Switch to ${isDark ? "Archival Paper" : "Nocturne Ink"} contrast`}
            >
              {isDark ? (
                <IconSunPaper className="w-3.5 h-3.5" />
              ) : (
                <IconMoonNocturne className="w-3.5 h-3.5" />
              )}
              <span>{isDark ? "Archival Paper" : "Nocturne Ink"}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                stopActivePlayback();
                onClose();
              }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-semibold border transition-colors cursor-pointer"
              style={{
                borderColor: inkPrimary,
                backgroundColor: inkPrimary,
                color: surfaceBg,
              }}
            >
              <span>Return to Studio</span>
              <span
                className="hidden sm:inline opacity-70 text-[10px]"
                style={{ fontFamily: "ui-monospace, SFMono-Regular, monospace" }}
              >
                ESC
              </span>
            </button>
          </div>
        </header>

        {/* ─── 8-LANGUAGE TYPOGRAPHIC SPECIMEN INDEX ────────────────────────── */}
        <nav
          aria-label="Language specimen index"
          className="mb-7 pb-3 border-b flex lg:grid lg:grid-cols-8 items-stretch gap-2 overflow-x-auto lg:overflow-visible"
          style={{ borderColor: hairline }}
        >
          {LANGUAGES.map((lang) => {
            const selected = lang.code === languageCode;
            const c = getCultureByLanguage(lang.code);
            const activeColor = isDark ? c.darkPrimaryHex : c.primaryHex;
            return (
              <button
                key={lang.code}
                ref={(el) => {
                  langBtnRefs.current[lang.code] = el;
                }}
                type="button"
                onClick={() => handleLanguageChange(lang.code)}
                className="shrink-0 min-w-[144px] lg:min-w-0 text-left px-2.5 py-2 border transition-all cursor-pointer relative"
                style={{
                  borderColor: selected ? activeColor : hairline,
                  backgroundColor: selected ? surfaceElevated : "transparent",
                }}
              >
                {selected && (
                  <span
                    className="absolute left-0 right-0 top-0 h-[2.5px]"
                    style={{ backgroundColor: activeColor }}
                  />
                )}
                <div className="flex items-center justify-between gap-2 mb-0.5">
                  <div className="flex items-center gap-1.5">
                    <LanguageFlagBadge code={lang.code} size="xs" />
                    <span className="text-xs font-semibold">{lang.name}</span>
                  </div>
                  <span
                    className="text-[10px] uppercase"
                    style={{
                      color: inkMuted,
                      fontFamily: "ui-monospace, SFMono-Regular, monospace",
                    }}
                  >
                    {lang.code}
                  </span>
                </div>
                <p
                  className="text-[11px] truncate"
                  style={{
                    color: selected ? activeColor : inkMuted,
                    fontFamily: c.displayFontFamily,
                  }}
                >
                  {lang.nativeName} · {c.atelierName}
                </p>
              </button>
            );
          })}
        </nav>

        {/* ─── BROADSHEET MAIN GRID ─────────────────────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* LEFT / MAIN COLUMN: PHRASE FOLIO + CONDUCTOR SCORE */}
          <main className="lg:col-span-8 flex flex-col gap-6 min-w-0">
            {/* Editorial Head & Phrase Selector */}
            <section
              className="p-5 sm:p-7 border"
              style={{ borderColor: hairlineStrong, backgroundColor: surfaceElevated }}
            >
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span
                    className="text-[11px] uppercase tracking-[0.16em] px-2 py-0.5 border font-semibold"
                    style={{
                      borderColor: primaryHex,
                      color: primaryHex,
                      fontFamily: "ui-monospace, SFMono-Regular, monospace",
                    }}
                  >
                    {phrase.folioNumber}
                  </span>
                  <span
                    className="text-[11px] uppercase tracking-[0.14em]"
                    style={{
                      color: inkMuted,
                      fontFamily: "ui-monospace, SFMono-Regular, monospace",
                    }}
                  >
                    {phrase.rhythmArchetype} · {phrase.situation}
                  </span>
                </div>

                {/* Phrase 01 / 02 toggle */}
                <div className="inline-flex border" style={{ borderColor: hairlineStrong }}>
                  {phrasesForLang.map((p, idx) => {
                    const active = idx === phraseIndex;
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => handlePhraseSwitch(idx)}
                        className="px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] cursor-pointer transition-colors"
                        style={{
                          fontFamily: "ui-monospace, SFMono-Regular, monospace",
                          backgroundColor: active ? primaryHex : "transparent",
                          color: active ? (isDark ? "#0F0E0C" : "#FAF6EE") : inkPrimary,
                        }}
                      >
                        Phrase 0{idx + 1}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Phrase Headline in Cultural Display Typography */}
              <h2
                className="text-2xl sm:text-4xl font-semibold leading-tight tracking-tight mb-2"
                style={{ fontFamily: culture.displayFontFamily }}
              >
                {phrase.fullText}
              </h2>
              {phrase.reading && (
                <p
                  className="text-sm sm:text-base mb-1.5"
                  style={{
                    color: primaryHex,
                    fontFamily: "ui-monospace, SFMono-Regular, monospace",
                  }}
                >
                  {phrase.reading}
                </p>
              )}
              <p className="text-sm sm:text-base italic" style={{ color: inkMuted }}>
                “{phrase.englishTranslation}”
              </p>

              {/* Acoustic Action Bar */}
              <div
                className="mt-5 pt-4 border-t flex flex-wrap items-center gap-2.5"
                style={{ borderColor: hairline }}
              >
                <button
                  type="button"
                  onClick={handleHearMelody}
                  className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold border cursor-pointer transition-colors"
                  style={{
                    borderColor: playbackMode === "melody" ? primaryHex : hairlineStrong,
                    backgroundColor: playbackMode === "melody" ? primaryHex : "transparent",
                    color:
                      playbackMode === "melody"
                        ? isDark
                          ? "#0F0E0C"
                          : "#FAF6EE"
                        : inkPrimary,
                  }}
                >
                  <IconSoundscapeWave className="w-3.5 h-3.5" />
                  <span>{playbackMode === "melody" ? "Stop Melody" : "Hear Melody"}</span>
                </button>

                <button
                  type="button"
                  onClick={handleHearVoice}
                  className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold border cursor-pointer transition-colors"
                  style={{
                    borderColor: playbackMode === "voice" ? primaryHex : hairlineStrong,
                    backgroundColor: playbackMode === "voice" ? primaryHex : "transparent",
                    color:
                      playbackMode === "voice"
                        ? isDark
                          ? "#0F0E0C"
                          : "#FAF6EE"
                        : inkPrimary,
                  }}
                >
                  <span>{playbackMode === "voice" ? "Stop Voice" : "Hear Voice"}</span>
                </button>

                <button
                  type="button"
                  onClick={handleSpeakImprint}
                  className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold border cursor-pointer transition-colors"
                  style={{
                    borderColor: playbackMode === "mic" ? accentHex : hairlineStrong,
                    backgroundColor: playbackMode === "mic" ? accentHex : "transparent",
                    color:
                      playbackMode === "mic"
                        ? isDark
                          ? "#0F0E0C"
                          : "#FAF6EE"
                        : inkPrimary,
                  }}
                >
                  <IconStudioMic className="w-3.5 h-3.5" />
                  <span>
                    {playbackMode === "mic" ? "Listening… Stop" : "Speak & Imprint"}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handleDemoImprint}
                  className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold border cursor-pointer transition-colors ml-auto"
                  style={{
                    borderColor: accentHex,
                    color: accentHex,
                  }}
                >
                  <span>Demo Vocal Imprint</span>
                </button>
              </div>

              {micError && (
                <div
                  role="alert"
                  className="mt-3 px-3 py-2 text-xs border"
                  style={{
                    borderColor: accentHex,
                    color: inkPrimary,
                    backgroundColor: isDark
                      ? "rgba(217,119,6,0.12)"
                      : "rgba(180,83,9,0.08)",
                  }}
                >
                  {micError} You can click <strong>Demo Vocal Imprint</strong> to test the alignment overlay immediately.
                </div>
              )}
            </section>

            {/* ─── THE LIVING SCORE: SVG PITCH/STRESS STAFF + KINETIC SYLLABLES ─── */}
            <section
              className="p-5 sm:p-6 border"
              style={{ borderColor: hairlineStrong, backgroundColor: surfaceElevated }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span
                  className="text-[11px] uppercase tracking-[0.18em] font-semibold"
                  style={{
                    color: inkMuted,
                    fontFamily: "ui-monospace, SFMono-Regular, monospace",
                  }}
                >
                  Prosodic Score · Click or Hover Syllables to Conduct Pitch
                </span>
                <span
                  className="text-[11px]"
                  style={{
                    color: inkMuted,
                    fontFamily: "ui-monospace, SFMono-Regular, monospace",
                  }}
                >
                  {phrase.syllables.length} syllables ·{" "}
                  {isStaffScrollable ? "Scroll horizontally →" : "Press ← / → or click"}
                </span>
              </div>

              {/* Pinned left HIGH/MID/LOW axis rail + aligned horizontally scrollable staff */}
              <div className="flex items-start gap-0">
                <div className="w-8 shrink-0 select-none" aria-hidden="true">
                  <svg width="32" height={staffHeight} viewBox={`0 0 32 ${staffHeight}`}>
                    {[0.85, 0.5, 0.2].map((lvl) => {
                      const y = pitchBottom - lvl * (pitchBottom - pitchTop);
                      return (
                        <g key={`axis-${lvl}`}>
                          <line x1={26} y1={y} x2={32} y2={y} stroke={hairlineStrong} strokeWidth={1} />
                          <text
                            x={22}
                            y={y + 3}
                            textAnchor="end"
                            fill={inkMuted}
                            fontSize={8}
                            style={{ fontFamily: "ui-monospace, SFMono-Regular, monospace" }}
                          >
                            {lvl === 0.85 ? "HIGH" : lvl === 0.5 ? "MID" : "LOW"}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>

                <div
                  ref={staffScrollRef}
                  className="flex-1 min-w-0 overflow-x-auto pb-2"
                  onMouseLeave={() => {
                    if (playbackMode === "idle") {
                      setActiveSyllableIdx(0);
                    }
                  }}
                >
                  <div style={{ width: `${staffWidth}px` }}>
                    {/* SVG Musical Pitch & Breath Staff */}
                    <svg
                      width={staffWidth}
                      height={staffHeight}
                      viewBox={`0 0 ${staffWidth} ${staffHeight}`}
                      className="block select-none"
                      aria-hidden="true"
                    >
                      {/* Register guide lines: Low (0.2), Mid (0.5), High (0.85) */}
                      {[0.85, 0.5, 0.2].map((lvl) => {
                        const y = pitchBottom - lvl * (pitchBottom - pitchTop);
                        return (
                          <line
                            key={`guide-${lvl}`}
                            x1={0}
                            y1={y}
                            x2={staffWidth}
                            y2={y}
                            stroke={hairline}
                            strokeDasharray={lvl === 0.5 ? "3 4" : undefined}
                            strokeWidth={1}
                          />
                        );
                      })}

                    {/* Breath-pause vertical bars & liaison arcs */}
                    {nativeCoords.map((pt, i) => {
                      const nextPt = nativeCoords[i + 1];
                      const pauseX = pt.x + colWidth / 2;
                      return (
                        <g key={`struct-${i}`}>
                          {pt.syl.pauseAfter && i < nativeCoords.length - 1 && (
                            <g>
                              <line
                                x1={pauseX}
                                y1={10}
                                x2={pauseX}
                                y2={staffHeight - 6}
                                stroke={inkMuted}
                                strokeWidth={1.1}
                                strokeDasharray="3 3"
                              />
                              <text
                                x={pauseX + 3}
                                y={16}
                                fill={inkMuted}
                                fontSize={7.5}
                                style={{ fontFamily: "ui-monospace, SFMono-Regular, monospace" }}
                              >
                                BREATH
                              </text>
                            </g>
                          )}
                          {pt.syl.liaisonNext && nextPt && (
                            <path
                              d={`M ${pt.x} ${staffHeight - 10} Q ${(pt.x + nextPt.x) / 2} ${staffHeight} ${nextPt.x} ${staffHeight - 10}`}
                              fill="none"
                              stroke={accentHex}
                              strokeWidth={1.5}
                              strokeLinecap="round"
                            />
                          )}
                        </g>
                      );
                    })}

                    {/* Active vernier sweep column */}
                    {activeSyllableIdx !== null && nativeCoords[activeSyllableIdx] && (
                      <line
                        x1={nativeCoords[activeSyllableIdx].x}
                        y1={8}
                        x2={nativeCoords[activeSyllableIdx].x}
                        y2={staffHeight - 4}
                        stroke={accentHex}
                        strokeWidth={1.2}
                        opacity={0.45}
                      />
                    )}

                    {/* Smooth native pitch path */}
                    <path
                      d={nativePath}
                      fill="none"
                      stroke={primaryHex}
                      strokeWidth={2.4}
                      strokeLinecap="round"
                    />

                    {/* Smooth learner pitch path */}
                    {learnerPath && (
                      <path
                        d={learnerPath}
                        fill="none"
                        stroke={accentHex}
                        strokeWidth={2.2}
                        strokeDasharray="5 3.5"
                        strokeLinecap="round"
                      />
                    )}

                    {/* Syllable pitch & stress nodes */}
                    {nativeCoords.map((pt, i) => {
                      const isActive = activeSyllableIdx === i;
                      const nodeR = 4 + pt.syl.stress * 5 + (isActive ? 2 : 0);
                      const lPt = learnerCoords[i];
                      return (
                        <g key={`node-${i}`}>
                          <line
                            x1={pt.x}
                            y1={pt.y}
                            x2={pt.x}
                            y2={pitchBottom + 10}
                            stroke={isActive ? accentHex : hairline}
                            strokeWidth={isActive ? 1.5 : 1}
                          />
                          <circle
                            cx={pt.x}
                            cy={pt.y}
                            r={nodeR}
                            fill={isActive ? accentHex : primaryHex}
                            stroke={surfaceElevated}
                            strokeWidth={1.8}
                          />
                          {lPt && (
                            <circle
                              cx={lPt.x}
                              cy={lPt.y}
                              r={3.5}
                              fill={surfaceElevated}
                              stroke={accentHex}
                              strokeWidth={2}
                            />
                          )}
                        </g>
                      );
                    })}
                  </svg>

                  {/* Kinetic Typographic Syllable Columns (1:1 aligned below staff nodes) */}
                  <div
                    className="flex items-stretch pt-2 border-t"
                    style={{
                      paddingLeft: `${sidePad}px`,
                      paddingRight: `${sidePad}px`,
                      borderColor: hairline,
                    }}
                  >
                    {phrase.syllables.map((syl, i) => {
                      const isActive = activeSyllableIdx === i;
                      const fontWeight = Math.round(400 + syl.stress * 450);
                      const verticalBiasPx = Math.round((0.5 - syl.pitch) * 8);
                      return (
                        <button
                          key={`syl-${i}`}
                          type="button"
                          onClick={() => handleSelectSyllable(i)}
                          onMouseEnter={() => {
                            if (playbackMode === "idle") {
                              setActiveSyllableIdx(i);
                            }
                          }}
                          onKeyDown={(e) => handleStaffKeyDown(e, i)}
                          style={{ width: `${colWidth}px` }}
                          className="shrink-0 px-1 py-2 text-center border-r last:border-r-0 transition-colors cursor-pointer focus:outline-none"
                          aria-pressed={isActive}
                        >
                          <div
                            className={`inline-block px-1 py-0.5 leading-tight transition-transform duration-150 ${
                              colWidth < 68 ? "text-[15px]" : "text-base sm:text-lg"
                            }`}
                            style={{
                              fontFamily: culture.displayFontFamily,
                              fontWeight,
                              color: isActive ? accentHex : inkPrimary,
                              transform: `translateY(${verticalBiasPx}px) scale(${isActive ? 1.03 : 1})`,
                            }}
                          >
                            {syl.text}
                          </div>
                          {syl.reading && (
                            <div
                              className="text-[10px] mt-1 truncate px-0.5"
                              style={{
                                color: isActive ? primaryHex : inkMuted,
                                fontFamily: "ui-monospace, SFMono-Regular, monospace",
                              }}
                            >
                              {syl.reading}
                            </div>
                          )}
                          {syl.toneLabel && (
                            <div
                              className="text-[9.5px] mt-0.5 px-0.5 font-medium"
                              style={{
                                color: primaryHex,
                                fontFamily: "ui-monospace, SFMono-Regular, monospace",
                              }}
                            >
                              {syl.toneLabel}
                            </div>
                          )}
                          <div
                            className="text-[10px] mt-0.5 truncate px-0.5"
                            style={{ color: inkMuted }}
                          >
                            {syl.gloss}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
                </div>
              </div>

              {/* Active Syllable Micro-Inspector */}
              <div
                className="mt-4 pt-3 border-t flex flex-wrap items-center justify-between gap-3 text-xs"
                style={{ borderColor: hairline }}
              >
                <div className="flex flex-wrap items-center gap-3">
                  <span
                    className="font-bold text-sm"
                    style={{
                      fontFamily: culture.displayFontFamily,
                      color: accentHex,
                    }}
                  >
                    {inspectedSyllable.text}
                  </span>
                  <span style={{ color: inkPrimary }}>
                    Gloss: <strong>{inspectedSyllable.gloss}</strong>
                  </span>
                  {inspectedSyllable.toneLabel && (
                    <span
                      className="px-1.5 py-0.5 border text-[10px]"
                      style={{
                        borderColor: primaryHex,
                        color: primaryHex,
                        fontFamily: "ui-monospace, SFMono-Regular, monospace",
                      }}
                    >
                      {inspectedSyllable.toneLabel}
                    </span>
                  )}
                </div>
                <div
                  className="flex flex-wrap items-center gap-4 text-[11px]"
                  style={{
                    color: inkMuted,
                    fontFamily: "ui-monospace, SFMono-Regular, monospace",
                  }}
                >
                  <span>PITCH {Math.round(inspectedSyllable.pitch * 100)}%</span>
                  <span>STRESS {Math.round(inspectedSyllable.stress * 100)}%</span>
                  <span>{inspectedSyllable.durationMs}ms</span>
                  {inspectedSyllable.pauseAfter && <span>· BREATH AFTER</span>}
                  {inspectedSyllable.liaisonNext && <span>· LIAISON GLIDE</span>}
                </div>
              </div>
            </section>

            {/* Cultural Cadence Margin Essay */}
            <section
              className="p-5 sm:p-6 border grid grid-cols-1 md:grid-cols-12 gap-4 items-start"
              style={{ borderColor: hairline, backgroundColor: surfaceElevated }}
            >
              <div className="md:col-span-4">
                <p
                  className="text-[11px] uppercase tracking-[0.18em] font-semibold mb-1"
                  style={{
                    color: primaryHex,
                    fontFamily: "ui-monospace, SFMono-Regular, monospace",
                  }}
                >
                  Cadence Note · {language?.name}
                </p>
                <h3
                  className="text-base font-bold leading-snug"
                  style={{ fontFamily: "var(--font-serif, Georgia, serif)" }}
                >
                  Why this line sounds native
                </h3>
              </div>
              <p className="md:col-span-8 text-sm leading-relaxed" style={{ color: inkMuted }}>
                {phrase.cadenceEssay}
              </p>
            </section>
          </main>

          {/* RIGHT COLUMN: DATA-HUMANIST PROSODY STAMP + ARCHIVE */}
          <aside className="lg:col-span-4 flex flex-col gap-6">
            <section
              className="p-5 sm:p-6 border"
              style={{ borderColor: hairlineStrong, backgroundColor: surfaceElevated }}
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <span
                  className="text-[11px] uppercase tracking-[0.18em] font-semibold"
                  style={{
                    color: inkMuted,
                    fontFamily: "ui-monospace, SFMono-Regular, monospace",
                  }}
                >
                  Acoustic Specimen Stamp
                </span>
                <span
                  className="text-[10px] uppercase tracking-[0.12em]"
                  style={{
                    color: primaryHex,
                    fontFamily: "ui-monospace, SFMono-Regular, monospace",
                  }}
                >
                  {activeImprint ? activeImprint.source : "Native Baseline"}
                </span>
              </div>

              <ProsodyStamp
                phrase={phrase}
                imprint={activeImprint}
                primaryHex={primaryHex}
                accentHex={accentHex}
                isDark={isDark}
                activeSyllableIdx={activeSyllableIdx}
                onSelectSyllable={handleSelectSyllable}
                showLegend={true}
              />

              {/* Alignment Metrics or Invitation */}
              {activeImprint ? (
                <div
                  className="mt-4 pt-3 border-t grid grid-cols-3 gap-2 text-center"
                  style={{ borderColor: hairline }}
                >
                  <div>
                    <div
                      className="text-lg font-bold"
                      style={{ fontFamily: "var(--font-serif, Georgia, serif)", color: accentHex }}
                    >
                      {activeImprint.alignmentScore}%
                    </div>
                    <div
                      className="text-[10px] uppercase tracking-[0.1em]"
                      style={{
                        color: inkMuted,
                        fontFamily: "ui-monospace, SFMono-Regular, monospace",
                      }}
                    >
                      Contour Fit
                    </div>
                  </div>
                  <div>
                    <div
                      className="text-lg font-bold"
                      style={{ fontFamily: "var(--font-serif, Georgia, serif)" }}
                    >
                      ±{Math.round(activeImprint.pitchMeanDiff * 100)}%
                    </div>
                    <div
                      className="text-[10px] uppercase tracking-[0.1em]"
                      style={{
                        color: inkMuted,
                        fontFamily: "ui-monospace, SFMono-Regular, monospace",
                      }}
                    >
                      Pitch Drift
                    </div>
                  </div>
                  <div>
                    <div
                      className="text-lg font-bold"
                      style={{ fontFamily: "var(--font-serif, Georgia, serif)" }}
                    >
                      {activeImprint.dynamicRangeRatio.toFixed(2)}×
                    </div>
                    <div
                      className="text-[10px] uppercase tracking-[0.1em]"
                      style={{
                        color: inkMuted,
                        fontFamily: "ui-monospace, SFMono-Regular, monospace",
                      }}
                    >
                      Stress Span
                    </div>
                  </div>
                </div>
              ) : (
                <p className="mt-4 pt-3 border-t text-xs leading-relaxed" style={{ borderColor: hairline, color: inkMuted }}>
                  No vocal imprint stamped on this phrase yet. Use{" "}
                  <strong style={{ color: inkPrimary }}>Speak &amp; Imprint</strong> with your microphone or click{" "}
                  <strong style={{ color: accentHex }}>Demo Vocal Imprint</strong> to plot your contour against the native ring.
                </p>
              )}
            </section>

            {/* Collected Specimen Archive */}
            <section
              className="p-5 border"
              style={{ borderColor: hairline, backgroundColor: surfaceElevated }}
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <span
                  className="text-[11px] uppercase tracking-[0.18em] font-semibold"
                  style={{
                    color: inkMuted,
                    fontFamily: "ui-monospace, SFMono-Regular, monospace",
                  }}
                >
                  Stamped Imprint Folio ({imprints.length})
                </span>
                {imprints.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      setImprints([]);
                      setSelectedImprintId(null);
                    }}
                    className="text-[10px] uppercase tracking-[0.12em] underline cursor-pointer"
                    style={{
                      color: inkMuted,
                      fontFamily: "ui-monospace, SFMono-Regular, monospace",
                    }}
                  >
                    Clear
                  </button>
                )}
              </div>

              {imprints.length === 0 ? (
                <p className="text-xs leading-relaxed" style={{ color: inkMuted }}>
                  Every rehearsal stamps a compact specimen seal here so you can compare cadence across languages and attempts.
                </p>
              ) : (
                <div className="grid grid-cols-2 gap-2.5">
                  {imprints.map((item) => {
                    const p = CADENCE_PHRASES.find((cp) => cp.id === item.phraseId);
                    if (!p) return null;
                    const c = getCultureByLanguage(p.languageCode);
                    const pColor = isDark ? c.darkPrimaryHex : c.primaryHex;
                    const aColor = isDark ? c.darkAccentHex : c.accentHex;
                    const isSelected = activeImprint?.id === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          if (p.languageCode !== languageCode) {
                            setLanguageCode(p.languageCode);
                            onSelectLanguage(p.languageCode);
                          }
                          const langPhrases = getCadencePhrasesForLanguage(p.languageCode);
                          const pIdx = langPhrases.findIndex((lp) => lp.id === p.id);
                          setPhraseIndex(pIdx >= 0 ? pIdx : 0);
                          setSelectedImprintId(item.id);
                        }}
                        className="p-2.5 border text-left flex flex-col items-center gap-1.5 cursor-pointer transition-colors"
                        style={{
                          borderColor: isSelected ? aColor : hairline,
                          backgroundColor: isSelected ? surfaceBg : "transparent",
                        }}
                      >
                        <ProsodyStamp
                          phrase={p}
                          imprint={item}
                          primaryHex={pColor}
                          accentHex={aColor}
                          isDark={isDark}
                          compact={true}
                          showLegend={false}
                        />
                        <div className="w-full text-center">
                          <div className="text-[11px] font-semibold truncate">{p.fullText}</div>
                          <div
                            className="text-[10px]"
                            style={{
                              color: inkMuted,
                              fontFamily: "ui-monospace, SFMono-Regular, monospace",
                            }}
                          >
                            {p.languageCode.toUpperCase()} · {item.alignmentScore}%
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </section>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default CadenceFolioExperiment;
