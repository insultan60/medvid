import ContactCta from "@/components/layout/ContactCta";
import PhotoRows from "@/components/feature/PhotoRows";
import PageHero from "@/components/layout/PageHero";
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
            <div className="mt-10">
              <PhotoRows photos={event.images} />
            </div>
          </div>
        </section>
      ))}
      <ContactCta />
    </>
  );
}
