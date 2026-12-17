import { useState, type FormEvent } from "react";
import { whatsappUrl } from "@/lib/whatsapp";

interface DemoLeadFormProps {
  business: string;
  serviceLabel: string;
  serviceOptions: readonly string[];
  submitLabel: string;
}

export function DemoLeadForm({
  business,
  serviceLabel,
  serviceOptions,
  submitLabel,
}: DemoLeadFormProps) {
  const noir = business.startsWith("NOIR");
  const vero = business.startsWith("VERO");
  const [service, setService] = useState("");
  const [step, setStep] = useState(1);
  const [vehicle, setVehicle] = useState("");
  const [guests, setGuests] = useState("2");
  const [note, setNote] = useState(
    "Formular demonstrativ. Mesajul se deschide în WhatsApp către DIGITAL FLOW; nu reprezintă o rezervare reală.",
  );
  const field =
    "w-full min-w-0 min-h-12 border border-input bg-background px-3 py-3 text-base text-foreground focus:border-primary " +
    (noir ? "rounded-none" : vero ? "rounded-sm" : "rounded-2xl");
  const action =
    "min-h-12 w-full bg-primary px-5 py-3 font-semibold text-primary-foreground " +
    (noir ? "uppercase tracking-widest" : vero ? "rounded-sm" : "rounded-full");
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (noir && step === 1) {
      setStep(2);
      return;
    }
    const f = new FormData(e.currentTarget);
    const lines = [
      "Bună! Am completat formularul demonstrativ " + business + ".",
      "Nume: " + f.get("name"),
      "Telefon: " + f.get("phone"),
      ...(noir ? ["Automobil: " + vehicle] : []),
      ...(vero
        ? ["Persoane: " + guests, "Ora: " + f.get("time")]
        : [serviceLabel + ": " + service]),
      "Data preferată: " + (f.get("date") || "Flexibilă"),
      "Detalii: " + (f.get("details") || "—"),
    ];
    setNote("Verifică mesajul pregătit în WhatsApp înainte de trimitere.");
    window.location.assign(whatsappUrl(lines.join("\n")));
  }
  const contact = (
    <div className={vero ? "grid gap-3 sm:grid-cols-2" : "grid gap-3"}>
      <label className="grid gap-1 text-sm">
        Nume
        <input name="name" required autoComplete="name" className={field} />
      </label>
      <label className="grid gap-1 text-sm">
        Telefon
        <input name="phone" required type="tel" autoComplete="tel" className={field} />
      </label>
    </div>
  );
  const date = (
    <label className="grid gap-1 text-sm">
      Data preferată
      <input name="date" type="date" required={vero} className={field} />
    </label>
  );
  return (
    <form onSubmit={submit} className="grid gap-5">
      {noir ? (
        <>
          <div className="flex items-center justify-between border-b border-primary pb-3 text-xs font-bold uppercase tracking-widest">
            <span>Configurator NOIR</span>
            <span>0{step} / 02</span>
          </div>
          {step === 1 ? (
            <>
              <label className="grid gap-2 text-sm">
                Marcă și model
                <input
                  required
                  value={vehicle}
                  onChange={(e) => setVehicle(e.target.value)}
                  placeholder="Ex. BMW Seria 3"
                  className={field}
                />
              </label>
              <label className="grid gap-2 text-sm">
                {serviceLabel}
                <select
                  required
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className={field}
                >
                  <option value="">Selectează serviciul</option>
                  {serviceOptions.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </label>
              <button type="submit" className={action}>
                Continuă →
              </button>
            </>
          ) : (
            <>
              <p className="border-l-2 border-primary pl-3 text-sm">
                {vehicle} · {service}
              </p>
              {contact}
              {date}
              <label className="grid gap-1 text-sm">
                Starea automobilului / detalii
                <textarea name="details" rows={3} className={field} />
              </label>
              <button type="submit" className={action}>
                Solicită evaluare
              </button>
              <button type="button" onClick={() => setStep(1)} className="text-sm underline">
                ← Modifică selecția
              </button>
            </>
          )}
        </>
      ) : vero ? (
        <>
          <div className="text-center">
            <p className="text-xs uppercase tracking-widest">La tavola</p>
            <h3 className="font-display text-3xl italic">O masă pentru tine.</h3>
          </div>
          <fieldset>
            <legend className="mb-2 text-sm">Număr de persoane</legend>
            <div className="grid grid-cols-3 gap-2">
              {["1", "2", "3", "4", "5–8", "9+"].map((n) => (
                <button
                  key={n}
                  type="button"
                  aria-pressed={guests === n}
                  onClick={() => setGuests(n)}
                  className={
                    "min-h-11 border rounded-sm " +
                    (guests === n ? "bg-secondary text-secondary-foreground" : "border-input")
                  }
                >
                  {n}
                </button>
              ))}
            </div>
          </fieldset>
          <div className="grid gap-3 sm:grid-cols-2">
            {date}
            <label className="grid gap-1 text-sm">
              Ora preferată
              <input name="time" type="time" required className={field} />
            </label>
          </div>
          {contact}
          <label className="grid gap-1 text-sm">
            Ocazie sau preferințe
            <textarea name="details" rows={2} className={field} />
          </label>
          <button
            type="submit"
            className="min-h-12 bg-secondary text-secondary-foreground font-display text-xl rounded-sm"
          >
            Solicită o masă
          </button>
        </>
      ) : (
        <>
          <div className="text-center">
            <p className="text-xs uppercase tracking-widest text-primary">Your beauty ritual</p>
            <h3 className="font-display text-4xl italic">Momentul tău.</h3>
          </div>
          <fieldset>
            <legend className="mb-3 text-sm">Alege ritualul</legend>
            <div className="flex flex-wrap gap-2">
              {serviceOptions.map((s) => (
                <label
                  key={s}
                  className={
                    "cursor-pointer rounded-full border px-4 py-3 text-sm focus-within:ring-2 focus-within:ring-primary " +
                    (service === s ? "bg-primary text-primary-foreground" : "border-input")
                  }
                >
                  <input
                    type="radio"
                    name="ritual"
                    required
                    value={s}
                    checked={service === s}
                    onChange={() => setService(s)}
                    className="sr-only"
                  />
                  {s}
                </label>
              ))}
            </div>
          </fieldset>
          {date}
          {contact}
          <label className="grid gap-1 text-sm">
            Preferințe (opțional)
            <textarea name="details" rows={2} className={field} />
          </label>
          <button type="submit" className={action}>
            {submitLabel === "Trimite cererea" ? "Alege momentul tău" : submitLabel}
          </button>
        </>
      )}
      <p className="text-xs leading-relaxed text-muted-foreground" aria-live="polite">
        {note}
      </p>
    </form>
  );
}
