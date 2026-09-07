import type { Metadata } from "next";
import { locales, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import LegalPageLayout from "@/components/LegalPageLayout";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(locale as Locale);
  return {
    title: dict.legalPages.impressum.title,
    alternates: {
      canonical: `/${locale}/impressum`,
      languages: {
        ...Object.fromEntries(locales.map((l) => [l, `/${l}/impressum`])),
        "x-default": "/lt/impressum",
      },
    },
    robots: { index: true, follow: true },
  };
}

export default async function ImpressumPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const dict = getDictionary(locale as Locale);

  return (
    <LegalPageLayout
      title={dict.legalPages.impressum.title}
      sections={dict.legalPages.impressum.sections}
      backHome={dict.legalPages.backHome}
      locale={locale as Locale}
    />
  );
}
