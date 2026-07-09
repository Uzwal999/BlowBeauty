import {
  Droplets,
  Eye,
  HandHeart,
  Paintbrush,
  Scissors,
  Sparkles,
  Wand2
} from "lucide-react";
import type { CSSProperties } from "react";
import { serviceCategories, type ServiceCategory } from "@/data/services";
import { WhatsAppButton } from "@/components/WhatsAppButton";

const iconMap: Record<ServiceCategory["icon"], React.ComponentType<{ className?: string }>> = {
  brow: Eye,
  facial: Sparkles,
  colour: Paintbrush,
  wax: Droplets,
  cut: Scissors,
  lash: Wand2,
  special: HandHeart
};

export function ServicesSection() {
  return (
    <section id="services" className="section-padding salon-surface bg-porcelain">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="section-kicker justify-center">
            Services
          </p>
          <h2 className="mt-3 font-display text-4xl font-semibold text-ink sm:text-6xl">
            Our Beauty Services
          </h2>
          <p className="mt-5 text-base font-light leading-8 text-ink/70 sm:text-lg">
            From everyday beauty essentials to special occasion treatments, Blow
            Beauty East Ham offers a wide range of salon services.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {serviceCategories.map((category, index) => {
            const Icon = iconMap[category.icon];

            return (
              <article
                key={category.title}
                className="service-card reveal flex h-full flex-col rounded-lg border border-teal/10 p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-brass/50 hover:shadow-polish"
                style={{ "--delay": `${index * 65}ms` } as CSSProperties}
              >
                <div className="flex items-start gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-teal text-porcelain shadow-sm ring-1 ring-brass/30">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-rose">
                      {category.eyebrow}
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-semibold leading-7 text-ink">
                      {category.title}
                    </h3>
                  </div>
                </div>

                <ul className="mt-6 space-y-3 text-sm leading-6 text-ink/75">
                  {category.items.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brass" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-6">
                  <div className="mb-4 inline-flex rounded-full bg-porcelain px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-teal ring-1 ring-teal/10">
                    Message for Price
                  </div>
                  <WhatsAppButton variant="outline" compact>
                    Ask on WhatsApp
                  </WhatsAppButton>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
