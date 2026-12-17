import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { ArrowRight, Check, Copy, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { Container, Eyebrow, btnPrimary } from "@/components/site/ui";
import {
  DEFAULT_WHATSAPP_TEXT,
  WHATSAPP_DISPLAY,
  WHATSAPP_NUMBER,
  quoteMessage,
  whatsappUrl,
} from "@/lib/whatsapp";
import { catalogue, selectionFromRequest } from "@/lib/estimate";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  validateSearch: (s: Record<string, unknown>): { pachet?: string } =>
    typeof s["pachet"] === "string" ? { pachet: s["pachet"].slice(0, 350) } : {},
  head: () =>
    pageHead(
      "Contact | DIGITAL FLOW",
      "Discută cu noi despre site, promovare sau mentenanță. Pregătește cererea de ofertă pe WhatsApp.",
    ),
  component: ContactPage,
});

function ContactPage() {
  const { pachet } = Route.useSearch();
  const selection = selectionFromRequest(pachet);
  const [copy, setCopy] = useState<"idle" | "done" | "failed">("idle");
  async function copyNumber() {
    try {
      await navigator.clipboard.writeText(WHATSAPP_DISPLAY);
      setCopy("done");
    } catch {
      setCopy("failed");
    }
  }
  return (
    <section className="df-contact">
      <Container className="df-split-inner">
        <div>
          <Eyebrow>Contact</Eyebrow>
          <h1 className="df-large">
            Hai să vorbim despre proiect<span className="df-dot">.</span>
          </h1>
          <p className="df-lead">
            Spune-ne ce face afacerea ta și ce vrei să obții. Putem porni de la un site existent sau
            de la o idee.
          </p>
          <div className="df-contact-options">
            <div>
              <a href={"tel:+" + WHATSAPP_NUMBER}>
                <Phone size={20} aria-hidden />
                {WHATSAPP_DISPLAY}
              </a>
              <button type="button" onClick={copyNumber} aria-label="Copiază numărul de telefon">
                {copy === "done" ? <Check size={18} /> : <Copy size={18} />}
              </button>
              <span aria-live="polite" className="df-small">
                {copy === "done"
                  ? "Copiat"
                  : copy === "failed"
                    ? "Selectează numărul pentru copiere."
                    : ""}
              </span>
            </div>
            <a target="_blank" rel="noopener noreferrer" href={whatsappUrl(DEFAULT_WHATSAPP_TEXT)}>
              <WhatsAppIcon className="size-5" />
              Scrie-ne direct pe WhatsApp
            </a>
          </div>
          <Link
            to="/preturi"
            search={selection.length && pachet ? { pachet } : {}}
            hash="calculator"
            className="df-text-link"
          >
            {selection.length ? "Modifică selecția" : "Calculează bugetul"}{" "}
            <ArrowRight size={16} aria-hidden />
          </Link>
        </div>
        <QuoteForm key={pachet ?? ""} initialPackage={pachet ?? ""} />
      </Container>
    </section>
  );
}

function QuoteForm({ initialPackage }: { initialPackage: string }) {
  const [service, setService] = useState(initialPackage);
  const [submitted, setSubmitted] = useState(false);
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const values = new FormData(form);
    const msg = quoteMessage({
      name: String(values.get("name") ?? ""),
      email: String(values.get("email") ?? ""),
      packageName: service,
      details: String(values.get("details") ?? ""),
    });
    setSubmitted(true);
    window.location.assign(whatsappUrl(msg));
  }
  return (
    <form className="df-panel df-fields" onSubmit={onSubmit}>
      <h2>Cere o ofertă</h2>
      <div className="df-field-pair">
        <label>
          Nume
          <input
            name="name"
            required
            pattern=".*\S.*"
            maxLength={100}
            autoComplete="name"
            placeholder="Numele tău"
          />
        </label>
        <label>
          E-mail (opțional)
          <input
            type="email"
            name="email"
            maxLength={160}
            autoComplete="email"
            placeholder="nume@exemplu.ro"
          />
        </label>
      </div>
      <label>
        Serviciul sau pachetul dorit
        {initialPackage.length > 48 ? (
          <textarea
            name="package"
            rows={Math.ceil(service.length / 35)}
            value={service}
            maxLength={350}
            onChange={(e) => setService(e.target.value)}
          />
        ) : (
          <input
            name="package"
            list="packages"
            placeholder="Alege sau scrie un serviciu"
            value={service}
            maxLength={350}
            onChange={(e) => setService(e.target.value)}
          />
        )}
      </label>
      <datalist id="packages">
        {catalogue.map((p) => (
          <option key={p.name} value={p.formValue} />
        ))}
      </datalist>
      <label>
        Despre proiect
        <textarea
          name="details"
          required
          rows={4}
          maxLength={850}
          onChange={(e) =>
            e.target.setCustomValidity(
              e.target.value.trim() ? "" : "Adaugă câteva detalii despre proiect.",
            )
          }
          placeholder="De exemplu, am o frizerie în București și vreau să primesc programări de pe site."
        />
      </label>
      <button className={btnPrimary} type="submit">
        <WhatsAppIcon className="size-5" />
        Continuă pe WhatsApp
      </button>
      <p aria-live="polite" className="df-small">
        {submitted
          ? "Verifică mesajul și apasă Trimite în WhatsApp."
          : "Deschidem WhatsApp cu mesajul pregătit. Îl poți verifica înainte să îl trimiți."}
      </p>
    </form>
  );
}
