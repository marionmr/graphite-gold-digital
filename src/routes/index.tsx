import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import { FlowArt } from "@/components/site/FlowArt";
import { ServiceArt } from "@/components/site/ServiceArt";
import { Container, Eyebrow, ProjectCTA, btnPrimary, btnSecondary } from "@/components/site/ui";
import { solutions } from "@/data/services";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "DIGITAL FLOW | Web design și marketing online",
      "Creăm site-uri de prezentare, campanii online și profiluri Google pentru afaceri din România. Descoperă serviciile și portofoliul DIGITAL FLOW.",
    ),
  component: Index,
});

const slides = [
  {
    kicker: "Studio de web design & marketing",
    line: "Site-uri care",
    start: "atrag ",
    accent: "clienți.",
    text: "Creăm site-uri și campanii online care te ajută să fii găsit mai ușor și să primești mai multe cereri de ofertă.",
  },
  {
    kicker: "Marketing digital",
    line: "Reclame care",
    start: "aduc ",
    accent: "cereri.",
    text: "Alegem publicul, pregătim reclamele și urmărim ce campanii aduc mesaje, apeluri sau programări.",
  },
  {
    kicker: "Google Business Profile",
    line: "Mai vizibil",
    start: "pe ",
    accent: "Google.",
    text: "Îți punem afacerea pe hartă cu fotografii, program, servicii și indicații de orientare în Google Maps.",
  },
] as const;

const steps = [
  [
    "Înțelegem afacerea",
    "Discutăm despre clienții tăi, ce caută și ce vrei să facă atunci când ajung pe site. Stabilim bugetul și termenul înainte de a începe.",
  ],
  [
    "Stabilim direcția",
    "Propunem structura, textele și o direcție vizuală. Vezi cum se leagă paginile și ne spui ce ai vrea să ajustăm.",
  ],
  [
    "Construim și testăm",
    "Realizăm paginile și verificăm meniurile, formularele și butoanele de contact pe telefon, tabletă și desktop.",
  ],
  [
    "Lansăm și optimizăm",
    "După ce aprobi varianta finală, conectăm domeniul și lansăm site-ul. Putem continua cu promovare, actualizări și suport.",
  ],
] as const;

function Hero() {
  const [index, setIndex] = useState(0);
  const slide = slides[index] ?? slides[0];
  const change = (step: number) => setIndex((i) => (i + step + slides.length) % slides.length);
  return (
    <section className="df-hero" aria-label="Ce face DIGITAL FLOW" aria-roledescription="carusel">
      <Container className="df-hero-grid">
        <div className="df-hero-copy">
          <div aria-live="polite" aria-atomic="true">
            <div className="df-copy-in" key={index}>
              <Eyebrow>{slide.kicker}</Eyebrow>
              <h1>
                {slide.line}
                <br />
                {slide.start}
                <span>{slide.accent}</span>
              </h1>
              <p className="df-lead">{slide.text}</p>
            </div>
          </div>
          <div className="df-actions">
            <Link to="/contact" className={btnPrimary}>
              Începe un proiect <ArrowUpRight size={19} aria-hidden />
            </Link>
            <Link to="/portofoliu" className={btnSecondary}>
              Vezi portofoliul <ArrowRight size={18} aria-hidden />
            </Link>
          </div>
        </div>
        <FlowArt shape={index} />
        <div className="df-hero-bottom">
          <a href="#servicii" className="df-explore">
            <ArrowDown size={16} aria-hidden /> Descoperă serviciile
          </a>
          <div className="df-pages">
            <span aria-hidden>0{index + 1}</span>
            <div className="df-track">
              <i style={{ transform: `translateX(${index * 100}%)` }} />
            </div>
            <span aria-hidden>0{slides.length}</span>
            <button type="button" aria-label="Prezentarea anterioară" onClick={() => change(-1)}>
              <ArrowLeft size={18} aria-hidden />
            </button>
            <button type="button" aria-label="Prezentarea următoare" onClick={() => change(1)}>
              <ArrowRight size={18} aria-hidden />
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}

function Index() {
  return (
    <>
      <Hero />
      <section className="df-section" id="servicii">
        <Container>
          <div className="df-section-title">
            <h2>
              Serviciile noastre<span className="df-dot">.</span>
            </h2>
            <Link className="df-text-link" to="/servicii">
              Toate serviciile <ArrowUpRight size={18} aria-hidden />
            </Link>
          </div>
          <div className="df-services">
            {solutions.map((s, i) => (
              <Link key={s.id} to="/servicii" hash={s.id} className="df-service">
                <div>
                  <ServiceArt index={i} />
                  <ArrowUpRight size={20} aria-hidden />
                </div>
                <h3>{s.title}</h3>
                <p>{s.summary}</p>
              </Link>
            ))}
          </div>
        </Container>
      </section>
      <section className="df-section df-split">
        <Container>
          <div>
            <Eyebrow>Procesul nostru</Eyebrow>
            <h2>
              De la prima discuție
              <br />
              la lansare<span className="df-dot">.</span>
            </h2>
            <Link to="/despre" className="df-text-link">
              Despre studio <ArrowUpRight size={18} aria-hidden />
            </Link>
          </div>
          <div className="df-accordion">
            {steps.map(([title, text], i) => (
              <details key={title} open={i === 0}>
                <summary>
                  <span>0{i + 1}</span>
                  {title}
                  <Plus size={19} aria-hidden />
                </summary>
                <p>{text}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>
      <ProjectCTA />
    </>
  );
}
