import { Link } from "@tanstack/react-router";
import { ArrowUp } from "lucide-react";
import { Logo } from "./Logo";
import { Container } from "./ui";
import { DEFAULT_WHATSAPP_TEXT, WHATSAPP_DISPLAY, whatsappUrl } from "@/lib/whatsapp";

const pages = [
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
    <footer className="df-footer">
      <Container>
        <div className="df-footer-grid">
          <div>
            <Logo />
            <p>
              Web design și marketing online
              <br />
              pentru afaceri din România.
            </p>
          </div>
          <nav aria-label="Toate paginile">
            {pages.map(({ to, label }) => (
              <Link key={to} to={to}>
                {label}
              </Link>
            ))}
          </nav>
          <div>
            <p>Scrie-ne pe WhatsApp</p>
            <a
              className="df-phone"
              href={whatsappUrl(DEFAULT_WHATSAPP_TEXT)}
              target="_blank"
              rel="noopener noreferrer"
            >
              {WHATSAPP_DISPLAY}
            </a>
          </div>
        </div>
        <div className="df-copyright">
          <span>© {new Date().getFullYear()} DIGITAL FLOW</span>
          <a href="#continut">
            Înapoi sus <ArrowUp size={15} aria-hidden />
          </a>
        </div>
      </Container>
    </footer>
  );
}
