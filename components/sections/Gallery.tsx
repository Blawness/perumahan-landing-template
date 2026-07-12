import { GalleryClient } from "@/components/sections/GalleryClient";
import { Reveal } from "@/components/site/Reveal";
import { content } from "@/config/content.config";

/**
 * `showHeading` lets a route that already introduces the section with a
 * <PageHeader> drop the in-section heading — otherwise the same title and
 * subtitle render twice on the page.
 */
export function Gallery({
  showHeading = true,
}: {
  showHeading?: boolean;
}): React.ReactElement {
  const { gallery } = content;
  return (
    <section id="galeri" className="bg-surface py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        {showHeading ? (
          <Reveal className="text-center">
            <p className="eyebrow-num center">
              <span className="idx">04</span> {gallery.eyebrow}
            </p>
            <h2 className="section-title">{gallery.title}</h2>
            <p className="mx-auto mt-4 max-w-xl text-muted">
              {gallery.subtitle}
            </p>
          </Reveal>
        ) : null}

        <Reveal className={showHeading ? "mt-9" : ""}>
          <GalleryClient filters={gallery.filters} images={gallery.images} />
        </Reveal>
      </div>
    </section>
  );
}
