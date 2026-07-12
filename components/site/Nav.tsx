"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import * as React from "react";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { content } from "@/config/content.config";
import { cn } from "@/lib/utils";
import { buildInterestLink } from "@/lib/whatsapp";

export function Nav(): React.ReactElement {
  const [open, setOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const pathname = usePathname();

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.pageYOffset > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const waHref = buildInterestLink(
    content.contact.whatsappNumber,
    content.whatsapp.interest,
    {
      short: content.project.shortName,
      name: content.project.name,
    },
  );

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-line bg-surface shadow-soft"
          : "border-b border-white/10 bg-primary-dark",
      )}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5 group">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary text-cream shadow-soft transition-transform group-hover:scale-105">
            <Icon name="leaf" className="h-5 w-5" />
          </span>
          <span
            className={cn(
              "font-display text-lg font-700 leading-none",
              scrolled ? "text-ink" : "text-white",
            )}
          >
            {content.developer.logoText}
            <span className="text-accent">.</span>
          </span>
        </Link>

        <div
          className={cn(
            "hidden items-center gap-7 text-sm font-600 lg:flex",
            scrolled ? "text-ink/80" : "text-white/90",
          )}
        >
          {content.contact.navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                scrolled ? "navlink" : "navlink navlink-light",
                isActive(link.href) && "text-accent",
              )}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Button asChild variant="wa" className="hidden sm:inline-flex">
            <a href={waHref} target="_blank" rel="noopener">
              <Icon name="message-circle" className="h-4 w-4" />
              Chat WhatsApp
            </a>
          </Button>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className={cn(
              "grid h-10 w-10 place-items-center rounded-xl lg:hidden transition-colors",
              scrolled
                ? "border border-line bg-surface text-ink"
                : "border border-white/30 bg-white text-primary",
            )}
            aria-label={open ? "Tutup menu" : "Buka menu"}
            aria-expanded={open}
          >
            <Icon name={open ? "x" : "menu"} className="h-5 w-5" />
          </button>
        </div>
      </nav>

      {open ? (
        <div className="border-t border-line bg-surface lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-4">
            {content.contact.navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "mobilelink",
                  isActive(link.href) && "text-accent",
                )}
              >
                {link.label}
              </Link>
            ))}
            <Button asChild variant="wa" className="mt-2 w-full justify-center">
              <a
                href={waHref}
                target="_blank"
                rel="noopener"
                onClick={() => setOpen(false)}
              >
                <Icon name="message-circle" className="h-4 w-4" /> Chat WhatsApp
              </a>
            </Button>
          </div>
        </div>
      ) : null}
    </header>
  );
}
