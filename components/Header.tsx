import Image from "next/image";
import { NAV_LINKS } from "@/data/site";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-teal/10 bg-porcelain/88 backdrop-blur-2xl">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex w-full flex-col items-center gap-3 sm:flex-row sm:justify-between">
          <a href="#home" className="group inline-flex items-center gap-2.5 sm:gap-3">
            <span className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white shadow-sm ring-1 ring-brass/40 transition group-hover:scale-105 sm:h-14 sm:w-14">
              <Image
                src="/blow-beauty-logo.png"
                alt="Blow Beauty Salon East Ham logo"
                fill
                className="object-contain"
                priority
                sizes="56px"
              />
            </span>
            <span>
              <span className="block font-display text-xl font-semibold leading-none text-ink sm:text-2xl">
                Blow Beauty
              </span>
              <span className="block text-xs font-bold uppercase tracking-[0.2em] text-rose sm:tracking-[0.28em]">
                East Ham
              </span>
            </span>
          </a>

          <nav
            className="hidden items-center gap-7 text-sm font-semibold text-ink/75 md:flex"
            aria-label="Primary navigation"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative transition after:absolute after:-bottom-2 after:left-0 after:h-px after:w-0 after:bg-brass after:transition-all hover:text-teal hover:after:w-full focus:outline-none focus-visible:rounded-full focus-visible:ring-2 focus-visible:ring-brass focus-visible:ring-offset-4"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <WhatsAppButton
            compact
            className="shrink-0 max-[420px]:px-3 max-[420px]:text-xs"
          >
            Book on WhatsApp
          </WhatsAppButton>
        </div>

        <nav
          className="grid w-full grid-cols-2 gap-2 pb-1 text-center text-sm font-semibold text-ink/75 sm:grid-cols-5 md:hidden"
          aria-label="Mobile navigation"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full border border-teal/10 bg-porcelain/80 px-3 py-2 shadow-sm transition hover:border-brass/60 hover:text-teal last:col-span-2 sm:last:col-span-1"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
