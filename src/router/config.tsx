import { lazy } from "react";
import type { RouteObject } from "react-router-dom";
import SiteLayout from "@/components/layout/SiteLayout";
import Home from "../pages/home/page";
import NotFound from "../pages/NotFound";

const About = lazy(() => import("../pages/about/page"));
const Community = lazy(() => import("../pages/community/page"));
const PropertyList = lazy(() => import("../pages/properties/list"));
const PropertyDetail = lazy(() => import("../pages/properties/detail"));
const Guide = lazy(() => import("../pages/guides/page"));
const NeighborhoodList = lazy(() => import("../pages/neighborhoods/list"));
const NeighborhoodDetail = lazy(() => import("../pages/neighborhoods/detail"));
const Valuation = lazy(() => import("../pages/valuation/page"));
const Testimonials = lazy(() => import("../pages/testimonials/page"));
const Contact = lazy(() => import("../pages/contact/page"));
const Privacy = lazy(() => import("../pages/privacy/page"));

const routes: RouteObject[] = [
  { path: "/", element: <Home /> },
  {
    element: <SiteLayout />,
    children: [
      { path: "/about", element: <About /> },
      { path: "/our-community", element: <Community /> },
      { path: "/properties/sale", element: <PropertyList key="sale" status="sale" /> },
      { path: "/properties/lease", element: <PropertyList key="lease" status="lease" /> },
      { path: "/properties/sold", element: <PropertyList key="sold" status="sold" /> },
      { path: "/properties/leased", element: <PropertyList key="leased" status="leased" /> },
      { path: "/properties/:slug", element: <PropertyDetail /> },
      { path: "/buyers-guide", element: <Guide key="buyers" kind="buyers" /> },
      { path: "/sellers-guide", element: <Guide key="sellers" kind="sellers" /> },
      { path: "/communities", element: <NeighborhoodList /> },
      { path: "/neighborhoods/:slug", element: <NeighborhoodDetail /> },
      { path: "/home-valuation", element: <Valuation /> },
      { path: "/testimonials", element: <Testimonials /> },
      { path: "/contact", element: <Contact /> },
      { path: "/terms-and-conditions", element: <Privacy /> },
      { path: "*", element: <NotFound /> },
    ],
  },
];

export default routes;
