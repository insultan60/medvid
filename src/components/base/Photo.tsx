import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { ImgHTMLAttributes } from "react";
import { photoSrcSet } from "@/data/media";

interface PhotoProps extends ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  /** For photos on the first screen: load at once instead of on approach. */
  eager?: boolean;
}

/**
 * Every content photo on the site. Loads a size that fits the screen, fades in
 * when ready over the frame's soft background, and retries once if it fails.
 */
export default function Photo({
  src,
  eager = false,
  sizes = "(min-width: 768px) 50vw, 100vw",
  className = "",
  style,
  ...rest
}: PhotoProps) {
  const ref = useRef<HTMLImageElement>(null);
  const retried = useRef(false);
  const [ready, setReady] = useState(false);

  // A photo already in the browser's cache shows straight away.
  useLayoutEffect(() => {
    if (ref.current?.complete && ref.current.naturalWidth > 0) setReady(true);
  }, []);

  // Start loading well before the photo scrolls into view.
  useEffect(() => {
    const img = ref.current;
    if (!img || eager || typeof IntersectionObserver === "undefined") return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        img.loading = "eager";
        observer.disconnect();
      },
      { rootMargin: "2800px 1200px" },
    );
    observer.observe(img);
    return () => observer.disconnect();
  }, [eager]);

  const retry = () => {
    const img = ref.current;
    if (!img || retried.current) {
      setReady(true);
      return;
    }
    retried.current = true;
    window.setTimeout(() => {
      img.removeAttribute("srcset");
      img.src = src;
    }, 1200);
  };

  return (
    <img
      ref={ref}
      {...rest}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      fetchPriority={eager ? "high" : undefined}
      sizes={eager ? sizes : `auto, ${sizes}`}
      srcSet={photoSrcSet(src)}
      src={src}
      onLoad={() => setReady(true)}
      onError={retry}
      style={{ ...style, opacity: ready ? undefined : 0 }}
      className={`photo ${className}`}
    />
  );
}
