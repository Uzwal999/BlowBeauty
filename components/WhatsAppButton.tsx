import { MessageCircle } from "lucide-react";
import { WHATSAPP_LINK } from "@/data/site";

type WhatsAppButtonProps = {
  children?: React.ReactNode;
  className?: string;
  variant?: "primary" | "light" | "outline";
  compact?: boolean;
};

const variants = {
  primary:
    "bg-teal text-porcelain shadow-polish hover:-translate-y-0.5 hover:bg-ink",
  light:
    "bg-porcelain text-teal shadow-polish hover:-translate-y-0.5 hover:bg-cream",
  outline:
    "border border-teal/25 bg-porcelain/75 text-teal hover:-translate-y-0.5 hover:border-brass/70 hover:bg-porcelain"
};

export function WhatsAppButton({
  children = "Book on WhatsApp",
  className = "",
  variant = "primary",
  compact = false
}: WhatsAppButtonProps) {
  return (
    <a
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      className={[
        "inline-flex items-center justify-center gap-2 rounded-full font-bold tracking-wide transition duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-brass focus-visible:ring-offset-2",
        compact ? "px-4 py-2 text-sm" : "px-6 py-3 text-base",
        variants[variant],
        className
      ].join(" ")}
      aria-label="Book an appointment with Blow Beauty East Ham on WhatsApp"
    >
      <MessageCircle className={compact ? "h-4 w-4" : "h-5 w-5"} />
      <span className="whitespace-nowrap">{children}</span>
    </a>
  );
}
