import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "node:path";
import AutoImport from "unplugin-auto-import/vite";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { pageSeo } from "./src/data/seo";
// import { readdyJsxRuntimeProxyPlugin } from "./vite.jsx-runtime-proxy";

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
        const url = `https://teammedved.net${path}`;
        const html = template
          .replace(/<title>[^<]*<\/title>/, () => `<title>${title}</title>`)
          .replace(/(<meta name="description" content=")[^"]*/, (_, tag) => tag + description)
          .replace(/(<link rel="canonical" href=")[^"]*/, (_, tag) => tag + url)
          .replace(/(<meta property="og:url" content=")[^"]*/, (_, tag) => tag + url)
          .replace(/(<meta (?:property="og|name="twitter):title" content=")[^"]*/g, (_, tag) => tag + title)
          .replace(/(<meta (?:property="og|name="twitter):description" content=")[^"]*/g, (_, tag) => tag + description);
        mkdirSync(resolve(outDir, path.slice(1)), { recursive: true });
        writeFileSync(resolve(outDir, path.slice(1), "index.html"), html);
      }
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
