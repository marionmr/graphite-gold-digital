import { createFileRoute } from "@tanstack/react-router";
import { Info } from "lucide-react";
import { PackageCard } from "@/components/site/PackageCard";
import { Container, PageIntro } from "@/components/site/ui";
import { marketingPackages } from "@/data/site";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/marketing")({
  head: () =>
    pageHead(
      "Marketing online | DIGITAL FLOW",
      "Promovare pe Facebook, Instagram, TikTok și Google Ads, plus optimizare Google Business Profile.",
    ),
  component: MarketingPage,
});

function MarketingPage() {
  return (
    <>
      <PageIntro eyebrow="Creștere și vizibilitate" title="Facem afacerea ta mai vizibilă.">
        Un website bun este doar începutul. Te ajutăm să îți promovezi afacerea online, să ajungi la
        oameni noi și să îți construiești o prezență mai puternică pe platformele potrivite.
      </PageIntro>
      <section className="py-16 sm:py-20">
        <Container>
          <h2 className="sr-only">Pachete de marketing</h2>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {marketingPackages.map((p) => (
              <PackageCard key={p.name} pkg={p} />
            ))}
          </div>

          <div className="mt-10 flex gap-4 rounded-lg border border-primary/45 bg-card p-6 sm:p-7">
            <Info className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
            <div className="text-sm leading-relaxed text-foreground/90">
              <p className="font-bold text-primary">
                Important – bugetul reclamelor nu este inclus în preț.
              </p>
              <p className="mt-2">
                Prețurile afișate reprezintă costul serviciilor DIGITAL FLOW de configurare, creare
                și administrare a campaniilor. Sumele plătite efectiv pentru reclamele de pe
                Facebook, Instagram, TikTok sau Google se achită separat, direct către platformele
                respective, de către client. Bugetul publicitar se stabilește împreună cu clientul,
                în funcție de obiectivele și posibilitățile sale.
              </p>
            </div>
          </div>
          <p className="mt-5 text-xs leading-relaxed text-muted-foreground">
            Rezultatele campaniilor depind de buget, concurență, ofertă, public și alți factori. Nu
            garantăm un anumit număr de vânzări sau clienți.
          </p>
        </Container>
      </section>
    </>
  );
}
