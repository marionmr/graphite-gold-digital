import { createFileRoute, Link } from "@tanstack/react-router";
import { SmartImage } from "@/components/SmartImage";
import { Container, Eyebrow, PageIntro, btnPrimary } from "@/components/site/ui";
import { aboutStats, dfPhotos } from "@/data/site";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/despre")({
  head: () =>
    pageHead(
      "Despre noi | DIGITAL FLOW",
      "Digitalul trebuie să lucreze pentru afacerea ta. Creăm concepte digitale clare, cu atenție la detalii.",
    ),
  component: AboutPage,
});

const values = [
  { title: "Claritate", text: "Pagini ușor de parcurs, în care oamenii găsesc repede ce caută." },
  { title: "Încredere", text: "Un design îngrijit, care prezintă afacerea ta profesionist." },
  { title: "Atenție la detalii", text: "Verificăm fiecare pagină pe telefon, tabletă și desktop." },
];

function AboutPage() {
  return (
    <>
      <PageIntro
        eyebrow="Despre DIGITAL FLOW"
        title="Digitalul trebuie să lucreze pentru afacerea ta."
      />
      <section className="py-16 sm:py-20">
        <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="text-lg leading-relaxed text-muted-foreground">
              Un site bun nu este doar o carte de vizită. Este locul în care oamenii descoperă ce
              oferi, capătă încredere și fac următorul pas. Creăm concepte digitale clare, cu
              atenție la detalii.
            </p>
            <dl className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-border pt-8">
              {aboutStats.map((s) => (
                <div key={s.label}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="text-gold text-4xl font-extrabold">{s.value}</dd>
                  <dd className="mt-1 text-sm text-muted-foreground">{s.label}</dd>
                </div>
              ))}
            </dl>
          </div>
          <SmartImage
            src={dfPhotos.aboutTeam}
            alt="Echipă creativă"
            className="aspect-[4/3] rounded-lg"
          />
        </Container>
      </section>
      <section className="border-t border-border bg-surface py-16 sm:py-20">
        <Container>
          <Eyebrow>Ce ne ghidează</Eyebrow>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {values.map((v) => (
              <div key={v.title} className="rounded-lg border border-border bg-card p-6">
                <h2 className="font-display text-2xl font-medium italic">{v.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{v.text}</p>
              </div>
            ))}
          </div>
          <Link to="/contact" className={btnPrimary + " mt-10"}>
            Discută un proiect
          </Link>
        </Container>
      </section>
    </>
  );
}
