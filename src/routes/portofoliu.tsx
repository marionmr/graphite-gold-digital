import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SmartImage } from "@/components/SmartImage";
import { Container, PageIntro, btnPrimary } from "@/components/site/ui";
import { demos } from "@/data/site";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/portofoliu")({
  head: () =>
    pageHead(
      "Portofoliu | DIGITAL FLOW",
      "Șase concepte demonstrative de website-uri, create pentru industrii diferite.",
    ),
  component: PortfolioPage,
});

function PortfolioPage() {
  return (
    <>
      <PageIntro eyebrow="Proiecte demonstrative" title="Șase industrii. Șase identități.">
        Intră în fiecare concept și explorează meniurile, secțiunile și formularele.
      </PageIntro>
      <section className="py-16 sm:py-20">
        <Container className="df-portfolio grid gap-x-10 gap-y-16 md:grid-cols-2">
          {demos.map((d, i) => (
            <article
              key={d.slug}
              className="group flex flex-col overflow-hidden rounded-lg border border-border bg-card"
            >
              <SmartImage
                src={d.image}
                alt={d.alt}
                fallbackLabel={d.name}
                className="aspect-[16/10]"
                imgClassName="transition-transform duration-700 group-hover:scale-105"
              />
              <div className="flex flex-1 flex-col p-6">
                <p className="text-[0.65rem] font-bold uppercase tracking-[0.24em] text-primary">
                  0{i + 1} / {d.category}
                </p>
                <h2 className="mt-2 text-2xl font-bold">{d.name}</h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {d.text}
                </p>
                <Link to={d.to} className={btnPrimary + " mt-6 w-full"} data-open={d.slug}>
                  Vezi demo-ul <ArrowRight className="size-4" aria-hidden />
                </Link>
              </div>
            </article>
          ))}
        </Container>
        <Container>
          <p className="mt-8 text-xs text-muted-foreground">
            Proiectele sunt concepte demonstrative realizate de DIGITAL FLOW, nu website-uri ale
            unor afaceri reale.
          </p>
        </Container>
      </section>
    </>
  );
}
