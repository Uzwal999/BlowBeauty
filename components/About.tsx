import { CalendarCheck, HeartHandshake, ListChecks } from "lucide-react";
import type { CSSProperties } from "react";

const trustPoints = [
  {
    title: "Friendly Local Salon",
    icon: HeartHandshake
  },
  {
    title: "Wide Range of Beauty Services",
    icon: ListChecks
  },
  {
    title: "Easy WhatsApp Booking",
    icon: CalendarCheck
  }
];

export function About() {
  return (
    <section id="about" className="section-padding bg-porcelain">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.88fr_1.12fr] lg:px-8">
        <div className="salon-surface relative overflow-hidden rounded-lg border border-teal/10 bg-cream p-8 shadow-soft">
          <div className="soft-line-pattern absolute inset-0 opacity-70" aria-hidden="true" />
          <div className="relative">
            <p className="section-kicker">
              About
            </p>
            <h2 className="mt-3 font-display text-4xl font-semibold text-ink sm:text-6xl">
              Your Local Beauty Salon in East Ham
            </h2>
            <p className="mt-8 max-w-sm border-l border-brass/50 pl-5 text-sm font-semibold leading-7 text-teal">
              Warm service, careful treatments and quick WhatsApp booking for
              everyday beauty rituals.
            </p>
          </div>
        </div>

        <div>
          <p className="text-lg font-light leading-9 text-ink/70">
            At Blow Beauty East Ham, we offer friendly, professional beauty
            treatments designed to help you look and feel your best. Whether you
            need threading, waxing, facials, hair colour, lash extensions,
            makeup or a relaxing treatment, our team is here to make your salon
            experience comfortable and beautiful.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {trustPoints.map((point, index) => {
              const Icon = point.icon;

              return (
                <div
                  key={point.title}
                  className="reveal rounded-lg border border-teal/10 bg-cream/70 p-5 shadow-sm"
                  style={{ "--delay": `${index * 90}ms` } as CSSProperties}
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-teal text-porcelain shadow-sm">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-sm font-bold leading-6 text-ink">
                    {point.title}
                  </h3>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
