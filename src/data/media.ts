const LP = "https://media-production.lp-cdn.com";

/** Builds a right-sized image address so phones never download desktop photos. */
export function mediaUrl(id: string, width: number): string {
  if (id.startsWith("lp:")) {
    return `${LP}/cdn-cgi/image/format=auto,quality=85,fit=scale-down,width=${width}/${LP}/media/${id.slice(3)}`;
  }
  if (id.startsWith("cl:")) {
    return `https://res.cloudinary.com/luxuryp/images/w_${width},c_limit,f_auto,q_auto/${id.slice(3)}`;
  }
  return id;
}

const WIDTHS = [400, 640, 900, 1280, 1920];

/** The same photo in several widths, so each screen downloads only what it needs. */
export function photoSrcSet(url: string): string | undefined {
  const width = /([/,]w(?:idth=|_))\d+/;
  if (!width.test(url)) return undefined;
  return WIDTHS.map((w) => `${url.replace(width, `$1${w}`)} ${w}w`).join(", ");
}
