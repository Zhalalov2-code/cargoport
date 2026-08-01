import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { defaultLocale, locales } from "@/i18n/config";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const hasLocale = locales.some(
    (l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`)
  );
  if (hasLocale) return NextResponse.next();

  // Литовский — главный язык сайта: всегда открываем его по умолчанию,
  // независимо от языка браузера. Переключение на английский — только
  // вручную, через переключатель языка.
  const url = request.nextUrl.clone();
  url.pathname = `/${defaultLocale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: [
    // пропускаем статику, картинки, API и системные файлы next
    "/((?!_next|api|favicon.ico|hero-planet.mp4|hero-planet.original.mp4|services|opengraph-image|twitter-image|.*\\.\\w+$).*)",
  ],
};
