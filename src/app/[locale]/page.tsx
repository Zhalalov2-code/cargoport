import { locales, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Philosophy from "@/components/Philosophy";
import Services from "@/components/Services";
import GlobeSection from "@/components/GlobeSection";
import PhotoSlides from "@/components/PhotoSlides";
import Process from "@/components/Process";
import Contacts from "@/components/Contacts";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const dict = getDictionary(locale as Locale);

  return (
    <main className="relative flex-1">
      <Hero locale={locale as Locale} />
      <Marquee dict={dict.marquee} />
      <Philosophy dict={dict.philosophy} />
      <Services dict={dict.services} />
      <GlobeSection dict={dict.globe} />
      <PhotoSlides dict={dict.slides} />
      <Process dict={dict.process} />
      <Contacts dict={dict.contacts} />
    </main>
  );
}
