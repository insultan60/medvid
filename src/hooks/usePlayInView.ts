import { useEffect, useRef } from "react";

/** Plays a video only while it is near the screen, so hidden footage costs nothing. */
export function usePlayInView() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || typeof IntersectionObserver === "undefined") return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.pause();
      return undefined;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) void video.play().catch(() => undefined);
        else video.pause();
      },
      { rootMargin: "150px 0px" },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return ref;
}
