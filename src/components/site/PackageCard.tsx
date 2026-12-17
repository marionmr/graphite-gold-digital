import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Check, Info } from "lucide-react";
import { marketingPackages, websitePackages, type PricePackage } from "@/data/site";
import { Container, btnPrimary, btnSecondary } from "./ui";

function PackageCard({ pkg }: { pkg: PricePackage }) {
  const starter = pkg.name === "START" || pkg.name === "PROMO START";
  return (
    <article
      className="df-package"
      data-tone={pkg.featured ? "featured" : starter ? "start" : "default"}
    >
      <div className="df-between">
        <small>{pkg.eyebrow}</small>
        {(pkg.featured || starter) && <span>{starter ? "Ideal pentru start" : "Recomandat"}</span>}
      </div>
      <h3>{pkg.name}</h3>
      <div className="df-price">
        <strong>{pkg.price}</strong> {pkg.unit}
      </div>
      <p>{pkg.description}</p>
      <ul className="df-ticks">
        {pkg.features.map((f) => (
          <li key={f}>
            <Check size={17} aria-hidden />
            {f}
          </li>
        ))}
      </ul>
      <Link
        to="/contact"
        search={{ pachet: pkg.formValue }}
        data-package={pkg.formValue}
        className={pkg.featured ? btnPrimary : btnSecondary}
      >
        {pkg.cta}
        <ArrowUpRight size={17} aria-hidden />
      </Link>
    </article>
  );
}

export function Packages({ marketing = false }: { marketing?: boolean }) {
  return (
    <section className="df-section df-packages" id={marketing ? "marketing" : "website"}>
      <Container>
        <h2>
          {marketing ? "Pachete de marketing" : "Pachete website"}
          <span className="df-dot">.</span>
        </h2>
        {marketing && <p>Bugetul pentru reclame se achită separat.</p>}
        <div className="df-pack-grid">
          {(marketing ? marketingPackages : websitePackages).map((pkg) => (
            <PackageCard key={pkg.name} pkg={pkg} />
          ))}
        </div>
        {marketing && (
          <div className="df-info">
            <Info size={20} aria-hidden />
            <p>
              Prețurile acoperă serviciile DIGITAL FLOW. Stabilim împreună bugetul de promovare, iar
              tu îl achiți direct platformelor. Rezultatele depind de buget, concurență, ofertă și
              public. Nu garantăm un anumit număr de clienți sau vânzări.
            </p>
          </div>
        )}
      </Container>
    </section>
  );
}
