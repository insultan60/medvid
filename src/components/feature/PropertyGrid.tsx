import Reveal from "@/components/base/Reveal";
import PropertyCard from "@/components/feature/PropertyCard";
import PropertyFeature from "@/components/feature/PropertyFeature";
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

  const columns = homes.length === 2 ? 2 : 3;
  return (
    <div
      className={`grid gap-x-8 gap-y-12 sm:grid-cols-2 ${columns === 3 ? "lg:grid-cols-3" : ""}`}
    >
      {homes.map((home, index) => (
        <Reveal key={home.slug} index={index % columns} step={90}>
          <PropertyCard property={home} />
        </Reveal>
      ))}
    </div>
  );
}
