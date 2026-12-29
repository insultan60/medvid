import Photo from "@/components/base/Photo";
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
    <section className="bg-secondary-100 px-4 pb-10 pt-4 md:px-10 md:py-12">
      <div className="mx-auto grid max-w-[1500px] items-center gap-8 md:grid-cols-2 md:gap-12 lg:gap-16">
        {image ? (
          <div className="relative aspect-[3/2] overflow-hidden bg-secondary-200 md:order-2 md:aspect-[8/5]">
            <Photo
              src={image}
              alt=""
              eager
              style={{ objectPosition: focus }}
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        ) : null}
        <div>
          {parent ? (
            <Link
              to={parent.to}
              className="mb-6 flex w-fit items-center gap-2 font-body text-xs text-foreground-700 transition-colors hover:text-foreground-950"
            >
              <i className="ri-arrow-left-line" aria-hidden="true" />
              {parent.label}
            </Link>
          ) : null}
          <Eyebrow>{label}</Eyebrow>
          <h1 className="mt-5 max-w-4xl font-heading text-[2.4rem] leading-[1.04] tracking-[-0.03em] text-foreground-950 md:text-[2.7rem] lg:text-[3.4rem] xl:text-[3.8rem]">
            {title}
          </h1>
          {description ? (
            <p className="mt-5 max-w-xl font-body text-[0.95rem] font-light leading-[1.7] text-foreground-700">
              {description}
            </p>
          ) : null}
          {children}
        </div>
      </div>
    </section>
  );
}
