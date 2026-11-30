import { WhatsAppIcon } from "./WhatsAppIcon";
import { whatsappUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

/** Floating green WhatsApp button, bottom-right. On DIGITAL FLOW pages it sits above the bottom bar. */
export function WhatsAppFab({ text, aboveNav }: { text: string; aboveNav: boolean }) {
  return (
    <a
      href={whatsappUrl(text)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Scrie-ne pe WhatsApp"
      data-testid="whatsapp-fab"
      className={cn(
        "fixed right-4 z-40 grid size-14 place-items-center rounded-full bg-whatsapp text-whatsapp-foreground shadow-elegant transition-transform duration-300 hover:scale-105 active:scale-95 sm:right-6 lg:size-16",
        aboveNav ? "bottom-above-nav" : "bottom-safe",
      )}
    >
      <WhatsAppIcon className="size-7 lg:size-8" />
    </a>
  );
}
