# Speak — Forensic Design & Motion Audit

- **URL Audited:** `https://www.speak.com/` (redirected to `https://www.speak.com/fr`, HTTP `200`, inspected at `1440×900`)
- **Stack:** Webflow (`site: 61a88c135006e8345b005efd`, `speak-website-af1d24.shared.ee2e2970b.min.css`) + Typekit (`alfabet`) + Bunny CDN portrait/UI videos (`speak-web.b-cdn.net`).
- **Pricing / Subscription Model Observed:** No public pricing table on the marketing site; primary CTAs (`Commence`) funnel into web/mobile onboarding, and clicking the pricing FAQ expands inline copy guiding learners to start via the app/signup flow.

## Captured Visual Evidence
- [Hero Above-the-Fold](../captures/speak-hero.png)
- [2-Column Interactive Product Feature Cards](../captures/speak-features.png)
- [Curriculum & 3-Column Video Instructor Showcase](../captures/speak-curriculum.png)

---

## 1. UI/UX & Conversion Funnel Architecture
- **Floating Translucent Capsule Navigation:** Sticky full-pill bar (`1425.3 × 87.3px`) with rounded outer perimeter and subtle elevation shadow (`speak-hero.png`), housing concise links (`Entreprises`, `Explorer v` dropdown, `Français v` locale pill, bright blue pill CTA `Commence →`).
- **Voice-First Visual Proof Immediately Above the Fold:** Hero right side features an angled real UI hardware phone video (`286.6 × 519.3px`) displaying real French-to-English conversation bubbles (`"Salut, comment ça va ?"` + active blue microphone button at the bottom), visually proving *"voice practice first"* in < 1 second without marketing fluff.
- **Product-UI-As-Illustration Pattern (`speak-features.png`):** Instead of stock lifestyle photos, the `600×600px` bento cards show **oversized tactile UI mockups** (spoken-phrases weekly capsule dot visualizer `"plus de 1,100 phrases à voix haute"` + layered tap-to-reveal translation card stack `"This is my first time traveling here."`), teaching users *how* the product feels before signup.

---

## 2. Grids, Layout & Spacing (`1440×900` Measured)
- **Navbar:** `1425.3 × 87.3px` top capsule; primary pill CTA `"Commence →"` `136.1 × 46px` (`x=1248.2, y=30.6`).
- **Hero Split:** Left text column (`h1`: `567.1 × 119.9px` at `x=104.7, y=309.2`; large pill CTA `"Commence"`: `131.4 × 61.6px` at `x=104.7, y=526.1`); right device frame `286.6 × 519.3px` (`x=932.5, y=180.7`) casting a wide subtle radial blue glow onto `#FFFFFF`.
- **Feature Bento Grid:** 2 equal square white rounded cards (`600 × 600px` each at `x=104.7` and `x=720.7`, `y=1307.2`), tight **`16px` gutter**, resting on a cool light-gray surface (`#F4F5F7`-range) so crisp white card edges read cleanly without heavy borders.
- **Instructor Video Trio (`speak-curriculum.png`):** Centered wide `h2` (`640 × 211.2px` at `x=392.7`) above a dense **3-column portrait video grid** (`401.4 × 714.3px` cards at `x=102.6, 511.9, 921.3`, tight **`7.9px` horizontal gutter**).

---

## 3. Typography & Font Pipeline
- **Loaded Font Families (Verified in `<link>` / `<style>`):**
  - **`alfabet`** (Adobe Typekit `.tk-alfabet`, weights `400`, `500`, `600`) — Speak's geometric architectural sans-serif giving headlines (`h1` 2-line display & `h2` 3-line display) crisp humanist warmth.
  - **`Inter`** (`300–700`, Google Fonts) & **`PT Sans`** / **`Pretendard`** (variable subsets for Korean/CJK parity).
