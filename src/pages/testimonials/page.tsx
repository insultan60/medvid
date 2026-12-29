import ContactCta from "@/components/layout/ContactCta";
import PageHero from "@/components/layout/PageHero";
import Reveal from "@/components/base/Reveal";
import { mediaUrl } from "@/data/media";
import { testimonials } from "@/data/testimonials.data";

export default function TestimonialsPage() {
  return (
    <>
      <PageHero
        label="Client stories"
        title="Testimonials"
        description="In their own words: buyers and sellers who worked with Team Medved."
        image={mediaUrl("cl:lpdjd4dt2baoer8ekqna/groupskintchupcropll-6640", 1920)}
        position="object-[center_8%]"
      />
      <section className="px-4 py-16 md:px-10 md:py-24">
        <div className="mx-auto max-w-[1500px] gap-x-14 md:columns-2">
          {testimonials.map((item) => (
            <Reveal key={item.name} y={20} className="mb-14 break-inside-avoid">
              <figure className="border-t border-foreground-950/15 pt-7">
                <figcaption>
                  <h2 className="font-heading text-[1.4rem] text-foreground-950">{item.name}</h2>
                  <p className="mt-1 font-body text-sm text-accent-700">
                    {item.role}, {item.location}
                  </p>
                </figcaption>
                <blockquote className="mt-5 font-body text-base font-light leading-[1.8] text-foreground-800">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>
      <ContactCta />
    </>
  );
}
