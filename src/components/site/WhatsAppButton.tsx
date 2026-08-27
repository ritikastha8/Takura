import { MessageCircle } from "lucide-react";
import { CONTACT } from "./data";

export function WhatsAppButton() {
  return (
    <a
      href={CONTACT.whatsappHref}
      target="_blank"
      rel="noreferrer"
      aria-label={`Chat with Takura Overseas on WhatsApp at ${CONTACT.whatsapp}`}
      className="fixed right-5 bottom-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-primary shadow-lift transition-transform hover:scale-105"
    >
      <MessageCircle className="h-6 w-6 text-primary-foreground" />
    </a>
  );
}
