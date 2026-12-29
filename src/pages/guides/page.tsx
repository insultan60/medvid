import Photo from "@/components/base/Photo";
import ContactCta from "@/components/layout/ContactCta";
import PageHero from "@/components/layout/PageHero";
import Reveal from "@/components/base/Reveal";
import { buyersGuide, sellersGuide } from "@/data/guides.data";
import { mediaUrl } from "@/data/media";

export default function GuidePage({ kind }: { kind: "buyers" | "sellers" }) {
  const buying = kind === "buyers";
  const guide = buying ? buyersGuide : sellersGuide;

  return (
    <>
      <PageHero
        label={buying ? "Buyer's Guide" : "Seller's Guide"}
        title={guide.title}
        description={guide.intro}
        image={mediaUrl(guide.steps[buying ? 1 : 0].image?.id ?? "", 1920)}
      />
      <section className="px-4 py-16 md:px-10 md:py-24">
        <ol className="mx-auto max-w-[1300px] space-y-16 md:space-y-24">
          {guide.steps.map((step, index) => (
            <li key={step.title} className="grid items-center gap-8 md:grid-cols-2 md:gap-16">
              <Reveal className={index % 2 ? "md:order-2" : ""}>
                {step.image ? (
                  <Photo
                    src={mediaUrl(step.image.id, 1000)}
                    alt={step.image.alt}
                    className="aspect-[4/3] w-full bg-secondary-200 object-cover"
                  />
                ) : null}
              </Reveal>
              <Reveal delay={80}>
                <p className="font-body text-sm text-accent-700">Step {index + 1}</p>
                <h2 className="mt-3 font-heading text-[1.8rem] leading-tight text-foreground-950 md:text-[2.3rem]">
                  {step.title}
                </h2>
                <p className="mt-5 font-body text-base font-light leading-[1.8] text-foreground-800">
                  {step.body}
                </p>
              </Reveal>
            </li>
          ))}
        </ol>
        <Reveal className="mx-auto mt-20 max-w-3xl border-t border-foreground-950/15 pt-12 text-center">
          <h2 className="font-heading text-[2rem] text-foreground-950">Congratulations!</h2>
          <p className="mt-5 font-body text-base font-light leading-[1.8] text-foreground-800">
            {guide.closing}
          </p>
        </Reveal>
      </section>
      {buying ? (
        <ContactCta
          label="Buying a home?"
          title="Schedule a consultation"
          description="Our goal is to provide you with the most personalized service that is designed to help you buy your dream home."
          link={{ label: "See homes for sale", to: "/properties/sale" }}
        />
      ) : (
        <ContactCta
          label="Selling a home?"
          title="Find out your home's worth"
          description="Tell us about your home and we will help you understand its value."
        />
      )}
    </>
  );
}
