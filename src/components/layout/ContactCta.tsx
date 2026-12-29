import { Link } from "react-router-dom";
import ButtonLabel from "@/components/base/ButtonLabel";
import SectionHeading from "@/components/base/SectionHeading";
import { useOpenContact } from "@/components/layout/SiteLayout";

interface ContactCtaProps {
  label?: string;
  title?: string;
  description?: string;
  link?: { label: string; to: string };
}

/** Closing invitation used at the foot of the inner pages. */
export default function ContactCta({
  label = "Work With Us",
  title = "Let's talk about your next move",
  description = "Karen and Julie's expertise in developing and executing systems to achieve exceptional client satisfaction for some of the world's most discriminating clientele was an ideal foundation for a career in Los Angeles real estate.",
  link = { label: "Get a home valuation", to: "/home-valuation" },
}: ContactCtaProps) {
  const openContact = useOpenContact();

  return (
    <section className="bg-primary-500 px-4 py-20 md:px-10 md:py-24">
      <div className="mx-auto max-w-[1500px]">
        <SectionHeading tone="light" label={label} title={title} description={description} />
        <div className="mt-9 flex flex-wrap items-center gap-6">
          <button
            type="button"
            onClick={openContact}
            className="btn btn-paper inline-flex cursor-pointer items-center gap-3 bg-background-50 px-8 py-4 btn-label text-foreground-950"
          >
            <ButtonLabel>Contact Us</ButtonLabel>
          </button>
          <Link
            to={link.to}
            className="link-underline font-body text-sm text-background-50/90 transition-colors hover:text-background-50"
          >
            {link.label}
          </Link>
        </div>
      </div>
    </section>
  );
}
