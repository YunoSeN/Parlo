# Drops (a Kahoot! company) — Forensic Design & Motion Audit

- **URLs Audited:** `https://languagedrops.com/` & `https://languagedrops.com/premium` (HTTP `200`, inspected at `1440×900`)
- **Stack:** Webflow (`drops-prod.webflow.shared.1f4e2be2a.min.css`) + **Rive WebGL2** (`@rive-app/webgl2@2.35.0/rive.wasm`) + Paddle checkout (`paddle.css`, `animate.css`). *(Cloudflare Turnstile loaded passively in background with zero blocking gate.)*
- **Pricing / Subscription Model Observed:** Transparent public 3-tier pricing matrix on `/premium`:
  - **Monthly:** `US$12.99 /month*`
  - **Yearly (*BEST DEAL* corner ribbon, elevated center card):** `US$69.99` (`US$5.83 /month*`, `7 days free, then billed annually`)
  - **One-Time Purchase:** `US$159.99`

## Captured Visual Evidence
- [Hero & Grammar Announcement Band](../captures/drops-hero.png)
- [Rive WebGL2 Stage + Looping MP4 + Language Carousel](../captures/drops-rive-carousel.png)
- [3-Tier Public Subscription Pricing Matrix](/drops-pricing) -> [drops-pricing.png](../captures/drops-pricing.png)

---

## 1. UI/UX & Conversion Funnel Architecture
- **Full-Bleed Chromatic Bands:** Sticky dark-violet header (`1425.3 × 68.6px`) with vivid neon-yellow **`PREMIUM`** badge CTA (`100%` contrast hook right in nav) beside outlined yellow **`Get Started`** button (`142 × 45.9px` at `x=1248.3, y=11.0`).
- **Floating Persistent Mobile Acquisition:** A bottom-right crisp white floating QR card (`Get App · Point phone camera here`) follows scroll across every page (`drops-hero.png` -> `drops-pricing.png`), directly bridging desktop discovery to native iOS/Android installs.
- **Hierarchy on `/premium` (`drops-pricing.png`):** Three clean rounded white cards centered on solid royal purple: the **`YEARLY`** plan is **physically taller**, vertically elevated above Monthly and Lifetime, stamped with an angled corner ribbon (**`BEST DEAL`**), and given a vivid orchid-purple button vs butter-yellow buttons on flanking tiers—making visual anchor comparison effortless in 1 glance.

---

## 2. Grids, Layout & Spacing (`1440×900` Measured)
- **Header:** `1425.3 × 68.6px` sticky purple band; nav links centered/right; yellow pill + outlined pill right-aligned.
- **Rive Stage Band (`y=801.1`):** Full-width interactive `<canvas>` (`1425.3 × 540px`) framing a centered white mobile outline holding an autoplaying video (`300 × 525px` at `x=562.7, y=816.1`), anchored seamlessly below by a full-bleed white-pill language marquee/carousel (`SWISS GERMAN`, `BASQUE`, `EGYPTIAN ARABIC`, etc.).
- **Pricing Matrix:** Centered 3-column asymmetric card grid with elevated middle card + 5-column monochrome halftone perks strip directly beneath (`Unlimited Time`, `Ad Free`, `Learn Offline`, `All Content`, `Exclusive Gameplay`).

---

## 3. Typography & Font Pipeline
- **Verified Network Font Payloads:**
  - **`TTNormsPro-Bold.otf`** — Bold geometric grotesk headlines (`Language learning made easy` `1425.3 × 80px`, pricing numbers `US$69.99`).
  - **`Montserrat`**, **`Lato`**, **`Open Sans`** (`.woff2`) — Clean geometric/humanist body & UI pill copy (`BUY NOW`, `Monthly`, crisp asterisk disclaimers).
  - **`Great Vibes`** (`.woff2`) — Script accent font loaded cleanly via Webflow.

---

## 4. Color System & Color Theory
| Role | Observed Color | Purpose |
|---|---|---|
| **Primary Grounds** | Deep Kahoot Indigo-Violet & Royal Amethyst Purple | Unapologetic saturated signature brand identity (zero white hero ground) |
| **Kinetic Headline / Accent** | Acid Lime-Yellow (`PREMIUM` / H1 / `GET STARTED` CTA) | High-vibrancy triadic complement directly opposite violet on the color wheel |
| **Card Surfaces** | Crisp `#FFFFFF` | Creates sharp luminance contrast for typography, icons, and QR card |
| **Highlighted Pricing CTA** | Vibrant Orchid Purple button (`BUY NOW` inside Yearly white card) vs Soft Butter-Yellow CTAs on Monthly/Lifetime | Instant visual distinction of the recommended tier |
| **Rive Speech Bubbles** | Monochromatic Lighter Lavender-Purple (`+15%` lightness steps) | Keeps `8` floating illustrated bubbles secondary behind the crisp white phone center |

**Color Theory Lesson:** Drops proves **saturated tonal color-blocking** works when foreground cards use pure `#FFFFFF` and graphics stay monochromatic within the background hue family (lavender icons on royal violet), reserving bright contrasting lime/yellow strictly for action hooks.

---

## 5. Assets Inventory (2D / 3D / Canvas / Video)
- **Counts Observed:** `98 <img>` (`19 .svg`, `17 .png`, `62` Webflow CDN assets), `132 <svg>`, **`1 <canvas>` (Rive WebGL2)**, **`1 <video>`**.
- **2D/Rive WebGL2 Pipeline:** Only site among the 8 audited running **`@rive-app/webgl2@2.35.0/rive.wasm`** on a full-bleed `1425.3 × 540px` interactive `<canvas>` (`68da79a8b58122d5ce1c1e76_Updated BG5.riv`). Rive renders lightweight vector speech bubbles (espresso machine, cat, croissant, silhouette, check badge, number `21`, trophy) in smooth hardware-accelerated vector space around `drops_demo_v3.mp4`.
- **Feature Perks Illustration Style (`drops-pricing.png`):** Crisp custom **monochrome lavender+white halftone/duotone vector spot illustrations** beneath the pricing cards—far more distinctive than generic Lucide outline icons.

---

## 6. Motion, Transitions & Interactive Response
- **CSS Keyframes:** `@keyframes scroll-vertical` & `@keyframes scroll-horizontal` marquee motion + `animate.css` transitions (Paddle checkout).
- **Rive State Machine + Carousel:** Scrolling to the showcase smoothly orbits/floats interactive Rive vector bubbles around the center video frame. Clicking the horizontal language carousel arrow smoothly shifts 8 pill badges per slide (`SWISS GERMAN...` -> `US ENGLISH | Mexican Spanish | Castillian Spanish...`).

---

## 7. Takeaways for Parlo
- **Borrow:**
  - **Pricing Tier Hierarchy (`drops-pricing.png`):** Elevating the recommended tier physically (`min-height`/offset + top-corner ribbon + distinct primary CTA color + custom spot-illustration perks strip below) makes `PricingSection` instantly scannable without comparison clutter.
  - **Cohesive Monochrome Spot Illustrations:** Duotone custom artwork matched strictly to background pigments feels 10× more bespoke than stock outline icon packs.
  - **Rive or SVG Canvas Restraint:** Using vector state machines specifically where subtle responsive motion frames core product UI—never drowning text readability.
- **Avoid:**
  - Persistent floating QR widget covering lower-right corner content on desktop screens that overlap text or cards.
  - High-saturation purple + acid-yellow palette that reads playful/flashcard-game rather than Parlo's cultural studio depth.
