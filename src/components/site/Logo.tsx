import { Link } from "@tanstack/react-router";

export function Logo() {
  return (
    <Link
      to="/"
      aria-label="DIGITAL FLOW – Acasă"
      className="font-brand text-xl font-bold tracking-[-0.06em] text-foreground sm:text-xl"
    >
      digitalflow<span className="text-primary">.</span>
    </Link>
  );
}
