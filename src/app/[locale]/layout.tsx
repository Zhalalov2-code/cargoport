import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import { locales, type Locale } from "@/i18n/config";

const OG_LOCALES: Record<Locale, string> = {
  lt: "lt_LT",
  en: "en_US",
  ru: "ru_RU",
  de: "de_DE",
};
import { getDictionary } from "@/i18n/get-dictionary";
import { SITE_URL } from "@/lib/site";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CookieConsent from "@/components/CookieConsent";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "latin-ext", "cyrillic"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: "#030713",
  colorScheme: "light",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!locales.includes(locale as Locale)) return {};
  const dict = getDictionary(locale as Locale);

  return {
    metadataBase: new URL(SITE_URL),
    applicationName: "MB Cargoport",
    title: {
      default: dict.meta.title,
      template: `%s — CargoPort`,
    },
    description: dict.meta.description,
    keywords: dict.meta.keywords,
    authors: [{ name: "MB Cargoport", url: SITE_URL }],
    creator: "MB Cargoport",
    publisher: "MB Cargoport",
    category: "logistics",
    formatDetection: {
      telephone: false,
    },
    alternates: {
      canonical: `/${locale}`,
      languages: {
        ...Object.fromEntries(locales.map((l) => [l, `/${l}`])),
        "x-default": "/lt",
      },
    },
    openGraph: {
      type: "website",
      locale: OG_LOCALES[locale as Locale],
      alternateLocale: locales
        .filter((l) => l !== locale)
        .map((l) => OG_LOCALES[l]),
      url: `${SITE_URL}/${locale}`,
      siteName: "MB Cargoport",
      title: dict.meta.title,
      description: dict.meta.description,
    },
    twitter: {
      card: "summary_large_image",
      title: dict.meta.title,
      description: dict.meta.description,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    other: {
      "geo.region": "LT-VL",
      "geo.placename": "Vilnius",
      "geo.position": "54.6738;25.2678",
      "ICBM": "54.6738, 25.2678",
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!locales.includes(locale as Locale)) notFound();
  const dict = getDictionary(locale as Locale);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": ["Organization", "LogisticsService"],
    "@id": `${SITE_URL}/#organization`,
    name: "MB Cargoport",
    legalName: "MB Cargoport",
    description: dict.meta.description,
    url: `${SITE_URL}/${locale}`,
    logo: `${SITE_URL}/services/icon-cargoport-transparent.png`,
    image: `${SITE_URL}/services/icon-cargoport-transparent.png`,
    areaServed: "Worldwide",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Kauno g. 32B-48",
      postalCode: "LT-03202",
      addressLocality: "Vilnius",
      addressCountry: "LT",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 54.6738,
      longitude: 25.2678,
    },
    hasMap: "https://maps.google.com/maps?q=Kauno+g.+32B-48,+03202+Vilnius",
    telephone: "+491701102651",
    email: "info@cargo-port.net",
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+491701102651",
      contactType: "customer service",
      email: "info@cargo-port.net",
      areaServed: "Worldwide",
      availableLanguage: ["English", "Lithuanian", "German", "Russian"],
    },
  };

  return (
    <html
      lang={locale}
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-navy">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Navbar dict={dict.nav} locale={locale as Locale} />
        {children}
        <Footer dict={dict.footer} locale={locale as Locale} />
        <CookieConsent dict={dict.cookie} locale={locale as Locale} />
      </body>
    </html>
  );
}
