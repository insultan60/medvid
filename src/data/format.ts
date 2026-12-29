import type { Property } from "./types";

/** "3 bd · 2.5 ba · 2,038 sq ft". Skips anything the client's listing leaves out. */
export function propertyFacts(property: Property): string {
  return [
    property.beds && `${property.beds} bd`,
    property.baths && `${property.baths} ba`,
    property.sqft && `${property.sqft} sq ft`,
  ]
    .filter(Boolean)
    .join(" · ");
}
