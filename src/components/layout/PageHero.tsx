import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import Eyebrow from "@/components/base/Eyebrow";

interface PageHeroProps {
  label: string;
  title: string;
  description?: ReactNode;
  image?: string;
  /** Part of the photo to keep in view when it is cropped, e.g. "50% 20%". */
  focus?: string;
  /** Optional parent page, shown as a small "back" link. */
  parent?: { label: string; to: string };
  children?: ReactNode;
}

/**
 * Title and photo sit side by side (stacked on phones), so the photo keeps
 * close to its own shape and no text ever covers a face.
 */
export default function PageHero({
  label,
  title,
  description,
  image,
  focus = "50% 50%",
  parent,
  children,
}: PageHeroProps) {
  return (
    <section className="grid bg-primary-950 md:min-h-[clamp(380px,31vw,640px)] md:grid-cols-2">
      {image ? (
        <div className="relative aspect-[3/2] overflow-hidden md:order-2 md:aspect-auto">
          <img
            src={image}
            alt=""
            fetchPriority="high"
            style={{ objectPosition: focus }}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
      ) : null}
      <div className="flex w-full flex-col justify-center px-4 py-10 md:py-14 md:pl-10 md:pr-12 lg:pr-16 min-[1580px]:pl-[calc((100vw-1500px)/2)]">
        {parent ? (
          <Link
            to={parent.to}
            className="mb-6 inline-flex items-center gap-2 font-body text-xs text-background-50/80 transition-colors hover:text-background-50"
          >
            <i className="ri-arrow-left-line" aria-hidden="true" />
            {parent.label}
          </Link>
        ) : null}
        <Eyebrow tone="light">{label}</Eyebrow>
        <h1 className="mt-5 max-w-4xl font-heading text-[2.4rem] leading-[1.04] tracking-[-0.03em] text-background-50 md:text-[2.7rem] lg:text-[3.4rem] xl:text-[3.8rem]">
          {title}
        </h1>
        {description ? (
          <p className="mt-5 max-w-xl font-body text-[0.95rem] font-light leading-[1.7] text-background-50/85">
            {description}
          </p>
        ) : null}
        {children}
      </div>
    </section>
  );
}
