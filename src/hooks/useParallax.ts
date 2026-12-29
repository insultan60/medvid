import { useEffect, useRef } from "react";
import { onScrollFrame } from "@/hooks/scrollFrame";

/**
 * Applies a subtle vertical parallax to an element based on its position
 * relative to the viewport center. The element should be given equal extra
 * room above and below (negative insets) so the translate never reveals edges.
 */
export function useParallax<T extends HTMLElement = HTMLDivElement>(speed = 0.08) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    // Measure the still parent: measuring the moving element feeds its own
    // movement back into the sum and makes it jitter.
    const frame = el?.parentElement;
    if (!el || !frame) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    let last = "";
    return onScrollFrame(() => {
      const rect = frame.getBoundingClientRect();
      const viewport = window.innerHeight;
      if (rect.bottom < -viewport * 0.5 || rect.top > viewport * 1.5) return undefined;
      const offset = (rect.top + rect.height / 2 - viewport / 2) * speed;
      const next = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
      if (next === last) return undefined;
      last = next;
      return () => {
        el.style.transform = next;
      };
    });
  }, [speed]);

  return ref;
}
