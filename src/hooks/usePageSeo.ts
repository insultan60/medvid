import { useEffect } from "react";
import { SITE_ADDRESS } from "@/data/site";

/**
 * Keeps the tab title, description and canonical link in step with the page.
 * The titles load on demand because they include every listing.
 */
export function usePageSeo(path: string) {
  useEffect(() => {
    let current = true;
    import("@/data/seo").then(({ pageSeo }) => {
      if (!current) return;
      const seo = pageSeo[path];
      document.title = seo ? seo.title : "Page not found | Team Medved";
      if (!seo) return;
      document.querySelector('meta[name="description"]')?.setAttribute("content", seo.description);
      document
        .querySelector('link[rel="canonical"]')
        ?.setAttribute("href", `${SITE_ADDRESS}${path}`);
    });
    return () => {
      current = false;
    };
  }, [path]);
}