- **Hierarchy Observations:**
  - Deep midnight ink headlines (`#0C1A4B`-range) with tight geometric leading (`567.1 × 119.9px` H1).
  - Electric-blue inline highlight spans inside white bento card headlines (`"plus de 1,100 phrases à voix haute"`).
  - Clean subtle gray caption subcopy (`#6B7280`-range) nested comfortably under large generous spacing.

---

## 4. Color System & Color Theory
| Token / Role | Observed Color | Source / Meaning |
|---|---|---|
| **Brand Accent / Links** | `#1C49FF` (`--ez-banner-link-color` / CTAs) | Crisp electric cobalt; signals high-precision AI speech technology |
| **Deep Headline Ink** | `#0C1A4B` (Midnight Navy) | Softer, warmer richness than stark `#000000` |
| **Canvas Ground** | `#FFFFFF` & Soft Cool Gray (`#F4F5F7`-range) | High-clarity alternating light grounds for UI cards |
| **Body Ink / Secondary** | `#363C4A` (`--ez-banner-text-color`) | Accessible neutral slate for sustained reading |
| **Soft Hairline / Pill Fill** | `#D1D8E4` / `#EFF0F3` | Quiet crisp separation in cookie/pill chrome |

**Color Theory Lesson:** Speak achieves an unmistakable **"clinical-yet-warm Apple/AI studio"** vibe solely by pairing `#FFFFFF` + cool `#EFF0F3` neutrals against **saturated deep cobalt (`#1C49FF`)** and midnight navy (`#0C1A4B`) typography—no multi-color gradients needed.

---

## 5. Assets Inventory (2D / 3D / Canvas / Video)
- **Counts Observed:** `116 <img>` (`1 .svg`, `3 .webp`, `112` Webflow CDN lazy images), `15 <svg>`, `0 <canvas>`, **`10 <video>`**.
- **Video Strategy:** Heavy, purposeful reliance on **autoplaying compressed MP4 loops** (`speak-web.b-cdn.net`) rather than complex `<canvas>` shaders or Lottie scenes:
  - Hero 3D-tilted phone screen loop showing live AI turn-taking
  - Card-stack & rhythm-graph product demos
  - Three `9:16` human tutor portrait clips demonstrating instructor presence

---

## 6. Motion, Transitions & Interactive Response
- **CSS `@keyframes` Present in Inline `<style>` (17 utility reveal definitions):** `fadeIn`, `slideCenter`, `slideLeft`, `slideRight`, `slideTop`, `slideBottom`, `slideTopCenter`, `slideBottomCenter`, `slideTopCenterFloating`, `slideBottomCenterFloating`, `popCenter`, `popTop`, `popBottom`, `popTopCenter`, `popBottomCenter`, `popTopCenterFloating`, `popBottomCenterFloating`. *(Note: external Webflow CSS bundle timing rules could not be queried cross-origin inside the worker sandbox.)*
- **Observed UI Responses:**
  - Header `"Explorer"` click reveals a crisp rounded white popover (`Accueil | Carrières | Blog | Entreprises`) anchored cleanly under the pill trigger.
  - Below-fold FAQ rows expand cleanly inline (`+` swaps to `×`) along hairline dividers without page jump.
  - Note: heavy simultaneous `10 <video>` + `116 <img>` network load caused initial `load` event timeout while `domcontentloaded` rendered immediately—highlighting why below-fold videos should lazy-play cleanly.

---

## 7. Takeaways for Parlo
- **Borrow:**
  - **Oversized Interactive UI Cards-as-Art:** Speak's `600×600px` bento cards showing a *live speech-phrase chart* and *stacked bilingual tap-to-reveal phrasing card* prove that visualizing actual learning telemetry/UI outperforms generic abstract blobs. Parlo's **Cadence Folio** and **Acoustic Stage** belong cleanly above the fold as real playable/inspectable artifacts.
  - Restraint in palette: one luminous primary accent paired against midnight navy ink on crisp cool-ivory paper.
- **Avoid:**
  - Shipping 10 autoplaying videos up front that compete with page-load readiness or burn mobile data.
  - Hiding pricing completely behind forced sign-up.
