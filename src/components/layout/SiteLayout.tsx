import { Suspense, useCallback, useEffect, useLayoutEffect, useState } from "react";
import { Outlet, useLocation, useNavigationType, useOutletContext } from "react-router-dom";
import Navbar from "@/components/feature/Navbar";
import Footer from "@/components/feature/Footer";
import ContactModal from "@/components/feature/ContactModal";
import BackdropMesh from "@/components/base/BackdropMesh";
import { usePageSeo } from "@/hooks/usePageSeo";

interface LayoutContext {
  openContact: () => void;
}

/** Shared frame for every page except the home page, which has its own reel. */
export default function SiteLayout() {
  const [contactOpen, setContactOpen] = useState(false);
  const openContact = useCallback(() => setContactOpen(true), []);
  const closeContact = useCallback(() => setContactOpen(false), []);
  const { pathname } = useLocation();
  const navigationType = useNavigationType();
  useEffect(() => setContactOpen(false), [pathname]);
  // New page, new top. Back and forward keep the browser's own position.
  useLayoutEffect(() => {
    if (navigationType !== "POP") window.scrollTo(0, 0);
  }, [pathname, navigationType]);
  usePageSeo(pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname);

  return (
    <div className="relative isolate min-h-screen font-body">
      <BackdropMesh />
      <Navbar onOpenContact={openContact} />
      <main className="pt-[68px] md:pt-[84px]">
        <Suspense fallback={<div className="min-h-screen" aria-busy="true" />}>
          <Outlet context={{ openContact } satisfies LayoutContext} />
        </Suspense>
      </main>
      <Footer />
      <ContactModal open={contactOpen} onClose={closeContact} />
    </div>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useOpenContact() {
  return useOutletContext<LayoutContext>().openContact;
}
