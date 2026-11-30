export const WHATSAPP_NUMBER = "40774037859";
export const WHATSAPP_DISPLAY = "+40 774 037 859";

/** Builds the WhatsApp link with the text URL-encoded, as on the original site. */
export function whatsappUrl(text: string): string {
  return `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(text)}`;
}

export interface QuoteRequest {
  name: string;
  email: string;
  packageName: string;
  details: string;
}

/** Same message layout as the original quote form; empty optional lines are dropped. */
export function quoteMessage(q: QuoteRequest): string {
  return [
    "Bună! Doresc o ofertă de la DIGITAL FLOW.",
    "",
    "Nume: " + q.name.trim(),
    q.email.trim() ? "E-mail: " + q.email.trim() : "",
    q.packageName.trim() ? "Serviciu/pachet dorit: " + q.packageName.trim() : "",
    "Detalii proiect: " + q.details.trim(),
  ]
    .filter((line, i) => i === 1 || Boolean(line))
    .join("\n");
}

export const DEFAULT_WHATSAPP_TEXT = "Bună! Sunt interesat de serviciile DIGITAL FLOW.";
