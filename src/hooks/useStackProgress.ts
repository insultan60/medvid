import { useEffect, useRef } from "react";
import { onScrollFrame } from "@/hooks/scrollFrame";

/**
 * Scroll-stack progress.
 *
 * Writes a single custom property — `--stack-progress` (0 → 1) — onto the
 * element. 0 means the panel is fully visible; 1 means the following panel
 * has travelled all the way up and completely covers it.
 *
 * The CSS then uses that value to ease the panel back a few percent and dim
 * it, which produces the layered "next chapter slides over the last one"
 * feeling without any layout thrash. Only active from the md breakpoint up,
 * where the panels are pinned; on phones everything stays in normal flow.
 */
export function useStackProgress<T extends HTMLElement = HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === "undefined") return;

    const query = window.matchMedia("(min-width: 768px)");
    let last = "";
    return onScrollFrame(() => {
      let progress = 0;
      if (query.matches) {
        const rect = el.getBoundingClientRect();
        const height = rect.height || 1;
        const next = el.nextElementSibling;
        const nextTop = next ? next.getBoundingClientRect().top : rect.top + height;
        progress = Math.min(1, Math.max(0, 1 - (nextTop - rect.top) / height));
      }
      const value = progress.toFixed(3);
      if (value === last) return undefined;
      last = value;
      return () => el.style.setProperty("--stack-progress", value);
    });
  }, []);

  return ref;
}