import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SmartImage } from "@/components/SmartImage";
import { DemoLeadForm } from "@/components/demo/DemoLeadForm";
import { pageHead } from "@/lib/seo";
import { veroPhotos as p } from "@/data/photos";

export const Route = createFileRoute("/demo/vero")({
  head: () =>
    pageHead(
      "VERO Restaurant | Demo DIGITAL FLOW",
      "Concept demonstrativ pentru un restaurant contemporan.",
    ),
  component: VeroDemo,
});

const nav = [
  { href: "#meniu", label: "Meniu" },
  { href: "#galerie", label: "Galerie" },
  { href: "#poveste", label: "Povestea" },
  { href: "#rezervari", label: "Rezervări" },
] as const;

type Dish = { name: string; desc: string; price: string; img?: string };

const menu: { id: string; label: string; note: string; dishes: Dish[] }[] = [
  {
    id: "antreu",
    label: "Antreuri",
    note: "Porții gândite pentru începutul mesei, de partajat sau nu.",
    dishes: [
      {
        name: "Burrata cu roșii coapte",
        desc: "busuioc fresh, ulei de măsline extravirgin, focaccia",
        price: "38 lei",
        img: p.burrata,
      },
      {
        name: "Salată de vară",
        desc: "verdeturi, avocado, semințe prăjite, vinegretă de lămâie",
        price: "32 lei",
        img: p.saladGreens,
      },
      {
        name: "Bol de somon",
        desc: "somon crud marinat, orez, castraveți, sos ponzu",
        price: "46 lei",
        img: p.salmonBowl,
      },
    ],
  },
  {
    id: "paste",
    label: "Paste",
    note: "Ființe proaspete, făcute în casă în fiecare dimineață.",
    dishes: [
      {
        name: "Tagliatelle al tartufo",
        desc: "cremă de trufe, parmezan maturat, piper negru",
        price: "44 lei",
        img: p.tagliatelle,
      },
      {
        name: "Farfalle al pesto",
        desc: "pesto de busuioc, cartof, fasole verde",
        price: "36 lei",
        img: p.farfallePesto,
      },
      {
        name: "Penne all'arrabbiata",
        desc: "roșii San Marzano, chili, usturoi",
        price: "32 lei",
        img: p.penne,
      },
    ],
  },
  {
    id: "fel principal",
    label: "Fel principal",
    note: "De la grătar și din cuptor, cu garnituri de sezon.",
    dishes: [
      {
        name: "Risotto cu ciuperci",
        desc: "carnaroli, ciuperci de pădure, unt și parmezan",
        price: "42 lei",
        img: p.risotto,
      },
      {
        name: "Coaste la cuptor",
        desc: "marinate lent, cartofi copți, salată de varză",
        price: "56 lei",
        img: p.ribs,
      },
      {
        name: "Somon la grătar",
        desc: "sparanghel, beurre blanc, lămâie afumată",
        price: "52 lei",
        img: p.salmonFillet,
      },
      {
        name: "Mușchi de vită",
        desc: "la grătar, unt cu ierburi, legume la flacără",
        price: "68 lei",
        img: p.steak,
      },
    ],
  },
  {
    id: "pizza",
    label: "Pizza",
    note: "Aluat maturat 48 de ore, copt pe piatră.",
    dishes: [
      {
        name: "Margherita",
        desc: "roșii San Marzano, fior di latte, busuioc",
        price: "34 lei",
        img: p.pizzaMargherita,
      },
      {
        name: "Pizza bianca",
        desc: "mozzarella, gorgonzola, nuci, miere",
        price: "38 lei",
        img: p.pizzaBianca,
      },
    ],
  },
  {
    id: "desert",
    label: "Deserturi",
    note: "Dulciuri clasice, făcute în bucătăria noastră.",
    dishes: [
      { name: "Tiramisu", desc: "mascarpone, espresso, cacao", price: "26 lei", img: p.tiramisu },
      {
        name: "Panna cotta",
        desc: "vanilie, coulis de fructe de pădure",
        price: "24 lei",
        img: p.pannaCotta,
      },
      {
        name: "Crostata",
        desc: "cremă de lămâie, merengue flambat",
        price: "25 lei",
        img: p.crostata,
      },
      { name: "Gelato", desc: "sortimente de zi", price: "18 lei", img: p.gelato },
    ],
  },
];

