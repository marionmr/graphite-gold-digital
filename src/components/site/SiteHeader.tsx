import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Logo } from "./Logo";
import { Container } from "./ui";

const pages = [
  { to: "/", label: "Acasă" },
  { to: "/servicii", label: "Servicii" },
  { to: "/portofoliu", label: "Portofoliu" },
  { to: "/preturi", label: "Prețuri" },
  { to: "/despre", label: "Despre noi" },
] as const;

export function SiteHeader() {
  return (
    <header className="df-header">
      <Container className="df-header-inner">
        <Logo />
        <nav aria-label="Pagini studio">
          {pages.map(({ to, label }) => (
            <Link key={to} to={to} preload="intent" activeOptions={{ exact: to === "/" }}>
              {label}
            </Link>
          ))}
        </nav>
        <Link to="/contact" className="df-talk">
          Hai să vorbim <ArrowUpRight size={17} aria-hidden />
        </Link>
      </Container>
    </header>
  );
}
