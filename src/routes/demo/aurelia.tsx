import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import { SmartImage } from "@/components/SmartImage";
import { DemoLeadForm } from "@/components/demo/DemoLeadForm";
import { pageHead } from "@/lib/seo";
import { aureliaPhotos as p } from "@/data/photos";

export const Route = createFileRoute("/demo/aurelia")({
  head: () =>
    pageHead(
      "AURELIA Beauty Studio | Demo DIGITAL FLOW",
      "Concept demonstrativ pentru un salon de frumusețe premium.",
    ),
  component: AureliaDemo,
});

const nav = [
  { href: "#servicii", label: "Servicii" },
  { href: "#tarife", label: "Tarife" },
  { href: "#galerie", label: "Galerie" },
  { href: "#despre", label: "Despre" },
  { href: "#programare", label: "Programare" },
] as const;

const services = [
  {
    img: p.facialTreatment,
    title: "Tratamente faciale",
    text: "Ritualuri de îngrijire adaptate tipului tău de ten, cu produse profesionale de skin-tech.",
  },
  {
    img: p.hairStyling,
    title: "Coafură & styling",
    text: "Tunsori, brasaj și aranjări pentru evenimente, într-o atmosferă relaxată.",
  },
  {
    img: p.manicure,
    title: "Manichiură & pedichiură",
    text: "Forme impecabile, nuanțe la curent cu tendințele și îngrijire completă a mâinilor și picioarelor.",
  },
  {
    img: p.massage,
    title: "Masaj & spa",
    text: "Momente de răsfăț care eliberează tensiunea și reface energia zilelor pline.",
  },
] as const;

const prices = [
  {
    name: "Ritual facial",
    price: "de la 180 lei",
    items: ["Curățare și analiză a tenului", "Masaj facial și mască", "Recomandări de îngrijire"],
  },
  {
    name: "Coafură",
    price: "de la 120 lei",
    items: ["Consultanță de imagine", "Spălare și brasaj", "Aranjare pentru evenimente"],
  },
  {
    name: "Manichiură",
    price: "de la 90 lei",
    items: ["Formare și lustruire", "Aplicare ojă semipermanentă", "Îngrijirea cuticulelor"],
  },
  {
    name: "Masaj relaxant",
    price: "de la 150 lei",
    items: [
      "Masaj complet al corpului",
      "Uleiuri esențiale la alegere",
      "Timp de relaxare în zona de spa",
    ],
  },
] as const;

const team = [
  { img: p.teamStylist, name: "Stylist senior", role: "Coafură & styling" },
  { img: p.teamCosmetician, name: "Cosmetician", role: "Tratamente faciale" },
  { img: p.teamNails, name: "Nail artist", role: "Manichiură & pedichiură" },
] as const;

