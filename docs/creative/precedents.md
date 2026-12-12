# Creative Precedents & Transferable Mechanisms

This reference preserves verified observations from live browser inspections and public architectural studies across creative development, kinetic typography, interactive journalism, narrative design, and information aesthetics. Any implementation detail not directly observed or documented in accessible sources is marked **`unknown`**.

---

## A. Spatial, 3D & WebGL Experiences

### 1. Three.js Portals & Stencil Clipping (`threejs.org/examples/`)
- **Visual Concept:** Real-time spatial windows (`webgl_portal.html`) and solid cross-section slicing (`webgl_clipping_stencil.html`).
- **Interaction & Tech:** Secondary `WebGLRenderTarget` views mapped cleanly onto portal planes; stencil-buffer cap fills preventing hollow-mesh artifacts; inertial `OrbitControls`.
- **What Works:** Zero preloader bloat, sub-second usability, mathematical cleanliness without z-fighting.
- **Transferable to Parlo:** Scenario cards acting as true optical windows peering into live cultural rooms.
- **Avoid Copying:** Lab-bench UI chrome (`lil-gui`, stats overlays) and isolated sandbox framing.

### 2. Codrops — *WebGPU Page Transitions* (`page-transitions-with-webgpu-vanilla-js.crnacura.workers.dev`)
- **Visual Concept:** Photographic cards acting as GPU-composited planes morphing seamlessly between a horizontal `Selected` strip and a depth-layered `Index` collage.
- **Interaction & Tech:** WebGPU/GPU texture compositing (`unknown` exact shader source); conserved spatial motion between layout states.
- **What Works:** Extreme restraint—no decorative glow, pure spatial continuity.
- **Transferable to Parlo:** Smooth `Gallery ↔ Index` choreography in `ScenariosView`.
- **Avoid Copying:** Blocking `100%` preloader overlay (~4.8s wait before links are clickable).

### 3. Codrops — *TelescopeZoom* (`tympanus.net/Tutorials/TelescopeZoom/`)
- **Visual Concept:** Concentric nested framed photographs scaling outward on scroll like camera lenses.
- **Interaction & Tech:** GSAP scroll-scrubbed scale/opacity timelines paired with minimal caption typography.
- **Transferable to Parlo:** Portal depth zoom when transitioning from high-level destination selection into an active scenario.
- **Avoid Copying:** Purely passive scroll scrubbing with minimal interactive agency.

### 4. Codrops / Yuriy Artyukh (`akella`) — *Fake 3D Image Effect with WebGL* (`github.com/akella/fake3d`)
- **Visual Concept:** Single 2D photograph + monocular grayscale depth map displaced in a fragment shader (`uv + mouse * depth.r * strength`) to produce convincing 2.5D optical depth without heavy 3D meshes.
- **Transferable to Parlo:** Implemented in `DepthPortalCanvas.tsx` with 2-tap parallax refinement, depth-masked cross-transitions, and live-session rack-focus.
- **Avoid Copying:** Excessive UV displacement that tears silhouettes at sharp foreground boundaries.

### 5. Bruno Simon (`bruno-simon.com`)
- **Visual Concept:** Isometric sunset desert diorama where rigid-body physics turns navigation into playful tactile discovery.
- **Interaction & Tech:** Three.js + physics engine (`unknown` exact current version on live rebuild), contact shadows, subtle bloom, warm cohesive color grading, animated document `<title>`.
- **Transferable to Parlo:** Tactile physical spring bounce when clicking vocabulary props in 3D rooms (`propBounceRef`).
- **Avoid Copying:** Slow mandatory spatial driving to reach basic utility actions.

### 6. Lusion (`lusion.co`)
- **Visual Concept:** Editorial minimalism (`#f0f1fa` + `#1a2ffb`) anchored by a live 3D simulation window and scroll-swept cobalt ribbon.
- **Transferable to Parlo:** Confident negative space, authoritative easing curves, and expanding focus-frame transitions.
- **Avoid Copying:** ~12s blocking preloader and heavy background video aborts.

