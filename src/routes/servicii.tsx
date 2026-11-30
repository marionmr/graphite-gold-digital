import { createFileRoute, Link } from "@tanstack/react-router";
import { Code2, MonitorSmartphone, Wrench } from "lucide-react";
import { SmartImage } from "@/components/SmartImage";
import { Container, Eyebrow, PageIntro, btnPrimary, btnSecondary } from "@/components/site/ui";
import { dfPhotos, services } from "@/data/site";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/servicii")({
  head: () =>
    pageHead(
      "Servicii | DIGITAL FLOW",
      "Site-uri de prezentare, design responsive și mentenanță website pentru afacerea ta.",
    ),
  component: ServicesPage,
});

const icons = [Code2, MonitorSmartphone, Wrench];

const steps = [
  {
    n: "01",
    title: "Discuție",
    text: "Ne spui ce face afacerea ta și ce vrei să obții cu site-ul.",
  },
  { n: "02", title: "Concept", text: "Propunem structura paginilor și direcția vizuală." },
  {
    n: "03",
    title: "Realizare",
    text: "Construim site-ul și îl verificăm pe telefon, tabletă și desktop.",
  },
  { n: "04", title: "Lansare", text: "Publicăm site-ul și rămânem disponibili pentru modificări." },
];

function ServicesPage() {
  return (
    <>
      <PageIntro eyebrow="Ce facem" title="Servicii digitale pentru afacerea ta.">
        De la primul website până la mentenanța lui de zi cu zi.
      </PageIntro>

      <section className="py-16 sm:py-20">
        <Container className="grid gap-4 md:grid-cols-3">
          {services.map((s, i) => {
            const Icon = icons[i] ?? Code2;
            return (
              <article
                key={s.title}
                className="flex flex-col rounded-lg border border-border bg-card p-7"
              >
                <span className="grid size-12 place-items-center rounded-md bg-accent text-accent-foreground">
                  <Icon className="size-6" aria-hidden />
                </span>
                <Eyebrow className="mt-8">{s.eyebrow}</Eyebrow>
                <h2 className="mt-3 text-2xl font-bold">{s.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
              </article>
            );
          })}
        </Container>
      </section>

      <section className="border-y border-border bg-surface py-16 sm:py-24">
        <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <SmartImage
            src={dfPhotos.designProcess}
            alt="Schițe de interfață pentru un website"
            className="aspect-[4/3] rounded-lg"
          />
          <div>
            <Eyebrow>Cum lucrăm</Eyebrow>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
              De la idee la site publicat.
            </h2>
            <ol className="mt-8 grid gap-5 sm:grid-cols-2">
              {steps.map((s) => (
                <li key={s.n} className="border-l-2 border-primary/50 pl-4">
                  <span className="text-xs font-bold tracking-[0.2em] text-primary">{s.n}</span>
                  <h3 className="mt-1 font-bold">{s.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container className="flex flex-col items-start justify-between gap-6 rounded-lg border border-border bg-card p-7 sm:p-10 md:flex-row md:items-center">
          <div>
            <h2 className="text-2xl font-extrabold sm:text-3xl">Vrei și promovare online?</h2>
            <p className="mt-2 text-muted-foreground">
              Reclame Facebook, Instagram, TikTok și Google, plus Google Business Profile.
            </p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Link to="/marketing" className={btnSecondary}>
              Marketing
            </Link>
            <Link to="/preturi" className={btnPrimary}>
              Vezi prețurile
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
