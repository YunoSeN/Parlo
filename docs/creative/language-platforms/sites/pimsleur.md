# Pimsleur — Forensic Design & Motion Audit

- **URL Audited:** `https://www.pimsleur.com/` (HTTP `200`, inspected at `1440×900`)
- **Stack:** Next.js + Tailwind CSS (`12253d9032d4e9ac.css`, `114,180` bytes) + Slick Carousel (`slick.woff`) + Plyr video player (`2904e743ea9b0b94.css`, `32,485` bytes) + CloudFront CDN + OneTrust.
- **Pricing / Subscription Model Observed:** Commercial storefront widget (`"Starting at only $150"` paired with an interactive **`Select Your Language`** 50-option dropdown `Albanian..Vietnamese` + **`Order Now`** pill CTA and `"30-Day No-Risk Guarantee"`, `pimsleur-pricing.png`), plus seasonal top countdown urgency promo bar (`Holiday Sale: Save up to 40% off Lifetime Subscriptions!`).

## Captured Visual Evidence
- [Promo Header, Top Languages Bar & Red Hero Overlay](../captures/pimsleur-hero.png)
- [3-Step Expandable Method Accordion (`Step 2: Recall`)](../captures/pimsleur-steps.png)
- [Guaranteed Course Selector & 50-Language Dropdown](../captures/pimsleur-pricing.png)

---

## 1. UI/UX & Conversion Funnel Architecture
- **Multi-Bar Direct-Response Funnel:**
  1. Top bright-red countdown bar (`1 DAYS 11 HOURS 29 MINUTES 29 SECONDS`)
  2. Tall `124.00px` white navigation bar (`LANGUAGES | OUR METHOD | GET SPECIAL OFFERS | FREE LESSON | Search` + `LAUNCH MY COURSE >` + `MY ACCOUNT`)
  3. Full-bleed **TOP LANGUAGES** royal/navy quick-jump strip (`Spanish`, `French`, `Italian`, `German`, `Chinese`, `Japanese`, `Russian`, `See All Languages`)
  4. Hero lifestyle photo covered by a bold red center promotion block + Klein-blue pill CTA (`Explore Deals Now`).
- **3-Step Method Accordion (`pimsleur-steps.png`):** Clean numbered horizontal drawers (`Step 1 Learn` / `Step 2 Recall` / `Step 3 Build Confidence`) that expand inline in light sky-blue (`rgb(222, 241, 255)`) showing sub-tools (`Speak Easy`, `Speed Round`, `Flash Cards`).
- **Bottom Direct Checkout Selector (`pimsleur-pricing.png`):** Pairs 30-day refund reassurance directly beside `"Starting at only $150"`, interactive 50-language `listbox`, and yellow **`Order Now`** button over slanted Klein-blue/Navy geometric ribbons.

---

## 2. Grids, Layout & Spacing (`1440×900` Measured & Verified in Tailwind CSS)
- **Container Max-Widths Read From Stylesheet:** `max-w-screen-xl` (`1280px`), `max-w-250` (`1000px`), `max-w-241` (`964px`), `max-w-155` (`620px`), `max-w-150` (`600px`).
- **Measured Key Regions:** Header `1425.32 × 124.00px`; hero `h1` `391.09 × 35.00px` (`text-shadow: rgb(0,0,0) 5px 5px 10px`); `TOP LANGUAGES` label `142.22 × 90.00px`; primary `p` `1208.00 × 56.01px` (wide line measure); hero CTA pill `220.00 × 43.99px`; Plyr video player `830.00 × 466.87px`.
- **Radii Tokens:** `28px` primary pills, `9999px` search/full pills, `14px`, `10px`, `9px`, `8px`, `4px`.

---

## 3. Typography & Font Pipeline (Verified From CSS & DOM)
- **Loaded `@font-face` Family:** **`CeraPRO`** (`250-300` Light, `400` Regular, `400 italic`, `500` Medium, `700` Bold, `700 italic` `.woff2` served from `/_next/static/media/CeraPRO*.woff2`) + `slick` icon font (`slick.woff`), fallback `CeraPRO, system-ui, sans-serif`.
- **Tailwind Scale Classes Verified:** `.text-xs` (`0.75rem`, `letter-spacing: 0.04em`), `.text-sm` (`0.875rem`), `.text-base` (`1rem`), `.text-lg` (`1.125rem`), `.text-xl` (`1.25rem`), `.text-2xl` (`1.5rem`), `.text-3xl` (`1.875rem`), `.text-4xl` (`2.25rem`), `.text-5xl` (`3rem`); `h1` uses explicit `36px !important` / `51px !important` utility overrides.

