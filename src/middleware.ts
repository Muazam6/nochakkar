import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE, verifySession } from "@/lib/session";

/**
 * First line of defence for /admin and /api/admin: the session cookie must be
 * a valid, unexpired JWT signed with AUTH_SECRET. Pages, server actions and
 * API routes then re-check the account in the database (requireAdmin /
 * getCurrentAdmin), so a revoked or deactivated admin is refused even with a
 * token that hasn't expired yet.
 */
/**
 * Absolute URL on the public host. Behind Nginx, req.url carries the internal
 * address (localhost:PORT), so prefer the forwarded/Host headers.
 */
function publicUrl(req: NextRequest, path: string): URL {
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  const proto = req.headers.get("x-forwarded-proto")?.split(",")[0]?.trim();
  if (host && /^[a-z0-9.-]+(:\d+)?$/i.test(host)) {
    return new URL(path, `${proto === "https" || proto === "http" ? proto : "http"}://${host}`);
  }
  return new URL(path, req.url);
}

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const isPublic = pathname === "/admin/login" || pathname === "/api/admin/login" || pathname === "/api/admin/logout";
  if (isPublic) return NextResponse.next();

  const claims = await verifySession(req.cookies.get(SESSION_COOKIE)?.value);
  if (claims) return NextResponse.next();

  if (pathname.startsWith("/api/")) {
    return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401 });
  }
  const login = publicUrl(req, "/admin/login");
  if (pathname !== "/admin") login.searchParams.set("next", pathname);
  return NextResponse.redirect(login);
}

export const config = {
  // Node.js runtime (stable since Next.js 15.5): we self-host on Node anyway,
  // and it avoids Edge-runtime limitations in the JWT library.
  runtime: "nodejs",
  matcher: ["/admin", "/admin/:path*", "/api/admin/:path*"],
};
