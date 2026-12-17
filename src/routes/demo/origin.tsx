import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SmartImage } from "@/components/SmartImage";
import { whatsappUrl } from "@/lib/whatsapp";
const c = {
  slug: "origin",
  name: "ORIGIN COFFEE",
  title: "Cafea bună. Momente simple.",
  bg: "#f4f1e7",
  fg: "#29382c",
  accent: "#49664c",
  font: "Arial",
  hero: "1501339847302-ac426a4a7cbb",
  intro:
    "De la origine la ceașcă. Un concept de specialty coffee, cu arome curate, ingrediente simple și un loc în care timpul încetinește.",
  section: "Meniul nostru",
  groups: ["Cafea", "Rece", "Brunch"],
  items: [
    ["Espresso", "Cafea", 10, "18 g · Intens, note de cacao", "1510707577719-ae7c14805e3a"],
    ["Flat white", "Cafea", 17, "180 ml · Espresso dublu și lapte", "1541167760496-1628856ab772"],
    ["V60", "Cafea", 19, "250 ml · Filtru manual, origine sezonieră", "1447933601403-0c6688de566e"],
    ["Cold brew", "Rece", 19, "250 ml · Extracție lentă", "1461023058943-07fcbe16d735"],
    ["Croissant", "Brunch", 14, "Unt, aluat laminat, servit cald", "1555507036-ab1f4038808a"],
    [
      "Avocado toast",
      "Brunch",
      32,
      "Pâine artizanală, avocado și ou",
      "1541519227354-08fa5d50c44d",
    ],
  ],
  story: "Totul începe cu boabele",
  body: "Selecția originii, profilul de prăjire și metoda de preparare schimbă fiecare ceașcă. Conceptul ORIGIN pune accent pe transparență și pe ritualul cafelei de zi cu zi.",
  gallery: [
    "1442512595331-e89e73853f31",
    "1501339847302-ac426a4a7cbb",
    "1447933601403-0c6688de566e",
  ],
  steps: ["Origine și selecție", "Prăjire și profil aromatic", "Preparare și degustare"],
  faq: [
    ["Există alternative vegetale?", "Meniul demonstrativ permite alegerea laptelui vegetal."],
    [
      "Pot comanda cafea pentru acasă?",
      "Poți simula o solicitare pentru cafea sau boabe prin formular.",
    ],
  ],
} as const;
export const Route = createFileRoute("/demo/origin")({
  head: () => ({
    meta: [
      { title: c.name + " | Concept demonstrativ" },
      { name: "description", content: c.intro },
    ],
  }),
  component: Demo,
});
const photo = (id: string) =>
  "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=1200&q=80";
