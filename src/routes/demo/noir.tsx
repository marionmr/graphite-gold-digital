import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { SmartImage } from "@/components/SmartImage";
import { DemoLeadForm } from "@/components/demo/DemoLeadForm";
import { pageHead } from "@/lib/seo";
import { noirPhotos as p } from "@/data/photos";

const nav = [
  { href: "#servicii", label: "Servicii" },
  { href: "#pachete", label: "Pachete" },
  { href: "#galerie", label: "Galerie" },
  { href: "#proces", label: "Proces" },
  { href: "#programare", label: "Programare" },
] as const;

export const Route = createFileRoute("/demo/noir")({
  head: () =>
    pageHead(
      "NOIR Detail Studio | Demo DIGITAL FLOW",
      "Concept demonstrativ premium pentru detailing auto.",
    ),
  component: NoirDemo,
});

const services = [
  {
    img: p.noirFoamWash,
    title: "Spălare & decontaminare",
    text: "Spălare cu spumă activă, decontaminare chimică și mecanică a vopselei pentru o bază perfect curată.",
  },
  {
    img: p.noirMachinePolish,
    title: "Polish & corecție vopsea",
    text: "Îndepărtarea zgârieturilor fine și a hologramelor prin polish în mai mulți pași, cu măsurare a vopselei.",
  },
  {
    img: p.noirCeramicCoating,
    title: "Strat ceramic",
    text: "Protecție de lungă durată, luciu profund și respingerea murdăriei pentru caroserie și jante.",
  },
  {
    img: p.leatherSeats,
    title: "Detailing interior",
    text: "Curățare profundă a pieilor și tapiteriilor, hidratare și protecție pentru bord și ornamente.",
  },
] as const;

const packages: { name: string; price: string; featured?: boolean; features: string[] }[] = [
  {
    name: "ESSENTIAL",
    price: "de la 350 lei",
    features: [
      "Spălare premium cu spumă",
      "Decontaminare caroserie",
      "Aplicare sealant",
      "Curățare roți și anvelope",
    ],
  },
  {
    name: "SIGNATURE",
    price: "de la 900 lei",
    featured: true,
    features: [
      "Tot din Essential",
      "Polish în una–două trepte",
      "Ceară sau sealant de lungă durată",
      "Detailing interior complet",
    ],
  },
  {
    name: "NOIR ELITE",
    price: "de la 1.800 lei",
    features: [
      "Corecție vopsea completă",
      "Strat ceramic 9H",
      "Protecție jante și geamuri",
      "Verificare de urmărire",
    ],
  },
] as const;

const process = [
  {
    n: "01",
    title: "Inspecție",
    text: "Evaluăm starea vopselei sub lumină profesională și stabilim pașii de lucru.",
  },
  {
    n: "02",
    title: "Pregătire",
    text: "Spălare profundă și decontaminare, până la suprafață perfect curată.",
  },
  {
    n: "03",
    title: "Corecție",
    text: "Polish în trepte, cu verificarea rezultatului la fiecare etapă.",
  },
  {
    n: "04",
    title: "Protecție",
    text: "Aplicăm protecția stabilită și predăm mașina la standard NOIR.",
  },
] as const;

