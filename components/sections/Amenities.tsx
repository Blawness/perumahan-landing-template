import { Reveal } from "@/components/site/Reveal";
import { Icon, type IconName } from "@/components/ui/icon";
import { content } from "@/config/content.config";

export function Amenities(): React.ReactElement {
  const { amenities } = content;
  return (
    <section id="fasilitas" className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal className="text-center">
          <p className="eyebrow-num center">
            <span className="idx">05</span> {amenities.eyebrow}
          </p>
          <h2 className="section-title">{amenities.title}</h2>
          <p className="mx-auto mt-4 max-w-xl text-muted">
            {amenities.subtitle}
          </p>
        </Reveal>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {amenities.items.map((a, i) => (
            <Reveal key={a.title} className="amenity" index={i}>
              <span className="amenity-ic">
                <Icon name={a.icon as IconName} className="h-6 w-6" />
              </span>
              <h3 className="mt-4 font-700">{a.title}</h3>
              <p className="mt-1 text-sm text-muted">{a.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
