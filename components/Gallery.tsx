import Image from "next/image";
import type { CSSProperties } from "react";
import { galleryImages } from "@/data/services";

export function Gallery() {
  return (
    <section id="gallery" className="section-padding salon-surface bg-cream">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="section-kicker justify-center">
            Gallery
          </p>
          <h2 className="mt-3 font-display text-4xl font-semibold text-ink sm:text-6xl">
            Our Salon Moments
          </h2>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {galleryImages.map((image, index) => (
            <figure
              key={image.category}
              className={[
                "reveal group relative overflow-hidden rounded-lg border border-porcelain/80 bg-porcelain shadow-sm transition duration-300 hover:-translate-y-1 hover:border-brass/50 hover:shadow-polish",
                index === 0 ? "lg:col-span-2 lg:row-span-2" : "",
                index === 3 ? "lg:-mt-8" : ""
              ].join(" ")}
              style={{ "--delay": `${index * 80}ms` } as CSSProperties}
            >
              <div
                className={
                  index === 0
                    ? "relative aspect-[4/3] h-full min-h-[320px]"
                    : "relative aspect-[4/5]"
                }
              >
                <Image
                  src={image.image}
                  alt={image.alt}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                  sizes={
                    index === 0
                      ? "(min-width: 1024px) 40vw, 92vw"
                      : "(min-width: 1024px) 20vw, (min-width: 640px) 50vw, 92vw"
                  }
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-teal/80 to-transparent p-4 pt-16">
                  <figcaption className="inline-flex rounded-full bg-porcelain px-4 py-2 text-sm font-bold text-teal shadow-sm">
                    {image.category}
                  </figcaption>
                </div>
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
