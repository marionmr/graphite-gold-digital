import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SmartImage } from "@/components/SmartImage";
import { Container, Eyebrow, btnPrimary, btnSecondary } from "@/components/site/ui";
import { aboutStats, demos, dfPhotos, services, websitePackages } from "@/data/site";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "DIGITAL FLOW | Web Design & Marketing",
      "Construim site-uri care aduc rezultate. Website-uri moderne, design responsive și promovare online pentru afaceri.",
    ),
  component: Index,
});

function Index() {
  return (
    <>
      <section className="relative overflow-hidden">
        <Container className="grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:py-24">
          <div className="order-2 animate-rise lg:order-1">
            <Eyebrow>Web design • Strategie • Prezență online</Eyebrow>
            <h1 className="mt-6 text-[2.6rem] font-extrabold leading-[1.02] tracking-tight text-balance sm:text-6xl xl:text-7xl">
              Construim site-uri care{" "}
              <em className="font-display font-medium text-primary italic">aduc rezultate.</em>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Transformăm ideile și afacerile în experiențe digitale memorabile. Design modern,
              navigare intuitivă și o prezență online care inspiră încredere.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/portofoliu" className={btnPrimary}>
                Explorează portofoliul <ArrowRight className="size-4" aria-hidden />
              </Link>
              <Link to="/contact" className={btnSecondary}>
                Discută un proiect
              </Link>
            </div>
          </div>
          <div className="relative order-1 lg:order-2">
            <SmartImage
              src={dfPhotos.heroWorkspace}
              alt="Spațiu de lucru pentru web design"
              priority
              className="aspect-[4/3] rounded-lg shadow-elegant lg:aspect-[4/5]"
            />
            <span className="absolute bottom-4 left-4 rounded-sm bg-background/85 px-4 py-3 text-[0.65rem] font-semibold tracking-[0.16em] backdrop-blur sm:text-xs">
              IDEI BUNE. EXPERIENȚE DIGITALE MAI BUNE.
            </span>
          </div>
        </Container>
      </section>

      <section className="border-y border-border bg-surface py-16 sm:py-24">
        <Container>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <Eyebrow>Ce facem</Eyebrow>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
                Servicii digitale pentru afacerea ta.
              </h2>
            </div>
            <Link
              to="/servicii"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
            >
              Toate serviciile <ArrowUpRight className="size-4" aria-hidden />
            </Link>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {services.map((s) => (
              <article key={s.title} className="rounded-lg border border-border bg-card p-6 sm:p-7">
                <Eyebrow>{s.eyebrow}</Eyebrow>
                <h3 className="mt-6 text-xl font-bold">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <Eyebrow>Proiecte demonstrative</Eyebrow>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            Branduri. Povești. Experiențe.
          </h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {demos.map((d) => (
              <Link
                key={d.slug}
                to={d.to}
                className="group overflow-hidden rounded-lg border border-border bg-card transition-colors hover:border-primary/60"
              >
                <SmartImage
                  src={d.image}
                  alt={d.alt}
                  fallbackLabel={d.name}
                  className="aspect-[16/10]"
                  imgClassName="transition-transform duration-700 group-hover:scale-105"
                />
                <div className="flex items-center justify-between gap-4 p-5">
                  <div className="min-w-0">
                    <p className="text-[0.65rem] font-bold uppercase tracking-[0.24em] text-primary">
                      {d.category}
                    </p>
                    <h3 className="mt-1 truncate text-lg font-bold">{d.name}</h3>
                  </div>
                  <ArrowUpRight
                    className="size-5 shrink-0 text-muted-foreground transition-colors group-hover:text-primary"
                    aria-hidden
                  />
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-y border-border bg-surface py-16 sm:py-24">
        <Container>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <Eyebrow>Pachete și prețuri</Eyebrow>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
                Alege pachetul potrivit afacerii tale.
              </h2>
            </div>
            <Link
              to="/preturi"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
            >
              Vezi detaliile pachetelor <ArrowUpRight className="size-4" aria-hidden />
            </Link>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {websitePackages.map((p) => (
              <Link
                key={p.name}
                to="/preturi"
                className={
                  "rounded-lg border bg-card p-6 transition-colors hover:border-primary/60 " +
                  (p.featured ? "border-primary" : "border-border")
                }
              >
                <p className="text-sm font-extrabold tracking-[0.14em]">{p.name}</p>
                <p className="mt-3 flex items-baseline gap-2">
                  <span className="text-gold text-3xl font-extrabold">{p.price}</span>
                  <span className="text-sm text-muted-foreground">{p.unit}</span>
                </p>
                <p className="mt-2 text-sm text-muted-foreground">{p.description}</p>
              </Link>
            ))}
          </div>
          <p className="mt-6 text-sm text-muted-foreground">
            Cauți promovare online?{" "}
            <Link to="/marketing" className="font-semibold text-primary hover:underline">
              Vezi pachetele de marketing
            </Link>
          </p>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <Eyebrow>Despre DIGITAL FLOW</Eyebrow>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
              Digitalul trebuie să lucreze pentru afacerea ta.
            </h2>
            <dl className="mt-8 grid max-w-md grid-cols-3 gap-4">
              {aboutStats.map((s) => (
                <div key={s.label}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="text-gold text-3xl font-extrabold">{s.value}</dd>
                  <dd className="mt-1 text-sm text-muted-foreground">{s.label}</dd>
                </div>
              ))}
            </dl>
            <Link to="/despre" className={btnSecondary + " mt-8"}>
              Despre noi
            </Link>
          </div>
          <div className="rounded-lg border border-primary/40 bg-card p-7 sm:p-10">
            <h2 className="font-display text-3xl font-medium italic sm:text-4xl">
              Ai o idee? Hai să-i dăm formă.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Ai nevoie de un website, de promovare online sau de ambele? Spune-ne ce ai în minte și
              discutăm despre proiectul tău.
            </p>
            <Link to="/contact" className={btnPrimary + " mt-7"}>
              Trimite o cerere de ofertă
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
