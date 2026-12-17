import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  Monitor,
  Smartphone,
  Tablet,
  Search,
  MapPin,
  MousePointer2,
} from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Container, Eyebrow } from "./ui";

const chapters = [
  {
    name: "Strategie",
    title: "Totul începe cu o idee.",
    text: "Înțelegem afacerea, publicul și obiectivele. Definim ce trebuie să facă viitorul website.",
    service: "/servicii",
  },
  {
    name: "Design",
    title: "Identitate care rămâne în minte.",
    text: "Dăm formă ideii prin tipografie, culoare și imagini care spun povestea brandului.",
    service: "/servicii",
  },
  {
    name: "Dezvoltare",
    title: "Designul prinde viață.",
    text: "Asamblăm fiecare componentă într-un website rapid, interactiv și ușor de folosit.",
    service: "/servicii",
  },
  {
    name: "Responsive",
    title: "Oriunde ajunge clientul tău.",
    text: "Interfața se adaptează natural pe desktop, tabletă și telefon.",
    service: "/servicii",
  },
  {
    name: "Creștere",
    title: "Vizibilitate care aduce oportunități.",
    text: "Conectăm site-ul cu Google, campanii și instrumente de contact. Urmărim ce funcționează.",
    service: "/marketing",
  },
] as const;

function ConceptScreen({ wire = false }: { wire?: boolean }) {
  return (
    <div className={"df-concept-screen" + (wire ? " df-wire" : "")}>
      <div className="df-concept-nav">
        <b>FORMA.</b>
        <span>Studio · Proiecte · Contact</span>
      </div>
      <div className="df-concept-main">
        <div>
          <small>ARHITECTURĂ / DESIGN</small>
          <strong>
            Spațiu.
            <br />
            Formă.
            <br />
            Sens.
          </strong>
          <i>Explorează ↗</i>
        </div>
        <img src="/studio/architecture.webp" alt="" width="600" height="600" loading="eager" />
      </div>
      <div className="df-concept-bottom">CONCEPT DIGITAL / DIGITAL FLOW</div>
    </div>
  );
}

export function ScrollStory() {
  const ref = useRef<HTMLElement>(null);
  const items = useRef<(HTMLElement | null)[]>([]);
  const [chapter, setChapter] = useState(0);
  useEffect(() => {
    let frame = 0;
    const section = ref.current;
    function update() {
      frame = 0;
      if (!section) return;
      const mid = window.innerHeight * 0.55;
      let best = 0,
        distance = Infinity;
      items.current.forEach((item, i) => {
        if (!item) return;
        const rect = item.getBoundingClientRect();
        const d = Math.abs(rect.top + rect.height / 2 - mid);
        if (d < distance) {
          distance = d;
          best = i;
        }
      });
      setChapter(best);
      const r = section.getBoundingClientRect();
      section.style.setProperty(
        "--story-progress",
        String(Math.max(0, Math.min(1, (mid - r.top) / (r.height || 1)))),
      );
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);
  const goto = (i: number) =>
    items.current[i]?.scrollIntoView({
      block: "center",
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  return (
    <section id="experienta" ref={ref} className="df-story">
      <Container>
        <header className="df-story-header">
          <Eyebrow>De la concept la lansare</Eyebrow>
          <h2>
            Vezi cum prinde viață<span className="df-dot">.</span>
          </h2>
          <p>Un parcurs interactiv prin procesul nostru creativ.</p>
        </header>
        <div className="df-story-grid">
          <div className="df-story-sticky">
            <div className="df-story-art" data-stage={chapter} aria-hidden="true">
              <div className="df-story-grid-bg" />
              <div className="df-scene-display">
                <ConceptScreen />
              </div>
              <div className="df-scene-wire">
                <ConceptScreen wire />
              </div>
              <div className="df-scene-layer layer-header">
                FORMA. <span>Studio Proiecte Contact</span>
              </div>
              <div className="df-scene-layer layer-copy">
                Spațiu.
                <br />
                Formă.
                <br />
                Sens.
              </div>
              <div className="df-scene-layer layer-image">
                <img src="/studio/architecture.webp" alt="" />
              </div>
              <div className="df-scene-layer layer-action">Explorează ↗</div>
              <div className="df-device-tablet">
                <ConceptScreen />
              </div>
              <div className="df-device-phone">
                <div className="df-mini-camera" />
                <ConceptScreen />
              </div>
              <div className="df-growth">
                <div>
                  <Search />{" "}
                  <span>
                    <b>Google Search</b>
                    <small>Fii ușor de găsit</small>
                  </span>
                </div>
                <div>
                  <MapPin />{" "}
                  <span>
                    <b>Google Maps</b>
                    <small>Fă-te vizibil local</small>
                  </span>
                </div>
                <div>
                  <MousePointer2 />{" "}
                  <span>
                    <b>Cereri de ofertă</b>
                    <small>Transformă vizitele în conversații</small>
                  </span>
                </div>
              </div>
            </div>
            <div className="df-story-controls" role="group" aria-label="Etapele experienței">
              {chapters.map((item, i) => (
                <button
                  type="button"
                  onClick={() => goto(i)}
                  className={chapter === i ? "active" : ""}
                  aria-current={chapter === i ? "step" : undefined}
                  key={item.name}
                >
                  {item.name}
                </button>
              ))}
            </div>
          </div>
          <div className="df-story-steps">
            {chapters.map((item, i) => (
              <article
                ref={(n) => {
                  items.current[i] = n;
                }}
                key={item.name}
                data-current={chapter === i}
              >
                <Eyebrow>{item.name}</Eyebrow>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                {i === 3 && (
                  <div className="df-story-devices">
                    <Monitor size={24} />
                    <Tablet size={22} />
                    <Smartphone size={21} />
                  </div>
                )}
                {i === 4 && (
                  <Link to={item.service} className="df-text-link">
                    Descoperă marketingul <ArrowUpRight size={17} />
                  </Link>
                )}
                {i < 4 && (
                  <button
                    type="button"
                    className="df-story-next"
                    onClick={() => goto(i + 1)}
                    aria-label={"Următoarea etapă: " + chapters[i + 1]?.name}
                  >
                    <ArrowRight size={18} />
                  </button>
                )}
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
