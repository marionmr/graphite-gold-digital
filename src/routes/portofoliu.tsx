import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Smartphone, X } from "lucide-react";
import { Container, PageIntro, ProjectCTA, btnPrimary } from "@/components/site/ui";
import { demos } from "@/data/site";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/portofoliu")({
  head: () =>
    pageHead(
      "Portofoliu | DIGITAL FLOW",
      "Explorează șase site-uri demonstrative, de la restaurante și saloane până la detailing auto și imobiliare.",
    ),
  component: PortfolioPage,
});

type Demo = (typeof demos)[number];
const filters = ["Toate", "Servicii", "Restaurante și cafenele", "Imobiliare"] as const;
const categories: Record<Demo["slug"], number> = {
  noir: 1,
  aurelia: 1,
  barber: 1,
  vero: 2,
  origin: 2,
  atlas: 3,
};

function MobilePreview({ demo, onClose }: { demo: Demo; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = dialog.current;
    el?.showModal();
    return () => el?.close();
  }, []);
  return (
    <dialog
      ref={dialog}
      className="df-preview"
      aria-label={"Previzualizare pe telefon – " + demo.name}
      onCancel={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div>
        <div className="df-between">
          <strong>{demo.name}</strong>
          <button type="button" onClick={onClose} aria-label="Închide previzualizarea">
            <X size={21} />
          </button>
        </div>
        <iframe title={demo.name} src={demo.to + "?preview=mobile"} />
        <Link to={demo.to} onClick={onClose} className={btnPrimary}>
          Deschide demo-ul <ArrowUpRight size={17} aria-hidden />
        </Link>
      </div>
    </dialog>
  );
}

function PortfolioPage() {
  const [filter, setFilter] = useState(0);
  const [preview, setPreview] = useState<Demo | null>(null);
  const visible = demos.filter((d) => !filter || categories[d.slug] === filter);
  return (
    <>
      <PageIntro eyebrow="Portofoliu" title="Șase afaceri, șase stiluri">
        Explorează site-urile, meniurile și formularele interactive. Toate sunt concepte
        demonstrative pentru afaceri fictive.
      </PageIntro>
      <section className="df-gallery">
        <Container>
          <div className="df-pills" role="group" aria-label="Filtrează conceptele">
            {filters.map((label, i) => (
              <button
                type="button"
                key={label}
                aria-pressed={i === filter}
                onClick={() => setFilter(i)}
              >
                {label}
              </button>
            ))}
          </div>
          <p aria-live="polite" className="sr-only">
            {visible.length === 1 ? "Un concept" : visible.length + " concepte"}
          </p>
          <div className="df-projects">
            {visible.map((d) => (
              <article key={d.slug}>
                <Link to={d.to} data-open={d.slug} aria-label={"Deschide demo-ul " + d.name}>
                  <div className="df-cover">
                    <img
                      src={d.image}
                      alt={d.alt}
                      width="1000"
                      height="720"
                      loading={visible.indexOf(d) < 2 ? "eager" : "lazy"}
                    />
                    <span>{d.category}</span>
                    <span className="df-open">
                      Vezi demo-ul <ArrowUpRight size={18} aria-hidden />
                    </span>
                  </div>
                  <h2>{d.name}</h2>
                </Link>
                <p>{d.text}</p>
                <button
                  type="button"
                  className="df-text-link"
                  aria-haspopup="dialog"
                  aria-label={"Vezi pe mobil – " + d.name}
                  onClick={() => setPreview(d)}
                >
                  <Smartphone size={17} aria-hidden /> Vezi pe mobil
                </button>
              </article>
            ))}
          </div>
        </Container>
        {preview && <MobilePreview demo={preview} onClose={() => setPreview(null)} />}
      </section>
      <ProjectCTA />
    </>
  );
}