function AureliaDemo() {
  return (
    <div className="theme-aurelia min-h-dvh bg-background font-sans text-foreground">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-5 sm:h-20 sm:px-8">
          <a href="#top" className="font-brand text-xl tracking-[0.18em] sm:text-2xl">
            AURELIA
          </a>
          <nav
            aria-label="Navigare AURELIA"
            className="hidden items-center gap-7 text-sm font-medium md:flex"
          >
            {nav.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-muted-foreground transition-colors hover:text-foreground"
              >
                {l.label}
              </a>
            ))}
          </nav>
          <a
            href="#programare"
            className="inline-flex min-h-10 items-center rounded-full bg-primary px-5 text-xs font-semibold tracking-[0.12em] uppercase text-primary-foreground hover:brightness-110"
          >
            Programare
          </a>
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <SmartImage
            src={p.heroSalon}
            alt="Interior luminos de salon de frumusețe"
            priority
            className="absolute inset-0 h-full"
          />
          <div className="absolute inset-0 bg-linear-to-r from-background via-background/80 to-background/30" />
          <div className="relative mx-auto grid min-h-[calc(100dvh-5rem)] w-full max-w-6xl items-center px-5 py-24 sm:px-8">
            <div className="max-w-2xl animate-rise">
              <p className="flex items-center gap-2 text-[0.7rem] font-semibold uppercase tracking-[0.3em] text-primary">
                <Sparkles className="size-4" aria-hidden /> Beauty studio
              </p>
              <h1 className="mt-6 font-display text-5xl leading-[1.05] text-balance italic sm:text-6xl">
                Frumusețea ta, <span className="text-primary">ritualul</span> nostru.
              </h1>
              <p className="mt-6 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                Un studio luminos, unde fiecare programare este un moment al zilei în care te ocupi
                doar de tine.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#programare"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-8 text-xs font-semibold uppercase tracking-[0.14em] text-primary-foreground transition-[filter,transform] hover:brightness-110 active:scale-[0.98]"
                >
                  Programează-te <ArrowRight className="size-4" aria-hidden />
                </a>
                <a
                  href="#tarife"
                  className="inline-flex min-h-12 items-center justify-center rounded-full border border-foreground/25 px-8 text-xs font-semibold uppercase tracking-[0.14em] transition-colors hover:border-primary hover:text-primary"
                >
                  Vezi tarifele
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="servicii" className="py-20 sm:py-28">
          <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.3em] text-primary">
              Servicii
            </p>
            <h2 className="mt-4 max-w-xl font-display text-4xl text-balance italic sm:text-5xl">
              Tot ce înseamnă îngrijire, sub un acoperiș.
            </h2>
            <div className="mt-12 grid gap-5 sm:grid-cols-2">
              {services.map((s) => (
                <article
                  key={s.title}
                  className="group overflow-hidden rounded-2xl border border-border bg-card"
                >
                  <SmartImage
                    src={s.img}
                    alt={s.title}
                    fallbackLabel="AURELIA"
                    className="aspect-[16/10]"
                    imgClassName="transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="p-6 sm:p-7">
                    <h3 className="font-display text-2xl italic">{s.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Prices */}
        <section id="tarife" className="border-y border-border bg-surface py-20 sm:py-28">
          <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.3em] text-primary">
              Tarife
            </p>
            <h2 className="mt-4 font-display text-4xl italic sm:text-5xl">Ritualuri și tarife.</h2>
            <p className="mt-3 text-sm text-muted-foreground">
              Prețuri orientative, de demonstrație.
            </p>
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {prices.map((c) => (
                <article
                  key={c.name}
                  className="flex flex-col rounded-2xl border border-border bg-card p-6"
                >
                  <h3 className="font-display text-xl italic">{c.name}</h3>
                  <p className="mt-3 text-lg font-semibold text-primary">{c.price}</p>
                  <ul className="mt-4 flex-1 space-y-2.5">
                    {c.items.map((it) => (
                      <li key={it} className="flex gap-2 text-sm text-muted-foreground">
                        <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                        <span>{it}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery */}
        <section id="galerie" className="py-20 sm:py-28">
          <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.3em] text-primary">
              Galerie
            </p>
            <h2 className="mt-4 font-display text-4xl italic sm:text-5xl">Momente din studio.</h2>
            <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {[p.coverSalon, p.nailsPastel, p.spaStill, p.serumDrop].map((img, i) => (
                <SmartImage
                  key={i}
                  src={img}
                  alt="Detaliu din studio-ul AURELIA"
                  fallbackLabel="AURELIA"
                  className={
                    "rounded-2xl border border-border " +
                    (i % 2 === 0 ? "aspect-[3/4]" : "aspect-[3/4] sm:mt-8")
                  }
                  imgClassName="transition-transform duration-700 hover:scale-105"
                />
              ))}
            </div>
            <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3">
              {[p.hairWaves, p.hairTools, p.pedicure].map((img, i) => (
                <SmartImage
                  key={i}
                  src={img}
                  alt="Serviciu de frumusețe AURELIA"
                  fallbackLabel="AURELIA"
                  className="aspect-[4/3] rounded-2xl border border-border"
                  imgClassName="transition-transform duration-700 hover:scale-105"
                />
              ))}
            </div>
          </div>
        </section>

        {/* About */}
        <section id="despre" className="border-y border-border bg-surface py-20 sm:py-28">
          <div className="mx-auto grid w-full max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:items-center">
            <div>
              <p className="text-[0.7rem] font-semibold uppercase tracking-[0.3em] text-primary">
                Despre AURELIA
              </p>
              <h2 className="mt-4 font-display text-4xl text-balance italic sm:text-5xl">
                Un studio gândit ca o pauză de răsuflare.
              </h2>
              <p className="mt-6 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                Lumini calde, texturi naturale și o echipă care ascultă înainte de toate. Fiecare
                detaliu din studio este ales ca tehnologia să lucreze, iar tu să te simți bine.
              </p>
              <div className="mt-10 grid gap-5 sm:grid-cols-3">
                {team.map((m) => (
                  <div key={m.name}>
                    <SmartImage
                      src={m.img}
                      alt={m.role}
                      fallbackLabel="AURELIA"
                      className="aspect-[3/4] rounded-2xl"
                    />
                    <h3 className="mt-3 font-display text-lg italic">{m.name}</h3>
                    <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
                      {m.role}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            <SmartImage
              src={p.makeupProducts}
              alt="Produse de machiaj aranjate"
              className="aspect-[4/5] rounded-2xl"
              fallbackLabel="AURELIA"
            />
          </div>
        </section>

        {/* Booking */}
        <section id="programare" className="py-20 sm:py-28">
          <div className="mx-auto grid w-full max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.1fr]">
            <div>
              <p className="text-[0.7rem] font-semibold uppercase tracking-[0.3em] text-primary">
                Programare
              </p>
              <h2 className="mt-4 font-display text-4xl text-balance italic sm:text-5xl">
                Păstrează-ți <span className="text-primary">momentul</span> de răsfăț.
              </h2>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-muted-foreground">
                Alege ritualul și ziua dorită, iar noi revenim cu confirmarea intervalului.
              </p>
              <SmartImage
                src={p.faceMask}
                alt="Masă de tratamente în studio"
                className="mt-8 aspect-[16/10] rounded-2xl"
                fallbackLabel="AURELIA"
              />
            </div>
            <div className="rounded-2xl border border-border bg-card p-7 sm:p-9">
              <DemoLeadForm
                business="AURELIA Beauty Studio"
                serviceLabel="Ritualul dorit"
                serviceOptions={[
                  "Tratament facial",
                  "Coafură & styling",
                  "Manichiură",
                  "Pedichiură",
                  "Masaj & spa",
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
          <p className="font-brand text-xl tracking-[0.18em]">AURELIA</p>
          <nav
            aria-label="Footer AURELIA"
            className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground"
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
