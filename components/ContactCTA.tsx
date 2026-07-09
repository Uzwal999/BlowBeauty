import { MessageCircle, Phone } from "lucide-react";
import { WHATSAPP_NUMBER } from "@/data/site";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export function ContactCTA() {
  return (
    <section id="contact" className="section-padding bg-porcelain">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="salon-surface relative overflow-hidden rounded-lg bg-teal px-6 py-14 text-center text-porcelain shadow-polish sm:px-10">
          <div className="soft-line-pattern absolute inset-0 opacity-25" aria-hidden="true" />
          <div className="relative mx-auto max-w-3xl">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-porcelain/10 ring-1 ring-brass/35">
              <MessageCircle className="h-7 w-7" />
            </div>
            <h2 className="mt-6 font-display text-4xl font-semibold sm:text-6xl">
              Ready to Book Your Appointment?
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base font-light leading-8 text-porcelain/80 sm:text-lg">
              Message Blow Beauty East Ham on WhatsApp to ask about services,
              availability or appointments.
            </p>
            <div className="mt-8 flex flex-col items-center gap-4">
              <WhatsAppButton variant="light">Message on WhatsApp</WhatsAppButton>
              <p className="inline-flex items-center gap-2 text-sm font-semibold text-porcelain/80">
                <Phone className="h-4 w-4" />
                {WHATSAPP_NUMBER}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
