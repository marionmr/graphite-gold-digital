import { useEffect, useRef, useState } from "react";
import { ImageOff } from "lucide-react";
import { cn } from "@/lib/utils";

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  /** First visible image: load eagerly at high priority. */
  priority?: boolean;
  width?: number;
  height?: number;
  /** Label shown in the themed fallback panel if the photo fails to load. */
  fallbackLabel?: string;
}

/**
 * Photo with a themed fallback. The wrapper keeps its size, so a failed photo never
 * leaves an empty hole: it shows a panel in the current theme's colours instead.
 */
export function SmartImage({
  src,
  alt,
  className,
  imgClassName,
  priority = false,
  width,
  height,
  fallbackLabel,
}: SmartImageProps) {
  const ref = useRef<HTMLImageElement>(null);
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    // An image can finish (or fail) before hydration attaches the handlers.
    const img = ref.current;
    if (img?.complete) {
      if (img.naturalWidth === 0) setFailed(true);
      else setLoaded(true);
    }
  }, [src]);

  return (
    <div className={cn("relative overflow-hidden bg-muted", className)}>
      {failed ? (
        <div
          role="img"
          aria-label={alt}
          className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-linear-to-br from-muted via-surface to-secondary p-4 text-center text-muted-foreground"
        >
          <ImageOff className="size-6 opacity-60" aria-hidden />
          <span className="font-display text-sm tracking-wide">{fallbackLabel ?? alt}</span>
        </div>
      ) : (
        <img
          ref={ref}
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={priority ? "eager" : "lazy"}
          decoding={priority ? "sync" : "async"}
          fetchPriority={priority ? "high" : "auto"}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={cn(
            "absolute inset-0 size-full object-cover transition-opacity duration-700",
            loaded || priority ? "opacity-100" : "opacity-0",
            imgClassName,
          )}
        />
      )}
    </div>
  );
}
