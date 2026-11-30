import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-7xl px-5 sm:px-8", className)}>{children}</div>;
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={cn("text-[0.7rem] font-bold uppercase tracking-[0.28em] text-primary", className)}
    >
      {children}
    </p>
  );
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
    <section className="border-b border-border">
      <Container className="py-14 sm:py-20 lg:py-24">
        <div className="max-w-3xl animate-rise">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="mt-5 text-4xl font-extrabold leading-[1.05] tracking-tight text-balance sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          {children ? (
            <div className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {children}
            </div>
          ) : null}
        </div>
      </Container>
    </section>
  );
}

export const btnPrimary =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-gold px-6 text-xs font-bold uppercase tracking-[0.14em] text-primary-foreground transition-[filter,transform] duration-300 hover:brightness-110 active:scale-[0.98]";
export const btnSecondary =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-foreground/30 px-6 text-xs font-bold uppercase tracking-[0.14em] text-foreground transition-colors duration-300 hover:border-primary hover:text-primary";
