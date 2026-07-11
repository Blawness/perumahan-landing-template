"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface RevealProps extends React.HTMLAttributes<HTMLDivElement> {
  /** stagger index — sets --i for a staggered transition-delay */
  index?: number;
}

/**
 * Scroll-reveal wrapper. Adds the `reveal` class and toggles `is-visible`
 * when the element scrolls into view via IntersectionObserver. Keeps
 * parent sections server-rendered while still delivering the mockup's
 * entrance animation. Respects prefers-reduced-motion (handled in CSS).
 */
export function Reveal({
  children,
  className,
  index = 0,
  ...props
}: RevealProps): React.ReactElement {
  const ref = React.useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ ["--i" as string]: index }}
      className={cn("reveal", visible && "is-visible", className)}
      {...props}
    >
      {children}
    </div>
  );
}
