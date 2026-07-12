import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  parentLabel?: string;
  parentHref?: string;
  className?: string;
}

/** Editorial page header band used at the top of every sub-route. */
export function PageHeader({
  eyebrow,
  title,
  subtitle,
  parentLabel,
  parentHref,
  className,
}: PageHeaderProps): React.ReactElement {
  return (
    <section
      className={cn(
        "relative overflow-hidden bg-primary-dark pb-16 pt-32 lg:pb-20 lg:pt-40",
        className,
      )}
    >
      <div className="hero-glow" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        {parentLabel && parentHref ? (
          <nav className="mb-5 flex items-center gap-2 text-sm text-white/70">
            <Link
              href={parentHref}
              className="transition-colors hover:text-white"
            >
              {parentLabel}
            </Link>
            <Icon name="chevron-right" className="h-4 w-4 opacity-50" />
            <span className="font-600 text-white">{title}</span>
          </nav>
        ) : null}
        <p className="eyebrow-num">
          <span className="idx">•</span> {eyebrow}
        </p>
        <h1 className="mt-3 font-display text-4xl font-900 leading-tight text-white sm:text-5xl">
          {title}
        </h1>
        {subtitle ? (
          <p className="mt-3 max-w-xl text-base leading-relaxed text-white/80">
            {subtitle}
          </p>
        ) : null}
      </div>
    </section>
  );
}
