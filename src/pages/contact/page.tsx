import { Link } from "react-router-dom";
import ContactForm from "@/components/feature/ContactForm";
import PageHero from "@/components/layout/PageHero";
import { contact } from "@/data/contact";
import { mediaUrl } from "@/data/media";
import { neighborhoodGuides } from "@/data/neighborhoods.data";

const linkClass = "link-underline font-heading text-[1.35rem] text-foreground-950 break-words";

export default function ContactPage() {
  return (
    <>
      <PageHero
        label="Get in touch"
        title="Contact Us"
        description="Fill out the form to learn more about buying or selling a house in your area."
        image={mediaUrl("cl:yv6vktanzwihxgyzfw6r/groupskintchupcropll-6668", 1920)}
        focus="50% 15%"
      />
      <section className="px-4 py-16 md:px-10 md:py-24">
        <div className="mx-auto grid max-w-[1500px] gap-14 lg:grid-cols-12">
          <dl className="space-y-8 lg:col-span-5">
            <div>
              <dt className="font-body text-sm text-foreground-600">Phone</dt>
              <dd className="mt-2">
                <a href={contact.phoneHref} className={linkClass}>
                  {contact.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt className="font-body text-sm text-foreground-600">Email</dt>
              <dd className="mt-2">
                <a href={`mailto:${contact.email}`} className={linkClass}>
                  {contact.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="font-body text-sm text-foreground-600">Office</dt>
              <dd className="mt-2">
                <a
                  href="https://www.google.com/maps/search/?api=1&query=12001+Ventura+Place+Studio+City+CA+91604"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  {contact.street}
                </a>
                <span className="mt-1 block font-body text-sm text-foreground-700">
                  {contact.city}
                </span>
              </dd>
            </div>
            <div>
              <dt className="font-body text-sm text-foreground-600">Neighborhoods</dt>
              <dd className="mt-3 flex flex-wrap gap-2.5">
                {neighborhoodGuides.map((hood) => (
                  <Link
                    key={hood.slug}
                    to={`/neighborhoods/${hood.slug}`}
                    className="border border-foreground-950/20 px-4 py-2 font-body text-sm text-foreground-800 transition-colors hover:border-primary-500 hover:text-primary-500"
                  >
                    {hood.name}
                  </Link>
                ))}
              </dd>
            </div>
            <p className="border-t border-foreground-950/15 pt-6 font-body text-sm text-foreground-700">
              Karen Medved, {contact.dre}
            </p>
          </dl>
          <div className="border border-foreground-950/15 bg-background-100 p-6 md:p-10 lg:col-span-7">
            <h2 className="mb-7 font-heading text-[1.8rem] text-foreground-950">
              Submit a message
            </h2>
            <ContactForm id="contact-page" submitLabel="Send Message" />
          </div>
        </div>
      </section>
    </>
  );
}
