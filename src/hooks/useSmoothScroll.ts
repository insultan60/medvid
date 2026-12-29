import { useEffect } from "react";
import Lenis from "lenis";

let lenis: Lenis | null = null;

/** Moves straight to a position, cancelling any easing still under way. */
export function jumpTo(top: number) {
  if (lenis) {
    lenis.resize();
    lenis.scrollTo(top, { immediate: true, force: true });
  } else {
    window.scrollTo({ top, behavior: "instant" });
  }
}

/** Eases mouse-wheel scrolling. Touch and reduced-motion keep the native feel. */
export function useSmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const instance = new Lenis({
      autoRaf: true,
      lerp: 0.11,
      allowNestedScroll: true,
      // Menus and pop-ups lock the page with overflow: hidden. Leave them alone.
      virtualScroll: () => document.body.style.overflow !== "hidden",
    });
    lenis = instance;
    return () => {
      instance.destroy();
      lenis = null;
    };
  }, []);
}
