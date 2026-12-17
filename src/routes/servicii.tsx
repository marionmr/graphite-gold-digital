import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, ArrowUpRight, Check, Plus } from "lucide-react";
import {
  Container,
  Eyebrow,
  PageIntro,
  ProjectCTA,
  btnPrimary,
  btnSecondary,
} from "@/components/site/ui";
import { ServiceArt } from "@/components/site/ServiceArt";
import { DesignLab } from "@/components/site/DesignLab";
import { solutions } from "@/data/services";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/servicii")({
  head: () =>
    pageHead(
      "Servicii | DIGITAL FLOW",
      "Web design, promovare digitală, vizibilitate locală și mentenanță. Alege un obiectiv și vezi ce îți recomandăm.",
    ),
  component: ServicesPage,
});

const needs = [
  {
    label: "Nu am un site",
    solution: 0,
    advice:
      "Îți propunem un site de prezentare cu serviciile, exemplele de lucru și datele de contact într-un singur loc.",
  },
  {
    label: "Vreau un redesign",
    solution: 0,
    advice:
      "Analizăm ce funcționează pe site-ul actual, refacem navigarea și simplificăm pașii de la prima vizită până la contact.",
  },
  {
    label: "Vreau mai multe cereri",
    solution: 1,
    advice:
      "Testăm reclame pentru serviciul pe care vrei să îl promovezi și urmărim câte persoane cer o ofertă.",
  },
  {
    label: "Vreau să apar pe Google Maps",
    solution: 2,
    advice:
      "Începem cu profilul Google al afacerii. Verificăm adresa, categoria, programul și butoanele de apel și orientare.",
  },
  {
    label: "Am nevoie de suport",
    solution: 3,
    advice:
      "Verificăm platforma pe care este construit site-ul și stabilim ce actualizări și verificări sunt utile în fiecare lună.",
  },
] as const;
const features = [
  "Programări și rezervări",
  "Cataloage și meniuri digitale",
  "Formulare personalizate",
  "WhatsApp și Google Maps",
  "SEO de bază",
  "Integrare social media",
  "Animații și interacțiuni",
  "Mentenanță și optimizare",
];
const questions = [
  [
    "Cât durează realizarea unui site?",
    "Depinde de numărul de pagini, conținut și integrări. Stabilim un termen înainte de începerea proiectului.",
  ],
  [
    "Am nevoie de domeniu și găzduire?",
    "Da. Domeniul este adresa site-ului, iar găzduirea este locul în care sunt păstrate fișierele. Discutăm opțiunile și costurile înainte de lansare.",
  ],
  [
    "Pot modifica site-ul după lansare?",
    "Da. Stabilim ce poți modifica direct și pentru ce actualizări ai nevoie de suport tehnic.",
  ],
  [
    "Bugetul reclamelor este inclus?",
    "Bugetul publicitar se achită separat, direct către platformele pe care rulezi reclamele.",
  ],
  [
    "Puteți moderniza un site existent?",
    "Da. Verificăm platforma, accesul tehnic și structura paginilor, apoi stabilim ce păstrăm și ce merită refăcut.",
  ],
  [
    "Oferiți mentenanță?",
    "Da. Pachetul CARE include mici modificări de conținut, verificări tehnice și suport de bază.",
  ],
] as const;

function Finder() {
  const [need, setNeed] = useState<(typeof needs)[number]>(needs[0]);
  const service = solutions[need.solution];
  return (
    <section className="df-finder">
      <Container className="df-split-inner">
        <fieldset>
          <legend className="sr-only">Alege obiectivul</legend>
          {needs.map((item) => (
            <label key={item.label}>
              <input
                type="radio"
                name="objective"
                checked={need === item}
                onChange={() => setNeed(item)}
              />
              {item.label}
              <ArrowRight size={18} aria-hidden />
            </label>
          ))}
        </fieldset>
        <div className="df-panel" aria-live="polite">
          <ServiceArt index={need.solution} />
          <Eyebrow>Recomandarea noastră</Eyebrow>
          <h2>{service.title}</h2>
          <p>{need.advice}</p>
          <div className="df-actions">
            <Link
              to="/contact"
              search={{ pachet: service.title + " – " + need.label }}
              className={btnPrimary}
            >
              Discută un proiect <ArrowUpRight size={17} aria-hidden />
            </Link>
            <a className="df-text-link" href={"#" + service.id}>
              Ce include <ArrowRight size={16} aria-hidden />
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}

function ServicesPage() {
  return (
    <>
      <PageIntro
        eyebrow="Servicii"
        title={
          <>
            Ce vrei să obții<span className="df-dot">?</span>
          </>
        }
      >
        Alege obiectivul cel mai apropiat de ce ai în minte și vezi de unde am începe.
      </PageIntro>
      <Finder />
      <section className="df-section df-details">
        <Container>
          <Eyebrow>Servicii în detaliu</Eyebrow>
          {solutions.map((s, i) => (
            <article key={s.id} className="df-split-inner" id={s.id}>
              <div>
                <ServiceArt index={i} />
                <h2>{s.title}</h2>
                <p>{s.detail}</p>
                <Link to="/contact" search={{ pachet: s.title }} className={btnSecondary}>
                  Cere o ofertă <ArrowUpRight size={17} aria-hidden />
                </Link>
              </div>
              <div>
                <ul className="df-ticks">
                  {s.features.map((f) => (
                    <li key={f}>
                      <Check size={18} aria-hidden />
                      {f}
                    </li>
                  ))}
                </ul>
                <p className="df-example">{s.example}</p>
                <Link
                  to={i === 1 ? "/marketing" : "/preturi"}
                  hash={i === 2 ? "marketing" : ""}
                  className="df-text-link"
                >
                  Vezi pachetele <ArrowRight size={16} aria-hidden />
                </Link>
              </div>
            </article>
          ))}
        </Container>
      </section>
      <DesignLab />
      <section className="df-section df-capabilities">
        <Container>
          <h2>
            Ce putem integra<span className="df-dot">.</span>
          </h2>
          <ul>
            {features.map((f) => (
              <li key={f}>
                <Check size={16} aria-hidden />
                {f}
              </li>
            ))}
          </ul>
          <p>
            Stabilim împreună funcționalitățile și eventualele costuri ale integrărilor externe.
          </p>
        </Container>
      </section>
      <section className="df-section df-split">
        <Container>
          <h2>
            Întrebări frecvente<span className="df-dot">.</span>
          </h2>
          <div className="df-accordion">
            {questions.map(([q, a]) => (
              <details key={q}>
                <summary>
                  {q}
                  <Plus size={19} aria-hidden />
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>
      <ProjectCTA />
    </>
  );
}
