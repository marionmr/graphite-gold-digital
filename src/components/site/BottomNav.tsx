import { Link } from "@tanstack/react-router";
import { Home, Layers, LayoutGrid, MessageCircle, Tag } from "lucide-react";

const items = [
  { to: "/", label: "Acasă", icon: Home, exact: true },
  { to: "/servicii", label: "Servicii", icon: Layers, exact: false },
  { to: "/portofoliu", label: "Portofoliu", icon: LayoutGrid, exact: false },
  { to: "/preturi", label: "Prețuri", icon: Tag, exact: false },
  { to: "/contact", label: "Contact", icon: MessageCircle, exact: false },
] as const;

/** Main navigation, fixed to the bottom of the screen on every device. */
export function BottomNav() {
  return (
    <nav
      aria-label="Navigare principală"
      className="pb-safe fixed inset-x-0 bottom-0 z-50 border-t border-border bg-background/92 backdrop-blur-xl"
    >
      <ul className="mx-auto grid h-(--nav-h) w-full max-w-3xl grid-cols-5 px-1 sm:px-4">
        {items.map(({ to, label, icon: Icon, exact }) => (
          <li key={to} className="flex">
            <Link
              to={to}
              activeOptions={{ exact }}
              className="group flex flex-1 flex-col items-center justify-center gap-1 rounded-xl text-[0.7rem] font-semibold tracking-wide text-muted-foreground transition-colors hover:text-foreground sm:text-xs lg:flex-row lg:gap-2.5 lg:text-sm"
              activeProps={{
                className: "text-primary hover:text-primary",
                "aria-current": "page",
              }}
            >
              {({ isActive }) => (
                <>
                  <span
                    className={
                      "grid h-8 w-12 place-items-center rounded-full transition-colors lg:h-10 lg:w-10 " +
                      (isActive ? "bg-accent" : "group-hover:bg-secondary")
                    }
                  >
                    <Icon className="size-5" aria-hidden strokeWidth={isActive ? 2.2 : 1.7} />
                  </span>
                  <span>{label}</span>
                </>
              )}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
