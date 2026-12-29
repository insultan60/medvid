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
