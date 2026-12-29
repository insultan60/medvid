import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "node:path";
import AutoImport from "unplugin-auto-import/vite";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { pageSeo } from "./src/data/seo";
import { SITE_ADDRESS } from "./src/data/site";
// import { readdyJsxRuntimeProxyPlugin } from "./vite.jsx-runtime-proxy";

// Where this build is hosted. Link previews need full addresses that really open.
const siteUrl = (process.env.SITE_URL || SITE_ADDRESS).replace(/\/$/, "");

/** Fills in the hosted address used by link previews. */
function siteAddress(): Plugin {
  return {
    name: "site-address",
    transformIndexHtml: (html) => html.replace(/__SITE_URL__/g, siteUrl),
  };
}

/**
 * Writes a real index.html for every page after the build, each with its own
 * title and description. Without this, opening or sharing an inner link on
 * GitHub Pages is answered with a 404 status.
 */
function staticPages(): Plugin {
  const escape = (text: string) =>
    text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  let outDir = "out";
  return {
    name: "static-pages",
    apply: "build",
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      const template = readFileSync(resolve(outDir, "index.html"), "utf8");
      for (const [path, seo] of Object.entries(pageSeo)) {
        const title = escape(seo.title);
        const description = escape(seo.description);
        const url = `${SITE_ADDRESS}${path}`;
        let html = template
          .replace(/<title>[^<]*<\/title>/, () => `<title>${title}</title>`)
          .replace(/(<meta name="description" content=")[^"]*/, (_, tag) => tag + description)
          .replace(/(<link rel="canonical" href=")[^"]*/, (_, tag) => tag + url)
          .replace(/(<meta property="og:url" content=")[^"]*/, (_, tag) => `${tag}${siteUrl}${path}`)
          .replace(/(<meta (?:property="og|name="twitter):title" content=")[^"]*/g, (_, tag) => tag + title)
          .replace(/(<meta (?:property="og|name="twitter):description" content=")[^"]*/g, (_, tag) => tag + description);
        const image = seo.image;
        if (image) {
          html = html
            .replace(/(<meta (?:property="og|name="twitter):image" content=")[^"]*/g, (_, tag) => tag + escape(image.url))
            .replace(/(<meta property="og:image:alt" content=")[^"]*/, (_, tag) => tag + escape(image.alt))
            .replace(/\s*<meta property="og:image:(?:width|height)"[^>]*>/g, "");
        }
        mkdirSync(resolve(outDir, path.slice(1)), { recursive: true });
        writeFileSync(resolve(outDir, path.slice(1), "index.html"), html);
      }
      // Lists every page for search engines.
      const pages = ["/", ...Object.keys(pageSeo)];
      const urls = pages.map((path) => `  <url><loc>${SITE_ADDRESS}${path}</loc></url>`).join("\n");
      writeFileSync(
        resolve(outDir, "sitemap.xml"),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      );
      writeFileSync(
        resolve(outDir, "robots.txt"),
        `User-agent: *\nAllow: /\n\nSitemap: ${SITE_ADDRESS}/sitemap.xml\n`,
      );
    },
  };
}

const base = process.env.BASE_PATH || "/";
const isPreview = process.env.IS_PREVIEW ? true : false;
//const proxyPlugins = isPreview ? [readdyJsxRuntimeProxyPlugin()] : [];
// https://vite.dev/config/
export default defineConfig({
  define: {
    __BASE_PATH__: JSON.stringify(base),
    __IS_PREVIEW__: JSON.stringify(isPreview),
    __READDY_PROJECT_ID__: JSON.stringify(process.env.PROJECT_ID || ""),
    __READDY_VERSION_ID__: JSON.stringify(process.env.VERSION_ID || ""),
    __READDY_AI_DOMAIN__: JSON.stringify(process.env.READDY_AI_DOMAIN || ""),
  },
  plugins: [
    // ...proxyPlugins,
    react(),
    siteAddress(),
    staticPages(),
    AutoImport({
      imports: [
        {
          react: [
            ["default", "React"],
            "useState",
            "useEffect",
            "useContext",
            "useReducer",
            "useCallback",
            "useMemo",
            "useRef",
            "useImperativeHandle",
            "useLayoutEffect",
            "useDebugValue",
            "useDeferredValue",
            "useId",
            "useInsertionEffect",
            "useSyncExternalStore",
            "useTransition",
            "startTransition",
            "lazy",
            "memo",
            "forwardRef",
            "createContext",
            "createElement",
            "cloneElement",
            "isValidElement",
          ],
        },
        {
          "react-router-dom": [
            "useNavigate",
            "useLocation",
            "useParams",
            "useSearchParams",
            "Link",
            "NavLink",
            "Navigate",
            "Outlet",
          ],
        },
        // React i18n
        {
          "react-i18next": ["useTranslation", "Trans"],
        },
      ],
      dts: true,
    }),
  ],
  base,
  build: {
    sourcemap: true,
    outDir: 'out',
  },
  resolve: {
    alias: {
      "@": resolve(__dirname, "./src"),
    },
  },
  server: {
    port: 3000,
    host: "0.0.0.0",
  },
});
