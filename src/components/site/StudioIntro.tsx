import { useEffect, useState, type CSSProperties } from "react";
import { ArrowRight } from "lucide-react";

const particles = Array.from({ length: 42 }, (_, i) => {
  const angle = i * 2.399963,
    radius = 95 + (i % 7) * 24;
  return { x: Math.cos(angle) * radius, y: Math.sin(angle) * radius, delay: (i % 11) * 18 };
});

export function StudioIntro() {
  const [active, setActive] = useState(false);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    try {
      if (sessionStorage.getItem("df-cinematic-intro")) return;
      sessionStorage.setItem("df-cinematic-intro", "seen");
    } catch {
      return;
    }
    setActive(true);
    const id = window.setTimeout(() => setActive(false), 1800);
    return () => window.clearTimeout(id);
  }, []);
  if (!active) return null;
  return (
    <div className="df-studio-intro">
      <div aria-hidden="true" className="df-intro-particles">
        {particles.map((p, i) => (
          <i
            key={i}
            style={
              { "--x": p.x + "px", "--y": p.y + "px", "--delay": p.delay + "ms" } as CSSProperties
            }
          />
        ))}
      </div>
      <div className="df-intro-mark" aria-hidden="true">
        <svg viewBox="0 0 40 32" width="100" height="80" fill="currentColor">
          <path d="M1 22C9 22 11 2 22 2h10c-9 0-12 20-21 20Z" />
          <path d="M8 30c10 0 13-21 22-21h10c-9 0-12 21-22 21Z" />
        </svg>
        <strong>
          digitalflow<span>.</span>
        </strong>
      </div>
      <button type="button" onClick={() => setActive(false)} className="df-skip-intro">
        Sari peste introducere <ArrowRight size={16} />
      </button>
    </div>
  );
}
