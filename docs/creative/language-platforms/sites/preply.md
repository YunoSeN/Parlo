# Preply — Forensic Design & Motion Audit

- **URL Audited:** `https://preply.com/` (HTTP `200`, inspected at `1440×900`)
- **Stack:** Next.js SSR + inline tokenized Design System CSS (`328,805` chars) + `a0d36eb0dd4b83db.css` + Cloudflare `/cdn-cgi/image/format=auto` responsive pipeline.
- **Pricing / Subscription Model Observed:** Marketplace tutor pricing model rather than flat SaaS tier cards on the homepage—discovery funnels via **`Find your tutor ->`** and expandable 3-column language/subject cards showing verified active tutor counts.

## Captured Visual Evidence
- [Tokyo Pink Hero & Product Telemetry Widgets](../captures/preply-hero.png)
- [96% Efficiency Study Carousel Showcase](../captures/preply-carousel.png)

---

## 1. UI/UX & Conversion Funnel Architecture
- **Fashion-Editorial Confidence (`preply-hero.png`):** Breaks completely out of safe tech blues by flooding the entire `header + hero` fold in bold **Tokyo Pink** with crisp pitch-black ink typography—immediately signaling human energy, warmth, and modern editorial craft.
- **Branded Signature Vector Badge + Telemetry Proof Overlays:**
  - Left side opens with a custom double-headed looping outline badge (**`Progress takes two`**), heavy geometric `h1` (*"Learn with a tutor who turns lessons into real progress."*), and a sharp solid black CTA pill (`Find your tutor ->`, `rounded-[8px–10px]` rather than mushy capsule rounding).
  - Right side frames a realistic 1-on-1 split video call (`Learner` + inset `Tutor` PiP with signal indicator) anchored by **two crisp white floating telemetry cards**—an SVG half-donut **`Grammar progress 68`** gauge and a horizontal bar chart **`Speaking time: Learner (73%) / Tutor (27%)`**—visually proving structured progress inside human conversation.
- **Immediate Hard-Edge Metric Band:** Directly below the pink fold sits a high-contrast `#FFFFFF` **5-column typographic proof strip** (`100,000+ Experienced tutors`, `300,000+ 5-star reviews`, `120+ Subjects taught`, `180+ Tutor nationalities`, `4.8 ★★★★★ on the App Store`) before expanding cleanly into a 3-column hairline-bordered subject directory.

---

## 2. Grids, Layout & Spacing (`1440×900` Measured)
- **Top Announcement Bar:** Solid black `#000`/`#121117` strip (`height: 44px–48px`), `20.00px` semibold copy + underline link + dismiss `×`.
- **Header (`1425.32 × 71.98px`):** Transparent on Tokyo Pink ground, left wordmark + 4 concise links (`Find tutors`, `For business`, `Become a tutor`, `Proven Progress`), right utility cluster (`English, USD v`, help icon, outlined `Log In` button).
- **Hero Typographic & Grid Scale:** `h1` (`727.99 × 136.00px`, 2 lines ~`68px` line-height); `h3` (`464.02 × 108.00px`, 3 lines ~`36px` line-height); 5-column KPI row; 3-column tutor subject grid (`416.00 × 120.00px` white cards with `1px` crisp neutral border and `Show more` expanding `9 -> 24` cards cleanly).
- **Design System Radius Scale (Verified CSS Tokens):** Crisp structured token steps `Box--box-radius-0`, `-2`, `-4`, `-8`, `-16` (`8px` and `16px` crisp corners dominate instead of `24px–32px` bloated rounding).

---

## 3. Typography & Font Pipeline
- **Loaded `@font-face` Families (Verified):**
  - **`PreplyInterV`** (variable `.var.woff2` `weight: 400..700`, `oblique 0deg 10deg` across Latin, Cyrillic, Extended) — Custom optical tuning of Inter giving bold display headings tight editorial tracking and punchy geometric authority (`68px` hero H1 height per line).
  - **`PreplyInter`** (static `.woff2` `400`, `500`, `700`, plus `400`/`500 italic`) — UI metrics, body copy, and stats.