function NoirDemo() {
  return (
    <div className="theme-noir lg:pl-56 min-h-dvh bg-background font-sans text-foreground">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-[#111318] text-white lg:fixed lg:inset-y-0 lg:left-0 lg:w-56 lg:border-r lg:border-white/15">
        <div className="flex items-center justify-between p-5 lg:h-full lg:flex-col lg:items-start lg:justify-start lg:gap-12">
          <a href="#top" className="font-brand text-xl tracking-widest">
            NOIR.
          </a>
          <nav aria-label="Navigare NOIR" className="hidden lg:grid gap-2 w-full">
            <a href="#servicii" className="block px-3 py-3 hover:underline">
              01 / Servicii
            </a>
            <a href="#pachete" className="block px-3 py-3 hover:underline">
              02 / Pachete
            </a>
            <a href="#galerie" className="block px-3 py-3 hover:underline">
              03 / Galerie
            </a>
            <a href="#proces" className="block px-3 py-3 hover:underline">
              04 / Proces
            </a>
            <a href="#programare" className="block px-3 py-3 hover:underline">
              05 / Programare
            </a>
          </nav>
          <details className="lg:hidden">
            <summary className="cursor-pointer">Meniu ☰</summary>
            <nav className="absolute right-0 top-full bg-[#111318] p-4">
              <a href="#servicii" className="block px-3 py-3 hover:underline">
                Servicii
              </a>
              <a href="#pachete" className="block px-3 py-3 hover:underline">
                Pachete
              </a>
              <a href="#galerie" className="block px-3 py-3 hover:underline">
                Galerie
              </a>
              <a href="#proces" className="block px-3 py-3 hover:underline">
                Proces
              </a>
              <a href="#programare" className="block px-3 py-3 hover:underline">
                Programare
              </a>
            </nav>
          </details>
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <SmartImage
            src={p.heroBlackSilhouette}
            alt="Siluetă neagră de automobil într-un studio întunecat"
            priority
            className="absolute inset-0 h-full"
          />
          <div className="absolute inset-0 bg-linear-to-r from-background via-background/85 to-background/40" />
          <div className="relative mx-auto grid min-h-[calc(100dvh-5rem)] w-full max-w-6xl items-center px-5 py-24 sm:px-8">
            <div className="max-w-2xl animate-rise">
              <p className="text-[0.7rem] font-bold uppercase tracking-[0.34em] text-primary">
                Premium auto detailing
              </p>
              <h1 className="mt-6 font-display text-4xl leading-[1.05] tracking-wide text-balance uppercase sm:text-6xl">
                Întunericul <span className="text-primary">revelă</span> fiecare detaliu.
              </h1>
              <p className="mt-6 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                Studio dedicat îngrijirii automobilelor exigente: corecție vopsea, strat ceramic și
                interior reimprospătat, lucrate la standard de concurs.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#programare"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-primary px-7 text-xs font-bold uppercase tracking-[0.16em] text-primary-foreground transition-[filter,transform] hover:brightness-110 active:scale-[0.98]"
                >
                  Programează-te <ArrowRight className="size-4" aria-hidden />
                </a>
                <a
                  href="#pachete"
                  className="inline-flex min-h-12 items-center justify-center rounded-md border border-foreground/30 px-7 text-xs font-bold uppercase tracking-[0.16em] transition-colors hover:border-primary hover:text-primary"
                >
                  Vezi pachetele
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="servicii" className="border-t border-border py-20 sm:py-28">
          <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
            <p className="text-[0.7rem] font-bold uppercase tracking-[0.3em] text-primary">
              Servicii
            </p>
            <h2 className="mt-4 font-display text-3xl tracking-wide uppercase sm:text-4xl">
              Fiecare suprafață, tratată ca un finiş.
            </h2>
            <div className="mt-12 grid gap-5 sm:grid-cols-2">
              {services.map((s) => (
                <article
                  key={s.title}
                  className="group overflow-hidden rounded-md border border-border bg-card"
                >
                  <SmartImage
                    src={s.img}
                    alt={s.title}
                    fallbackLabel="NOIR"
                    className="aspect-[16/9]"
                    imgClassName="transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="p-6">
                    <h3 className="font-display text-lg tracking-wider uppercase">{s.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Packages */}
        <section id="pachete" className="border-t border-border bg-surface py-20 sm:py-28">
          <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
            <p className="text-[0.7rem] font-bold uppercase tracking-[0.3em] text-primary">
              Pachete
            </p>
            <h2 className="mt-4 font-display text-3xl tracking-wide uppercase sm:text-4xl">
              Alege nivelul de îngrijire.
            </h2>
            <p className="mt-3 text-sm text-muted-foreground">
              Prețuri orientative, de demontrație; oferta finală se comunică la inspecție.
            </p>
            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {packages.map((pk) => (
                <article
                  key={pk.name}
                  className={
                    "flex flex-col rounded-md border p-7 " +
                    (pk.featured
                      ? "border-primary bg-card shadow-elegant"
                      : "border-border bg-card")
                  }
                >
                  <p className="font-display text-sm tracking-[0.24em] uppercase">{pk.name}</p>
                  <p className="mt-4 text-2xl font-bold">{pk.price}</p>
                  <ul className="mt-6 flex-1 space-y-3">
                    {pk.features.map((f) => (
                      <li key={f} className="flex gap-2.5 text-sm text-muted-foreground">
                        <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#programare"
                    className={
                      "mt-8 inline-flex min-h-11 items-center justify-center rounded-md text-xs font-bold uppercase tracking-[0.14em] " +
                      (pk.featured
                        ? "bg-primary px-5 text-primary-foreground hover:brightness-110"
                        : "border border-foreground/30 px-5 hover:border-primary hover:text-primary")
                    }
                  >
                    Programează-te
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery + before/after */}
        <section id="galerie" className="border-t border-border py-20 sm:py-28">
          <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
            <p className="text-[0.7rem] font-bold uppercase tracking-[0.3em] text-primary">
              Galerie
            </p>
            <h2 className="mt-4 font-display text-3xl tracking-wide uppercase sm:text-4xl">
              Înainte și după detailing.
            </h2>

            <p className="mt-3 text-sm text-muted-foreground">
              Simulare vizuală pentru acest concept demonstrativ.
            </p>
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              <figure className="overflow-hidden rounded-md border border-border">
                <SmartImage
                  src={p.noirBefore}
                  alt="Mașină înainte de detailing, cu vopsea ternă"
                  className="aspect-[4/3]"
                  fallbackLabel="Înainte"
                />
                <figcaption className="bg-card px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">
                  Înainte
                </figcaption>
              </figure>
              <figure className="overflow-hidden rounded-md border border-border">
                <SmartImage
                  src={p.noirAfter}
                  alt="Mașină după detailing, cu luciu profund"
                  className="aspect-[4/3]"
                  fallbackLabel="După"
                />
                <figcaption className="bg-card px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-primary">
                  După
                </figcaption>
              </figure>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {[p.black911, p.darkAmg, p.headlightDetail, p.pressureRinse].map((img, i) => (
                <SmartImage
                  key={i}
                  src={img}
                  alt="Automobil detaliat în studio"
                  fallbackLabel="NOIR"
                  className="aspect-[3/4] rounded-md border border-border"
                  imgClassName="transition-transform duration-700 hover:scale-105"
                />
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section id="proces" className="border-t border-border bg-surface py-20 sm:py-28">
          <div className="mx-auto grid w-full max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.1fr] lg:items-center">
            <SmartImage
              src={p.studioLights}
              alt="Studio de detailing cu lumini profesionale"
              className="aspect-[4/5] rounded-md"
              fallbackLabel="Studio NOIR"
            />
            <div>
              <p className="text-[0.7rem] font-bold uppercase tracking-[0.3em] text-primary">
                Proces
              </p>
              <h2 className="mt-4 font-display text-3xl tracking-wide uppercase sm:text-4xl">
                Patru pași, zero compromisuri.
              </h2>
              <ol className="mt-10 space-y-7">
                {process.map((s) => (
                  <li key={s.n} className="border-l-2 border-primary/60 pl-5">
                    <span className="text-xs font-bold tracking-[0.24em] text-primary">{s.n}</span>
                    <h3 className="mt-1 font-display text-base tracking-widest uppercase">
                      {s.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* Booking */}
        <section id="programare" className="border-t border-border py-20 sm:py-28">
          <div className="mx-auto grid w-full max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.1fr]">
            <div>
              <p className="text-[0.7rem] font-bold uppercase tracking-[0.3em] text-primary">
                Programare
              </p>
              <h2 className="mt-4 font-display text-3xl tracking-wide uppercase sm:text-4xl">
                Rezervă-ți un loc <span className="text-primary">în studio.</span>
              </h2>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-muted-foreground">
                Spune-ne modelul mașinii și ce serviciu îți dorești. Îți confirmăm intervalul și
                pregătim planul de lucru.
              </p>
              <SmartImage
                src={p.dashboardInterior}
                alt="Interior de automobil îngrijit"
                className="mt-8 aspect-[16/10] rounded-md"
                fallbackLabel="NOIR"
              />
            </div>
            <div className="rounded-md border border-border bg-card p-7 sm:p-9">
              <DemoLeadForm
                business="NOIR Detail Studio"
                serviceLabel="Serviciul dorit"
                serviceOptions={[
                  "Spălare premium",
                  "Polish & corecție",
                  "Strat ceramic",
                  "Detailing interior",
                  "Pachet complet",
                ]}
                submitLabel="Trimite cererea"
              />
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-surface">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p className="font-brand text-base font-bold tracking-[0.3em]">
            NOIR<span className="text-primary">.</span>
          </p>
          <nav
            aria-label="Footer NOIR"
            className="flex flex-wrap gap-x-6 gap-y-2 text-xs uppercase tracking-[0.14em] text-muted-foreground"
          >
            {nav.map((l) => (
              <a key={l.href} href={l.href} className="hover:text-foreground">
                {l.label}
              </a>
            ))}
          </nav>
        </div>
        <div className="border-t border-border">
          <p className="mx-auto w-full max-w-6xl px-5 py-5 text-xs text-muted-foreground sm:px-8">
            Concept demonstrativ realizat de DIGITAL FLOW. Prețurile sunt orientative, nu sunt
            afaceri sau oferte reale.
          </p>
        </div>
      </footer>
    </div>
  );
}
