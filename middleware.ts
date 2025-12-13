import { NextRequest, NextResponse } from "next/server";
import { locales, defaultLocale } from "./lib/i18n";

function getLocaleFromPath(pathname: string) {
  const pathLocale = pathname.split("/")[1];
  return locales.includes(pathLocale) ? pathLocale : null;
}

export function middleware(req: NextRequest) {
  const { nextUrl } = req;
  const { pathname } = nextUrl;

  if (
    pathname.startsWith("/_next") ||
    pathname.includes(".") ||
    pathname.startsWith("/api")
  ) {
    return;
  }

  const existingLocale = getLocaleFromPath(pathname);
  if (existingLocale) {
    return;
  }

  const acceptLang = req.headers.get("accept-language") || "";
  const accepted = acceptLang.split(",")[0].split("-")[0];

  const detectedLocale = locales.includes(accepted) ? accepted : defaultLocale;

  return NextResponse.redirect(
    new URL(`/${detectedLocale}${pathname}`, req.url)
  );
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
