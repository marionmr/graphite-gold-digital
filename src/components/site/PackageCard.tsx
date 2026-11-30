import { Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import type { PricePackage } from "@/data/site";
import { cn } from "@/lib/utils";
import { btnPrimary, btnSecondary } from "./ui";

/** Package card. Its button opens the contact page with the package filled in. */
export function PackageCard({ pkg }: { pkg: PricePackage }) {
  const starter = pkg.name === "START" || pkg.name === "PROMO START";
  return (
    <article
      className={cn(
        "relative flex flex-col rounded-lg border bg-card p-6 transition-colors duration-300 sm:p-7",
        starter && "df-package-starter",
        (pkg.featured || starter) ? "border-primary shadow-elegant" : "border-border hover:border-foreground/25",
      )}
    >
      {(pkg.featured || starter) ? (
        <span className="df-package-label absolute -top-3 left-6 rounded-full bg-gold px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.18em] text-primary-foreground">
          {starter ? "Ideal pentru start" : "Recomandat"}
        </span>
      ) : null}
      <p className="text-[0.7rem] font-bold uppercase tracking-[0.28em] text-primary">
        {pkg.eyebrow}
      </p>
      <h3 className="mt-2 text-lg font-extrabold tracking-[0.12em]">{pkg.name}</h3>
      <p className="mt-4 flex flex-wrap items-baseline gap-x-2">
        <span className="text-gold text-4xl font-extrabold">{pkg.price}</span>
        <span className="text-sm text-muted-foreground">{pkg.unit}</span>
      </p>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{pkg.description}</p>
      <ul className="mt-5 flex-1 space-y-2.5">
        {pkg.features.map((f) => (
          <li key={f} className="flex gap-2.5 text-sm text-muted-foreground">
            <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
            <span>{f}</span>
          </li>
        ))}
      </ul>
      <Link
        to="/contact"
        search={{ pachet: pkg.formValue }}
        data-package={pkg.formValue}
        className={cn("mt-7 w-full", pkg.featured ? btnPrimary : btnSecondary)}
      >
        {pkg.cta}
      </Link>
    </article>
  );
}
