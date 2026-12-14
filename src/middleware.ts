import { NextResponse, type NextRequest } from "next/server";
import createMiddleware from "next-intl/middleware";
import { LANGUAGES, routing } from "./i18n/routing";

const intl = createMiddleware(routing);
const hidden = LANGUAGES.filter((language) => !routing.locales.includes(language));

export default function middleware(request: NextRequest) {
  const [, first, ...rest] = request.nextUrl.pathname.split("/");

  // a language that is switched off; temporary, because it may come back
  if (hidden.some((language) => language === first)) {
    const url = request.nextUrl.clone();
    url.pathname = ["", routing.defaultLocale, ...rest].join("/");
    return NextResponse.redirect(url, 307);
  }

  return intl(request);
}

export const config = {
  // everything except API routes, Next internals and files with an extension
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
