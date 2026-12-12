import { getCultureByLanguage } from "../lib/cultures";
import { AppView } from "../types";
import { CulturalMotifArt } from "./CulturalMotifArt";

export interface AtmosphericBackdropProps {
  /** Active language code calibrates subtle cultural wash & motif linework */
  languageCode: string;
  /** Active view gently shifts ambient meridian focal coordinate */
  activeView?: AppView;
  /** Nocturne Salon (dark) vs Archival Paper (light) */
  isDark?: boolean;
}

const VIEW_WASH_POSITION: Record<Exclude<AppView, "spatial">, string> = {
  studio: "76% 14%",
  scenarios: "84% 12%",
  phrasebook: "18% 16%",
  review: "82% 20%",
  pricing: "50% 8%",
};

/**
 * AtmosphericBackdrop — Atelier Cartographie
 *
 * Whisper-quiet editorial atmosphere with zero idle GPU burn:
 * 1. Soft, wide cultural pigment radial wash (6–9% opacity, no neon glow blobs)
 * 2. Crisp 64px cartographic hairline grid masked toward the focal header
 * 3. Architectural meridian rule & corner CulturalMotifArt linework
 * 4. Fine cotton-paper / film fractal grain overlay
 */
export function AtmosphericBackdrop({
  languageCode,
  activeView = "studio",
  isDark = true,
}: AtmosphericBackdropProps) {
  const viewKey = activeView === "spatial" ? "studio" : activeView;
  const washPos = VIEW_WASH_POSITION[viewKey];
  const culture = getCultureByLanguage(languageCode);
  const washHex = isDark ? culture.darkPrimaryHex : culture.primaryHex;
  const accentHex = isDark ? culture.darkAccentHex : culture.accentHex;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit] z-0"
    >
      {/* 1. Wide atmospheric pigment wash (soft, non-neon) */}
      <div
        className="absolute inset-0 transition-[background] duration-700 ease-out"
        style={{
          background: isDark
            ? `radial-gradient(ellipse 68% 48% at ${washPos}, color-mix(in srgb, ${washHex} 11%, transparent) 0%, transparent 72%), radial-gradient(ellipse 52% 42% at 14% 88%, color-mix(in srgb, ${accentHex} 7%, transparent) 0%, transparent 74%)`
            : `radial-gradient(ellipse 68% 48% at ${washPos}, color-mix(in srgb, ${washHex} 8%, transparent) 0%, transparent 72%), radial-gradient(ellipse 52% 42% at 14% 88%, color-mix(in srgb, ${accentHex} 5%, transparent) 0%, transparent 74%)`,
        }}
      />

      {/* 2. Cartographic 64px hairline drafting grid */}
      <div
        className="absolute inset-0 parlo-hairline-grid"
        style={{
          maskImage:
            "radial-gradient(ellipse 90% 72% at 50% 18%, black 18%, transparent 88%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 90% 72% at 50% 18%, black 18%, transparent 88%)",
        }}
      />

      {/* 3. Subtle architectural cultural linework seal in outer right margin */}
      <div className="hidden xl:block absolute -top-6 right-10 w-56 h-56 opacity-[0.16]">
        <CulturalMotifArt
          languageCode={languageCode}
          variant="ambient"
          className="w-full h-full"
        />
      </div>

      {/* 4. Tactile paper / film grain */}
      <div className="absolute inset-0 parlo-noise-overlay" />
    </div>
  );
}

export default AtmosphericBackdrop;
