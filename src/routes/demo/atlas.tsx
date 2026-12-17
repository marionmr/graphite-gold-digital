import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SmartImage } from "@/components/SmartImage";
import { whatsappUrl } from "@/lib/whatsapp";
const c = {
  slug: "atlas",
  name: "ATLAS ESTATE",
  title: "Locul potrivit schimbă totul.",
  bg: "#f4f6f8",
  fg: "#142b43",
  accent: "#244e75",
  font: "Verdana",
  hero: "1600607687939-ce8a6c25118c",
  intro:
    "Un concept imobiliar axat pe arhitectură, lumină și spații atent alese. Explorează proprietăți fictive și simulează o vizionare.",
  section: "Proprietăți selectate",
  groups: ["Apartament", "Casă", "Penthouse"],
  items: [
    [
      "Nord Residence",
      "Apartament",
      145000,
      "78 m² · 3 camere · București Nord",
      "1600210492486-724fe5c67fb0",
    ],
    ["Garden House", "Casă", 285000, "160 m² · 5 camere · Ilfov", "1600596542815-ffad4c1539a9"],
    [
      "Skyline Penthouse",
      "Penthouse",
      395000,
      "145 m² · 4 camere · Terasă",
      "1600607687920-4e2a09cf159d",
    ],
    ["Urban Loft", "Apartament", 119000, "62 m² · 2 camere · Centru", "1600566753086-00f18fb6b3ea"],
    ["Oak Villa", "Casă", 340000, "210 m² · 5 camere · Grădină", "1600047509807-ba8f99d2cdde"],
    [
      "City Terrace",
      "Penthouse",
      310000,
      "120 m² · 3 camere · Terasă",
      "1600607687939-ce8a6c25118c",
    ],
  ],
  story: "Mai mult decât metri pătrați",
  body: "O proprietate trebuie să răspundă stilului de viață, bugetului și planurilor tale. Experiența demonstrativă prezintă un proces clar, de la selecție la vizionare.",
  gallery: [
    "1600210492486-724fe5c67fb0",
    "1600596542815-ffad4c1539a9",
    "1600607687920-4e2a09cf159d",
  ],
  steps: ["Definirea criteriilor și bugetului", "Selecție și comparare", "Vizionare și discuție"],
  faq: [
    [
      "Proprietățile sunt reale?",
      "Nu. Toate anunțurile și prețurile sunt fictive, pentru demonstrație.",
    ],
    ["Pot filtra după buget?", "Da, catalogul permite filtrarea după tip și buget maxim."],
  ],
} as const;
export const Route = createFileRoute("/demo/atlas")({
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
const price = (n: number) => n.toLocaleString("ro-RO") + " €";
function Demo() {
  const [group, setGroup] = useState("Toate");
  const [budget, setBudget] = useState("500000");
  const [selected, setSelected] = useState<string>(c.items[0][0]);
  const [expanded, setExpanded] = useState<string>("");
  const filtered = c.items.filter(
    (x) => (group === "Toate" || x[1] === group) && x[2] <= Number(budget),
  );
  return (
    <div
      style={{ background: c.bg, color: c.fg, fontFamily: c.font }}
      className="min-h-screen pb-24"
    >
      <header className="sticky top-0 z-40 bg-[#f4f6f8] border-b border-[#142b43]/20">
        <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-5 md:px-12">
          <a href="#top" className="text-xl font-bold tracking-widest">
            △ ATLAS ESTATE
          </a>
          <a href="#contact" className="border border-current px-4 py-2 text-sm">
            Solicită vizionare
          </a>
        </div>
        <nav
          aria-label="Navigare Atlas"
          className="flex overflow-x-auto gap-8 whitespace-nowrap px-6 md:px-12 py-3 bg-[#142b43] text-white text-sm"
        >
          <a href="#catalog">Proprietăți</a>
          <a href="#story">Consultanță</a>
          <a href="#gallery">Inspirație</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>
      <main id="top">
        <section className="flex flex-col-reverse">
          <SmartImage
            src={photo(c.hero)}
            alt={c.name + " – imagine ilustrativă"}
            fallbackLabel={c.name}
            className="h-[45vh] md:h-[60vh]"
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
          <label className="block mb-8">
            Buget maxim (€)
            <select
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              className="ml-3 border p-3 bg-transparent"
            >
              <option value="150000">150.000</option>
              <option value="300000">300.000</option>
              <option value="500000">500.000</option>
            </select>
          </label>
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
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
                      Proprietate fictivă. Detaliile și disponibilitatea se discută în cadrul unei
                      vizionări demonstrative.
                    </p>
                  )}
                  <a
                    href="#contact"
                    onClick={() => setSelected(x[0])}
                    className="block mt-4 font-bold text-sm"
                  >
                    Solicită vizionare →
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
          <h2 className="text-3xl mb-10">Cum funcționează</h2>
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
            <h2 className="text-4xl mb-6">Planifică o vizionare</h2>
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
                Buget orientativ (€)
                <input
                  name="Buget"
                  type="number"
                  min="0"
                  className="block w-full border p-3 bg-transparent"
                />
              </label>
              <label>
                Data preferată
                <input
                  required
                  name="Data"
                  type="date"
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
