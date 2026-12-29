import Photo from "@/components/base/Photo";
import { Link } from "react-router-dom";
import ContactCta from "@/components/layout/ContactCta";
import PageHero from "@/components/layout/PageHero";
import Reveal from "@/components/base/Reveal";
import { mediaUrl } from "@/data/media";
import { neighborhoodGuides } from "@/data/neighborhoods.data";

export default function NeighborhoodListPage() {
  return (
    <>
      <PageHero
        label="Where We Live"
        title="Neighborhoods"
        description="From the hills above Hollywood to the tree-lined streets of the valley."
        image={mediaUrl("lp:tvfjxeabw5g3i8neby8t", 1920)}
      />
      <section className="px-4 py-16 md:px-10 md:py-24">
        <div className="mx-auto grid max-w-[1500px] gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {neighborhoodGuides.map((hood, index) => (
            <Reveal key={hood.slug} index={index % 3} step={90}>
              <Link to={`/neighborhoods/${hood.slug}`} className="group block">
                <div className="aspect-[4/5] overflow-hidden bg-secondary-200">
                  <Photo
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    src={mediaUrl(hood.image.id, 900)}
                    alt={hood.image.alt}
                    className="img-push h-full w-full object-cover"
                  />
                </div>
                <h2 className="mt-5 flex items-center justify-between font-heading text-[1.5rem] text-foreground-950">
                  {hood.name}
                  <i
                    className="ri-arrow-right-up-line text-lg text-foreground-500 transition-colors group-hover:text-accent-600"
                    aria-hidden="true"
                  />
                </h2>
                <p className="mt-2 font-body text-sm font-light leading-relaxed text-foreground-700">
                  {hood.tagline}
                </p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
      <ContactCta />
    </>
  );
}
