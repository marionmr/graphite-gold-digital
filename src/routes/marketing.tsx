import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Packages } from "@/components/site/PackageCard";
import { PageIntro, btnSecondary } from "@/components/site/ui";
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
      <PageIntro eyebrow="Marketing online" title="Unde te caută clienții">
        Pentru servicii locale începem cu profilul Google. Pentru o ofertă nouă putem testa reclame
        pe Facebook, Instagram sau TikTok. Alegem canalele în funcție de publicul tău.
        <div className="df-actions">
          <Link to="/preturi" hash="marketing" className={btnSecondary}>
            <ArrowLeft size={17} aria-hidden />
            Înapoi la prețuri
          </Link>
          <Link to="/preturi" hash="calculator" className="df-text-link">
            Calculează bugetul <ArrowUpRight size={17} aria-hidden />
          </Link>
        </div>
      </PageIntro>
      <Packages marketing />
    </>
  );
}
