import Image from "next/image";
import type { CSSProperties } from "react";
import { featuredServices } from "@/data/services";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export function FeaturedServices() {
  return (
    <section className="section-padding relative overflow-hidden bg-teal text-porcelain">
      <div className="soft-line-pattern absolute inset-0 opacity-20" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="section-kicker">
              Most requested
            </p>
            <h2 className="mt-3 font-display text-4xl font-semibold sm:text-6xl">
              Treatments for Every Beauty Routine
            </h2>
          </div>
          <WhatsAppButton variant="light">Book on WhatsApp</WhatsAppButton>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featuredServices.map((service, index) => (
            <article
              key={service.title}
              className="reveal group overflow-hidden rounded-lg border border-porcelain/15 bg-porcelain/95 text-ink shadow-sm transition duration-300 hover:-translate-y-1 hover:border-brass/50 hover:shadow-polish"
              style={{ "--delay": `${index * 90}ms` } as CSSProperties}
            >
              <div className="image-polish relative aspect-[4/3] overflow-hidden">
                <Image
                  src={service.image}
                  alt={`${service.title} at Blow Beauty East Ham`}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 92vw"
                />
              </div>
              <div className="p-5">
                <p className="text-xs font-bold uppercase tracking-[0.24em] text-rose">
                  0{index + 1}
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold leading-7 text-ink">
                  {service.title}
                </h3>
                <p className="mt-3 min-h-20 text-sm leading-6 text-ink/70">
                  {service.description}
                </p>
                <WhatsAppButton className="mt-5 w-full" compact>
                  Book on WhatsApp
                </WhatsAppButton>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
