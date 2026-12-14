import { flushSync } from "react-dom";

/**
 * Canonical Motion Specification — Atelier Cartographie
 *
 * A single disciplined system of curves, durations, springs, and native
 * View Transitions shared across Parlo so transitions feel continuous
 * rather than assembled from ad-hoc timings.
 */

export const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;
export const EASE_PORTAL = [0.16, 1, 0.3, 1] as const;
export const EASE_SNAP = [0.2, 0, 0, 1] as const;

export const DUR_PRESS = 0.12;
export const DUR_MICRO = 0.16;
export const DUR_HOVER = 0.2;
export const DUR_UI = 0.28;
export const DUR_CHOREO = 0.3;
export const DUR_DELIBERATE = 0.42;
export const DUR_EDITORIAL = 0.48;
export const DUR_PORTAL = 0.62;

export const STAGGER_TRACK = {
  portal: 0,
  plate: 0.06,
  copy: 0.12,
} as const;

export const SPRING_LOGO_MORPH = {
  type: "spring" as const,
  stiffness: 420,
  damping: 20,
  mass: 0.55,
};

export const SPRING_TACTILE = {
  type: "spring" as const,
  stiffness: 460,
  damping: 30,
  mass: 0.7,
};

export const SPRING_SETTLE = {
  type: "spring" as const,
  stiffness: 300,
  damping: 26,
  mass: 0.85,
};

export const SPRING_MAGNET = {
  type: "spring" as const,
  stiffness: 340,
  damping: 24,
  mass: 0.6,
};

/**
 * Geographic meridian coordinates per supported language atelier.
 */
export const CULTURE_COORDINATES: Record<
  string,
  { lat: string; lon: string; sector: string }
> = {
  es: { lat: "40.4168° N", lon: "3.7038° W", sector: "LAVAPIÉS · MADRID" },
  fr: { lat: "48.8534° N", lon: "2.3320° E", sector: "RIVE GAUCHE · PARIS" },
  ja: { lat: "35.6619° N", lon: "139.6673° E", sector: "SHIMOKITAZAWA · TOKYO" },
  de: { lat: "52.5200° N", lon: "13.4050° E", sector: "MITTE · BERLIN" },
  it: { lat: "45.4722° N", lon: "9.1879° E", sector: "BRERA · MILANO" },
  zh: { lat: "25.0568° N", lon: "121.5096° E", sector: "DADAOCHENG · TAIPEI" },
  ko: { lat: "37.5445° N", lon: "127.0560° E", sector: "SEONGSU · SEOUL" },
  pt: { lat: "38.7117° N", lon: "9.1303° W", sector: "ALFAMA · LISBOA" },
};

export function getCultureCoordinates(code: string) {
  return CULTURE_COORDINATES[code] ?? CULTURE_COORDINATES.es;
}

/**
 * Safely wraps React state updates inside native `document.startViewTransition`
 * when supported and reduced-motion is not active. Falls back synchronously.
 */
export function runViewTransition(
  update: () => void,
  opts?: { reducedMotion?: boolean; type?: string }
): void {
  if (typeof document === "undefined" || typeof window === "undefined") {
    update();
    return;
  }

  const prefersReduced =
    opts?.reducedMotion ??
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

  const doc = document as Document & {
    startViewTransition?: (
      cb: () => void | Promise<void>
    ) => { finished: Promise<void>; ready: Promise<void> };
  };

  if (prefersReduced || typeof doc.startViewTransition !== "function") {
    update();
    return;
  }

  const root = document.documentElement;
  if (opts?.type) {
    root.dataset.vtType = opts.type;
  }

  try {
    const transition = doc.startViewTransition(() => {
      flushSync(() => {
        update();
      });
    });
    void transition.finished.finally(() => {
      if (opts?.type) {
        delete root.dataset.vtType;
      }
    });
  } catch {
    if (opts?.type) {
      delete root.dataset.vtType;
    }
    update();
  }
}
