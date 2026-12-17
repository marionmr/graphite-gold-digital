import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { makeFlow } from "@/lib/flow";

export function FlowArt({ shape }: { shape: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const currentShape = useRef(shape);
  const play = useRef(true);
  const invalidate = useRef<() => void>(() => {});
  const [paused, setPaused] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    currentShape.current = shape;
    invalidate.current();
  }, [shape]);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) return;
    const scene = makeFlow(canvas);
    if (!scene) return;
    let visible = false,
      frame = 0,
      last = 0,
      time = 0;
    let x = 0,
      y = 0,
      targetX = 0,
      targetY = 0,
      rotation = 0;
    let activePointer: number | undefined,
      start = 0;
    let renderedShape = currentShape.current;
    const schedule = () => {
      if (!frame && visible && !document.hidden && !reduced.matches)
        frame = requestAnimationFrame(draw);
    };
    function draw(now: number) {
      frame = 0;
      if (!visible || document.hidden || reduced.matches) return;
      if (now - last < 31) {
        schedule();
        return;
      }
      if (currentShape.current !== renderedShape) {
        x = y = targetX = targetY = rotation = time = 0;
        renderedShape = currentShape.current;
      }
      if (play.current) time += Math.min(0.06, (now - last) / 1000);
      last = now;
      x += (targetX - x) * 0.17;
      y += (targetY - y) * 0.17;
      scene?.render(x, y, time, renderedShape);
      if (play.current || Math.abs(targetX - x) + Math.abs(targetY - y) > 0.001) schedule();
    }
    function resize() {
      const size = Math.max(
        1,
        Math.min(1100, Math.round(canvas!.clientWidth * Math.min(window.devicePixelRatio, 2))),
      );
      if (canvas!.width !== size) canvas!.width = canvas!.height = size;
      schedule();
    }
    const resizeObserver = new ResizeObserver(resize);
    const observer = new IntersectionObserver(([entry]) => {
      visible = !!entry?.isIntersecting;
      schedule();
    });
    function down(e: PointerEvent) {
      if (!e.isPrimary || e.button !== 0) return;
      activePointer = e.pointerId;
      canvas!.setPointerCapture(e.pointerId);
      start = e.clientX;
      rotation = x;
    }
    function move(e: PointerEvent) {
      if (activePointer === e.pointerId) {
        targetX = rotation + (e.clientX - start) * 0.011;
        schedule();
      } else if (e.pointerType === "mouse" && play.current) {
        const bounds = canvas!.getBoundingClientRect();
        targetX = rotation + ((e.clientX - bounds.left) / bounds.width - 0.5) * 0.8;
        targetY = ((e.clientY - bounds.top) / bounds.height - 0.5) * 0.55;
        schedule();
      }
    }
    function release() {
      if (activePointer !== undefined) rotation = targetX;
      activePointer = undefined;
      targetX = rotation;
      targetY = 0;
      schedule();
    }
    function rotateByKey(event: KeyboardEvent) {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      rotation += event.key === "ArrowLeft" ? -0.35 : 0.35;
      targetX = rotation;
      schedule();
    }
    function hide() {
      setReady(false);
      visible = false;
      observer.disconnect();
    }
    function motion() {
      setReady(!reduced.matches);
      schedule();
    }
    resizeObserver.observe(canvas);
    observer.observe(canvas);
    canvas.addEventListener("keydown", rotateByKey);
    canvas.addEventListener("pointerdown", down);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("lostpointercapture", release);
    canvas.addEventListener("pointerleave", release);
    canvas.addEventListener("webglcontextlost", hide);
    document.addEventListener("visibilitychange", schedule);
    reduced.addEventListener("change", motion);
    invalidate.current = schedule;
    resize();
    scene.render(0, 0, 0, currentShape.current);
    setReady(true);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      resizeObserver.disconnect();
      canvas.removeEventListener("keydown", rotateByKey);
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("lostpointercapture", release);
      canvas.removeEventListener("pointerleave", release);
      canvas.removeEventListener("webglcontextlost", hide);
      document.removeEventListener("visibilitychange", schedule);
      reduced.removeEventListener("change", motion);
      scene.dispose();
    };
  }, []);

  return (
    <div className="df-art" data-live={ready}>
      <img
        alt=""
        width="1000"
        height="1000"
        fetchPriority="high"
        src={`/studio/art${shape}.webp`}
      />
      <canvas
        aria-hidden={!ready}
        tabIndex={ready ? 0 : -1}
        aria-label="Formă 3D. Trage orizontal sau folosește săgețile stânga și dreapta pentru rotire."
        ref={ref}
        width={600}
        height={600}
      />
      {ready && (
        <button
          className="df-pause"
          type="button"
          aria-label={paused ? "Pornește animația" : "Oprește animația"}
          onClick={() => {
            play.current = paused;
            setPaused(!paused);
            invalidate.current();
          }}
        >
          {paused ? (
            <Play size={14} fill="currentColor" aria-hidden />
          ) : (
            <Pause size={14} fill="currentColor" aria-hidden />
          )}
        </button>
      )}
    </div>
  );
}
