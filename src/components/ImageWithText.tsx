/**
 * Server-rendered only: use without a `client:*` directive so Astro emits
 * static HTML and ships no JS for it. Keep it free of hooks and handlers.
 *
 * Lays out the grid only. The caller wraps it in a `<section>` that sets the
 * page bounds and padding.
 */
import type { ReactNode } from "react";

import type { Photo } from "@/components/PhotoGrid";
import { cn } from "@/lib/utils";

export interface ImageWithTextProps {
  /** Shown uncropped at its intrinsic aspect ratio. */
  photo: Photo;
  heading: string;
  /** The blurb: one or more `<p>`, inline links allowed. */
  children: ReactNode;
  /**
   * Side the image sits on from `md` up. On mobile the image always stacks
   * above the text. Defaults to `"left"`.
   */
  imagePosition?: "left" | "right";
}

export function ImageWithText({
  photo,
  heading,
  children,
  imagePosition = "left",
}: ImageWithTextProps) {
  return (
    <div className="grid items-center gap-8 md:grid-cols-5 md:gap-12">
      <img
        {...photo}
        loading="lazy"
        decoding="async"
        className={cn(
          "h-auto w-full md:col-span-2",
          imagePosition === "right" && "md:order-last",
        )}
      />
      <div className="md:col-span-3">
        <h2 className="mb-4 text-2xl font-bold">{heading}</h2>
        <div className="space-y-4 leading-relaxed">{children}</div>
      </div>
    </div>
  );
}
