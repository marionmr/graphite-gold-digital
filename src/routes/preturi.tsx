import { createFileRoute } from "@tanstack/react-router";
import { Calculator, ArrowDown } from "lucide-react";
import { Packages } from "@/components/site/PackageCard";
import { Budget } from "@/components/site/Budget";
import { PageIntro, btnPrimary, btnSecondary } from "@/components/site/ui";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/preturi")({
  validateSearch: (s: Record<string, unknown>): { pachet?: string } =>
    typeof s["pachet"] === "string" ? { pachet: s["pachet"].slice(0, 350) } : {},
  head: () =>
    pageHead(
      "Prețuri website și marketing | DIGITAL FLOW",
      "Site-uri de la 699 lei, mentenanță și promovare online. Compară pachetele și calculează bugetul inițial și lunar.",
    ),
  component: PricingPage,
});

function PricingPage() {
  return (
    <>
      <PageIntro eyebrow="Pachete și prețuri" title="Bugetul proiectului tău">
        Acestea sunt prețuri de pornire. Stabilim oferta finală după ce discutăm cerințele
        proiectului.
        <nav className="df-actions" aria-label="Secțiuni prețuri">
          <a href="#calculator" className={btnPrimary}>
            <Calculator size={18} aria-hidden />
            Calculează bugetul
          </a>
          <a href="#website" className={btnSecondary}>
            Website <ArrowDown size={16} aria-hidden />
          </a>
          <a href="#marketing" className={btnSecondary}>
            Marketing <ArrowDown size={16} aria-hidden />
          </a>
        </nav>
      </PageIntro>
      <Packages />
      <Packages marketing />
      <Budget />
    </>
  );
}
