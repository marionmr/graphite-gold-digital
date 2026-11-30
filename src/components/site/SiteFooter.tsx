import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";
import { WHATSAPP_DISPLAY } from "@/lib/whatsapp";

const links = [
  { to: "/", label: "Acasă" },
  { to: "/servicii", label: "Servicii" },
  { to: "/portofoliu", label: "Portofoliu" },
  { to: "/preturi", label: "Prețuri" },
  { to: "/marketing", label: "Marketing" },
  { to: "/despre", label: "Despre noi" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto grid w-full max-w-7xl gap-8 px-5 py-12 sm:px-8 md:grid-cols-[1.2fr_2fr]">
        <div className="space-y-3">
          <Logo />
          <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
            Website-uri moderne și servicii de promovare pentru afaceri.
          </p>
          <p className="text-sm text-muted-foreground">WhatsApp: {WHATSAPP_DISPLAY}</p>
        </div>
        <nav
          aria-label="Toate paginile"
          className="grid grid-cols-2 gap-x-6 gap-y-2 sm:grid-cols-4"
        >
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="py-1 text-sm text-muted-foreground transition-colors hover:text-primary"
            >
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="border-t border-border">
        <p className="mx-auto w-full max-w-7xl px-5 py-5 text-xs text-muted-foreground sm:px-8">
          © 2026 DIGITAL FLOW. Toate drepturile rezervate.
        </p>
      </div>
    </footer>
  );
}
