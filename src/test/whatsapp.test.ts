import { describe, expect, it } from "vitest";
import { quoteMessage, whatsappUrl } from "@/lib/whatsapp";

describe("WhatsApp links", () => {
  it("opens a chat with +40 774 037 859 and URL-encodes the text", () => {
    const url = whatsappUrl("Bună! Pachet & preț?");
    expect(url).toBe(
      "https://api.whatsapp.com/send?phone=40774037859&text=Bun%C4%83!%20Pachet%20%26%20pre%C8%9B%3F",
    );
    expect(new URL(url).searchParams.get("text")).toBe("Bună! Pachet & preț?");
  });

  it("builds the quote message with the selected package and skips an empty e-mail", () => {
    const msg = quoteMessage({
      name: "Ana",
      email: "",
      packageName: "Website - BUSINESS",
      details: "Site pentru cafenea",
    });
    expect(msg).toBe(
      "Bună! Doresc o ofertă de la DIGITAL FLOW.\n\nNume: Ana\nServiciu/pachet dorit: Website - BUSINESS\nDetalii proiect: Site pentru cafenea",
    );
  });
});
