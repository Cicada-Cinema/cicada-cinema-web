/**
 * Server-rendered only: use without a `client:*` directive so Astro emits
 * static HTML and ships no JS for it. Keep it free of hooks and handlers.
 */
import { cn } from "@/lib/utils";

export interface Photo {
  /** Path under `public/`, e.g. `/img/photo.webp`. */
  src: string;
  alt: string;
  /** Intrinsic pixel size of the file. Sets the shape of a full-width photo. */
  width: number;
  height: number;
}

export interface PhotoGridProps {
  /**
   * Two per row on desktop, stacked on mobile. A photo left alone in the last
   * row, including a single photo, fills the full width and is never cropped.
   */
  photos: Photo[];
}

export function PhotoGrid({ photos }: PhotoGridProps) {
  const aloneIndex = photos.length % 2 === 1 ? photos.length - 1 : -1;

  return (
    <section className="grid bg-black md:grid-cols-2">
      {photos.map((photo, index) => (
        <img
          key={photo.src}
          {...photo}
          loading="lazy"
          decoding="async"
          className={cn(
            "w-full",
            index === aloneIndex
              ? "h-auto max-h-[85svh] object-contain md:col-span-2"
              : "h-70 object-cover md:aspect-12/7 md:h-auto",
          )}
        />
      ))}
    </section>
  );
}
