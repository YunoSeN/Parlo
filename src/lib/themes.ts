export type ThemeId = "obsidian-glass" | "soft-ceramic";

export interface ThemeSwatch {
  role: "Canvas" | "Ink" | "Primary" | "Accent";
  name: string;
  hex: string;
}

export interface ParloTheme {
  id: ThemeId;
  name: string;
  mode: "light" | "dark";
  tagline: string;
  swatches: [ThemeSwatch, ThemeSwatch, ThemeSwatch, ThemeSwatch];
  canvas: string;
  surface: string;
  ink: string;
  primary: string;
  accent: string;
}

/**
 * Atelier Cartographie Surface Architecture in two tactile finishes:
 * - Nocturne Salon (id: "obsidian-glass", dark): Warm architectural obsidian-walnut
 *   with bone-ivory ink, 1px hairline rules, and calibrated cultural pigment.
 * - Archival Paper (id: "soft-ceramic", light): Warm cotton-washi stock with
 *   charcoal ink, letterpress hairline framing, and rich mineral pigments.
 */
export const PARLO_THEMES: ParloTheme[] = [
  {
    id: "obsidian-glass",
    name: "Nocturne Salon",
    mode: "dark",
    tagline:
      "Warm architectural obsidian, bone-ivory type, and calibrated cultural pigment",
    canvas: "#0B0A09",
    surface: "#141210",
    ink: "#F3EFE7",
    primary: "#E5B54F",
    accent: "#E36446",
    swatches: [
      { role: "Canvas", name: "Nocturne Obsidian", hex: "#0B0A09" },
      { role: "Ink", name: "Bone Ivory", hex: "#F3EFE7" },
      { role: "Primary", name: "Culture Pigment", hex: "#E5B54F" },
      { role: "Accent", name: "Culture Seal", hex: "#E36446" },
    ],
  },
  {
    id: "soft-ceramic",
    name: "Archival Paper",
    mode: "light",
    tagline:
      "Warm cotton-washi paper stock, charcoal letterpress ink, and mineral accents",
    canvas: "#F4F0E8",
    surface: "#F9F6F0",
    ink: "#191715",
    primary: "#1B4965",
    accent: "#B83B28",
    swatches: [
      { role: "Canvas", name: "Cotton Washi", hex: "#F4F0E8" },
      { role: "Ink", name: "Charcoal Ink", hex: "#191715" },
      { role: "Primary", name: "Mineral Indigo", hex: "#1B4965" },
      { role: "Accent", name: "Seal Vermilion", hex: "#B83B28" },
    ],
  },
];

export const DEFAULT_THEME_ID: ThemeId = "obsidian-glass";

export function getThemeById(id: string | null | undefined): ParloTheme {
  return PARLO_THEMES.find((t) => t.id === id) ?? PARLO_THEMES[0];
}
