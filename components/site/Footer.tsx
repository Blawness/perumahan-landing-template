import Link from "next/link";
import { Icon, type IconName } from "@/components/ui/icon";
import { content } from "@/config/content.config";

export function Footer(): React.ReactElement {
  const year = new Date().getFullYear();
  const copyright = content.footer.copyright.replaceAll("{year}", String(year));

  return (
    <footer className="bg-ink py-14 text-white/80">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <Link href="/" className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary text-cream">
                <Icon name="leaf" className="h-5 w-5" />
              </span>
              <span className="font-display text-lg font-700 text-white">
                {content.developer.logoText}
                <span className="text-accent">.</span>
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm text-white/60">
              {content.footer.about}
            </p>
            <div className="mt-5 flex gap-3">
              {/* Only render socials the client actually has: a placeholder
                  href would ship a dead link on every page. */}
              {content.footer.socials
                .filter((s) => s.href.startsWith("http"))
                .map((s) => (
                  <a
                    key={s.platform}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.platform}
                    className="social-ic"
                  >
                    <Icon name={s.icon as IconName} className="h-4 w-4" />
                  </a>
                ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-700 uppercase tracking-wider text-white">
              {content.footer.columns[0]?.title ?? "Navigasi"}
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              {content.footer.columns[0]?.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-accent"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-700 uppercase tracking-wider text-white">
              Kontak
            </p>
            <ul className="mt-4 space-y-3 text-sm">
              {content.footer.contact.map((item) => (
                <li key={item.label} className="flex items-center gap-2">
                  <Icon
                    name={item.icon as IconName}
                    className="h-4 w-4 text-accent"
                  />
                  {item.label}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* text-white/50 and /40 fell below the WCAG AA contrast floor on the
            ink background. */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/70 sm:flex-row">
          <p>{copyright}</p>
          <p className="text-white/70">
            Powered by{" "}
            <span className="font-600 text-white/70">
              {content.footer.poweredBy}
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
