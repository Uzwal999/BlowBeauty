import Image from "next/image";
import { WHATSAPP_LINK } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-teal/10 bg-cream">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-8 text-center sm:px-6 md:flex-row md:items-center md:justify-between md:text-left lg:px-8">
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:text-left">
          <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full bg-white shadow-sm ring-1 ring-brass/40">
            <Image
              src="/blow-beauty-logo.png"
              alt="Blow Beauty Salon East Ham logo"
              fill
              className="object-contain"
              sizes="64px"
            />
          </div>
          <div>
            <p className="font-display text-3xl font-semibold text-ink">
              Blow Beauty East Ham
            </p>
            <p className="mt-2 text-sm font-semibold text-ink/60">
              Beauty / Hair / Facials / Waxing / Lashes
            </p>
          </div>
        </div>
        <div className="flex flex-col items-center gap-3 md:items-end">
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-bold text-teal underline decoration-brass/60 decoration-2 underline-offset-4 transition hover:text-rose"
          >
            Book via WhatsApp
          </a>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink/50">
            &copy; {new Date().getFullYear()} Blow Beauty East Ham
          </p>
        </div>
      </div>
    </footer>
  );
}
