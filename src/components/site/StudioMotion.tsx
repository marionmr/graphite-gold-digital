import { useEffect, useRef } from "react";
import { useRouterState } from "@tanstack/react-router";

export function StudioMotion() {
  const bar = useRef<HTMLDivElement>(null);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const root = document.documentElement;
      const range = root.scrollHeight - window.innerHeight;
      const p = range > 0 ? Math.max(0, Math.min(1, window.scrollY / range)) : 0;
      if (bar.current) bar.current.style.transform = "scaleX(" + p + ")";
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    schedule();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [pathname]);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const main = document.getElementById("continut");
    if (!main || typeof main.animate !== "function") return;
    const anim = main.animate([{ opacity: 0.55 }, { opacity: 1 }], {
      duration: 280,
      easing: "ease-out",
    });
    return () => anim.cancel();
  }, [pathname]);
  return <div ref={bar} className="df-page-progress" aria-hidden="true" />;
}
