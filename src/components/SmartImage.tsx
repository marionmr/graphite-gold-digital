import { useEffect, useRef, useState } from "react";
import { ImageOff } from "lucide-react";
import { photoFallback } from "@/data/photoFallbacks";
import { cn } from "@/lib/utils";

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  width?: number;
  height?: number;
  fallbackLabel?: string;
}

export function SmartImage(props: SmartImageProps) {
  return <Photo key={props.src} {...props} />;
}

function Photo({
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
  const local = photoFallback(src);
  const [url, setUrl] = useState(src);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    // Catch cached images that finished before React hydrated the page.
    const img = ref.current;
    if (!img?.complete || !img.currentSrc) return;
    if (img.naturalWidth) setLoaded(true);
    else if (local && url !== local) setUrl(local);
    else setFailed(true);
  }, [url, local]);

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
          src={url}
          alt={alt}
          width={width}
          height={height}
          loading={priority ? "eager" : "lazy"}
          decoding={priority ? "sync" : "async"}
          fetchPriority={priority ? "high" : "auto"}
          onLoad={() => setLoaded(true)}
          onError={() => {
            if (local && url !== local) setUrl(local);
            else setFailed(true);
          }}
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
