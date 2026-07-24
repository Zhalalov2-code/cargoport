import type { Dictionary } from "@/i18n/types";
import type { Locale } from "@/i18n/config";
import CookieSettingsButton from "./CookieSettingsButton";

export default function Footer({
  dict,
  locale,
}: {
  dict: Dictionary["footer"];
  locale: Locale;
}) {
  const cols = [
    { title: dict.servicesTitle, links: dict.services.map((label) => ({ label, href: "#services" })) },
    { title: dict.navTitle, links: dict.nav },
    {
      title: dict.legalTitle,
      links: dict.legal.map((l) => ({
        label: l.label,
        href: l.href.startsWith("/") ? `/${locale}${l.href}` : l.href,
      })),
    },
  ];

  return (
    <footer className="relative mt-10 border-t border-white/5 px-6 pb-10 pt-16">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <a href={`/${locale}#top`} className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-sky to-azure">
                <svg viewBox="0 0 24 24" className="h-5 w-5 text-white" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2 L20 7 V17 L12 22 L4 17 V7 Z" />
                  <path d="M12 22 V12 M12 12 L20 7 M12 12 L4 7" />
                </svg>
              </span>
              <span className="text-lg font-semibold tracking-tight">
                Cargo<span className="text-sky-soft">Port</span>
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm text-paper/55">{dict.tagline}</p>
          </div>

          {cols.map((c) => (
            <div key={c.title}>
              <h4 className="text-sm font-semibold text-white">{c.title}</h4>
              <ul className="mt-4 space-y-2.5">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      className="text-sm text-paper/55 transition-colors hover:text-sky-soft"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="hairline my-10" />

        <div className="flex flex-col items-center justify-between gap-4 text-xs text-paper/45 sm:flex-row">
          <p>{dict.copyright}</p>
          <CookieSettingsButton label={dict.cookieSettings} />
        </div>
      </div>
    </footer>
  );
}
