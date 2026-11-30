import { createFileRoute } from "@tanstack/react-router";
import { Info } from "lucide-react";
import { PackageCard } from "@/components/site/PackageCard";
import { Container, PageIntro } from "@/components/site/ui";
import { marketingPackages, websitePackages } from "@/data/site";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/preturi")({
  head: () =>
    pageHead(
      "Prețuri website și marketing | DIGITAL FLOW",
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
          <h2 className="mb-8 text-3xl">Pachete website</h2>
          <div className="grid gap-3 md:grid-cols-3">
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
          <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {marketingPackages.map((p) => (
              <PackageCard key={p.name} pkg={p} />
            ))}
          </div>
          <div className="mt-10 flex gap-3 border-t border-border pt-6">
            <Info className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
            <div className="text-sm leading-relaxed text-muted-foreground">
              <p className="font-semibold text-foreground">Bugetul publicitar se achită separat.</p>
              <p className="mt-2">Prețurile reprezintă costul serviciilor DIGITAL FLOW. Bugetul reclamelor se stabilește împreună cu clientul și se achită direct către platformele publicitare. Rezultatele depind de buget, concurență, ofertă și public.</p>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