### 7. Igloo Inc. (`igloo.inc`)
- **Visual Concept:** 100% WebGL vertical arctic descent using refractive ice shaders, volumetric mist, and thin wireframe telemetry.
- **Transferable to Parlo:** Atmospheric depth fog (`THREE.FogExp2`) and continuous vertical camera transitions.
- **Avoid Copying:** 0 DOM interactive nodes—inaccessible to screen readers and keyboard navigation.

### 8. Active Theory (*Paper Planes*) & Studio Puckey (*Radio Garden*)
- **Visual Concept:** Geographic globe/atlas as an immediate spatial and auditory tuning instrument (`Radio Garden` lets users spin the Earth to tune live radio streams).
- **Transferable to Parlo:** Geographic coordinate framing (`Language Meridian`) and continuous cultural tuning where language selection shifts atmosphere, script, and sound immediately.
- **Avoid Copying:** Cluttered globe dots that obscure quick direct selection.

---

## B. Editorial Motion, Product Craft & Native Web Platform

### 9. Linear (`linear.app`)
- **Visual Concept:** Obsidian precision (`#08090a`), 1px translucent hairlines, dual-tone typographic hierarchy, and gradient-masked UI previews melting cleanly into the canvas.
- **Transferable to Parlo:** High-contrast calm focus for live conversation transcripts and edge-free visual integration.
- **Avoid Copying:** Overly sterile enterprise SaaS tone that lacks cultural warmth.

### 10. Rauno Freiberg (`rauno.me`, `/craft/radial-menu`)
- **Visual Concept:** Tactile Swiss-grid micro-interaction museum pairing warm archival paper gray with a calibrated horizontal tick-mark ruler scrubber and hairline 6-slice radial menus.
- **Transferable to Parlo:** Calibrated horizontal ruler selectors (`Language Meridian`, `Cadence Folio` vernier scrubber) and low-chrome hardware precision.
- **Avoid Copying:** Uncached heavy preview videos leaving gradient placeholders.

### 11. Rive (`rive.app`)
- **Visual Concept:** Live interactive state-machine storytelling (`Idle → Hover → Press`) and sub-200ms AnimaScript WASM compilation.
- **Transferable to Parlo:** Explicit state-machine transitions (`STANDBY → HANDSHAKE → MIC OPEN → PARTNER SPEAKING → MUTED`) rather than continuous decorative loops.
- **Avoid Copying:** Mounting 30+ live canvases on a single scrolling page.

### 12. Awwwards SOTDs — `herasymenkox.com` & `monument.tv`
- **Visual Concept:** `herasymenkox.com` pairs curved 3D staging with instant `01 / 02 / 03` layout mode switching; `monument.tv` breaks rectangular grids with bold crimson architectural diagonals.
- **Transferable to Parlo:** User-controlled layout density (`Gallery ↔ Index` in `ScenariosView`).
- **Avoid Copying:** Header text overlaps on narrower desktop viewports and 11s preloaders.

### 13. Chrome View Transitions (`view-transitions.chrome.dev/cards/spa/`, `stack-navigator/mpa-prerender/`)
- **Visual Concept:** Native browser `document.startViewTransition` morphing shared DOM elements across routes with zero heavy animation bundle overhead.
- **Transferable to Parlo:** `runViewTransition` with `view-transition-name: parlo-portal` connecting studio entry to 3D rooms and theme shifts.
- **Avoid Copying:** Note that WebGL canvases require `preserveDrawingBuffer: true` so compositor snapshots during View Transitions do not capture blank black buffers.

---

## C. Voice & Audio Hardware Interfaces

### 14. OpenAI Voice Mode, Hume AI EVI & Teenage Engineering
- **Visual Concept:** OpenAI splits user vs. AI audio into outer boundary vs. inner fluid shader behavior; Hume shifts tonal palettes with affective inflection; Teenage Engineering uses 1px schematics, raw monospace telemetry (`48khz // duplex`), and zero bubbly cards.
- **Transferable to Parlo:** Implemented in `AcousticStage.tsx` (split-signal WebGL field + hardware telemetry) and `ParloIcons.tsx` (1.4px single-stroke drafting glyphs).
- **Avoid Copying:** Cold monochrome clinical minimalism without cultural warmth.

