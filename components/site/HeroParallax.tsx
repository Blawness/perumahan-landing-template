"use client";

import Image from "next/image";
import * as React from "react";

/**
 * Hero background with the mockup's subtle parallax-on-scroll effect.
 * Isolated as a small client component so the Hero section itself stays
 * server-rendered. Disabled under prefers-reduced-motion (CSS handles the
 * transform reset).
 */
export function HeroParallax({ image }: { image: string }): React.ReactElement {
  const ref = React.useRef<HTMLImageElement | null>(null);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduce) return;
    const onScroll = () => {
      const y = window.pageYOffset;
      if (y < window.innerHeight) {
        el.style.transform = `translateY(${y * 0.25}px) scale(1.1)`;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="absolute inset-0 -z-10">
      <Image
        ref={ref}
        src={image}
        alt="Tampak depan cluster"
        fill
        /* LCP element: preload it ahead of the other hero assets. */
        priority
        sizes="100vw"
        className="hero-parallax scale-110 object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/90 via-primary-dark/55 to-primary-dark/30" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(201,111,74,0.25),transparent_55%)]" />
      <div className="hero-glow" />
    </div>
  );
}
