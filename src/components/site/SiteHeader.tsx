import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";

const secondary = [
  { to: "/marketing", label: "Marketing" },
  { to: "/despre", label: "Despre noi" },
] as const;

/** Top bar: logo and secondary pages only. Main navigation lives in the bottom bar. */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:h-20">
        <Logo />
        <nav aria-label="Pagini secundare" className="flex items-center gap-1 sm:gap-2">
          {secondary.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="rounded-full px-3 py-2 text-xs font-semibold tracking-wide text-muted-foreground transition-colors hover:text-foreground sm:text-sm"
              activeProps={{ className: "text-primary hover:text-primary" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
