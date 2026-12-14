# Memrise — Forensic Design & Motion Audit

- **URLs Audited:** `https://www.memrise.com/` & `https://app.memrise.com/choose-language` (HTTP `200`, inspected at `1440×900`)
- **Stack:** HubSpot CMS (`template_style.css` + modular per-section HubSpot CSS modules) + Google Fonts (`Open Sans`) + custom display font (`Boing`) + MP4 native-speaker video loops. *(Observed minor runtime console error in HubSpot grid script: `Cannot read properties of undefined (reading 'gridRows')`.)*
- **Pricing / Subscription Model Observed:** Public pricing is NOT shown; footer `Plans` redirects to `https://app.memrise.com/choose-language` (account signup + language onboarding wall), and the FAQ (`How much does it cost?`) emphasizes starting for free.

## Captured Visual Evidence
- [Full-Bleed Native Video Hero & Synced Language Pills](../captures/memrise-hero.png)
- [3-Step Method Carousel & 5-Column Portrait Clips](../captures/memrise-method.png)
- [Bold Ink-Bordered Yellow FAQ Accordion](../captures/memrise-faq.png)

---

## 1. UI/UX & Conversion Funnel Architecture
- **Live Cultural Switcher Inside the Hero (`memrise-hero.png`):** Selecting a language pill (`Spanish | French | German | Japanese`) directly inside the hero immediately swaps both the **full-bleed native speaker video background** and the floating top-left phrase card (`"kein Problem! / No problem! / GERMAN • GERMANY"`), giving learners instant cultural proof before they even click `Get started`.
- **3-Beat Value Proof:**
  1. Full-bleed authentic human face + spoken phrase card + press trust bar (`Condé Nast Traveler`, `BBC World Service`, `Lonely Planet`, `Travolution`, `CNET`, `Time Out`)
  2. Interactive `"Hear it. Learn it. Copy it."` phone quiz preview carousel (`La cuenta, por favor` -> `"The bill please"` highlighted green, `memrise-method.png`)
  3. 5-column portrait clip strip (`"Real native speaker videos, less robotic voices"`) + `"Try it yourself"` microphone test widget.
- **Cautionary CMS Bug Observed:** As scroll progressed toward the footer/FAQ band (`memrise-faq.png`), a HubSpot layout CSS quirk collapsed the wrapper to `603.2px` width with a mobile hamburger header at `1440px` desktop!

---

## 2. Grids, Layout & Spacing (`1440×900` Measured)
- **Dual-Tier Sticky Chrome:** Top utility promo/locale bar (`max-height: 40px` crisp golden yellow) + primary dark-slate header (`max-height: 80px`, `Languages | Courses | Phrasebooks | Blog`).
- **Hero (`1425.3 × 790px`):** Edge-to-edge native video canvas with dark gradient vignette left (`x=61.6`), floating frosted dark phrase card (`kein Problem!`), `h1` (`495.7 × 162.2px` at `x=61.6, y=330.5`), `44px`-tall outlined language pills, `280 × 59px` golden CTA (`Get started`), and compact inline stats (`80M learners | All levels | 1.5M ratings`).
- **Portrait Video Row (`y=2064.8`):** **5-column vertical cards** (`213.6 × 284.8px` videos with `16px` horizontal gaps, corner yellow `▶` badges).
- **Quiz Preview (`memrise-method.png`):** Crisp **`2px–3px` solid dark-slate border** wrapping a `2×2` choice card with subtle hard bottom border offset over warm ivory cream (`#FFFBF0`-style).

---

## 3. Typography & Font Pipeline
- **Verified Font Stack:** **`Boing`** (declared via `font-family: Boing !important` in HubSpot inline `<style>`) for thick rounded humanist display headers (`Understand native speakers. Sound more like them.`), paired with **`Open Sans`** (Google Fonts `.woff2`) for readable subcopy, buttons, and metadata.
- **CTA Metrics Read Directly From HubSpot `<style>`:** Secondary HubSpot CTA utility sets `font-size: 24px !important`, `line-height: 1.5em !important`, `border-radius: 6px !important`, `border-width: 0px !important`.

---

## 4. Color System & Color Theory
| Role | Observed Color | Visual Role |
|---|---|---|
| **Primary Signature Accent** | Memrise Gold `#FFC000` (`rgb(255, 192, 0)` -> hover `#FFD300` -> active `#CC9900`) | Warm sunshine energy contrasting cleanly against dark charcoal slate |
| **Deep Slate Frame** | `#2B3647`-range (Navy Charcoal) | Editorial weight on navbar, trust bar, Try-It dark band, and thick comic card borders |
| **Warm Daylight Contrast** | Warm Off-White Cream (`#FFFBF0`-style) | Softens transition between dark video sections without sterile `#FFFFFF` glare |
| **Quiz / Validation Feedback** | Emerald Green (`#00A86B`-range) | Positive answer indicator (`The bill please`) inside mockups |

**Color Theory Lesson:** High-contrast **Warm Charcoal + Saffron Gold (`#FFC000`) + Warm Cream** makes authentic street photography feel cohesive and sunny—avoiding both cold tech blue and sterile clinical white. Notice also how `2px–3px` solid dark outlines on cards (`memrise-faq.png`, `memrise-method.png`) create clear graphic structure without blurred shadows.

---

## 5. Assets Inventory (2D / 3D / Canvas / Video)
- **Counts Observed:** `22 <img>` (`2 .svg`, `11 .png`, `3 .webp`, `6` HubSpot CDN), `19 <svg>`, `0 <canvas>`, **`7 <video>`** (`parfait-fr.mp4`, `estupendo-es-mx.mp4`, `au-revoir-fr.mp4`, `encantada-es.mp4`, `los gehts!-de.mp4`, etc.).
- **Asset Philosophy:** Authentic human micro-clips (`7` MP4 vertical portraits) carry emotional realism; minimal geometric UI chrome frames them using bold `border-radius` outlines and solid yellow play badges.

---

## 6. Motion, Transitions & Interactive Response
- **Verified CSS Transition Timing:** `transition: all .4s ease !important` on inline HubSpot CTA buttons (`400ms ease`, noticeably smoother/more deliberate than `150ms` snaps).
- **Interactive Hero Switch:** Clicking language pills (`Spanish`, `French`, `German`, `Japanese`) triggers immediate stateful swap of background video source + top-left floating phrase overlay + active white/gold border ring.
- **FAQ Cards (`memrise-faq.png`):** Clicking dark-bordered pills expands crisp body text in place directly beneath the header pill cleanly (no jarring page jump).

---

## 7. Takeaways for Parlo
- **Borrow:**
  - **Language-Live Hero Coupling:** Switching a language pill immediately previews an authentic native phrase + local voice/scene mood right in the hero without navigating away (already aligned with Parlo's **Atelier Cartographie** language switcher!).
  - **Warm Cream + Deep Charcoal + Saffron Gold material harmony** feels far more human and travel-authentic than standard dark purple SaaS.
  - **Portrait Native Speaker Video Thumbnails (`5-col`, `16px` gap)** with crisp yellow/accent corner play icons show genuine human rhythm cleanly.
- **Avoid:**
  - HubSpot modular CSS inconsistencies across breakpoints (keep a single tight responsive layout grid across desktop widths).
  - Gating pricing behind `/choose-language` account signup.
