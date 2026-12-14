# Duolingo — Forensic Design & Motion Audit

- **URL Audited:** `https://www.duolingo.com/` (auto-localized French experience, HTTP `200`, inspected at `1440×900`)
- **Stack:** Custom React SPA + CloudFront CDN (`d35aaqx5ub95lt.cloudfront.net`) + Lottie (SVG renderer) + OneTrust / Google Sign-In (`GSI`).
- **Pricing / Subscription Model Observed:** Core experience positioned as free; clicking **`Essayer 1 semaine gratuite`** inside the dark-navy *Super Duolingo* band navigates to `/?isLoggingIn=true` (age/account creation gate) rather than exposing an unauthenticated pricing matrix.

## Captured Visual Evidence
- [Hero Above-the-Fold](../captures/duolingo-hero.png)
- [Feature Band & Sticky Header Transition](../captures/duolingo-features.png)
- [Super Duolingo Dark Subscription Band](../captures/duolingo-super.png)

---

## 1. UI/UX & Conversion Funnel Architecture
- **Minimal Header Transition:** On initial load (`scrollY = 0`), the top-right displays a restrained language selector (`LANGUE DU SITE : FRANÇAIS v`, 7 locales) alongside the flat lime Duo owl wordmark. As soon as the learner scrolls past the hero, that top-right slot cleanly swaps into a sticky green **`C'EST PARTI !`** CTA (`duolingo-features.png`), keeping a single unambiguous focal action on screen without header clutter.
- **Zero-Scroll Above-the-Fold Anchor:** Centered 2-column vertical composition (`424×424px` animated illustration left, `480×132.5px` headline + two stacked `330×50px` pill/bevel CTAs `12px` apart on right), anchored at the bottom by a full-width bordered language strip (`167.7px` left arrow to `1243.7px` right arrow at `y=853px`).
- **Tactile Gamified Funnel:** Dual CTAs establish immediate branching (`Start Free` in Feather Green vs. `Already have an account` in outlined Sky Blue ink). Subscription upsell appears deeper on the page as a stark nocturnal polarity flip (*Super Duolingo*).

---

## 2. Grids, Layout & Spacing (`1440×900` Measured)
- **Viewport Frame:** Header `1425.3 × 900px` hero canvas; alternating 2-column feature bands (`main` height `3682.3px`; footer `1425.3 × 848.2px` at `y=6133.1`).
- **Hero Columns:** Left illustration container `424 × 424px` (`x=287.7, y=233.0`); right copy column `h1` `480 × 132.5px` (`x=726.7, y=302.8`); CTA stack `330 × 50px` centered in column (`x=801.7`, `y=475.2` & `537.2`, vertical gap `12px`).
- **Feature Columns:** Alternating asymmetric 2-column editorial feature rows (`h2` `"gratuit. fun. efficace."`: `503 × 119.5px` at `x=218.7`; body paragraph `473 × 96px`), surrounded by huge white negative-space margins (>30% horizontal breathing room).
- **Signature Geometry:** Rounded rectangles (`~12–16px` radius) with a solid darker **`3–4px` bottom lip border** instead of blurred Gaussian box-shadows—producing crisp cartoon keycap/tile affordance.

---

## 3. Typography & Font Pipeline
- **Loaded / Observed Font Declarations:** Brand stylesheets are hosted externally on CloudFront (`app-e5430231.css`, etc.); inline `<style>` tags present belong to Google Sign-In (`Roboto-Regular, arial, sans-serif`, `Google Sans`) and OneTrust. *(Exact brand typeface family names inside external CloudFront stylesheets could not be queried because `getComputedStyle` / cross-origin stylesheet inspection are blocked in the browser worker sandbox.)*
- **Observed Scale & Hierarchy (Visual Inspection):**
  - **Hero H1 (`480 × 132.5px`):** 3 balanced short lines, high geometric stroke weight, tight leading, dark charcoal (`#3C3C3C`-range).
  - **Feature H2 (`503 × 119.5px`):** Bold lowercase punchy cadence (`"gratuit. fun. efficace."`) in vivid Feather Green (`#58CC02`-range), visually pulling the eye before body copy.
  - **CTAs (`50px` height):** Crisp uppercase small-caps tracking (`C'EST PARTI !`, `ESSAYER 1 SEMAINE GRATUITE`), bold geometric weight.
  - **Super Wordmark (`duolingo-super.png`):** Heavy slanted/oblique italic display face filled with a horizontal Feather-to-Cyan-to-Magenta gradient.

