import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const LEGACY_LOCALE_REGEX = /^\/(en|mr)(\/|$)/;

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  if (LEGACY_LOCALE_REGEX.test(pathname)) {
    const cleanPath = pathname.replace(LEGACY_LOCALE_REGEX, "/") || "/";
    const redirectUrl = new URL(`${cleanPath}${search}`, request.url);
    return NextResponse.redirect(redirectUrl, 308);
  }

  return NextResponse.next();
}

export default proxy;

export const config = {
  matcher: ["/en", "/en/:path*", "/mr", "/mr/:path*"],
};
