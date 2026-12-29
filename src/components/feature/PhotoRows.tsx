import { useMemo } from "react";
import Photo from "@/components/base/Photo";
import Reveal from "@/components/base/Reveal";
import { mediaUrl } from "@/data/media";
import type { Media } from "@/data/types";
import { useMediaQuery } from "@/hooks/useMediaQuery";

const ratio = (photo: Media) => (photo.size ? photo.size[0] / photo.size[1] : 1);

/** Splits photos, in order, into rows whose combined shape is closest to `target`. */
function splitRows(photos: Media[], target: number): Media[][] {
  const best: { cost: number; from: number }[] = [{ cost: 0, from: 0 }];
  for (let end = 1; end <= photos.length; end += 1) {
    let width = 0;
    best[end] = { cost: Infinity, from: 0 };
    for (let from = end - 1; from >= 0; from -= 1) {
      width += ratio(photos[from]);
      const cost = best[from].cost + (width - target) ** 2;
      if (cost < best[end].cost) best[end] = { cost, from };
    }
  }
  const rows: Media[][] = [];
  for (let end = photos.length; end > 0; end = best[end].from) {
    rows.unshift(photos.slice(best[end].from, end));
  }
  return rows;
}

/** Mixed-shape photos and flyers, shown whole, in rows that always fill the width. */
export default function PhotoRows({ photos }: { photos: Media[] }) {
  const wide = useMediaQuery("(min-width: 1024px)");
  const medium = useMediaQuery("(min-width: 640px)");
  const rows = useMemo(() => {
    if (wide) return splitRows(photos, 3.3);
    if (medium) return splitRows(photos, 2);
    return photos.map((photo) => [photo]);
  }, [photos, wide, medium]);

  return (
    <div className="space-y-5">
      {rows.map((row) => (
        <Reveal key={row[0].id} y={20}>
          <div className="flex gap-5">
            {row.map((photo) => (
              <div key={photo.id} className="min-w-0" style={{ flex: `${ratio(photo) * 100} 1 0%` }}>
                <Photo
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  src={mediaUrl(photo.id, 900)}
                  alt={photo.alt}
                  width={photo.size?.[0]}
                  height={photo.size?.[1]}
                  className="h-auto w-full bg-secondary-200"
                />
              </div>
            ))}
          </div>
        </Reveal>
      ))}
    </div>
  );
}
