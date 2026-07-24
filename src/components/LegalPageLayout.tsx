import Link from "next/link";
import type { LegalSection } from "@/i18n/types";
import type { Locale } from "@/i18n/config";

export default function LegalPageLayout({
  title,
  sections,
  backHome,
  locale,
}: {
  title: string;
  sections: LegalSection[];
  backHome: string;
  locale: Locale;
}) {
  return (
    <div className="relative mx-auto max-w-3xl px-6 pb-28 pt-40">
      <Link
        href={`/${locale}`}
        className="text-sm text-sky-soft transition-colors hover:text-white"
      >
        {backHome}
      </Link>

      <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl">
        {title}
      </h1>

      <div className="mt-12 space-y-10">
        {sections.map((s) => (
          <section key={s.heading}>
            <h2 className="text-lg font-semibold text-white">{s.heading}</h2>
            <div className="mt-3 space-y-2">
              {s.body.map((p, i) => (
                <p key={i} className="text-sm leading-relaxed text-paper/65">
                  {p}
                </p>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
