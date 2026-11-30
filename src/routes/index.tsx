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
        <Container className="grid items-center gap-6 py-9 sm:py-12 lg:grid-cols-[1.15fr_1fr] lg:gap-10 lg:py-16">
          <div className="df-home-intro">
            <Eyebrow>Independent digital studio / România</Eyebrow>
            <h1 className="mt-4 text-[2.35rem] font-extrabold leading-[1.02] tracking-tight text-balance sm:text-4xl xl:text-6xl">
              <span className="block text-[#F5F5F7]">Afacerea ta merită</span><span className="mt-1 block df-hero-accent">să fie remarcată.</span>
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Website-uri moderne, promovare online și vizibilitate pentru afacerea ta. Transformăm ideile în experiențe digitale care atrag atenția.
            </p>
            <div className="df-home-actions mt-5 flex flex-wrap gap-2">
              <Link to="/servicii" className={btnPrimary}>
                Descoperă serviciile <ArrowRight className="size-4" aria-hidden />
              </Link>
              <Link to="/contact" className={btnSecondary}>
                Discută un proiect
              </Link>
            </div>
          </div>
          <div className="df-home-visual relative">
            <SmartImage
              src={dfPhotos.heroWorkspace}
              alt="Spațiu de lucru pentru web design"
              priority
              className="aspect-[16/10] lg:aspect-[5/4]"
              imgClassName="saturate-[1.12] contrast-[1.05]"
            />
            <span className="df-hero-caption absolute bottom-4 left-4 right-4 border-l-2 border-[#91A7FF] bg-[#101114]/90 px-4 py-3 text-[0.65rem] font-semibold tracking-[0.16em] text-white backdrop-blur sm:right-auto sm:text-xs">
              DESIGN / STRATEGIE / TEHNOLOGIE
            </span>
          </div>
        </Container>
      </section>

      <section className="border-y border-border bg-surface py-9 sm:py-14">
        <Container>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <Eyebrow>Ce facem</Eyebrow>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-4xl">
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
          <div className="mt-6 grid gap-3 md:grid-cols-3">
            {services.map((s) => (
              <article key={s.title} className="border-t border-border pt-4">
                <Eyebrow>{s.eyebrow}</Eyebrow>
                <h3 className="mt-2 text-lg font-bold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-9 sm:py-14">
        <Container>
          <Eyebrow>Cum te ajutăm</Eyebrow>
          <h2 className="mt-4 max-w-3xl text-3xl sm:text-4xl">De la vizibilitate la oportunități reale.</h2>
          <div className="mt-6 grid gap-x-8 gap-y-4 md:grid-cols-2">
            {[
              {n:"01",title:"Un website care inspiră încredere",text:"Prezentăm clar serviciile tale, optimizăm experiența pe telefon și simplificăm drumul către contact, programare sau cerere de ofertă."},
              {n:"02",title:"Promovare către publicul potrivit",text:"Configurăm și administrăm campanii pe Facebook, Instagram, TikTok și Google, în funcție de obiectivele și bugetul afacerii tale."},
              {n:"03",title:"Vizibilitate în căutările locale",text:"Te ajutăm să îți organizezi și optimizezi profilul Google Business, astfel încât oamenii să găsească mai ușor informațiile despre afacerea ta."},
              {n:"04",title:"Suport și evoluție după lansare",text:"Oferim mentenanță și actualizări pentru ca website-ul să rămână relevant pe măsură ce afacerea ta se dezvoltă."}
            ].map(item=><article key={item.n} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-x-2 border-t border-border pt-4"><span className="pt-1 text-xs text-primary">{item.n}</span><div><h3 className="text-lg">{item.title}</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p></div></article>)}
          </div>
          <Link to="/marketing" className={btnSecondary+" mt-6"}>Descoperă serviciile de promovare <ArrowUpRight className="size-4" aria-hidden /></Link>
        </Container>
      </section>
      <section className="border-y border-border bg-surface py-9 sm:py-14">
        <Container>
          <Eyebrow>Procesul nostru</Eyebrow>
          <h2 className="mt-2 text-2xl sm:text-4xl">Simplu, de la idee la lansare.</h2>
          <ol className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {[
              ["Înțelegem afacerea","Discutăm obiectivele, publicul și nevoile tale."],
              ["Stabilim direcția","Propunem structura, designul și serviciile potrivite."],
              ["Construim și verificăm","Realizăm proiectul și verificăm experiența pe diferite dispozitive."],
              ["Lansăm și optimizăm","Publicăm proiectul și stabilim pașii următori."]
            ].map(([title,description],i)=><li key={title} className="border-t border-border pt-5"><span className="text-primary text-sm">0{i+1}</span><h3 className="mt-2 text-base">{title}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{description}</p></li>)}
          </ol>
          <Link to="/portofoliu" className={btnSecondary+" mt-6"}>Explorează portofoliul <ArrowRight className="size-4" aria-hidden /></Link>
        </Container>
      </section>

      <section className="py-9 sm:py-14">
        <Container className="grid items-center gap-6 lg:grid-cols-2 lg:gap-10">
          <div>
            <Eyebrow>Despre DIGITAL FLOW</Eyebrow>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-4xl">
              Digitalul trebuie să lucreze pentru afacerea ta.
            </h2>
            <dl className="mt-5 grid max-w-md grid-cols-3 gap-4">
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
          <div className="border-t border-border pt-5">
            <h2 className="font-display text-2xl font-medium sm:text-3xl">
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