const price = (n: number) => n.toLocaleString("ro-RO") + " lei";
function Demo() {
  const [group, setGroup] = useState("Toate");
  const [selected, setSelected] = useState<string>(c.items[0][0]);
  const [expanded, setExpanded] = useState<string>("");
  const filtered = c.items.filter((x) => group === "Toate" || x[1] === group);
  return (
    <div
      style={{ background: c.bg, color: c.fg, fontFamily: c.font }}
      className="min-h-screen pb-24"
    >
      <header className="px-6 py-10 md:px-12">
        <a href="#top" className="text-3xl font-bold tracking-tighter">
          origin<span style={{ color: c.accent }}>.</span>
        </a>
        <p className="text-xs tracking-widest mt-2">SPECIALTY COFFEE / SLOW LIVING</p>
      </header>
      <main id="top">
        <section className="grid md:grid-cols-2 items-center">
          <SmartImage
            src={photo(c.hero)}
            alt={c.name + " – imagine ilustrativă"}
            fallbackLabel={c.name}
            className="aspect-square"
          />
          <div className="relative p-8 md:p-16">
            <p className="text-xs uppercase tracking-[.3em]">Concept demonstrativ</p>
            <h1 className="my-6 text-5xl md:text-7xl font-bold leading-tight">{c.title}</h1>
            <p className="max-w-xl leading-relaxed mb-8">{c.intro}</p>
            <a
              href="#catalog"
              style={{ background: c.accent, color: "white" }}
              className="inline-block px-7 py-4"
            >
              Explorează ↓
            </a>
          </div>
        </section>
        <nav
          aria-label="Explorează Origin"
          className="flex flex-wrap justify-center gap-6 border-y border-current/20 p-5 text-sm"
        >
          <a href="#catalog">01 Meniu ↓</a>
          <a href="#story">02 Poveste ↓</a>
          <a href="#gallery">03 Galerie ↓</a>
          <a href="#contact">04 Contact ↓</a>
        </nav>
        <section id="catalog" className="mx-auto max-w-7xl px-6 py-20">
          <p className="text-xs uppercase tracking-widest">01 / Descoperă</p>
          <h2 className="text-4xl my-6">{c.section}</h2>
          <p className="mb-6 text-sm">Selecție și prețuri demonstrative.</p>
          <div className="flex flex-wrap gap-2 mb-8">
            {["Toate", ...c.groups].map((g) => (
              <button
                key={g}
                aria-pressed={group === g}
                onClick={() => setGroup(g)}
                style={{
                  border: "1px solid " + c.accent,
                  background: group === g ? c.accent : "transparent",
                  color: group === g ? "white" : "inherit",
                }}
                className="px-5 py-3"
              >
                {g}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {filtered.map((x) => (
              <article key={x[0]} className="border border-current/20 overflow-hidden">
                <SmartImage
                  src={photo(x[4])}
                  alt={x[0] + " – imagine ilustrativă"}
                  fallbackLabel={x[0]}
                  className="aspect-[4/3]"
                />
                <div className="p-4 md:p-6">
                  <p className="text-xs uppercase tracking-widest">{x[1]}</p>
                  <h3 className="text-xl font-bold my-2">{x[0]}</h3>
                  <p className="text-sm leading-relaxed">{x[3]}</p>
                  <p className="font-bold my-3">{price(x[2])}</p>
                  <button
                    className="underline text-sm"
                    onClick={() => setExpanded(expanded === x[0] ? "" : x[0])}
                    aria-expanded={expanded === x[0]}
                  >
                    Detalii {expanded === x[0] ? "−" : "+"}
                  </button>
                  {expanded === x[0] && (
                    <p className="text-sm mt-3">
                      Selecție demonstrativă, cu posibilitatea de a personaliza preferințele în
                      formular.
                    </p>
                  )}
                  <a
                    href="#contact"
                    onClick={() => setSelected(x[0])}
                    className="block mt-4 font-bold text-sm"
                  >
                    Alege produsul →
                  </a>
                </div>
              </article>
            ))}
          </div>
          {filtered.length === 0 && <p>Nu există rezultate pentru aceste criterii.</p>}
        </section>
        <section id="story" className="grid md:grid-cols-2 items-center border-y border-current/20">
          <SmartImage
            src={photo(c.gallery[0])}
            alt="Atmosferă – imagine ilustrativă"
            fallbackLabel={c.name}
            className="aspect-[4/3]"
          />
          <div className="p-8 md:p-16">
            <p className="text-xs uppercase tracking-widest">02 / Povestea</p>
            <h2 className="text-4xl my-6">{c.story}</h2>
            <p className="leading-loose">{c.body}</p>
          </div>
        </section>
        <section className="mx-auto max-w-6xl px-6 py-20">
          <h2 className="text-3xl mb-10">De la bob la ceașcă</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {c.steps.map((s, i) => (
              <div key={s} className="border-t border-current/30 pt-6">
                <span className="text-4xl opacity-60">0{i + 1}</span>
                <h3 className="text-xl mt-4">{s}</h3>
              </div>
            ))}
          </div>
        </section>
        <section id="gallery" className="px-6 py-12 max-w-7xl mx-auto">
          <h2 className="text-4xl mb-8">Galerie</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {c.gallery.map((id, i) => (
              <SmartImage
                key={id}
                src={photo(id)}
                alt={"Imagine ilustrativă " + (i + 1)}
                fallbackLabel={c.name}
                className="aspect-square"
              />
            ))}
          </div>
        </section>
        <section className="max-w-3xl mx-auto px-6 py-16">
          <h2 className="text-3xl mb-8">Întrebări frecvente</h2>
          {c.faq.map(([q, a]) => (
            <details key={q} className="border-b border-current/20 py-5">
              <summary className="cursor-pointer font-bold">{q}</summary>
              <p className="mt-4 leading-relaxed">{a}</p>
            </details>
          ))}
        </section>
        <section
          id="contact"
          className="px-6 py-16"
          style={{ background: c.accent, color: "white" }}
        >
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl mb-6">Comanda ta, preferințele tale</h2>
            <form
              className="grid gap-4"
              onSubmit={(e) => {
                e.preventDefault();
                const f = new FormData(e.currentTarget);
                window.location.assign(
                  whatsappUrl(
                    "Demo " +
                      c.name +
                      " / " +
                      selected +
                      " / " +
                      Array.from(f.entries())
                        .map(([k, v]) => k + ": " + v)
                        .join(" / "),
                  ),
                );
              }}
            >
              <label>
                Selecție
                <select
                  value={selected}
                  onChange={(e) => setSelected(e.target.value)}
                  className="block w-full border p-3 bg-white text-black"
                >
                  {c.items.map((x) => (
                    <option key={x[0]}>{x[0]}</option>
                  ))}
                </select>
              </label>
              <label>
                Preferințe
                <select name="Preferințe" className="block w-full p-3 bg-white text-black">
                  <option>Standard</option>
                  <option>Lapte vegetal</option>
                  <option>Decofeinizat</option>
                </select>
              </label>
              <label>
                Cantitate
                <input
                  name="Cantitate"
                  type="number"
                  min="1"
                  defaultValue="1"
                  className="block w-full border p-3 bg-transparent"
                />
              </label>
              <label>
                Nume
                <input required name="Nume" className="block w-full border p-3 bg-transparent" />
              </label>
              <label>
                Telefon
                <input
                  required
                  type="tel"
                  name="Telefon"
                  className="block w-full border p-3 bg-transparent"
                />
              </label>
              <label>
                Alte detalii
                <textarea
                  name="Detalii"
                  rows={3}
                  className="block w-full border p-3 bg-transparent"
                />
              </label>
              <button className="bg-white text-black p-4 font-bold" type="submit">
                Trimite solicitarea demonstrativă
              </button>
              <small>
                Mesajul se deschide în WhatsApp către DIGITAL FLOW. Nu reprezintă o comandă sau
                rezervare reală.
              </small>
            </form>
          </div>
        </section>
      </main>
      <footer className="grid gap-6 md:grid-cols-3 p-8 md:p-12">
        <div>
          <strong>{c.name}</strong>
          <p className="text-sm mt-3">{c.title}</p>
        </div>
        <div className="grid gap-2 text-sm">
          <a href="#catalog">Explorează</a>
          <a href="#story">Despre</a>
          <a href="#contact">Contact</a>
        </div>
        <p className="text-sm">Concept fictiv realizat de DIGITAL FLOW. Imagini ilustrative.</p>
      </footer>
    </div>
  );
}
