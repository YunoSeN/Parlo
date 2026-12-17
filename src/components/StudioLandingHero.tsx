import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { ArrowRight, AudioLines, Box, ChevronLeft, ChevronRight, Clock3, MapPin } from "lucide-react";
import tokyoDusk from "../assets/images/tokyo-dusk.webp";
import { getLanguageByCode, SCENARIOS } from "../data/catalog";
import type { Scenario } from "../types";
import { DepthPortalCanvas } from "./DepthPortalCanvas";
import { LanguageFlagBadge } from "./LanguageFlagBadge";
import { TiltCard3D } from "./TiltCard3D";

interface StudioLandingHeroProps {
  scenario: Scenario;
  onSelectScenario: (scene: Scenario) => void;
  onPractice: (scene: Scenario) => void;
  onOpenScenarios: () => void;
  onOpenSpatial: () => void;
}

const titles: Record<string, string> = {
  "tokyo-counter": "Dinner in Tokyo",
  "paris-bookshop": "A Paris bookshop",
  "madrid-cafe": "Coffee in Madrid",
  "seoul-cafe": "Seoul vinyl café",
  "taipei-teahouse": "Tea in Taipei",
  "lisbon-bakery": "A Lisbon bakery",
  "berlin-studio": "Berlin design studio",
  "milan-apartment": "Flat hunting in Milan",
};

const places = Object.keys(titles).flatMap(id => SCENARIOS.filter(scene => scene.id === id));
const countries: Record<string, string> = {
  ja: "Japan", fr: "France", es: "Spain", ko: "South Korea",
  zh: "Taiwan", pt: "Portugal", de: "Germany", it: "Italy",
};

function SceneBackdrop({ scenario }: { scenario: Scenario }) {
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const panX = useSpring(x, { stiffness: 55, damping: 17 });
  const panY = useSpring(y, { stiffness: 55, damping: 17 });
  const backdrop = scenario.imageUrl ? scenario :
    places.find(place => place.defaultLanguageCode === scenario.defaultLanguageCode) ?? places[0];
  const tokyo = backdrop.id === "tokyo-counter";

  return (
    <div className={tokyo ? "panorama" : "panorama indoor"} aria-hidden="true"
      onPointerMove={event => {
        if (reduced || event.pointerType === "touch" || !tokyo) return;
        const rect = event.currentTarget.getBoundingClientRect();
        x.set((0.5 - (event.clientX - rect.left) / rect.width) * 22);
        y.set((0.5 - (event.clientY - rect.top) / rect.height) * 14);
      }}
      onPointerLeave={() => { x.set(0); y.set(0); }}
    >
      <AnimatePresence initial={false}>
        <motion.div className="scene-layer" key={scenario.id}
          initial={reduced ? false : { opacity: 0, scale: 1.045, filter: "blur(10px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0 : 0.56 }}
        >
          {tokyo ? (
            <>
              <motion.img src={tokyoDusk} alt="" fetchPriority="high" style={{ x: panX, y: panY }} />
              <div className="twilight"/>
              {!reduced && Array.from({ length: 18 }, (_, i) => (
                <i className="petal" key={i} style={{
                  left: (20 + (i * 31) % 92) + "%",
                  animationDelay: -i * 3.73 + "s",
                  animationDuration: 11 + (i % 7) * 2.3 + "s",
                }} />
              ))}
            </>
          ) : (
            <DepthPortalCanvas imageUrl={backdrop.imageUrl} depthMapUrl={backdrop.depthMapUrl}
              title={scenario.title} alt="" className="h-full w-full" scrim={false} />
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export function StudioLandingHero({
  scenario, onSelectScenario, onPractice, onOpenScenarios, onOpenSpatial,
}: StudioLandingHeroProps) {
  const index = places.findIndex(scene => scene.id === scenario.id);
  const move = (step: number) => {
    const current = index < 0 && step < 0 ? 0 : index;
    onSelectScenario(places[(current + step + places.length) % places.length]);
  };

  return (
    <>
      <section className="voice-hero" aria-label="Voice practice">
        <SceneBackdrop scenario={scenario} />
        <div className="studio-width hero-inside">
          <div className="hero-copy">
            <h1>Speak like<br/>you’re <em>there.</em></h1>
            <p>Practice real conversations in 8 languages with an AI partner who speaks at your pace.</p>
            <div className="hero-actions">
              <button type="button" className="lavender" onClick={() => onPractice(scenario)}>
                <AudioLines size={21} />Start speaking
              </button>
              <button type="button" className="glass-action" onClick={onOpenSpatial}>
                <Box size={19} />Enter 3D room
              </button>
            </div>
          </div>
          <div className="destination">
            <span aria-live="polite">
              <MapPin size={16} />
              {index < 0 ? scenario.title : scenario.city + ", " + countries[scenario.defaultLanguageCode]}
            </span>
            <button type="button" className="round-glass" aria-label="Previous scene" onClick={() => move(-1)}><ChevronLeft/></button>
            <button type="button" className="round-glass" aria-label="Next scene" onClick={() => move(1)}><ChevronRight/></button>
          </div>
        </div>
      </section>

      <section className="studio-width featured" aria-labelledby="featured-title">
        <div className="featured-head">
          <h2 id="featured-title">Featured scenarios</h2>
          <button type="button" onClick={onOpenScenarios}>View all <ArrowRight size={17}/></button>
        </div>
        <div className="scene-grid">
          {places.slice(0, 4).map(scene => (
            <TiltCard3D key={scene.id} className="scene-tile" maxTilt={8} magneticPull={3}>
              <button type="button" onClick={() => onPractice(scene)}>
                <img src={scene.imageUrl} alt="" />
                <span className="tile-language">
                  <LanguageFlagBadge code={scene.defaultLanguageCode}/>
                  {getLanguageByCode(scene.defaultLanguageCode).name}
                </span>
                <span className="tile-caption">
                  <strong>{titles[scene.id]}</strong>
                  <span>{scene.recommendedLevel}<i/><Clock3 size={13}/>{scene.durationLabel}</span>
                </span>
              </button>
            </TiltCard3D>
          ))}
        </div>
      </section>
    </>
  );
}
