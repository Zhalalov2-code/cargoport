import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { defaultLocale, locales } from "@/i18n/config";

function pickLocale(request: NextRequest): string {
  const acceptLanguage = request.headers.get("accept-language") ?? "";
  // Немецкий — язык по умолчанию; на английский переключаем только если
  // браузер явно предпочитает en и не упоминает de вообще.
  const prefersEnglish = /en/i.test(acceptLanguage);
  const prefersGerman = /de/i.test(acceptLanguage);
  if (prefersEnglish && !prefersGerman) return "en";
  return defaultLocale;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const hasLocale = locales.some(
    (l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`)
  );
  if (hasLocale) return NextResponse.next();

  const locale = pickLocale(request);
  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: [
    // пропускаем статику, картинки, API и системные файлы next
    "/((?!_next|api|favicon.ico|hero-planet.mp4|hero-planet.original.mp4|services|.*\\.\\w+$).*)",
  ],
};
