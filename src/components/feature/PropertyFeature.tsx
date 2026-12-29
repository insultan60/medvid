import { Link } from "react-router-dom";
import ButtonLabel from "@/components/base/ButtonLabel";
import Photo from "@/components/base/Photo";
import { propertyFacts } from "@/data/format";
import { mediaUrl } from "@/data/media";
import type { Property } from "@/data/types";

interface PropertyFeatureProps {
  property: Property;
  coverShown?: boolean;
}

/** One home across the full page width: large photo, details and three more photos. */
export default function PropertyFeature({ property, coverShown = false }: PropertyFeatureProps) {
  const facts = [propertyFacts(property), property.lot && `${property.lot.replace("Sq.Ft.", "sq ft").replace("Acres", "acres")} lot`]
    .filter(Boolean)
    .join(" · ");
  const start = coverShown && property.images.length > 1 ? 1 : 0;
  const lead = property.images[start];
  const rest = property.images.slice(start + 1, start + 4);

  return (
    <Link to={`/properties/${property.slug}`} className="group block cursor-pointer">
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="relative aspect-[4/3] overflow-hidden bg-secondary-200 lg:col-span-7 lg:aspect-auto lg:min-h-[520px]">
          <Photo
            sizes="(min-width: 1024px) 58vw, 100vw"
            src={mediaUrl(lead.id, 1280)}
            alt={lead.alt}
            className="img-push absolute inset-0 h-full w-full object-cover"
          />
          <span className="absolute left-0 top-0 bg-primary-500 px-3 py-1.5 font-label text-[10px] text-background-50">
            {property.tag}
          </span>
        </div>
        <div className="flex flex-col justify-center lg:col-span-5 lg:py-6">
          <h3 className="font-heading text-[1.8rem] leading-[1.12] text-foreground-950 xl:text-[2.3rem]">
            {property.name}
          </h3>
          <p className="mt-3 font-body text-sm font-light text-foreground-700">
            {property.address}
          </p>
          {property.description[0] ? (
            <p className="mt-6 font-body text-[0.95rem] font-light leading-[1.75] text-foreground-800">
              {property.description[0]}
            </p>
          ) : null}
          <div className="mt-7 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-t border-foreground-950/12 pt-5">
            <span className="font-heading text-[1.5rem] text-foreground-950">{property.price}</span>
            {facts ? (
              <span className="font-body text-sm text-foreground-600">{facts}</span>
            ) : null}
          </div>
          <span className="btn btn-fill mt-7 inline-flex w-fit items-center bg-primary-500 px-8 py-4 btn-label text-background-50">
            <ButtonLabel>View This Home</ButtonLabel>
          </span>
        </div>
      </div>
      {rest.length === 3 ? (
        <div className="mt-8 grid grid-cols-3 gap-2 lg:mt-6 md:gap-6">
          {rest.map((photo) => (
            <div key={photo.id} className="aspect-[4/3] overflow-hidden bg-secondary-200">
              <Photo
                sizes="33vw"
                src={mediaUrl(photo.id, 900)}
                alt={photo.alt}
                className="h-full w-full object-cover"
              />
            </div>
          ))}
        </div>
      ) : null}
    </Link>
  );
}
