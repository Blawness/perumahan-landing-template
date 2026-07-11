import { Reveal } from "@/components/site/Reveal";
import { Icon, type IconName } from "@/components/ui/icon";
import { content } from "@/config/content.config";

export function LocationHighlights(): React.ReactElement {
  const { location, project } = content;
  return (
    <section id="lokasi" className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <p className="eyebrow-num">
              <span className="idx">01</span> {location.eyebrow}
            </p>
            <h2 className="section-title">{location.title}</h2>
            <p className="mt-4 max-w-md text-muted">{location.description}</p>

            <ul className="mt-8 space-y-3">
              {location.landmarks.map((lm) => (
                <li key={lm.title} className="landmark">
                  <span className="landmark-ic">
                    <Icon name={lm.icon as IconName} className="h-5 w-5" />
                  </span>
                  <div className="flex-1">
                    <p className="font-700">{lm.title}</p>
                    <p className="text-sm text-muted">{lm.description}</p>
                  </div>
                  <span className="landmark-time">{lm.time}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal index={1}>
            <div className="overflow-hidden rounded-3xl border border-line shadow-card">
              <div className="relative">
                <iframe
                  title={`Peta lokasi ${project.name}`}
                  className="h-72 w-full lg:h-[460px]"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  src={content.contact.mapsEmbedUrl}
                />
              </div>
              <div className="flex items-center gap-3 bg-surface px-5 py-4">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary/10 text-primary">
                  <Icon name="map-pin" className="h-5 w-5" />
                </span>
                <div className="text-sm">
                  <p className="font-700">{location.mapCaptionTitle}</p>
                  <p className="text-muted">{project.address}</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