---

## 4. Color System & Color Theory
| Token / Role | Observed Color / CSS Var | Purpose |
|---|---|---|
| **Hero Surface** | **Tokyo Pink** (`.Main_TokyoPinkBg__Xsps5`, `var(--cd91ab)`) | High-conviction warmth; unmistakably owns its vertical fold |
| **Announcement & Primary CTA** | **Pitch Charcoal / Ink Black** (`#121117`-range, `--variant-primary__EgRuu`) | Anchors black ink typography and buttons cleanly over hot pink without shadow mud |
| **Metric & Card Surface** | Pure `#FFFFFF` + Hairline Stroke | High-contrast clarity below fold and inside telemetry cards |
| **Carousel Indicator Accent** | Hot Rose/Magenta active dot + Soft Grey inactive dots | Ties data storytelling band back to Tokyo Pink identity |
| **Tokenized Variant Hooks** | `--variant-primary__EgRuu`, `--variant-secondary__GphQb`, `--variant-tertiary__O9c3W`, `--variant-classroom__HVQMA`, `--variant-ai__QQ5F5`, `--variant-primaryB2b__mqIFn` | Semantic role separation for Marketplace vs Classroom vs AI tools |

**Color Theory Lesson:** Preply proves that **bold chromatic confidence works WITHOUT gradients**: pairing one vibrant signature field (`Tokyo Pink`) with razor-sharp `#121117` ink + `#FFFFFF` geometric cards looks like an art book or editorial brand campaign rather than a generic gradient SaaS landing page.

---

## 5. Assets Inventory (2D / 3D / Canvas / Video)
- **Counts Observed:** `33 <img>` (`2 .png`, `1 .jpg`, `30` `/cdn-cgi/image/format=auto` responsive photos), **`70 <svg>`** (line-art badges like `Progress takes two`, SVG half-donut gauge, stars, UI icons), `0 <canvas>`, `0 <video>`. Zero Rive/Lottie/Three.js.
- **UI-Overlay Composite Trick:** Rather than shipping heavy video files in the hero, Preply layers lightweight **crisp vector UI gauges & bar graphs directly on top of a crisp Cloudflare-served video-call still**—giving instant load + tangible proof of *"AI/data-backed conversation coaching"*.

---

## 6. Motion, Transitions & Interactive Response (Verified in CSS)
- **CSS Button Transitions:** `color var(--018058), border-color var(--018058), background-color var(--018058)` (crisp instant ink swaps).
- **Carousel Motion (`a0d36eb0dd4b83db.css`):** `transition: all .3s ease-in-out` (`300ms ease-in-out`) paired with **6 bespoke `@keyframes`**:
  - `SlideImage_image-appear__CtN7r` / `SlideImage_image-hide__u__0K`
  - `SlideImage_badges-appear__Ik7DH` / `SlideImage_badges-hide__NypTJ`
  - `Slide_appear__Te8jf` / `Slide_hide__jpa4E`
- **Choreography Lesson:** Notice Preply separates photo entrance, floating UI badge entrance, and quote copy entrance into **distinct staggered keyframe tracks** inside carousel transitions (`300ms ease-in-out`), making slide changes feel choreographed rather than a flat block slide. Clicking `Show more` expanded 9 subject cards -> 24 seamlessly.

---

## 7. Takeaways for Parlo
- **Borrow:**
  - **Product Telemetry Overlaid Over Authentic Practice Photography (`preply-hero.png`):** Pairing clean micro data visuals (*Speaking balance*, *Prosody alignment*, or *Session streak*) right on a crisp white card anchored against an atmospheric Parlo scenario photo immediately proves real learning utility.
  - **Staggered Multi-Track Carousel Choreography (`image` vs `badges` vs `copy` keyframes)** instead of monolithic fades.
  - **Strict `0–16px` radius discipline** and sharp `1px` borders instead of bloated `28px` glass bubbles.
- **Avoid:**
  - Neon-pink saturation globally (Parlo already achieves warmer sophistication using culture-tuned Atelier pigments) or oversized `328KB` inline CSS hydration payloads.
