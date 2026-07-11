"use client";

import * as React from "react";
import type { z } from "zod";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Icon } from "@/components/ui/icon";
import type {
  galleryFilterSchema,
  galleryImageSchema,
} from "@/config/content.config";

type GalleryFilter = z.infer<typeof galleryFilterSchema>;
type GalleryImage = z.infer<typeof galleryImageSchema>;

const BASE = "https://images.unsplash.com/";
const Q = "?auto=format&fit=crop";

function thumbUrl(id: string): string {
  return `${BASE}${id}${Q}&w=600&q=70`;
}
function fullUrl(id: string): string {
  return `${BASE}${id}${Q}&w=1400&q=85`;
}

export function GalleryClient({
  filters,
  images,
}: {
  filters: GalleryFilter[];
  images: GalleryImage[];
}): React.ReactElement {
  const [active, setActive] = React.useState<string>("all");
  const [open, setOpen] = React.useState(false);
  const [index, setIndex] = React.useState(0);

  const visible = React.useMemo(
    () => (active === "all" ? images : images.filter((x) => x.type === active)),
    [active, images],
  );

  const openLightbox = (i: number) => {
    setIndex(i);
    setOpen(true);
    document.body.style.overflow = "hidden";
  };
  const closeLightbox = () => {
    setOpen(false);
    document.body.style.overflow = "";
  };
  const next = () => setIndex((i) => (i + 1) % visible.length);
  const prev = () => setIndex((i) => (i - 1 + visible.length) % visible.length);

  // biome-ignore lint/correctness/useExhaustiveDependencies: keyboard handler intentionally reads the latest open/index state
  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!open) return;
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, visible.length]);

  const current = visible[index];

  return (
    <>
      <div className="mt-9 flex flex-wrap justify-center gap-2">
        {filters.map((f) => (
          <button
            key={f.key}
            type="button"
            onClick={() => setActive(f.key)}
            className={active === f.key ? "chip-active" : "chip"}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
        {visible.map((img, i) => (
          <button
            key={img.id}
            type="button"
            onClick={() => openLightbox(i)}
            className="gallery-tile"
          >
            <img src={thumbUrl(img.id)} alt={img.alt} loading="lazy" />
            <span className="gallery-overlay">
              <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-700 text-primary">
                {img.type}
              </span>
            </span>
          </button>
        ))}
      </div>

      <Dialog
        open={open}
        onOpenChange={(o) => (o ? setOpen(true) : closeLightbox())}
      >
        <DialogContent showClose={false} className="p-4">
          <DialogTitle className="sr-only">
            {current ? `${current.type} — ${current.alt}` : "Galeri"}
          </DialogTitle>
          <button
            type="button"
            onClick={closeLightbox}
            className="absolute right-4 top-4 z-[72] grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
            aria-label="Tutup"
          >
            <Icon name="x" className="h-6 w-6" />
          </button>
          <button
            type="button"
            onClick={prev}
            className="absolute left-3 z-[72] grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:left-6"
            aria-label="Sebelumnya"
          >
            <Icon name="chevron-left" className="h-6 w-6" />
          </button>
          <button
            type="button"
            onClick={next}
            className="absolute right-3 z-[72] grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:right-6"
            aria-label="Berikutnya"
          >
            <Icon name="chevron-right" className="h-6 w-6" />
          </button>
          {current ? (
            <figure className="max-w-4xl">
              <img
                src={fullUrl(current.id)}
                alt={current.alt}
                className="max-h-[80vh] w-full rounded-2xl object-contain shadow-card"
              />
              <figcaption className="mt-3 text-center text-sm text-white/80">
                <span className="font-700 text-white">{current.type}</span> —{" "}
                {current.alt}
              </figcaption>
            </figure>
          ) : null}
        </DialogContent>
      </Dialog>
    </>
  );
}
