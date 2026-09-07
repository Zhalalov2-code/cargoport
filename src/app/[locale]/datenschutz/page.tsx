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
    title: dict.legalPages.datenschutz.title,
    alternates: {
      canonical: `/${locale}/datenschutz`,
      languages: {
        ...Object.fromEntries(locales.map((l) => [l, `/${l}/datenschutz`])),
        "x-default": "/lt/datenschutz",
      },
    },
    robots: { index: true, follow: true },
  };
}

export default async function DatenschutzPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const dict = getDictionary(locale as Locale);

  return (
    <LegalPageLayout
      title={dict.legalPages.datenschutz.title}
      sections={dict.legalPages.datenschutz.sections}
      backHome={dict.legalPages.backHome}
      locale={locale as Locale}
    />
  );
}
