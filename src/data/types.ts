/** `lp:<id>` = Luxury Presence media, `cl:<path>` = Cloudinary. See media.ts. */
export interface Media {
  id: string;
  alt: string;
  /** Part of the photo to keep in view when it is cropped, e.g. "50% 20%". */
  focus?: string;
  /** Width and height, for photos shown uncropped: keeps the page from jumping. */
  size?: [number, number];
}

export type PropertyStatus = "sale" | "lease" | "sold" | "leased";

export interface Property {
  slug: string;
  name: string;
  address: string;
  price: string;
  status: PropertyStatus;
  tag: string;
  beds: string;
  baths: string;
  sqft: string;
  lot: string;
  images: Media[];
  description: string[];
}

export interface Neighborhood {
  slug: string;
  name: string;
  tagline: string;
  intro: string[];
  loves: string[];
  image: Media;
}

export interface Testimonial {
  name: string;
  role: string;
  location: string;
  quote: string;
  excerpt: string;
}

export interface GuideStep {
  title: string;
  body: string;
  image: Media | null;
}

export interface Guide {
  title: string;
  intro: string;
  steps: GuideStep[];
  closing: string;
}

export interface CommunityEvent {
  title: string;
  description: string;
  images: Media[];
}

export interface PolicySection {
  title: string;
  blocks: { type: string; text: string }[];
}
