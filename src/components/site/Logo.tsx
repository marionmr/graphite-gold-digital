import { Link } from "@tanstack/react-router";

export function Logo() {
  return (
    <Link
      to="/"
      aria-label="DIGITAL FLOW – Acasă"
      className="font-brand text-lg font-extrabold tracking-[0.28em] text-foreground sm:text-xl"
    >
      DIGITAL<span className="text-primary">FLOW</span>
    </Link>
  );
}
