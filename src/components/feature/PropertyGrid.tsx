import Reveal from "@/components/base/Reveal";
import PropertyCard from "@/components/feature/PropertyCard";
import PropertyFeature from "@/components/feature/PropertyFeature";
import { fillRow } from "@/data/fillRow";
import type { Property } from "@/data/types";

interface PropertyGridProps {
  homes: Property[];
  /** The page header already shows the home's cover photo, so lead with another. */
  coverShown?: boolean;
}

/** Fills the row however many homes there are: one goes full width, two share it. */
export default function PropertyGrid({ homes, coverShown = false }: PropertyGridProps) {
  if (homes.length === 1) {
    return (
      <Reveal>
        <PropertyFeature property={homes[0]} coverShown={coverShown} />
      </Reveal>
    );
  }

  return (
    <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-6">
      {homes.map((home, index) => {
        const { half, fullOfTwo } = fillRow(index, homes.length);
        return (
          <Reveal
            key={home.slug}
            index={index % 3}
            step={90}
            className={`${half ? "lg:col-span-3" : "lg:col-span-2"} ${
              fullOfTwo ? "sm:max-lg:col-span-2" : ""
            }`}
          >
            <PropertyCard property={home} />
          </Reveal>
        );
      })}
    </div>
  );
}