---

## 4. Color System & Color Theory
| Role | Observed Color / Register | Visual Purpose |
|---|---|---|
| **Primary Canvas** | `#FFFFFF` (Pure Daylight White) | Zero visual noise; vector characters carry 100% of emotional warmth |
| **Brand / Primary CTA** | `#58CC02` (Feather Green) | Toyetic optimism; signals *"safe to press / play now"* |
| **Secondary Accent** | `#1CB0F6` (Sky Blue) | Secondary actions (`J'ai déjà un compte`) & inline proof links (`ça marche vraiment`) |
| **Subscription Nocturne** | Deep Midnight Navy (`#0A083B`-range) | Dramatic daylight-to-cosmos value inversion marking paid *Super Duolingo* tier |
| **Super Gradient** | Lime -> Cyan -> Electric Magenta | High-arousal spectrum contrasting starkly against flat daylight free sections |
| **Text Ink** | Neutral Dark Slate / Gray | Softened contrast vs `#000000` for friendly legibility |

**Color Theory Lesson:** Duolingo holds strict **90/10 luminance discipline**—90% stark white daylight void, 10% flat saturated toyetic primaries—so switching once into deep navy (`Super Duolingo`) feels like entering an elevated VIP mode without adding complex textures.

---

## 5. Assets Inventory (2D / 3D / Canvas / Video)
- **Counts Observed:** `20 <img>` (all `20` are `.svg`, `0` raster photos), `8 <svg>`, `0 <canvas>`, `0 <video>`.
- **Animation Engine:** **Lottie (SVG Renderer)**—`11` `.json` payloads from `d35aaqx5ub95lt.cloudfront.net/lottie/splash/*.json` plus `5` Lottie SVG sprite assets (`/images/splash/lottie/*.svg`).
- **3D Technique:** **Faux-3D Isometric Vector**—tilted device frames and the *Super Duolingo* infinite-heart card are crafted as crisp extruded vector faces (flat edge thickness + hard highlights) inside Lottie/SVG rather than WebGL meshes, guaranteeing crisp vector edges at any zoom level.

---

## 6. Motion, Transitions & Interactive Response
- **Header State Morph:** Scrolling past hero cleanly swaps language selector for the sticky primary green CTA (minimal layout shift, crisp state swap).
- **Carousel Interaction (`step_11`):** Clicking `<` / `>` in the language strip shifts visible courses (`Anglais | Échecs | Espagnol...` -> `Espagnol | Allemand | Italien...`) AND dynamically swaps the hero Lottie illustration (`Duo inside green phone` -> `floating cast scene`).
- **Signature Button Physics:** Duolingo avoids blurry hover glow; buttons use solid keycap bevels designed around discrete click-press vertical displacement.
- **Continuous Character Loops:** Lottie JSON animations keep characters gently breathing/gesturing at low cognitive distraction beside high-whitespace copy blocks.

---

## 7. Takeaways for Parlo
- **Borrow:**
  - *Tactile keycap/physical bottom-edge affordance* where crisp edge weight communicates pressability without noisy neon glow.
  - *Single clean top-right utility -> sticky CTA swap* after scrolling past the hero fold.
  - *Intentional polarity flip* (daylight editorial vs nocturnal deep studio/subscription canvas) instead of washed-out gray gradients.
- **Avoid:**
  - Toyetic primary greens/magenta gradients or cartoon characters that undermine Parlo's culturally mature *Atelier* identity.
  - Gating pricing behind a forced account/age-check modal.
