import { contact } from "@/data/contact";
import { policySections, policyUpdated } from "@/data/privacy.data";

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-16 md:py-24">
      <h1 className="font-heading text-[2.2rem] leading-tight text-foreground-950 md:text-[3rem]">
        Privacy Policy and Terms of Use
      </h1>
      <p className="mt-4 font-body text-sm text-foreground-600">Last updated: {policyUpdated}</p>
      {policySections.map((section, number) => (
        <section key={section.title} className="mt-12">
          {/* The policy text refers to sections by number, and the introduction has none. */}
          <h2 className="font-heading text-[1.5rem] text-foreground-950">
            {number ? `${number}. ` : ""}
            {section.title}
          </h2>
          {section.blocks.map((block, index) => {
            const text = block.text.replaceAll("{{email}}", contact.email);
            if (block.type === "sub") {
              return (
                <h3 key={index} className="mt-7 font-body text-base font-medium text-foreground-950">
                  {text}
                </h3>
              );
            }
            return (
              <p
                key={index}
                className={`mt-4 break-words font-body text-[0.95rem] font-light leading-[1.75] text-foreground-800 ${
                  block.type === "li" ? "border-l border-foreground-950/20 pl-5" : ""
                }`}
              >
                {text}
              </p>
            );
          })}
        </section>
      ))}
    </article>
  );
}
