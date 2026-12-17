import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Container, Eyebrow, ProjectCTA, btnSecondary } from "@/components/site/ui";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/despre")({
  head: () =>
    pageHead(
      "Despre studio | DIGITAL FLOW",
      "Suntem un studio independent de web design și marketing din România. Află cum gândim site-urile pentru afacerile locale.",
    ),
  component: AboutPage,
});

const principles = [
  [
    "Pornim de la client",
    "Ce vrea să afle înainte să sune? Poate fi prețul unei tunsori, meniul zilei sau adresa cabinetului. De aici începe structura site-ului.",
  ],
  [
    "Proiectăm pentru telefon",
    "Testăm dacă textul se citește ușor, dacă butoanele pot fi atinse cu o singură mână și dacă formularul cere doar informațiile necesare.",
  ],
  [
    "Verificăm împreună",
    "Vezi proiectul înainte de publicare. Trecem prin pagini, verificăm datele și stabilim cum păstrăm site-ul actualizat după lansare.",
  ],
] as const;

function AboutPage() {
  return (
    <>
      <section className="df-about">
        <Container className="df-split-inner">
          <div>
            <Eyebrow>Despre DIGITAL FLOW</Eyebrow>
            <h1 className="df-large">
              Un studio pentru afaceri locale<span className="df-dot">.</span>
            </h1>
            <p className="df-lead">
              Suntem un studio independent din România. Ne ocupăm de site, de profilul Google și de
              promovare, de la prima schiță până la campaniile de după lansare.
            </p>
            <Link className={btnSecondary} to="/portofoliu">
              Vezi cele șase concepte <ArrowUpRight size={17} aria-hidden />
            </Link>
          </div>
          <img
            src="/studio/workspace.webp"
            width="1000"
            height="720"
            alt="Spațiu de lucru luminos cu o masă pentru discuții de proiect"
          />
        </Container>
      </section>
      <section className="df-section">
        <Container>
          <h2>
            Cum lucrăm<span className="df-dot">.</span>
          </h2>
          <div className="df-principles">
            {principles.map(([title, text], i) => (
              <article key={title}>
                <span>0{i + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>
      <ProjectCTA />
    </>
  );
}
