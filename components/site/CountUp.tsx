"use client";

import * as React from "react";

interface CountUpProps {
  value: number;
  suffix?: string;
  decimals?: number;
  className?: string;
  durationMs?: number;
}

function easeOutCubic(t: number): number {
  return 1 - (1 - t) ** 3;
}

/**
 * Animated count-up number. Mirrors the mockup's `.count-up` behaviour:
 * counts from 0 to `value` once it scrolls into view. Honours
 * prefers-reduced-motion by rendering the final value immediately.
 */
export function CountUp({
  value,
  suffix = "",
  decimals = 0,
  className,
  durationMs = 1400,
}: CountUpProps): React.ReactElement {
  const ref = React.useRef<HTMLSpanElement | null>(null);
  /**
   * Start at the final value, not 0: the server-rendered HTML then carries the
   * real number, so visitors without JS (and crawlers) see "80%" rather than
   * "0%". The count-up rewinds to 0 on mount, once we know JS is running.
   */
  const [display, setDisplay] = React.useState(value);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || typeof IntersectionObserver === "undefined") {
      setDisplay(value);
      return;
    }
    setDisplay(0);
    let raf = 0;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) return;
          io.unobserve(entry.target);
          const start = performance.now();
          const step = (now: number) => {
            const p = Math.min((now - start) / durationMs, 1);
            setDisplay(value * easeOutCubic(p));
            if (p < 1) raf = requestAnimationFrame(step);
            else setDisplay(value);
          };
          raf = requestAnimationFrame(step);
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, [value, durationMs]);

  const formatted = display.toLocaleString("id-ID", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

  return (
    <span ref={ref} className={className}>
      {formatted}
      {suffix}
    </span>
  );
}
