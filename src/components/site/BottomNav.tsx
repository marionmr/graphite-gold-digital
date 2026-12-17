import { Link } from "@tanstack/react-router";
import { House, Layers, LayoutGrid, MessageCircle, Tag } from "lucide-react";

const items = [
  { to: "/", label: "Acasă", icon: House },
  { to: "/servicii", label: "Servicii", icon: Layers },
  { to: "/portofoliu", label: "Portofoliu", icon: LayoutGrid },
  { to: "/preturi", label: "Prețuri", icon: Tag },
  { to: "/contact", label: "Contact", icon: MessageCircle },
] as const;

export function BottomNav() {
  return (
    <nav aria-label="Navigare principală" className="df-dock pb-safe">
      {items.map(({ to, label, icon: Icon }) => (
        <Link key={to} to={to} activeOptions={{ exact: to === "/" }}>
          <Icon size={20} strokeWidth={1.75} aria-hidden />
          {label}
        </Link>
      ))}
    </nav>
  );
}
