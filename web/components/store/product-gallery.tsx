"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

type ProductGalleryProps = {
  images: string[];
  alt: string;
};

export function ProductGallery({ images, alt }: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentImage =
    images[activeIndex] ??
    images[0] ??
    "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1600&q=80";

  return (
    <div className="flex flex-col gap-4">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[48px] border border-neutral-200 bg-neutral-100">
        <Image
          src={currentImage}
          alt={alt}
          fill
          className="object-cover"
          sizes="(min-width: 1024px) 40vw, 90vw"
        />
      </div>
      <div className="flex flex-wrap gap-3">
        {images.map((image, index) => (
          <button
            key={image}
            type="button"
            className={cn(
              "relative h-20 w-20 overflow-hidden rounded-2xl border transition",
              activeIndex === index
                ? "border-neutral-900"
                : "border-transparent hover:border-neutral-300"
            )}
            onClick={() => setActiveIndex(index)}
          >
            <Image
              src={image}
              alt={`${alt} ${index + 1}`}
              fill
              className="object-cover"
              sizes="80px"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
