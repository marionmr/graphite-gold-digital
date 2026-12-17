import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SmartImage } from "@/components/SmartImage";
import { whatsappUrl } from "@/lib/whatsapp";
const c = {
  slug: "barber",
  name: "BARBER DISTRICT",
  title: "Un stil care îți aparține.",
  bg: "#211b19",
  fg: "#f3e3cb",
  accent: "#a43e4b",
  font: "Georgia",
  hero: "1503951914875-452162b0f3f1",
  intro:
    "Un ritual urban, inspirat de frizeriile clasice. Linii precise, finisaje curate și timp dedicat fiecărui detaliu.",
  section: "Alege ritualul tău",
  groups: ["Păr", "Barbă", "Pachete"],
  items: [
    [
      "Classic cut",
      "Păr",
      65,
      "45 min · Consultare, tuns și styling",
      "1621605815971-fbc98d665033",
    ],
    ["Skin fade", "Păr", 85, "50 min · Tranziții precise și contur", "1599351431202-1e0f0137899a"],
    ["Beard ritual", "Barbă", 45, "30 min · Prosop cald și contur", "1500648767791-00dcc994a43e"],
    [
      "Full service",
      "Pachete",
      115,
      "75 min · Tuns, barbă și styling",
      "1503951914875-452162b0f3f1",
    ],
    ["Scissor cut", "Păr", 90, "60 min · Tuns exclusiv din foarfecă", "1621605815971-fbc98d665033"],
    ["Hot towel shave", "Barbă", 55, "35 min · Bărbierit clasic", "1599351431202-1e0f0137899a"],
  ],
  story: "Tradiție, fără compromisuri",
  body: "De la consultarea inițială până la finisaj, experiența este construită în jurul stilului personal. Descoperă tehnicile clasice reinterpretate pentru viața urbană.",
  gallery: [
    "1503951914875-452162b0f3f1",
    "1621605815971-fbc98d665033",
    "1599351431202-1e0f0137899a",
  ],
  steps: [
    "Consultare și alegerea stilului",
    "Tuns și contur personalizat",
    "Finisaj și recomandări de îngrijire",
  ],
  faq: [
    [
      "Trebuie să fac programare?",
      "În acest concept poți selecta serviciul, frizerul și ora preferată.",
    ],
    ["Cât durează un serviciu?", "Între 30 și 75 de minute, în funcție de pachet."],
  ],
} as const;
export const Route = createFileRoute("/demo/barber")({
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
      <header className="relative z-40 flex items-center justify-between px-6 py-6 border-b border-white/20">
        <a href="#top" className="text-xl font-bold tracking-widest">
          {c.name}
        </a>
        <details className="group">
          <summary className="cursor-pointer list-none border border-current px-4 py-3">
            MENIU ☰
          </summary>
          <nav
            aria-label="Navigare Barber"
            className="absolute right-0 top-full w-full sm:w-80 bg-[#211b19] p-8 grid gap-5 text-2xl shadow-xl"
          >
            <a href="#catalog">01. Servicii</a>
            <a href="#story">02. Poveste</a>
            <a href="#gallery">03. Galerie</a>
            <a href="#contact">04. Rezervă</a>
          </nav>
        </details>
      </header>
      <main id="top">
        <section className="relative flex min-h-[72vh] items-end">
          <SmartImage
            src={photo(c.hero)}
            alt={c.name + " – imagine ilustrativă"}
            fallbackLabel={c.name}
            className="absolute inset-0 h-full w-full opacity-40"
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

          <div className="grid gap-4">
            {filtered.map((x) => (
              <article
                key={x[0]}
                className="grid grid-cols-[110px_1fr] md:grid-cols-[240px_1fr] border-b border-current/20"
              >
                <SmartImage
                  src={photo(x[4])}
                  alt={x[0] + " – imagine ilustrativă"}
                  fallbackLabel={x[0]}
                  className="h-full min-h-36"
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
                      Serviciul include consultare și finisaj adaptat preferințelor tale.
                    </p>
                  )}
                  <a
                    href="#contact"
                    onClick={() => setSelected(x[0])}
                    className="block mt-4 font-bold text-sm"
                  >
                    Programează-te →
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
            <h2 className="text-4xl mb-6">Rezervă un scaun</h2>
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
                Frizer preferat
                <select name="Frizer" className="block w-full p-3 bg-white text-black">
                  <option>Oricare disponibil</option>
                  <option>Specialist fade</option>
                  <option>Specialist tuns clasic</option>
                </select>
              </label>
              <div className="grid grid-cols-2 gap-3">
                <label>
                  Data
                  <input
                    required
                    type="date"
                    name="Data"
                    className="block w-full border p-3 bg-transparent"
                  />
                </label>
                <label>
                  Ora
                  <input
                    required
                    type="time"
                    name="Ora"
                    className="block w-full border p-3 bg-transparent"
                  />
                </label>
              </div>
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
