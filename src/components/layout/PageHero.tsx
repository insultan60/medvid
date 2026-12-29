import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import Reveal from "@/components/base/Reveal";
import Eyebrow from "@/components/base/Eyebrow";

interface PageHeroProps {
  label: string;
  title: string;
  description?: ReactNode;
  image?: string;
  position?: string;
  /** Optional parent page, shown as a small "back" link. */
  parent?: { label: string; to: string };
  children?: ReactNode;
}

export default function PageHero({
  label,
  title,
  description,
  image,
  position = "object-center",
  parent,
  children,
}: PageHeroProps) {
  return (
    <section className="relative isolate flex min-h-[46vh] items-end overflow-hidden bg-primary-950 px-4 pb-12 pt-24 md:min-h-[56vh] md:px-10 md:pb-16">
      {image ? (
        <img
          src={image}
          alt=""
          fetchPriority="high"
          className={`absolute inset-0 -z-10 h-full w-full object-cover ${position}`}
        />
      ) : null}
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-t from-primary-950/90 via-primary-950/55 to-primary-950/30"
        aria-hidden="true"
      />
      <div className="mx-auto w-full max-w-[1500px]">
        {parent ? (
          <Link
            to={parent.to}
            className="mb-6 inline-flex items-center gap-2 font-body text-xs text-background-50/80 transition-colors hover:text-background-50"
          >
            <i className="ri-arrow-left-line" aria-hidden="true" />
            {parent.label}
          </Link>
        ) : null}
        <Reveal y={16}>
          <Eyebrow tone="light">{label}</Eyebrow>
        </Reveal>
        <Reveal y={24} delay={90}>
          <h1 className="mt-5 max-w-4xl font-heading text-[2.4rem] leading-[1.04] tracking-[-0.03em] text-background-50 md:text-[3.8rem]">
            {title}
          </h1>
        </Reveal>
        {description ? (
          <Reveal y={20} delay={160}>
            <p className="mt-5 max-w-xl font-body text-[0.95rem] font-light leading-[1.7] text-background-50/85">
              {description}
            </p>
          </Reveal>
        ) : null}
        {children}
      </div>
    </section>
  );
}
