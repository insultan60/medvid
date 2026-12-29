import ContactForm from "@/components/feature/ContactForm";
import ContactCta from "@/components/layout/ContactCta";
import PageHero from "@/components/layout/PageHero";
import Reveal from "@/components/base/Reveal";
import SectionHeading from "@/components/base/SectionHeading";
import { mediaUrl } from "@/data/media";

const reasons = [
  {
    title: "Refinancing",
    body: "Lenders base the amount of their loans on the value of your property. Knowing what your home is worth allows lenders to calculate your equity in the home. The more equity you have, the better terms you will receive on your refinance.",
  },
  {
    title: "Home improvements",
    body: "If you're doing home improvement projects to increase the resale value, you want to make sure you're not pricing it out of the market. When you get a valuation, you can see how your home compares with others in the neighborhood and let this guide your home improvement decisions.",
  },
  {
    title: "Qualifying for credit",
    body: "If you want to borrow cash against your home, getting a Home Equity Line of Credit (HELOC) could be a good option. To qualify, you must have a certain level of equity in your home. Getting a home valuation will help you determine if you qualify.",
  },
  {
    title: "Planning",
    body: "Though it's not a necessity, simply knowing the value of your home is good information to have. It will help you plan for the future and deal with unforeseen circumstances when you might need extra money or a quick relocation.",
  },
];

const questions = [
  {
    q: "What is a home valuation?",
    a: "A home valuation determines the current market value of a residential property. It is crucial for real estate transactions, preventing excessive borrowing and financial losses.",
  },
  {
    q: "How is the value of my home calculated?",
    a: "The value of your home is calculated using a combination of factors including its location, age, size, condition, any improvements or renovations made, and recent sale prices of comparable homes in the neighborhood. It also factors in current market trends and local market conditions.",
  },
  {
    q: "What is a Comparative Market Analysis?",
    a: "A Comparative Market Analysis (CMA) is a tool used by real estate agents to value a home. It evaluates similar homes that have recently sold in the same area, then adjusts for the differences between each one and the home being valued.",
  },
  {
    q: "What is an appraisal?",
    a: "An appraisal is an unbiased valuation of a home based on a professional's opinion. Appraisals are usually what mortgage companies use for home purchases and refinances. An appraiser does a complete visual inspection of the interior and exterior of the home and takes into consideration recent sales of similar properties and market trends.",
  },
];

export default function ValuationPage() {
  return (
    <>
      <PageHero
        label="Home valuation"
        title="How much is your home worth?"
        description="Home valuations give you valuable knowledge that can help you plan for the future and make smart decisions."
        image={mediaUrl("lp:thltntmxqjvmppeb6i6b", 1920)}
      />
      <section className="px-4 py-16 md:px-10 md:py-24">
        <div className="mx-auto grid max-w-[1500px] gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <SectionHeading
              label="Common questions"
              title="What's your property worth?"
              description="It's good practice to stay informed about how much equity you have in your home and how much you may be able to borrow against it or sell it for."
            />
            <div className="mt-10">
              {questions.map((item, index) => (
                <details key={item.q} open={index === 0} className="group border-t border-foreground-950/15 py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-heading text-lg text-foreground-950">
                    {item.q}
                    <i
                      className="ri-add-line transition-transform duration-300 group-open:rotate-45"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="mt-4 max-w-xl font-body text-[0.95rem] font-light leading-[1.75] text-foreground-800">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="border border-foreground-950/15 bg-background-100 p-6 md:p-10">
              <h2 className="font-heading text-[1.7rem] text-foreground-950">
                Get a free home valuation
              </h2>
              <p className="mb-7 mt-3 font-body text-sm font-light leading-relaxed text-foreground-700">
                Send us your address and Karen or a member of the team will be in touch about your
                home&apos;s value.
              </p>
              <ContactForm
                id="valuation"
                topic="Home valuation request"
                askAddress
                messageLabel="Anything we should know? (optional)"
                messagePlaceholder="Recent renovations, timing, questions"
                submitLabel="Request My Valuation"
              />
            </div>
          </div>
        </div>
      </section>
      <section className="bg-secondary-100 px-4 py-16 md:px-10 md:py-24">
        <div className="mx-auto max-w-[1500px]">
          <SectionHeading label="Good to know" title="Why is a valuation important?" />
          <div className="mt-12 grid gap-x-16 gap-y-10 md:grid-cols-2">
            {reasons.map((reason) => (
              <Reveal key={reason.title} y={20}>
                <h3 className="border-t border-foreground-950/15 pt-5 font-heading text-[1.35rem] text-foreground-950">
                  {reason.title}
                </h3>
                <p className="mt-3 font-body text-[0.95rem] font-light leading-[1.75] text-foreground-800">
                  {reason.body}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <ContactCta link={{ label: "Read the seller's guide", to: "/sellers-guide" }} />
    </>
  );
}
