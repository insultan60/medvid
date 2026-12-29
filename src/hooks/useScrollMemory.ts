import { useEffect, useLayoutEffect } from "react";
import { useLocation, useNavigationType } from "react-router-dom";
import { jumpTo } from "@/hooks/useSmoothScroll";

const STORE = "scroll-positions";

function load(): Map<string, number> {
  try {
    return new Map(JSON.parse(sessionStorage.getItem(STORE) ?? "[]"));
  } catch {
    return new Map();
  }
}

const positions = load();

/** Keeps the positions through a refresh. */
function save() {
  try {
    sessionStorage.setItem(STORE, JSON.stringify([...positions].slice(-50)));
  } catch {
    // Private windows can refuse storage. Only refresh loses its place then.
  }
}

/** New pages open at the top. Back and forward return to where the visitor was. */
export function useScrollMemory() {
  const { key, pathname } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    window.history.scrollRestoration = "manual";
    window.addEventListener("pagehide", save);
    return () => {
      window.removeEventListener("pagehide", save);
      window.history.scrollRestoration = "auto";
    };
  }, []);

  useLayoutEffect(() => {
    const target = navigationType === "POP" ? (positions.get(key) ?? 0) : 0;
    let frame = 0;
    let tries = 0;
    let settled = false;

    // Pages load on demand, so wait until this one is tall enough.
    const restore = () => {
      const room = document.documentElement.scrollHeight - window.innerHeight;
      if (room >= target || tries > 90) {
        jumpTo(target);
        settled = true;
        return;
      }
      tries += 1;
      frame = requestAnimationFrame(restore);
    };
    restore();

    const remember = () => {
      if (settled) positions.set(key, window.scrollY);
    };
    window.addEventListener("scroll", remember, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", remember);
    };
  }, [key, pathname, navigationType]);
}
