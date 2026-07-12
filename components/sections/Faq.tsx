import { Reveal } from "@/components/site/Reveal";
import { SectionHeading, SectionShell } from "@/components/site/SectionShell";
import { Icon } from "@/components/ui/icon";
import { content } from "@/config/content.config";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export function Faq(): React.ReactElement {
  const { faq } = content;
  return (
    <SectionShell>
      <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[0.8fr_1.2fr] lg:px-8 lg:gap-16">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            eyebrow={faq.eyebrow}
            title={faq.title}
            subtitle={faq.subtitle}
          />
          <a
            href={buildFaqCtaHref()}
            target="_blank"
            rel="noopener"
            className="btn-wa mt-7 inline-flex"
          >
            <Icon name="message-circle" className="h-4 w-4" />
            Tanya Via WhatsApp
          </a>
        </Reveal>

        <Reveal index={1} className="divide-y divide-line">
          {faq.items.map((item) => (
            <details key={item.question} className="faq-item group">
              <summary>
                {item.question}
                <span className="faq-icon">
                  <Icon name="plus" className="h-4 w-4" />
                </span>
              </summary>
              <p className="faq-body">{item.answer}</p>
            </details>
          ))}
        </Reveal>
      </div>
    </SectionShell>
  );
}

function buildFaqCtaHref(): string {
  const text = `Halo ${content.project.shortName}, saya mau tanya beberapa hal tentang ${content.project.name}.`;
  return buildWhatsAppLink(content.contact.whatsappNumber, text);
}
