import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { PackageCard } from "@/components/site/PackageCard";
import { Container, PageIntro } from "@/components/site/ui";
import { marketingPackages, websitePackages } from "@/data/site";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/preturi")({
  head: () =>
    pageHead(
      "Prețuri website | DIGITAL FLOW",
      "Pachete website START 699 lei, BUSINESS 999 lei și mentenanță CARE 199 lei/lună.",
    ),
  component: PricingPage,
});

function PricingPage() {
  return (
    <>
      <PageIntro eyebrow="Pachete și prețuri" title="Alege pachetul potrivit afacerii tale.">
        Prețuri de pornire. Oferta finală se stabilește în funcție de cerințele proiectului.
      </PageIntro>
      <section className="py-16 sm:py-20">
        <Container>
          <h2 className="sr-only">Pachete website</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {websitePackages.map((p) => (
              <PackageCard key={p.name} pkg={p} />
            ))}
          </div>
        </Container>
      </section>
      <section className="border-t border-border bg-surface py-14">
        <Container>
          <h2 className="text-2xl font-extrabold sm:text-3xl">Pachete de marketing</h2>
          <p className="mt-2 text-muted-foreground">Bugetul reclamelor nu este inclus în preț.</p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {marketingPackages.map((p) => (
              <li key={p.name}>
                <Link
                  to="/marketing"
                  className="flex h-full flex-col rounded-lg border border-border bg-card p-4 transition-colors hover:border-primary/60"
                >
                  <span className="text-xs font-extrabold tracking-[0.1em]">{p.name}</span>
                  <span className="mt-2 text-xl font-extrabold text-primary">
                    {p.price}{" "}
                    <span className="text-xs font-normal text-muted-foreground">{p.unit}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <Link
            to="/marketing"
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
          >
            Detalii despre marketing <ArrowUpRight className="size-4" aria-hidden />
          </Link>
        </Container>
      </section>
    </>
  );
}
