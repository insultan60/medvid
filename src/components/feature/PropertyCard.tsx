import Photo from "@/components/base/Photo";
import { Link } from "react-router-dom";
import { mediaUrl } from "@/data/media";
import { propertyFacts } from "@/data/format";
import type { Property } from "@/data/types";

export default function PropertyCard({ property }: { property: Property }) {
  const facts = propertyFacts(property);

  return (
    <Link to={`/properties/${property.slug}`} className="group block cursor-pointer">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-secondary-200">
        <Photo
          sizes="(min-width: 1024px) 50vw, (min-width: 640px) 50vw, 100vw"
          src={mediaUrl(property.images[0].id, 900)}
          alt={`${property.name}, ${property.address}`}
          className="img-push h-full w-full object-cover object-center"
        />
        <span className="absolute left-0 top-0 bg-primary-500 px-3 py-1.5 font-label text-[10px] text-background-50">
          {property.tag}
        </span>
      </div>
      <h3 className="mt-5 font-heading text-[1.3rem] leading-snug text-foreground-950">
        {property.name}
      </h3>
      <p className="mt-2 font-body text-[13px] font-light leading-relaxed text-foreground-700">
        {property.address}
      </p>
      <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-t border-foreground-950/12 pt-3">
        <span className="font-heading text-[1rem] font-medium text-foreground-950">
          {property.price}
        </span>
        {facts ? <span className="font-body text-xs text-foreground-600">{facts}</span> : null}
      </div>
    </Link>
  );
}
