import Image from "next/image";
import type { CSSProperties } from "react";
import { Sparkles } from "lucide-react";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export function Hero() {
  return (
    <section id="home" className="salon-surface relative overflow-hidden bg-cream">
      <div className="soft-line-pattern absolute inset-0 opacity-80" aria-hidden="true" />
      <div className="mx-auto grid min-h-[720px] max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 md:min-h-[680px] lg:grid-cols-[1fr_0.92fr] lg:px-8">
        <div className="relative z-10 max-w-3xl">
          <div
            className="reveal mb-6 inline-flex items-center gap-2 rounded-full border border-brass/30 bg-porcelain/75 px-4 py-2 text-sm font-bold text-teal shadow-sm backdrop-blur"
            style={{ "--delay": "80ms" } as CSSProperties}
          >
            <Sparkles className="h-4 w-4 text-rose" />
            Beauty, hair, skin and lashes in East Ham
          </div>

          <h1
            className="reveal font-display text-5xl font-semibold leading-[0.94] text-ink sm:text-6xl lg:text-8xl"
            style={{ "--delay": "180ms" } as CSSProperties}
          >
            Feel Beautiful,
            <span className="block italic text-rose">Confident</span>
            <span className="block">&amp; Pampered</span>
          </h1>

          <p
            className="reveal mt-6 max-w-2xl text-lg font-light leading-8 text-ink/70 sm:text-xl"
            style={{ "--delay": "300ms" } as CSSProperties}
          >
            Professional beauty, hair, waxing, facial and lash services in
            East Ham.
          </p>

          <div
            className="reveal mt-8 flex flex-col gap-4 sm:flex-row sm:items-center"
            style={{ "--delay": "420ms" } as CSSProperties}
          >
            <WhatsAppButton className="w-full max-w-[340px] px-4 sm:w-auto sm:max-w-none sm:px-6">
              Message Us on WhatsApp
            </WhatsAppButton>
            <p className="flex flex-wrap gap-x-2 gap-y-1 text-sm font-semibold leading-6 text-teal">
              {["Threading", "Waxing", "Facials", "Hair Colour", "Lashes", "Makeup"].map(
                (item, index) => (
                  <span key={item}>
                    {index > 0 ? "/ " : ""}
                    {item}
                  </span>
                )
              )}
            </p>
          </div>
        </div>

        <div
          className="curved-frame reveal relative z-10 min-h-[420px] overflow-hidden rounded-lg border border-porcelain/80 bg-porcelain p-3 shadow-polish sm:min-h-[500px]"
          style={{ "--delay": "520ms" } as CSSProperties}
        >
          <div className="image-polish relative h-full min-h-[396px] overflow-hidden rounded-md sm:min-h-[476px]">
            <Image
              src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1400&q=80"
              alt="Warm modern beauty salon interior"
              fill
              className="object-cover"
              priority
              sizes="(min-width: 1024px) 46vw, 92vw"
            />
          </div>
          <div className="absolute bottom-7 left-7 right-7 rounded-lg border border-porcelain/60 bg-porcelain/90 p-5 shadow-soft backdrop-blur">
            <p className="text-sm font-bold uppercase tracking-[0.26em] text-rose">
              Easy booking
            </p>
            <p className="mt-2 font-display text-2xl font-semibold text-ink">
              Ask about availability, treatments and appointments on WhatsApp.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