function VeroDemo() {
  return (
    <div className="theme-vero min-h-dvh bg-background font-sans text-foreground">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-5 sm:h-20 sm:px-8">
          <a
            href="#top"
            className="font-brand text-2xl font-semibold italic tracking-wide sm:text-3xl"
          >
            VERO
          </a>
          <nav
            aria-label="Navigare VERO"
            className="hidden items-center gap-7 text-sm font-medium uppercase tracking-[0.12em] md:flex"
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
            href="#rezervari"
            className="inline-flex min-h-10 items-center rounded-sm bg-primary px-5 text-xs font-bold uppercase tracking-[0.12em] text-primary-foreground hover:brightness-110"
          >
            Rezervă
          </a>
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <SmartImage
            src={p.heroDining}
            alt="Sală de restaurant cu mese aranjate"
            priority
            className="absolute inset-0 h-full"
          />
          <div className="absolute inset-0 bg-linear-to-r from-background via-background/85 to-background/40" />
          <div className="relative mx-auto grid min-h-[calc(100dvh-5rem)] w-full max-w-6xl items-center px-5 py-24 sm:px-8">
            <div className="max-w-2xl animate-rise">
              <p className="text-[0.7rem] font-bold uppercase tracking-[0.32em] text-primary">
                Cucina contemporană
              </p>
              <h1 className="mt-6 font-display text-5xl leading-[1.03] text-balance sm:text-6xl">
                Masa e <span className="text-primary italic">gustul</span> vieții.
              </h1>
              <p className="mt-6 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                Bucătărie de sezon, ingrediente de la producători locali și o sală în care nimeni nu
                te grăbește să pleci.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#rezervari"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-sm bg-primary px-8 text-xs font-bold uppercase tracking-[0.14em] text-primary-foreground transition-[filter,transform] hover:brightness-110 active:scale-[0.98]"
                >
                  Rezervă o masă <ArrowRight className="size-4" aria-hidden />
                </a>
                <a
                  href="#meniu"
                  className="inline-flex min-h-12 items-center justify-center rounded-sm border border-foreground/30 px-8 text-xs font-bold uppercase tracking-[0.14em] transition-colors hover:border-primary hover:text-primary"
                >
                  Vezi meniul
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Menu */}
        <section id="meniu" className="py-20 sm:py-28">
          <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
            <p className="text-[0.7rem] font-bold uppercase tracking-[0.3em] text-primary">Meniu</p>
            <h2 className="mt-4 font-display text-4xl text-balance sm:text-5xl">
              De la pământ, de la mare, de la cuptor.
            </h2>
            <p className="mt-3 text-sm text-muted-foreground">
              Prețuri exemplu, pentru prezentare.
            </p>

            <div className="mt-14 space-y-14">
              {menu.map((cat) => (
                <div key={cat.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-border pb-3">
                    <h3 className="font-display text-2xl italic sm:text-3xl">{cat.label}</h3>
                    <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
                      {cat.note}
                    </p>
                  </div>
                  <ul className="mt-6 grid gap-x-10 gap-y-7 md:grid-cols-2">
                    {cat.dishes.map((d) => (
                      <li key={d.name} className="flex items-center gap-4">
                        {d.img ? (
                          <SmartImage
                            src={d.img}
                            alt={d.name}
                            fallbackLabel="VERO"
                            className="size-16 shrink-0 rounded-sm"
                          />
                        ) : null}
                        <div className="min-w-0 flex-1">
                          <p className="flex items-baseline justify-between gap-3">
                            <span className="font-semibold">{d.name}</span>
                            <span className="shrink-0 font-display text-lg text-primary">
                              {d.price}
                            </span>
                          </p>
                          <p className="mt-0.5 truncate text-sm text-muted-foreground">{d.desc}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery */}
        <section id="galerie" className="border-y border-border bg-surface py-20 sm:py-28">
          <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
            <p className="text-[0.7rem] font-bold uppercase tracking-[0.3em] text-primary">
              Galerie
            </p>
            <h2 className="mt-4 font-display text-4xl text-balance sm:text-5xl">
              O seară la VERO.
            </h2>
            <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
              {[
                { img: p.terrace, span: "lg:col-span-2 lg:row-span-2 aspect-[4/3] lg:aspect-auto" },
                { img: p.bar, span: "aspect-[4/3]" },
                { img: p.wineToast, span: "aspect-[4/3]" },
                { img: p.guestsDining, span: "aspect-[4/3]" },
                { img: p.chef, span: "aspect-[4/3]" },
              ].map(({ img, span }, i) => (
                <SmartImage
                  key={i}
                  src={img}
                  alt="Atmosferă în restaurant"
                  fallbackLabel="VERO"
                  className={"rounded-sm border border-border " + span}
                  imgClassName="transition-transform duration-700 hover:scale-105"
                />
              ))}
            </div>
          </div>
        </section>

        {/* Story */}
        <section id="poveste" className="py-20 sm:py-28">
          <div className="mx-auto grid w-full max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:items-center">
            <SmartImage
              src={p.ingredients}
              alt="Ingrediente proaspete pe masa bucătarului"
              className="aspect-[4/5] rounded-sm"
              fallbackLabel="VERO"
            />
            <div>
              <p className="text-[0.7rem] font-bold uppercase tracking-[0.3em] text-primary">
                Povestea
              </p>
              <h2 className="mt-4 font-display text-4xl text-balance sm:text-5xl">
                Mai puțin, dar adevărat.
              </h2>
              <p className="mt-6 text-sm leading-relaxed text-muted-foreground sm:text-base">
                VERO a pornit de la o idee simplă: un meniu scurt, schimbat cu anotimpurile, gătit
                din ingrediente pe care le-am folosi și la mesele noastre. Fără excese, fără grabă.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                Bucătăria e deschisă spre sală, ca să vezi ce intră în farfurie, iar lista de vinuri
                vine de la crame mici, românești și nu numai.
              </p>
              <SmartImage
                src={p.spices}
                alt="Condimente și mirodenii"
                className="mt-8 aspect-[16/9] rounded-sm"
                fallbackLabel="VERO"
              />
            </div>
          </div>
        </section>

        {/* Reservation */}
        <section id="rezervari" className="border-t border-border bg-surface py-20 sm:py-28">
          <div className="mx-auto grid w-full max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.1fr]">
            <div>
              <p className="text-[0.7rem] font-bold uppercase tracking-[0.3em] text-primary">
                Rezervări
              </p>
              <h2 className="mt-4 font-display text-4xl text-balance sm:text-5xl">
                Păstrează-ți <span className="text-primary italic">locul</span> la masă.
              </h2>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-muted-foreground">
                Completează formularul și îți confirmăm masa. Pentru grupuri mari de peste 8
                persoane, te așteptăm cu o propunere de meniu.
              </p>
              <SmartImage
                src={p.hall}
                alt="Sala restaurantului"
                className="mt-8 aspect-[16/10] rounded-sm"
                fallbackLabel="VERO"
              />
            </div>
            <div className="rounded-sm border border-border bg-card p-7 sm:p-9">
              <DemoLeadForm
                business="VERO Restaurant"
                serviceLabel="Tipul mesei"
                serviceOptions={[
                  "Masa pentru 2",
                  "Masa pentru 3–4",
                  "Masa pentru 5–8",
                  "Grup peste 8",
                  "Eveniment privat",
                ]}
                submitLabel="Trimite cererea"
              />
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-secondary text-secondary-foreground">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p className="font-brand text-2xl font-semibold italic">VERO</p>
          <nav
            aria-label="Footer VERO"
            className="flex flex-wrap gap-x-6 gap-y-2 text-xs uppercase tracking-[0.14em]"
          >
            {nav.map((l) => (
              <a key={l.href} href={l.href}>
                {l.label}
              </a>
            ))}
          </nav>
        </div>
        <div className="border-t border-foreground/15">
          <p className="mx-auto w-full max-w-6xl px-5 py-5 text-xs sm:px-8">
            Concept demonstrativ realizat de DIGITAL FLOW. Prețurile și preparatele sunt exemplu, nu
            sunt afaceri sau oferte reale.
          </p>
        </div>
      </footer>
    </div>
  );
}
