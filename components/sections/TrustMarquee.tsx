import { Icon, type IconName } from "@/components/ui/icon";
import { content } from "@/config/content.config";

export function TrustMarquee(): React.ReactElement {
  const { items } = content.trustMarquee;
  return (
    <section className="border-y border-line bg-cream py-5">
      <div className="marquee-wrap">
        <div className="marquee">
          {[...items, ...items].map((item, i) => (
            <span key={i} className="marquee-item">
              <Icon name={item.icon as IconName} />
              {item.label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
