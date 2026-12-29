import Photo from "@/components/base/Photo";
import ContactCta from "@/components/layout/ContactCta";
import PageHero from "@/components/layout/PageHero";
import Reveal from "@/components/base/Reveal";
import SectionHeading from "@/components/base/SectionHeading";
import { communityEvents } from "@/data/community.data";
import { mediaUrl } from "@/data/media";

export default function CommunityPage() {
  return (
    <>
      <PageHero
        label="Giving back"
        title="Our Community"
        description="Neighborhood events, donation drives and volunteer days with Team Medved."
        image={mediaUrl("cl:h1tm709apfhfdxzymnit/c00b5035-1", 1920)}
      />
      {communityEvents.map((event, index) => (
        <section
          key={event.title}
          className={`px-4 py-16 md:px-10 md:py-24 ${index % 2 ? "bg-secondary-100" : ""}`}
        >
          <div className="mx-auto max-w-[1500px]">
            <SectionHeading
              label="Community event"
              title={event.title}
              description={event.description}
            />
            {/* Flyers and photos have mixed shapes, so columns keep each one whole. */}
            <div className="mt-10 columns-1 gap-5 sm:columns-2 lg:columns-3">
              {event.images.map((photo) => (
                <Reveal key={photo.id} y={20} className="mb-5 break-inside-avoid">
                  <Photo
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    src={mediaUrl(photo.id, 900)}
                    alt={photo.alt}
                    width={photo.size?.[0]}
                    height={photo.size?.[1]}
                    className="h-auto w-full bg-secondary-200"
                  />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ))}
      <ContactCta />
    </>
  );
}
