import { useEffect, useRef } from "react";
import { onScrollFrame } from "@/hooks/scrollFrame";

type SceneMode = "cover" | "pin";

/**
 * Scroll scene driver.
 *
 * Writes a single unitless custom property — `--p` (0 → 1) — onto the element
 * and lets CSS interpolate every camera move from it. No React re-renders, no
 * layout thrash: one rAF-throttled read per frame, then pure compositor work.
 *
 *   cover — progress of the element leaving the viewport. Used by the hero,
 *           where the frame is exactly one screen tall.
 *   pin   — progress through the scroll travel of a tall pinned section
 *           (height minus one viewport). Used by the film chapter.
 */
export function useScrollScene<T extends HTMLElement = HTMLElement>(mode: SceneMode = "pin") {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.setProperty("--p", "0");
      return undefined;
    }

    let last = "";
    return onScrollFrame(() => {
      const rect = el.getBoundingClientRect();
      const travel = mode === "cover" ? rect.height || 1 : Math.max(1, rect.height - window.innerHeight);
      const next = Math.min(1, Math.max(0, -rect.top / travel)).toFixed(4);
      if (next === last) return undefined;
      last = next;
      return () => el.style.setProperty("--p", next);
    });
  }, [mode]);

  return ref;
}