---

## D. Cross-Disciplinary Precedents (Typography, Materiality, Narrative & Data Humanism)

### 15. DIA Studio (`dia.tv` / documented case studies: Verizon 5G, A-Trak, Nuits Sonores)
- **Disciplines:** Kinetic Graphic Design, Generative Identity Systems, Computational Typography.
- **Visual Concept:** Time is treated as a primary graphic material. Instead of static logos, DIA builds rule-driven typographic software where letter weight, stretch, spacing, and trajectory respond algorithmically to rhythmic or acoustic parameters.
- **Exact Tech:** Custom processing/software tools (`unknown` proprietary internal stack for client deliveries).
- **Transferable to Parlo:** Typography itself should embody each language's spoken rhythm—stress swells type weight/scale, pitch raises baseline elevation, and pauses open typographic breathing room (**Cadence Folio**).
- **Avoid Copying:** Heavy kinetic distortion that hurts readability for language learners reading unfamiliar scripts.

### 16. The Pudding (`pudding.cool`)
- **Disciplines:** Interactive Visual Essays, Linguistic Data Storytelling, Scrollytelling + Audio.
- **Visual Concept:** The "spoonful of sugar" approach: combining primary linguistic/cultural research, browser audio playback, and clean interactive scrollytelling so readers *hear* and *see* speech patterns simultaneously.
- **Exact Tech:** Web-native HTML/SVG/Canvas, D3.js (`unknown` per-essay exact bundler).
- **Transferable to Parlo:** Letting learners scrub visually through an utterance while hearing how intonation, regional dialect, and phrasing contour work together.
- **Avoid Copying:** Long linear essay scroll walls inside a real-time practice tool.

### 17. *Gorogoa* (Jason Roberts)
- **Disciplines:** Spatial Storytelling, Experimental Navigation, Illustration Architecture.
- **Visual Concept:** A 2×2 grid of illustrated panels that players zoom, pan, stack, and align across visual borders—turning static framing into semantic portals where matching silhouettes bridge disconnected worlds.
- **Exact Tech:** Custom 2D game engine (`unknown` exact framework).
- **Transferable to Parlo:** Framing scenarios as interconnected architectural/cultural apertures rather than isolated rounded-rectangle thumbnails (**Aperture Collage** concept).
- **Avoid Copying:** Requiring complex puzzle solving just to start a quick voice conversation.

### 18. *Pentiment* (Obsidian Entertainment)
- **Disciplines:** Digital Materiality, Historical Typography, Narrative Voice.
- **Visual Concept:** Text as physical artifact. Different speakers use distinct historical scripts; ink renders with slight physical resistance, erasures stay visible, and cotton/vellum paper substrates carry emotional weight.
- **Exact Tech:** Unity (`unknown` exact shader pipeline for ink bleed).
- **Transferable to Parlo:** **Archival Paper** substrate, editorial serif/script dignity, visible spoken-vs-natural phrasing revisions ("ink annotations" rather than sterile red/green error pills), and tactile specimen cards (**Cadence Folio**).
- **Avoid Copying:** Archaic unreadable blackletter fonts for beginners learning non-Latin scripts.

### 19. Giorgia Lupi & Stefanie Posavec — *Dear Data* & *Writing Without Words*
- **Disciplines:** Information Aesthetics, Data Humanism, Linguistic Calligraphy.
- **Visual Concept:** Rejecting sterile bar/pie charts in favor of bespoke, humanistic visual encodings where every mark (line weight, radial petal, stipple density, directional arc) encodes real qualitative human data—plus Posavec's structural mapping of literary sentence rhythm and punctuation into botanical/musical diagrams.
- **Exact Tech:** Analog ink/paper originals; web translations use SVG/Canvas/D3.
- **Transferable to Parlo:** Generating a bespoke **Data-Humanist Prosody Specimen Stamp** (`ProsodyStamp.tsx`) after every spoken phrase—paired with an explicit visual **Reading Key (Legend)** so every curve and tick reflects real pitch, stress, pauses, and alignment.
- **Avoid Copying:** Cryptic generative art without a readable legend.
