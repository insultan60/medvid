import Photo from "@/components/base/Photo";
import { Link } from "react-router-dom";
import ButtonLabel from "@/components/base/ButtonLabel";
import { useOpenContact } from "@/components/layout/SiteLayout";
import ContactCta from "@/components/layout/ContactCta";
import PageHero from "@/components/layout/PageHero";
import PropertyCard from "@/components/feature/PropertyCard";
import Reveal from "@/components/base/Reveal";
import SectionHeading from "@/components/base/SectionHeading";
import { contact } from "@/data/contact";
import { mediaUrl } from "@/data/media";
import { properties } from "@/data/properties.data";

const TEAM_PHOTO = "cl:yv6vktanzwihxgyzfw6r/groupskintchupcropll-6668";

const bio = [
  "Karen Medved is a highly respected Los Angeles real estate advisor with nearly three decades of experience representing buyers, sellers, investors, and families through some of life's most significant transitions. Known for her strategic guidance, strong negotiation skills, and unwavering client advocacy, Karen has built her business almost entirely through repeat clients and referrals.",
  "While her career began in Lake Hollywood and Santa Monica, Karen's reputation for exceptional service quickly expanded throughout Los Angeles as loyal clients continued to seek her trusted representation wherever their real estate journeys took them. From first-time buyers to luxury estates, investment properties to downsizing decisions, Karen brings a thoughtful, solutions-oriented approach to every transaction.",
  "Prior to real estate, Karen held leadership roles in multi-unit restaurant operations and private aviation catering, where she developed the systems, attention to detail, and service standards required to exceed the expectations of discerning clientele. Those skills became the foundation of a real estate practice built on communication, professionalism, and an unwavering commitment to client satisfaction.",
  "Clients appreciate Karen's approachable nature, honest advice, and ability to navigate complex negotiations with both skill and diplomacy. Colleagues know her as a consummate professional whose integrity and collaborative spirit have earned widespread respect throughout the industry.",
  "A lifelong Angeleno at heart, Karen enjoys exploring the city's neighborhoods, hiking Fryman Canyon and Lake Hollywood, and spending time with her husband, a structural engineer. Together, they can often be found enjoying a spirited game of pickleball with friends somewhere across Los Angeles.",
  "Karen is the founder of Wisdom Tree Advisors, where she combines real estate intelligence with human wisdom to help clients make confident decisions about where—and how—they want to live.",
];

const pastSales = properties.filter((home) => home.status === "sold").slice(0, 6);

export default function AboutPage() {
  const openContact = useOpenContact();
  return (
    <>
      <PageHero
        label="Team Medved"
        title="Meet the Team"
        description="Karen Medved brings nearly three decades of experience to buyers, sellers, investors and families across Los Angeles."
        image={mediaUrl(TEAM_PHOTO, 1920)}
        focus="50% 15%"
      >
        <div className="mt-8 flex flex-wrap items-center gap-6">
          <button
            type="button"
            onClick={openContact}
            className="btn btn-fill inline-flex cursor-pointer items-center gap-3 bg-primary-500 px-8 py-4 btn-label text-background-50"
          >
            <ButtonLabel>Contact Us</ButtonLabel>
          </button>
          <a href={contact.phoneHref} className="link-underline font-body text-sm text-foreground-800">
            {contact.phone}
          </a>
        </div>
      </PageHero>

      <section className="px-4 py-20 md:px-10 md:py-28">
        <div className="mx-auto grid max-w-[1500px] gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <div className="lg:sticky lg:top-[120px]">
              <Photo
                sizes="(min-width: 768px) 520px, 100vw"
                src={mediaUrl("lp:omknmejiigj4ybcp4vhc", 1000)}
                alt="Karen Medved"
                className="aspect-[4/5] w-full max-w-[520px] object-cover object-top"
              />
              <dl className="mt-6 grid max-w-[520px] gap-3 font-body text-sm text-foreground-800">
                <div className="flex justify-between gap-4 border-t border-foreground-950/12 pt-3">
                  <dt className="text-foreground-600">Phone</dt>
                  <dd>
                    <a href={contact.phoneHref} className="link-underline">
                      {contact.phone}
                    </a>
                  </dd>
                </div>
                <div className="flex justify-between gap-4 border-t border-foreground-950/12 pt-3">
                  <dt className="text-foreground-600">Email</dt>
                  <dd>
                    <a href={`mailto:${contact.email}`} className="link-underline">
                      {contact.email}
                    </a>
                  </dd>
                </div>
                <div className="flex justify-between gap-4 border-t border-foreground-950/12 pt-3">
                  <dt className="text-foreground-600">License</dt>
                  <dd>{contact.dre}</dd>
                </div>
              </dl>
            </div>
          </Reveal>
          <div className="lg:col-span-7">
            <SectionHeading label="Get to know me" title="Karen Medved" />
            <div className="mt-8 max-w-2xl space-y-6">
              {bio.map((paragraph) => (
                <Reveal key={paragraph.slice(0, 24)} y={18}>
                  <p className="font-body text-base font-light leading-[1.8] text-foreground-800">
                    {paragraph}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-foreground-950/12 bg-secondary-100 px-4 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-[1500px]">
          <SectionHeading
            label="Past sales"
            title="Homes we have sold"
            actions={
              <Link to="/properties/sold" className="link-underline font-body text-sm">
                View all sold listings
              </Link>
            }
          />
          <div className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {pastSales.map((home, index) => (
              <Reveal key={home.slug} index={index % 3} step={100}>
                <PropertyCard property={home} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
