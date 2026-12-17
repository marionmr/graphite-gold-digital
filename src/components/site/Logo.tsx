import { Link } from "@tanstack/react-router";

export function Logo() {
  return (
    <Link to="/" aria-label="DIGITAL FLOW – Acasă" className="df-logo">
      <svg viewBox="0 0 40 32" width="40" height="32" fill="currentColor" aria-hidden="true">
        <path d="M1 22C9 22 11 2 22 2h10c-9 0-12 20-21 20Z" />
        <path d="M8 30c10 0 13-21 22-21h10c-9 0-12 21-22 21Z" />
      </svg>
      <span>
        digitalflow<span>.</span>
      </span>
    </Link>
  );
}
