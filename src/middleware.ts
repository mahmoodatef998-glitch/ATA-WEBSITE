import createIntlMiddleware from "next-intl/middleware";
import { NextResponse, type NextFetchEvent, type NextRequest } from "next/server";
import { routing } from "@/i18n/routing";
import { buildCsp } from "@/lib/security/csp";
import { isProbePath } from "@/lib/security/probe-paths";
import { blockIp, isBlocked } from "@/lib/security/ip-block";
import { clientIp, hashIp } from "@/lib/security/hash";
import { hit } from "@/lib/security/rate-limit";
import { SESSION_COOKIE, adminCountryAllowed, sessionSecret, verifySession } from "@/lib/admin/session";
import { indexNowKey } from "@/lib/indexnow-key";
import { SITE_URL } from "@/lib/site";

const intl = createIntlMiddleware(routing);
const CANONICAL_HOST = new URL(SITE_URL).host;

const notFound = () => new NextResponse("Not found", { status: 404, headers: { "Cache-Control": "no-store" } });

export default async function middleware(req: NextRequest, event: NextFetchEvent) {
  const { pathname } = req.nextUrl;
  const ip = clientIp(req.headers);

  // 1. Blocked IPs get a plain 404 (no hint that they are blocked).
  if (await isBlocked(ip)) return notFound();

  // 2. Scanner paths: 404 + count; 3 hits within a day → 7-day ban.
  if (isProbePath(pathname)) {
    event.waitUntil(
      (async () => {
        const ok = await hit(await hashIp(ip), "probe");
        if (!ok) await blockIp(ip, `probe:${pathname.slice(0, 80)}`);
      })(),
    );
    return notFound();
  }

  // IndexNow ownership file: /<INDEXNOW_KEY>.txt returns the key (any other *.txt falls through to a 404).
  const key = indexNowKey();
  if (key && pathname === `/${key}.txt`) {
    return new NextResponse(key, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
  }

  // 3. Admin: UAE-only (404 elsewhere), then a valid session for everything but the login page.
  if (/^\/admin(\/|$)/.test(pathname)) return admin(req, pathname);

  // API routes: no locale handling, no CSP needed (JSON responses).
  if (pathname.startsWith("/api")) return NextResponse.next();

  // 4. Nonce-based CSP. Next reads the nonce from the request CSP header and applies it to its scripts.
  const nonce = btoa(crypto.randomUUID());
  const csp = buildCsp(nonce);
  req.headers.set("x-nonce", nonce);
  req.headers.set("x-pathname", pathname);
  req.headers.set("Content-Security-Policy", csp);

  const res = intl(req); // next-intl forwards req.headers to the render
  res.headers.set("Content-Security-Policy", csp);
  // Production answers on *.vercel.app too: only the canonical host may be indexed.
  if (process.env.VERCEL_ENV === "production" && req.headers.get("host") !== CANONICAL_HOST) {
    res.headers.set("X-Robots-Tag", "noindex, nofollow");
  }
  return res;
}

async function admin(req: NextRequest, pathname: string) {
  if (!adminCountryAllowed(req.headers)) return notFound();
  if (pathname !== "/admin/login") {
    const session = await verifySession(req.cookies.get(SESSION_COOKIE)?.value, sessionSecret());
    if (!session) {
      const url = new URL("/admin/login", req.url);
      if (req.method === "GET" && pathname !== "/admin") url.searchParams.set("next", pathname);
      return NextResponse.redirect(url, 303);
    }
  }
  const nonce = btoa(crypto.randomUUID());
  const csp = buildCsp(nonce, { admin: true });
  const reqHeaders = new Headers(req.headers);
  reqHeaders.set("x-nonce", nonce);
  reqHeaders.set("Content-Security-Policy", csp);
  const res = NextResponse.next({ request: { headers: reqHeaders } });
  res.headers.set("Content-Security-Policy", csp);
  res.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
  res.headers.set("Cache-Control", "no-store");
  return res;
}

export const config = {
  // Everything except Next internals and files with an extension (static assets), plus probe-looking files.
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|icon.svg|apple-icon.png|robots.txt|sitemap.xml|manifest.webmanifest|llms.txt|brand/|art/|fonts/|images/|datasheets/).*)",
  ],
};
