import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { Container, Eyebrow, btnPrimary } from "@/components/site/ui";
import { DEFAULT_WHATSAPP_TEXT, WHATSAPP_DISPLAY, quoteMessage, whatsappUrl } from "@/lib/whatsapp";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  validateSearch: (s: Record<string, unknown>): { pachet?: string } =>
    typeof s["pachet"] === "string" ? { pachet: s["pachet"] } : {},
  head: () =>
    pageHead("Contact | DIGITAL FLOW", "Ai o idee? Hai să-i dăm formă. Cere o ofertă pe WhatsApp."),
  component: ContactPage,
});

const field =
  "w-full min-h-12 rounded-md border border-input bg-surface px-4 py-3 text-base text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-hidden";

function ContactPage() {
  const { pachet } = Route.useSearch();
  const [note, setNote] = useState(
    "La apăsarea butonului se va deschide WhatsApp cu mesajul tău pregătit. Îl poți verifica și trimite din aplicație.",
  );

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const msg = quoteMessage({
      name: String(f.get("name") ?? ""),
      email: String(f.get("email") ?? ""),
      packageName: String(f.get("package") ?? ""),
      details: String(f.get("details") ?? ""),
    });
    setNote("Se deschide WhatsApp. Verifică mesajul pregătit și apasă Trimite în aplicație.");
    window.location.assign(whatsappUrl(msg));
  }

  return (
    <section className="df-contact py-16 sm:py-24">
      <Container className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <Eyebrow>Hai să vorbim</Eyebrow>
          <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            Să construim ceva împreună.
          </h1>
          <p className="mt-5 text-muted-foreground">
            Ai nevoie de un website, de promovare online sau de ambele? Spune-ne ce ai în minte și
            discutăm despre proiectul tău.
          </p>
          <a
            href={whatsappUrl(DEFAULT_WHATSAPP_TEXT)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex min-h-12 items-center gap-3 rounded-md bg-whatsapp px-6 font-bold text-whatsapp-foreground hover:brightness-110"
          >
            <WhatsAppIcon className="size-5" /> Scrie-ne direct pe WhatsApp
          </a>
          <p className="mt-3 text-sm text-muted-foreground">WhatsApp: {WHATSAPP_DISPLAY}</p>
        </div>
        <div className="border-t border-border pt-8 lg:border-t-0 lg:border-l lg:pl-12">
          <h2 className="text-xl font-bold">Trimite o cerere de ofertă</h2>
          <form onSubmit={onSubmit} className="mt-8 grid gap-7" key={pachet ?? ""}>
            <label className="grid gap-1.5 text-sm">
              Numele tău
              <input name="name" placeholder="Nume și prenume" required className={field} autoComplete="name" />
            </label>
            <label className="grid gap-1.5 text-sm">
              Adresa de e-mail (opțional)
              <input name="email" placeholder="email@exemplu.ro" type="email" className={field} autoComplete="email" />
            </label>
            <label className="grid gap-1.5 text-sm">
              Serviciul sau pachetul dorit
              <input name="package" placeholder="Website, marketing sau alt proiect" defaultValue={pachet ?? ""} className={field} />
            </label>
            <label className="grid gap-1.5 text-sm">
              Povestește-ne pe scurt despre proiectul tău
              <textarea name="details" placeholder="Obiective, idei, termen estimat..." rows={4} required className={field} />
            </label>
            <button type="submit" className={btnPrimary}>
              Trimite cererea pe WhatsApp
            </button>
            <p className="text-xs leading-relaxed text-muted-foreground" aria-live="polite">
              {note}
            </p>
          </form>
        </div>
      </Container>
    </section>
  );
}