---

## 4. Color System & Color Theory (Exact RGB Tokens Verified in CSS)
| Token | Exact RGB Value | Usage |
|---|---|---|
| `blue-klein` | `rgb(23, 69, 250)` (`#1745FA`) | Primary Klein-blue CTAs (`Explore Deals Now`), `TOP LANGUAGES` tag, focus rings (`Select Your Language`) |
| `blue-navy` | `rgb(28, 33, 84)` (`#1C2154`) | Authority headlines, language bar background, multi-column footer |
| `blue-sky` | `rgb(25, 176, 249)` (`#19B0F9`) | Step pill badges (`Step 1 / 2 / 3`) and high-energy accent bands |
| `blue-150` / `blue-50` | `rgb(222, 241, 255)` / `rgb(239, 246, 255)` | Expanded accordion drawer tint & soft alternating info bands |
| `red-550` / `red-600` | `rgb(249, 25, 25)` / `rgb(220, 38, 38)` | Top sale countdown ribbon & center hero translucent promo overlay |
| `yellow-650` / `yellow-400` | `rgb(249, 213, 25)` / `rgb(255, 224, 0)` | Direct-response `Order Now` checkout pill |
| `body` / `gray-light` | `rgb(53, 53, 53)` / `rgb(246, 246, 246)` | Neutral body ink & quiet surface band |

**Color Theory Lesson (Cautionary):** While individual `CeraPRO` typography and `blue-klein` (`#1745FA`) + `blue-navy` (`#1C2154`) are clean, stacking bright countdown red + translucent red hero block + yellow buttons + cyan accents + harsh black `text-shadow` reads visually cluttered like legacy direct-response infomercial commerce rather than contemporary calm craft.

---

## 5. Assets Inventory (2D / 3D / Canvas / Video)
- **Counts Observed:** `70 <img>` (`19 .svg`, `14 .png`, `5 .jpg`, `32` other), `19 <svg>`, `0 <canvas>`, `1 <video>` (`830.00 × 466.87px` story video `video2839_32dc70afac.mp4` styled with **Plyr** + **Slick Carousel**). Zero Rive/Lottie/Three.js.

---

## 6. Motion, Transitions & Interactive Response (Verified in CSS)
- **Tailwind Durations & Easing:** `75ms`, `100ms`, `150ms`, `200ms`, `300ms`, **`400ms`** (`duration-400` sliding arrow link `LAUNCH MY COURSE` via `hover:translate-x-[-8px]`) using standard Tailwind curves `cubic-bezier(.4, 0, .2, 1)` and `(0, 0, .2, 1)`.
- **CTA Inversion:** Pill CTAs invert sharply on hover (`bg-blue-klein` -> `bg-white text-blue-klein border-blue-klein`).
- **Plyr Player Motion (`2904e743ea9b0b94.css`):** `.2s` / `.3s` / `.4s` controls + `@keyframes plyr-progress`, `plyr-popup`, `plyr-fade-in`.
- **Interactive Tests Verified:** Clicking `Step 2: Recall` expands its sky-blue bullet container inline (`+` -> `-`); clicking `Select Your Language` opens the 50-option scrollable `listbox` highlighted in crisp `blue-klein`.

---

## 7. Takeaways for Parlo
- **Borrow:**
  - **Structured 3-Step Method Drawer (`Learn -> Recall -> Build Confidence`)** as a scannable pedagogy explainer when kept in restrained Atelier tones.
  - **Direct Language Selector Paired With Transparent Guarantee & Price Callout** so buyers don't guess whether their target language is covered before subscribing.
- **Avoid:**
  - Stacking countdown promo banners, translucent red photo blocks, blurry `5px 5px 10px` black `text-shadow` on hero copy, and 3+ competing primary colors simultaneously.
  - Wide `1208px` single-column prose lines (`p` should stay `~520–680px` / `55–72ch` max measure for effortless reading!).
