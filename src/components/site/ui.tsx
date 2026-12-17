import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("df-wrap", className)}>{children}</div>;
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn("df-kicker", className)}>{children}</p>;
}

export function PageIntro({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="df-intro">
      <Container>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1>
          {title}
          {typeof title === "string" && <span className="df-dot">.</span>}
        </h1>
        {children && <div className="df-lead">{children}</div>}
      </Container>
    </section>
  );
}

export const btnPrimary = "df-button df-primary";
export const btnSecondary = "df-button df-secondary";

export function ProjectCTA() {
  return (
    <section className="df-close">
      <Container>
        <div>
          <Eyebrow>Hai să vorbim</Eyebrow>
          <h2>
            Ce ai vrea să construim<span className="df-dot">?</span>
          </h2>
        </div>
        <Link to="/contact" className={btnPrimary}>
          Discută un proiect <ArrowUpRight size={19} aria-hidden />
        </Link>
      </Container>
    </section>
  );
}
