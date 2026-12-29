import { Link, useParams } from "react-router-dom";
import Photo from "@/components/base/Photo";
import ContactCta from "@/components/layout/ContactCta";
import PageHero from "@/components/layout/PageHero";
import PropertyGrid from "@/components/feature/PropertyGrid";
import Reveal from "@/components/base/Reveal";
import SectionHeading from "@/components/base/SectionHeading";
import { mediaUrl } from "@/data/media";
import { neighborhoodGuides } from "@/data/neighborhoods.data";
import { properties } from "@/data/properties.data";
import { testimonials } from "@/data/testimonials.data";
import NotFound from "@/pages/NotFound";

export default function NeighborhoodDetailPage() {
  const { slug } = useParams();
  const index = neighborhoodGuides.findIndex((item) => item.slug === slug);
  if (index < 0) return <NotFound />;

  const hood = neighborhoodGuides[index];
  const review = testimonials.find((item) => item.location === hood.name);
  const homes = properties
    .filter((home) => `${home.address} ${home.name}`.includes(hood.name))
    .slice(0, 3);
  const next = [1, 2, 3].map(
    (step) => neighborhoodGuides[(index + step) % neighborhoodGuides.length],
  );

  return (
    <>
      <PageHero
        label="Neighborhood guide"
        title={hood.name}
        description={hood.tagline}
        image={mediaUrl(hood.image.id, 1920)}
        focus={hood.image.focus}
        parent={{ label: "All neighborhoods", to: "/communities" }}
      />
      <section className="px-4 py-16 md:px-10 md:py-24">
        <div className="mx-auto grid max-w-[1500px] gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <SectionHeading label="Overview" title={`Welcome to ${hood.name}`} />
            <div className="mt-8 max-w-2xl space-y-6">
              {hood.intro.map((paragraph) => (
                <p
                  key={paragraph.slice(0, 32)}
                  className="font-body text-base font-light leading-[1.8] text-foreground-800"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
          <Reveal className="lg:col-span-5">
            <div className="bg-secondary-100 p-7 md:p-10">
              <h2 className="font-heading text-[1.5rem] text-foreground-950">
                Things we love in {hood.name}
              </h2>
              <ul className="mt-6">
                {hood.loves.map((item) => (
                  <li
                    key={item}
                    className="border-t border-foreground-950/12 py-4 font-body text-[0.95rem] text-foreground-800"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {review ? (
        <section className="bg-primary-950 px-4 py-16 md:px-10 md:py-24">
          <figure className="mx-auto max-w-4xl">
            <blockquote className="font-body text-lg font-light leading-[1.75] text-background-50 md:text-xl">
              &ldquo;{review.quote}&rdquo;
            </blockquote>
            <figcaption className="mt-7 font-body text-sm text-background-50/75">
              {review.name}, {review.role}, {review.location}
            </figcaption>
          </figure>
        </section>
      ) : null}

      {homes.length ? (
        <section className="px-4 py-16 md:px-10 md:py-24">
          <div className="mx-auto max-w-[1500px]">
            <SectionHeading label="Our listings" title={`Homes in ${hood.name}`} />
            <div className="mt-10">
              <PropertyGrid homes={homes} />
            </div>
          </div>
        </section>
      ) : null}

      <section className="border-t border-foreground-950/12 px-4 py-14 md:px-10">
        <div className="mx-auto max-w-[1500px]">
          <h2 className="font-heading text-[1.5rem] text-foreground-950">
            Explore other neighborhoods
          </h2>
          <ul className="mt-8 grid gap-6 sm:grid-cols-3 md:gap-8">
            {next.map((item) => (
              <li key={item.slug}>
                <Link to={`/neighborhoods/${item.slug}`} className="group block">
                  <div className="aspect-[3/2] overflow-hidden bg-secondary-200">
                    <Photo
                      sizes="(min-width: 640px) 33vw, 100vw"
                      src={mediaUrl(item.image.id, 900)}
                      alt={item.image.alt}
                      style={{ objectPosition: item.image.focus }}
                      className="img-push h-full w-full object-cover"
                    />
                  </div>
                  <span className="mt-4 flex items-center justify-between font-heading text-[1.3rem] text-foreground-950">
                    {item.name}
                    <i
                      className="ri-arrow-right-up-line text-lg text-foreground-500"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <ContactCta />
    </>
  );
}
