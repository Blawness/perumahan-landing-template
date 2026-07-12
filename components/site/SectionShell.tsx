import type * as React from "react";
import { cn } from "@/lib/utils";

interface SectionShellProps extends React.HTMLAttributes<HTMLElement> {
  depth?: boolean;
}

/** Consistent vertical rhythm + optional atmospheric depth tint. */
export function SectionShell({
  children,
  className,
  depth = false,
  ...props
}: SectionShellProps): React.ReactElement {
  return (
    <section
      className={cn("section-shell", depth && "bg-depth", className)}
      {...props}
    >
      {children}
    </section>
  );
}

interface SectionHeadingProps {
  eyebrow: string;
  title: React.ReactNode;
  subtitle?: string;
  index?: number | string;
  center?: boolean;
  className?: string;
}

/** Editorial section heading with optional numbered index bubble. */
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  index,
  center = false,
  className,
}: SectionHeadingProps): React.ReactElement {
  return (
    <div className={cn(center && "text-center", className)}>
      <p className={cn("eyebrow-num", center && "center")}>
        {index !== undefined ? <span className="idx">{index}</span> : null}
        {eyebrow}
      </p>
      <h2 className="section-title">{title}</h2>
      {subtitle ? (
        <p
          className={cn(
            "mt-4 text-muted",
            center ? "mx-auto max-w-xl" : "max-w-md",
          )}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
