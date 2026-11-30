import { useState, type FormEvent } from "react";
import { whatsappUrl } from "@/lib/whatsapp";

interface DemoLeadFormProps {
  /** Name of the demo business, used in the WhatsApp message. */
  business: string;
  serviceLabel: string;
  serviceOptions: readonly string[];
  submitLabel: string;
}

const field =
  "w-full min-h-12 rounded-md border border-input bg-background px-4 py-3 text-base text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-hidden";

/**
 * Booking / reservation form for the demo sites. There is no backend: the form
 * composes a WhatsApp message, same behaviour as the DIGITAL FLOW contact page.
 */
export function DemoLeadForm({
  business,
  serviceLabel,
  serviceOptions,
  submitLabel,
}: DemoLeadFormProps) {
  const [note, setNote] = useState(
    "La trimitere se deschide WhatsApp cu mesajul pregătit, către echipa DIGITAL FLOW.",
  );

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const lines = [
      `Bună! Am completat formularul de pe demo-ul ${business}.`,
      "",
      `Nume: ${String(f.get("name") ?? "").trim()}`,
      `Telefon: ${String(f.get("phone") ?? "").trim()}`,
      `${serviceLabel}: ${String(f.get("service") ?? "").trim()}`,
      `Data dorită: ${String(f.get("date") ?? "").trim()}`,
      `Detalii: ${String(f.get("details") ?? "").trim()}`,
    ];
    setNote("Se deschide WhatsApp. Verifică mesajul pregătit și apasă Trimite în aplicație.");
    window.location.assign(whatsappUrl(lines.join("\n")));
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5 text-sm">
          Numele tău
          <input name="name" required autoComplete="name" className={field} />
        </label>
        <label className="grid gap-1.5 text-sm">
          Telefon
          <input name="phone" required type="tel" autoComplete="tel" className={field} />
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5 text-sm">
          {serviceLabel}
          <select name="service" required defaultValue="" className={field}>
            <option value="" disabled>
              Alege…
            </option>
            {serviceOptions.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>
        <label className="grid gap-1.5 text-sm">
          Data dorită
          <input name="date" type="date" className={field} />
        </label>
      </div>
      <label className="grid gap-1.5 text-sm">
        Detalii (opțional)
        <textarea name="details" rows={3} className={field} />
      </label>
      <button
        type="submit"
        className="inline-flex min-h-12 items-center justify-center rounded-md bg-primary px-6 text-xs font-bold uppercase tracking-[0.14em] text-primary-foreground transition-[filter,transform] duration-300 hover:brightness-110 active:scale-[0.98]"
      >
        {submitLabel}
      </button>
      <p className="text-xs leading-relaxed text-muted-foreground" aria-live="polite">
        {note}
      </p>
    </form>
  );
}
