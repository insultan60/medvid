import Photo from "@/components/base/Photo";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import ButtonLabel from "@/components/base/ButtonLabel";
import ContactForm from "@/components/feature/ContactForm";
import PropertyGrid from "@/components/feature/PropertyGrid";
import PageHero from "@/components/layout/PageHero";
import { contact } from "@/data/contact";
import { fillRow } from "@/data/fillRow";
import { mediaUrl } from "@/data/media";
import { properties } from "@/data/properties.data";
import type { Property } from "@/data/types";
import NotFound from "@/pages/NotFound";

const FIRST_PHOTOS = 9;

const parents = {
  sale: "Featured Properties",
  lease: "For Lease",
  sold: "Sold Listings",
  leased: "Leased Properties",
};

function photoSpan(index: number, total: number) {
  const { half, fullOfTwo } = fillRow(index, total);
  return `${half ? "md:col-span-3" : "md:col-span-2"} ${fullOfTwo ? "max-md:col-span-2" : ""}`;
}

export default function PropertyDetailPage() {
  const { slug } = useParams();
  const home = properties.find((item) => item.slug === slug);
  return home ? <Detail key={home.slug} home={home} /> : <NotFound />;
}

function Detail({ home }: { home: Property }) {
  const [allPhotos, setAllPhotos] = useState(false);
  const [open, setOpen] = useState<number | null>(null);
  const photos = allPhotos ? home.images : home.images.slice(0, FIRST_PHOTOS);
  const available = home.status === "sale" || home.status === "lease";
  const total = home.images.length;

  useEffect(() => {
    if (open === null) return undefined;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(null);
      if (event.key === "ArrowRight") setOpen((i) => ((i ?? 0) + 1) % total);
      if (event.key === "ArrowLeft") setOpen((i) => ((i ?? 0) - 1 + total) % total);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, total]);

  const facts = [
    ["Status", home.tag],
    ["Bedrooms", home.beds],
    ["Bathrooms", home.baths],
    ["Living area", home.sqft && `${home.sqft} sq ft`],
    ["Lot", home.lot.replace("Sq.Ft.", "sq ft").replace("Acres", "acres")],
  ].filter(([, value]) => value);

  const described = home.description.length > 0;
  const rows = [["Address", home.address], ["Price", home.price], ...facts];

  const others = properties
    .filter((item) => item.status === home.status && item.slug !== home.slug)
    .slice(0, 3);

  return (
    <>
      <PageHero
        label={home.tag}
        title={home.name}
        description={home.address}
        image={mediaUrl(home.images[0].id, 1920)}
        parent={{ label: parents[home.status], to: `/properties/${home.status}` }}
      >
        <p className="mt-6 font-heading text-[1.6rem] text-foreground-950 md:text-[2rem]">
          {home.price}
        </p>
      </PageHero>

      <section className="px-4 py-14 md:px-10 md:py-20">
        <div className="mx-auto grid max-w-[1500px] gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <h2 className="font-heading text-[1.8rem] text-foreground-950">About this home</h2>
            {described ? (
              <div className="mt-6 max-w-2xl space-y-5">
                {home.description.map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 32)}
                    className="font-body text-base font-light leading-[1.8] text-foreground-800"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            ) : (
              <p className="mt-6 max-w-2xl font-body text-base font-light leading-[1.8] text-foreground-800">
                Contact Team Medved for more about this home or similar homes nearby.
              </p>
            )}
            {described ? (
              <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-5 sm:grid-cols-3">
                {facts.map(([label, value]) => (
                  <div key={label} className="border-t border-foreground-950/15 pt-3">
                    <dt className="font-body text-xs text-foreground-600">{label}</dt>
                    <dd className="mt-1 font-heading text-lg text-foreground-950">{value}</dd>
                  </div>
                ))}
              </dl>
            ) : (
              <>
                {/* Older sales have no write-up, so the facts get the full column. */}
                <dl className="mt-8 border-b border-foreground-950/15">
                  {rows.map(([label, value]) => (
                    <div
                      key={label}
                      className="flex items-baseline justify-between gap-8 border-t border-foreground-950/15 py-5"
                    >
                      <dt className="font-body text-sm text-foreground-600">{label}</dt>
                      <dd className="text-right font-heading text-lg text-foreground-950">
                        {value}
                      </dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-9 flex flex-wrap items-center gap-6">
                  <Link
                    to="/home-valuation"
                    className="btn btn-fill inline-flex cursor-pointer items-center bg-primary-500 px-8 py-4 btn-label text-background-50"
                  >
                    <ButtonLabel>Get a Home Valuation</ButtonLabel>
                  </Link>
                  <Link
                    to={`/properties/${home.status}`}
                    className="link-underline font-body text-sm text-foreground-800"
                  >
                    {`See all ${parents[home.status].toLowerCase()}`}
                  </Link>
                </div>
              </>
            )}
          </div>

          <aside className="lg:col-span-5">
            <div className="border border-foreground-950/15 bg-background-100 p-6 md:p-8 lg:sticky lg:top-[110px]">
              <h2 className="font-heading text-[1.5rem] text-foreground-950">
                {available ? "Schedule a showing" : "Ask about a home like this"}
              </h2>
              <p className="mb-6 mt-3 font-body text-sm font-light leading-relaxed text-foreground-700">
                Send a message or call{" "}
                <a href={contact.phoneHref} className="underline underline-offset-2">
                  {contact.phone}
                </a>
                .
              </p>
              <ContactForm
                id="home"
                topic={`${available ? "Showing request" : "Question"}: ${home.name}, ${home.address}`}
                messagePlaceholder={
                  available ? "Which day and time suit you?" : "What are you looking for?"
                }
                submitLabel={available ? "Request a Showing" : "Send Message"}
              />
            </div>
          </aside>
        </div>
      </section>

      {total > 1 ? (
        <section className="px-4 pb-20 md:px-10">
          <div className="mx-auto max-w-[1500px]">
            <h2 className="font-heading text-[1.8rem] text-foreground-950">
              Photos <span className="text-base text-foreground-600">({total})</span>
            </h2>
            <div className="mt-8 grid grid-cols-2 gap-2 md:grid-cols-6 md:gap-4">
              {photos.map((photo, index) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setOpen(index)}
                  aria-label={`Open photo ${index + 1} of ${total}`}
                  className={`group aspect-[4/3] cursor-pointer overflow-hidden bg-secondary-200 ${photoSpan(index, photos.length)}`}
                >
                  <Photo
                    sizes="(min-width: 768px) 50vw, 100vw"
                    src={mediaUrl(photo.id, 800)}
                    alt={photo.alt}
                    className="img-push h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
            {!allPhotos && total > FIRST_PHOTOS ? (
              <div className="mt-8 text-center">
                <button
                  type="button"
                  onClick={() => setAllPhotos(true)}
                  className="btn btn-outline inline-flex cursor-pointer px-8 py-4 btn-label"
                >
                  <ButtonLabel>{`Show All ${total} Photos`}</ButtonLabel>
                </button>
              </div>
            ) : null}
          </div>
        </section>
      ) : null}

      {others.length ? (
        <section className="border-t border-foreground-950/12 bg-secondary-100 px-4 py-16 md:px-10 md:py-24">
          <div className="mx-auto max-w-[1500px]">
            <h2 className="font-heading text-[1.8rem] text-foreground-950">More homes</h2>
            <div className="mt-10">
              <PropertyGrid homes={others} />
            </div>
          </div>
        </section>
      ) : null}

      {open !== null ? (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-primary-950/95 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`Photo ${open + 1} of ${total}`}
        >
          <img
            src={mediaUrl(home.images[open].id, 1920)}
            alt={home.images[open].alt}
            className="max-h-[82vh] max-w-full object-contain"
          />
          <button
            type="button"
            autoFocus
            onClick={() => setOpen(null)}
            aria-label="Close photo"
            className="absolute right-4 top-4 flex h-11 w-11 cursor-pointer items-center justify-center border border-background-50/50 text-xl text-background-50"
          >
            <i className="ri-close-line" aria-hidden="true" />
          </button>
          <div className="absolute inset-x-0 bottom-4 flex items-center justify-center gap-6 font-body text-sm text-background-50">
            <button
              type="button"
              onClick={() => setOpen((open - 1 + total) % total)}
              className="cursor-pointer px-3 py-2"
            >
              Previous
            </button>
            <span className="tabular-nums">
              {open + 1} / {total}
            </span>
            <button
              type="button"
              onClick={() => setOpen((open + 1) % total)}
              className="cursor-pointer px-3 py-2"
            >
              Next
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}
