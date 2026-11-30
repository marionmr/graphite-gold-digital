import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SmartImage } from "@/components/SmartImage";
import { Container, Eyebrow, btnPrimary, btnSecondary } from "@/components/site/ui";
import { aboutStats, dfPhotos, services } from "@/data/site";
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
        <Container className="grid items-center gap-10 py-16 sm:py-20 lg:grid-cols-[1.15fr_1fr] lg:gap-16 lg:py-28">
          <div className="animate-rise">
            <Eyebrow>Independent digital studio / România</Eyebrow>
            <h1 className="mt-6 text-[2.8rem] font-extrabold leading-[1.02] tracking-tight text-balance sm:text-6xl xl:text-7xl">
              <span className="block text-[#F5F5F7]">Afacerea ta merită</span><span className="mt-2 block df-hero-accent">să fie remarcată.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Un website care atrage atenția. O strategie care te face vizibil. Construim experiențe digitale care transformă interesul în oportunități pentru afacerea ta.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/servicii" className={btnPrimary}>
                Descoperă serviciile <ArrowRight className="size-4" aria-hidden />
              </Link>
              <Link to="/contact" className={btnSecondary}>
                Discută un proiect
              </Link>
            </div>
          </div>
          <div className="relative ">
            <SmartImage
              src={dfPhotos.heroWorkspace}
              alt="Spațiu de lucru pentru web design"
              priority
              className="aspect-[4/3] lg:aspect-[4/5]"
              imgClassName="saturate-[1.12] contrast-[1.05]"
            />
            <span className="df-hero-caption absolute bottom-4 left-4 right-4 border-l-2 border-[#91A7FF] bg-[#101114]/90 px-4 py-3 text-[0.65rem] font-semibold tracking-[0.16em] text-white backdrop-blur sm:right-auto sm:text-xs">
              DESIGN / STRATEGIE / TEHNOLOGIE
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
          <div className="mt-10 df-editorial-list">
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
          <Eyebrow>Cum te ajutăm</Eyebrow>
          <h2 className="mt-4 max-w-3xl text-3xl sm:text-5xl">De la vizibilitate la oportunități reale.</h2>
          <div className="mt-10 grid gap-10 md:grid-cols-2">
            {[
              {n:"01",title:"Un website care inspiră încredere",text:"Prezentăm clar serviciile tale, optimizăm experiența pe telefon și simplificăm drumul către contact, programare sau cerere de ofertă."},
              {n:"02",title:"Promovare către publicul potrivit",text:"Configurăm și administrăm campanii pe Facebook, Instagram, TikTok și Google, în funcție de obiectivele și bugetul afacerii tale."},
              {n:"03",title:"Vizibilitate în căutările locale",text:"Te ajutăm să îți organizezi și optimizezi profilul Google Business, astfel încât oamenii să găsească mai ușor informațiile despre afacerea ta."},
              {n:"04",title:"Suport și evoluție după lansare",text:"Oferim mentenanță și actualizări pentru ca website-ul să rămână relevant pe măsură ce afacerea ta se dezvoltă."}
            ].map(item=><article key={item.n} className="border-t border-border pt-6"><span className="text-sm text-primary">{item.n}</span><h3 className="mt-4 text-2xl">{item.title}</h3><p className="mt-3 leading-relaxed text-muted-foreground">{item.text}</p></article>)}
          </div>
          <Link to="/marketing" className={btnSecondary+" mt-10"}>Descoperă serviciile de promovare <ArrowUpRight className="size-4" aria-hidden /></Link>
        </Container>
      </section>
      <section className="border-y border-border bg-surface py-16 sm:py-24">
        <Container>
          <Eyebrow>Procesul nostru</Eyebrow>
          <h2 className="mt-4 text-3xl sm:text-5xl">Simplu, de la idee la lansare.</h2>
          <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Înțelegem afacerea","Discutăm obiectivele, publicul și nevoile tale."],
              ["Stabilim direcția","Propunem structura, designul și serviciile potrivite."],
              ["Construim și verificăm","Realizăm proiectul și verificăm experiența pe diferite dispozitive."],
              ["Lansăm și optimizăm","Publicăm proiectul și stabilim pașii următori."]
            ].map(([title,description],i)=><li key={title} className="border-t border-border pt-5"><span className="text-primary text-sm">0{i+1}</span><h3 className="mt-4 text-xl">{title}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{description}</p></li>)}
          </ol>
          <Link to="/portofoliu" className={btnSecondary+" mt-10"}>Explorează portofoliul <ArrowRight className="size-4" aria-hidden /></Link>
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
          <div className="border-t border-border pt-8">
            <h2 className="font-display text-3xl font-medium sm:text-4xl">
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
