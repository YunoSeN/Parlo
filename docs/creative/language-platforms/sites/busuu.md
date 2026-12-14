# Busuu — Forensic Design & Motion Audit

- **URLs Audited:** `https://www.busuu.com/` (legacy English modular route), `https://www.busuu.com/fr` (modern Next.js marketing route), and `https://www.busuu.com/products/en` (subscription checkout route; redirected from `/en/premium`), all HTTP `200` at `1440×900`.
- **Stack:** Dual production architecture—English uses `cdn.busuu.com/homepage/35.1.0/css/modular.css` (`143,895` bytes) + Trustpilot widget; `/fr` uses Next.js + `styled-components` (`sc-*`) + Contentful MP4/image assets; `/products/en` runs React SPA subscription tier comparison.
- **Pricing / Subscription Model Observed:** Transparent public `/products/en` modal/page (`busuu-pricing.png`) with **`12 months` / `1 month` segmented switch**, 2 plans (**`Premium`**: `72,99 $US` discounted `SAVE 51%` from `149,88 $US`; **`Premium Plus`** capped with `BEST VALUE` white header bar: `87,90 $US` discounted from `178,80 $US` unlocking AI conversations & pronunciation practice).

## Captured Visual Evidence
- [Legacy English Hero & Carousel Canvas](../captures/busuu-hero-en.png)
- [Modern /fr Hero & Video Collage](../captures/busuu-hero-fr.png)
- [Modern /fr Interactive Feature Tabs + Looping MP4 Demo](../captures/busuu-tabs-fr.png)
- [Public 2-Tier Subscription Matrix (/products/en)](../captures/busuu-pricing.png)

---

## 1. UI/UX & Conversion Funnel Architecture
- **Modern `/fr` Interactive Feature Switcher (`busuu-tabs-fr.png`):** Strongest mid-page pedagogical UX pattern among several peers: a **4-card vertical accordion/tab stack on the left** (`Découvre des leçons conçues par des experts`, `Gagne en aisance à l'oral`, `Suis tes progrès`, `Rencontre notre communauté`) where clicking any tab turns that card solid `#FFFFFF` (inverting text to Cobalt Blue) and **immediately swaps/syncs the vertical MP4 smartphone walkthrough on the right** alongside store awards (`Editor's Choice Google Play`, `App de l'année App Store`) and subtle hand-drawn curved arrows guiding attention down to the `Apprendre gratuitement` pill CTA.
- **Honest Cautionary Failure in `/fr` Hero (`busuu-hero-fr.png`):** Observe the dark unrendered rectangle below the French headline (`Affronte le quotidien en F...`) during typewriter/widget hydration—showing how unguarded dynamic hero text-typing + unready dark blocks hurt above-the-fold polish.
- **Focused 2-Tier Pricing Comparison (`/products/en`, `busuu-pricing.png`):** Instead of overwhelming learners with 4+ tiers, Busuu contrasts just **Core Review (`Premium`)** vs **Speaking & AI Practice (`Premium Plus` — `BEST VALUE`)**, splitting features cleanly at `AND ALL PREMIUM FEATURES` so the AI speaking upgrade rationale is instantly legible.

---

## 2. Grids, Layout & Spacing (`1440×900` Measured & Verified in `modular.css`)
- **Container & Card Geometries:** `page-wrap` footer `1279.99px`; language cards `152.00 × 113.99px`; `/fr` top nav strip `1301.34 × 90.69px`; `/fr` portrait MP4 demo `313.18 × 679.99px`; learner story video thumbnails `299.99 × 169.99px`.
- **Border Radius System (`modular.css`):** Crisp geometric ramp: `0.25rem` (`4px`), `0.3125rem` (`5px`), `0.5rem` (`8px`), `0.5625rem` (`9px`), `0.75rem` (`12px`), `0.9375rem` (`15px`), `1rem` (`16px`), `2rem` (`32px`), `2.815rem` (`45px` pills), `50%`/`100%` circles.
- **Elevation / Shadows (`modular.css`):** Tight, restrained alpha shadows rather than muddy diffuse glow:
  - Micro card: `0 1px .125rem rgba(0,0,0,.1)`
  - Standard card: `0 .1875rem .5rem rgba(0,0,0,.1)`
  - Hero CTA: `0 .125rem .25rem 0 rgba(0,0,0,.3)`
  - Modal / Elevated Sheet: `0 .25rem 1.5rem rgba(0,0,0,.2)`

---

