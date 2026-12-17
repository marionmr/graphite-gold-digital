import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight, ArrowRight } from "lucide-react";
import { Container, Eyebrow, btnPrimary, btnSecondary } from "./ui";

export function CinematicHero() {
  const section = useRef<HTMLElement>(null),
    canvas = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const el = section.current,
      cv = canvas.current;
    if (!el || !cv) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktop = window.matchMedia("(min-width: 900px) and (min-height: 600px)");
    let stopped = false,
      scene: Awaited<ReturnType<typeof import("@/lib/laptop-scene").createLaptop>> | undefined;
    let frame = 0,
      visible = true,
      x = 0,
      y = 0,
      tx = 0,
      ty = 0;
    let progress = 0,
      target = 0;
    function schedule() {
      if (!frame && visible && !document.hidden) frame = requestAnimationFrame(draw);
    }
    function draw() {
      frame = 0;
      if (stopped || !el || !cv || !visible || document.hidden) return;
      const bounds = el.getBoundingClientRect(),
        stage = cv.closest(".df-cinema-stage") as HTMLElement;
      const range = el.offsetHeight - stage.clientHeight;
      target =
        scene && desktop.matches && !reduced.matches
          ? Math.min(1, Math.max(0, (-bounds.top + 82) / Math.max(1, range)))
          : 0.3;
      progress = target;
      x += (tx - x) * 0.12;
      y += (ty - y) * 0.12;
      const p = scene ? (desktop.matches && !reduced.matches ? progress : 0.3) : 0;
      el.style.setProperty("--p", String(p));
      el.dataset["entered"] = String(p > 0.68);
      scene?.render(p, x, y, desktop.matches);
      if (Math.abs(progress - target) > 0.0001 || Math.abs(tx - x) + Math.abs(ty - y) > 0.004)
        schedule();
    }
    function resize() {
      if (!cv) return;
      scene?.resize(Math.max(1, cv.clientWidth), Math.max(1, cv.clientHeight));
      schedule();
    }
    function pointer(e: PointerEvent) {
      if (e.pointerType !== "mouse" || reduced.matches || !cv) return;
      const r = cv.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width) * 2 - 1;
      ty = ((e.clientY - r.top) / r.height) * 2 - 1;
      tx = Math.max(-1, Math.min(1, tx));
      ty = Math.max(-1, Math.min(1, ty));
      schedule();
    }
    function reset() {
      tx = ty = 0;
      schedule();
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = !!entry?.isIntersecting;
      if (visible) schedule();
    });
    const ro = new ResizeObserver(resize);
    observer.observe(el);
    ro.observe(cv);
    window.addEventListener("scroll", schedule, { passive: true });
    el.addEventListener("pointermove", pointer);
    el.addEventListener("pointerleave", reset);
    document.addEventListener("visibilitychange", schedule);
    reduced.addEventListener("change", resize);
    desktop.addEventListener("change", resize);
    function lost() {
      setReady(false);
      el!.classList.remove("df-cinema-active");
      scene?.dispose();
      scene = undefined;
      schedule();
    }
    cv.addEventListener("webglcontextlost", lost);
    if (!reduced.matches)
      import("@/lib/laptop-scene")
        .then(({ createLaptop }) => {
          if (stopped) return;
          try {
            scene = createLaptop(cv, schedule);
            el.classList.add("df-cinema-active");
            resize();
            setReady(true);
            schedule();
          } catch {
            setReady(false);
          }
        })
        .catch(() => {});
    return () => {
      stopped = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      ro.disconnect();
      window.removeEventListener("scroll", schedule);
      el.removeEventListener("pointermove", pointer);
      el.removeEventListener("pointerleave", reset);
      document.removeEventListener("visibilitychange", schedule);
      reduced.removeEventListener("change", resize);
      desktop.removeEventListener("change", resize);
      cv.removeEventListener("webglcontextlost", lost);
      scene?.dispose();
    };
  }, []);
  return (
    <section
      ref={section}
      className="df-cinematic"
      aria-label="DIGITAL FLOW – experiența interactivă"
    >
      <div className="df-cinema-stage">
        <div className="df-cinema-light" aria-hidden="true" />
        <div className="df-laptop-scene" data-ready={ready}>
          <img
            src="/studio/laptop-fallback.webp"
            alt=""
            width="1100"
            height="800"
            fetchPriority="high"
          />
          <canvas ref={canvas} aria-hidden="true" />
        </div>
        <Container className="df-cinema-content">
          <div className="df-cinema-copy">
            <Eyebrow>Studio independent · Web design & marketing</Eyebrow>
            <h1>
              Digitalul care
              <br />
              te face <em>remarcat.</em>
            </h1>
            <p>
              Construim website-uri și campanii care transformă atenția în oportunități pentru
              afacerea ta.
            </p>
            <div className="df-actions">
              <Link to="/contact" className={btnPrimary}>
                Începe un proiect <ArrowUpRight size={19} />
              </Link>
              <Link to="/portofoliu" className={btnSecondary}>
                Vezi portofoliul <ArrowRight size={18} />
              </Link>
            </div>
          </div>
          <div className="df-cinema-enter" aria-hidden="true">
            <span>Din idee în experiență.</span>
          </div>
          <div className="df-cinema-foot">
            <a href="#experienta">
              <ArrowDown size={17} /> Explorează experiența
            </a>
            <a href="#servicii">
              Sari la servicii <ArrowRight size={16} />
            </a>
          </div>
        </Container>
        <div className="df-cinema-progress" aria-hidden="true" />
      </div>
    </section>
  );
}
