import { Link } from "react-router-dom";
import { useState } from "react";
import ButtonLabel from "@/components/base/ButtonLabel";
import Reveal from "@/components/base/Reveal";
import ContactCta from "@/components/layout/ContactCta";
import PageHero from "@/components/layout/PageHero";
import PropertyCard from "@/components/feature/PropertyCard";
import { mediaUrl } from "@/data/media";
import { properties } from "@/data/properties.data";
import type { PropertyStatus } from "@/data/types";

const PAGE_SIZE = 12;

const views: Record<PropertyStatus, { title: string; tab: string; description: string }> = {
  sale: {
    title: "Featured Properties",
    tab: "For Sale",
    description: "Homes we are representing for sale right now.",
  },
  lease: {
    title: "For Lease",
    tab: "For Lease",
    description: "Homes available to lease right now.",
  },
  sold: {
    title: "Sold Listings",
    tab: "Sold",
    description: "A record of homes sold and buyers represented by Team Medved.",
  },
  leased: {
    title: "Leased Properties",
    tab: "Leased",
    description: "Homes Team Medved has leased across Los Angeles.",
  },
};

const order: PropertyStatus[] = ["sale", "lease", "sold", "leased"];

export default function PropertyListPage({ status }: { status: PropertyStatus }) {
  const view = views[status];
  const homes = properties.filter((home) => home.status === status);
  const [shown, setShown] = useState(PAGE_SIZE);

  return (
    <>
      <PageHero
        label="Properties"
        title={view.title}
        description={view.description}
        image={mediaUrl(homes[0].images[0].id, 1920)}
      />
      <section className="px-4 py-14 md:px-10 md:py-20">
        <div className="mx-auto max-w-[1500px]">
          <nav
            aria-label="Property lists"
            className="flex flex-wrap gap-x-8 gap-y-3 border-b border-foreground-950/12 pb-5"
          >
            {order.map((key) => (
              <Link
                key={key}
                to={`/properties/${key}`}
                aria-current={key === status ? "page" : undefined}
                className={`font-body text-sm transition-colors ${
                  key === status
                    ? "text-primary-500 underline decoration-2 underline-offset-8"
                    : "text-foreground-600 hover:text-primary-500"
                }`}
              >
                {views[key].tab}
              </Link>
            ))}
          </nav>
          <p className="mt-6 font-body text-sm font-light text-foreground-600" aria-live="polite">
            {homes.length === 1
              ? "1 home"
              : `Showing ${Math.min(shown, homes.length)} of ${homes.length} homes`}
          </p>
          <div className="mt-8 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {homes.slice(0, shown).map((home, index) => (
              <Reveal key={home.slug} index={index % 3} step={90}>
                <PropertyCard property={home} />
              </Reveal>
            ))}
          </div>
          {shown < homes.length ? (
            <div className="mt-14 text-center">
              <button
                type="button"
                onClick={() => setShown((count) => count + PAGE_SIZE)}
                className="btn btn-outline inline-flex cursor-pointer items-center px-8 py-4 btn-label"
              >
                <ButtonLabel>Show More Homes</ButtonLabel>
              </button>
            </div>
          ) : null}
        </div>
      </section>
      {status === "lease" || status === "sale" ? (
        <ContactCta
          label="Private listings"
          title="Get access to our private listings"
          description="Contact us to receive our list of off-market listings."
        />
      ) : (
        <ContactCta
          label="Thinking of selling?"
          title="Find out your home's worth"
          description="Ask for a home valuation or talk to Karen about your plans."
        />
      )}
    </>
  );
}
