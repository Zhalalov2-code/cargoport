"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, localeNames, type Locale } from "@/i18n/config";

export default function LanguageSwitcher({ locale }: { locale: Locale }) {
  const pathname = usePathname() ?? `/${locale}`;
  const rest = pathname.split("/").slice(2).join("/");

  return (
    <div className="flex items-center gap-0.5 text-xs font-medium">
      {locales.map((l) => {
        const href = `/${l}${rest ? `/${rest}` : ""}`;
        const active = l === locale;
        return (
          <Link
            key={l}
            href={href}
            title={localeNames[l]}
            aria-current={active ? "true" : undefined}
            className={`rounded-md px-1.5 py-1 uppercase tracking-wide transition-colors ${
              active ? "text-white" : "text-paper/45 hover:text-white"
            }`}
          >
            {l}
          </Link>
        );
      })}
    </div>
  );
}
