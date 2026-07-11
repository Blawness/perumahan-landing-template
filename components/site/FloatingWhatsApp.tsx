import { Icon } from "@/components/ui/icon";
import { content } from "@/config/content.config";
import { buildInterestLink } from "@/lib/whatsapp";

export function FloatingWhatsApp(): React.ReactElement {
  const href = buildInterestLink(
    content.contact.whatsappNumber,
    content.whatsapp.interest,
    { short: content.project.shortName, name: content.project.name },
  );
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener"
      className="fixed bottom-5 right-5 z-[55] flex items-center gap-2 rounded-full bg-wa px-4 py-3 font-600 text-white shadow-card transition-transform hover:scale-105 sm:bottom-6 sm:right-6"
      aria-label="Chat WhatsApp"
    >
      <Icon name="message-circle" className="h-5 w-5" />
      <span className="hidden text-sm sm:inline">
        {content.contact.floatingButtonLabel}
      </span>
    </a>
  );
}
