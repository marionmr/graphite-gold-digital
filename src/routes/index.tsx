import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Plus } from "lucide-react";
import { CinematicHero } from "@/components/site/CinematicHero";
import { StudioIntro } from "@/components/site/StudioIntro";
import { ScrollStory } from "@/components/site/ScrollStory";
import { ServiceArt } from "@/components/site/ServiceArt";
import { Container, Eyebrow, ProjectCTA } from "@/components/site/ui";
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

function Index() {
  return (
    <>
      <StudioIntro />
      <CinematicHero />
      <ScrollStory />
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
