import { NextResponse, type NextRequest } from "next/server";

// Locale detection for "/" — the only route this runs on (see `config` below).
// Everything here is Edge-runtime safe: no Node built-ins, no filesystem, no
// external calls — just request headers.
//
// `request.geo` no longer exists (Next.js removed geo/ip from NextRequest in
// 15), so the country comes from the header Vercel's edge network sets.
// Locally, and on any host that does not set it, the header is simply absent
// and we fall through to Accept-Language.

const RU_COUNTRY = "RU";

// Matches "ru", "ru-RU", "ru_RU", "ru;q=0.9…" but not "rue" (Rusyn) or "rw".
const STARTS_WITH_RU = /^\s*ru\b/i;

export function middleware(request: NextRequest) {
  const country = request.headers.get("x-vercel-ip-country");
  const acceptLanguage = request.headers.get("accept-language") ?? "";

  const locale =
    country === RU_COUNTRY || STARTS_WITH_RU.test(acceptLanguage) ? "ru" : "ua";

  // 307, not 308: the target depends on the visitor, so it must not be
  // cached as a permanent redirect for everyone else.
  return NextResponse.redirect(new URL(`/${locale}`, request.url));
}

export const config = {
  // Exact "/" only. /ru, /ua, /api/*, /_next/*, static files and favicon.ico
  // never reach this middleware.
  matcher: ["/"],
};
