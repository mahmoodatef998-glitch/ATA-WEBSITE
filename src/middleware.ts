import createIntlMiddleware from "next-intl/middleware";
import { NextResponse, type NextFetchEvent, type NextRequest } from "next/server";
import { routing } from "@/i18n/routing";
import { buildCsp } from "@/lib/security/csp";
import { isProbePath } from "@/lib/security/probe-paths";
import { blockIp, isBlocked } from "@/lib/security/ip-block";
import { clientIp, hashIp } from "@/lib/security/hash";
import { hit } from "@/lib/security/rate-limit";

const intl = createIntlMiddleware(routing);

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

  // 3. Admin is UAE-only. Everywhere else it does not exist.
  if (pathname.startsWith("/admin")) {
    const country = req.headers.get("x-vercel-ip-country");
    const devBypass = process.env.NODE_ENV !== "production" && !country;
    if (country !== "AE" && !devBypass) return notFound();
  }

  // API routes: no locale handling, no CSP needed (JSON responses).
  if (pathname.startsWith("/api") || pathname.startsWith("/admin")) return NextResponse.next();

  // 4. Nonce-based CSP. Next reads the nonce from the request CSP header and applies it to its scripts.
  const nonce = btoa(crypto.randomUUID());
  const csp = buildCsp(nonce);
  req.headers.set("x-nonce", nonce);
  req.headers.set("x-pathname", pathname);
  req.headers.set("Content-Security-Policy", csp);

  const res = intl(req); // next-intl forwards req.headers to the render
  res.headers.set("Content-Security-Policy", csp);
  return res;
}

export const config = {
  // Everything except Next internals and files with an extension (static assets), plus probe-looking files.
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|icon.svg|apple-icon.png|robots.txt|sitemap.xml|manifest.webmanifest|llms.txt|brand/|art/).*)",
  ],
};
