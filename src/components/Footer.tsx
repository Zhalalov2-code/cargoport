import Image from "next/image";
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
            <a href={`/${locale}#top`} className="flex items-center">
              <Image
                src="/services/icon-cargoport-transparent.png"
                alt="CargoPort"
                width={209}
                height={56}
                style={{
                  filter:
                    "drop-shadow(0 0 3px rgba(255,255,255,0.5)) drop-shadow(0 0 8px rgba(255,255,255,0.25))",
                }}
              />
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