## 3. Typography & Font Pipeline (Exact Rules from `modular.css`)
- **Font Family:** `Nista` (`400`, `700`, `800` `.woff2` from CloudFront `dkiiqzqghqrn.cloudfront.net`) + `icomoon` (`400`, `700`), fallback `Nista, Helvetica Neue, Helvetica, Arial, sans-serif`.
- **Exact Scale (`modular.css` + Rendered Boxes):**
  - **`h1` (`.header-simplified__title`):** `font-size: 2.5rem` (`40px`), `line-height: 3.25rem` (`52px`), `font-weight: 800` (measured box `504.00 × 156.00px`).
  - **Hero Lead (`.header-simplified__intro`):** `font-size: 1.125rem` (`18px`), `line-height: 1.7`, `font-weight: 400`, `max-width: 29.375rem` (`470px`).
  - **`h2` (`.section-header__main`):** `font-size: 1.5rem` (`24px`), `line-height: 1.7`, `font-weight: 800`, `color: #252B2F` (measured `960.00 × 40.79px`).
  - **Section Subcopy (`.section-header__text`):** `font-size: 1.125rem` (`18px`), `line-height: 1.7`, `font-weight: 700`.

---

## 4. Color System & Color Theory (Exact Hex Values from `modular.css`)
| Role | Hex Code | Context |
|---|---|---|
| **Primary Brand Blue** | `#116EEE` | Cobalt-blue hero ground (`/fr` full bleed + `/en` gradient + `.btn--default` + white/blue button ink) |
| **Mint / Action Green (`/fr` & `/en`)** | `#008A22` -> hover `#17BE14` (EN `.btn--primary`); Bright Mint Green (`/fr` pill CTAs) | High-energy positive call-to-action contrasting sharply on cobalt blue |
| **Secondary Accent** | `#E2222E` (`.btn--secondary`), `#A7B0B7` (`.btn--outline`), Violet (`Pour les entreprises`) | Alert, secondary outline, and B2B lane coding |
| **Text Dark Ink** | `#252B2F` | Section headers on white `#FFFFFF` bands |
| **Pricing Modal Palette (`/products/en`)** | Deep Indigo Night + Layered Curved Purple Waves + Gold (`SAVE 51%`) + Crisp `#FFFFFF` `BEST VALUE` Header Cap | Atmospheric nocturnal depth elevating value perception of *Premium Plus* |

---

## 5. Assets Inventory (2D / 3D / Canvas / Video)
- **Legacy English Route (`busuu.com/`):** `43 <img>` (`14 .svg`, `1 .png`, `28` other), `20 <svg>`, `0 <canvas>`, `0 <video>`.
- **Modern `/fr` Route (`busuu.com/fr`):** `66 <img>` (`26 .svg`, `40` other), `45 <svg>`, `0 <canvas>`, **`10 <video>`** (vertical MP4 speech walkthroughs `313×680px` framing live voice recognition + green `"PARFAIT ! Nice to meet you"` feedback badge behind a jagged sunburst cutout, plus `300×170px` learner stories). Zero Rive/Lottie/Three.js.

---

## 6. Motion, Transitions & Interactive Response (Verified in `modular.css`)
- **Transition Tokens Observed:**
  - Buttons: `150ms ease-out` color/background transitions
  - Micro UI & links: `200ms ease` / `ease-out`
  - Hover scale, opacity & card states: `300ms ease` / `ease-out`
  - Modal / section entrance reveals (opacity + transform): `500ms ease`
- **`@keyframes` Verified in `modular.css` (15 total):** `animateInUp`, `fadeInBackground`, `slideInModal`, `spinner-anim`, `carousel-animation`, `active-chevron-right-slide`, `skeleton-loader-loading`, etc.
- **Interactive Tests Verified:** Language carousel click smoothly translated English card off-screen (`x: -572.53px`); `/fr` feature tab click highlighted the chosen card in `#FFFFFF` and synced the right-hand smartphone MP4 immediately.

---

## 7. Takeaways for Parlo
- **Borrow:**
  - **Left 4-Tab Pedagogical Accordion Paired With Live Right-Side Product Demo (`busuu-tabs-fr.png`):** Far stronger than static feature cards because learners actively explore *How Listening / Speaking / Progress / Community works* one focus at a time.
  - **Focused 2-Tier Pricing Distinction (`Premium` vs `Premium Plus`):** Clearly separating core tools from AI voice conversation + pronunciation feedback (with `BEST VALUE` header bar & `12m / 1m` toggle) directly translates to Parlo's live voice studio tiering.
  - **Crisp Timing Ladder (`150ms` press -> `200ms` hover -> `300ms` panel -> `500ms` reveal).**
- **Avoid:**
  - Unfinished/hydrating hero text blocks (`busuu-hero-fr.png` blank dark badge) or initial pricing page spinners hitting unauthorized user APIs (`401` on `users/me`) before displaying public tier cards.
