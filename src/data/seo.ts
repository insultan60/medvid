import { mediaUrl } from "./media";
import { neighborhoodGuides } from "./neighborhoods.data";
import { properties } from "./properties.data";

export interface PageSeo {
  title: string;
  description: string;
  /** Photo for link previews. Pages without one use the site default. */
  image?: { url: string; alt: string };
}

const suffix = " | Team Medved";

/** One entry per page. Used in the browser and when the static pages are built. */
export const pageSeo: Record<string, PageSeo> = {
  "/about": {
    title: `Meet the Team${suffix}`,
    description:
      "Meet Karen Medved, a Los Angeles real estate advisor with nearly three decades of experience representing buyers, sellers, investors and families.",
  },
  "/our-community": {
    title: `Our Community${suffix}`,
    description:
      "Neighborhood events, donation drives and volunteer days hosted by Team Medved across Los Angeles.",
  },
  "/properties/sale": {
    title: `Featured Properties For Sale${suffix}`,
    description: "Homes currently for sale with Team Medved in Studio City and across Los Angeles.",
  },
  "/properties/lease": {
    title: `Homes For Lease${suffix}`,
    description: "Homes currently for lease with Team Medved in Los Angeles.",
  },
  "/properties/sold": {
    title: `Sold Listings${suffix}`,
    description:
      "Homes sold by Team Medved in Lake Hollywood, Studio City, Sherman Oaks and across Los Angeles.",
  },
  "/properties/leased": {
    title: `Leased Properties${suffix}`,
    description: "Homes leased by Team Medved across Los Angeles.",
  },
  "/buyers-guide": {
    title: `Home Buyer's Guide${suffix}`,
    description: "A step-by-step first time buyer's guide, from research and budget to final paperwork.",
  },
  "/sellers-guide": {
    title: `Home Seller's Guide${suffix}`,
    description: "A step-by-step first time seller's guide, from setting a price to closing day.",
  },
  "/communities": {
    title: `Los Angeles Neighborhoods${suffix}`,
    description:
      "Neighborhood guides for Hollywood Hills, Lake Hollywood, Studio City, Sherman Oaks, Toluca Lake, Los Feliz, Silver Lake and more.",
  },
  "/home-valuation": {
    title: `Free Home Valuation${suffix}`,
    description: "Ask Team Medved what your Los Angeles home is worth. Request a free home valuation.",
  },
  "/testimonials": {
    title: `Client Testimonials${suffix}`,
    description: "Read what buyers and sellers across Los Angeles say about working with Team Medved.",
  },
  "/contact": {
    title: `Contact Us${suffix}`,
    description: "Contact Karen Medved and Team Medved in Studio City. Call (310) 266-4236 or send a message.",
  },
  "/terms-and-conditions": {
    title: `Privacy Policy and Terms of Use${suffix}`,
    description: "Privacy policy and terms of use for the Team Medved website.",
  },
};

for (const hood of neighborhoodGuides) {
  pageSeo[`/neighborhoods/${hood.slug}`] = {
    title: `${hood.name} Real Estate & Neighborhood Guide${suffix}`,
    description: hood.tagline,
  };
}

const statusText = { sale: "For sale", lease: "For lease", sold: "Sold", leased: "Leased" };

for (const home of properties) {
  const photo = home.images[0];
  pageSeo[`/properties/${home.slug}`] = {
    title: `${home.name}${suffix}`,
    description: `${statusText[home.status]} with Team Medved: ${home.name}, ${home.address}. ${home.price}.`,
    image: photo && { url: mediaUrl(photo.id, 1200), alt: photo.alt },
  };
}
