import { NextResponse } from "next/server";
import { apiError, isSameOrigin } from "@/lib/api";
import { prisma } from "@/lib/prisma";
import { SESSION_COOKIE, sessionCookieOptions, verifySession } from "@/lib/session";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Clears the session cookie. Works from a plain <form method="post"> (303
 * redirect to the login page) or from fetch (JSON).
 */
export async function POST(req: Request) {
  if (!isSameOrigin(req)) return apiError(403, "bad_origin");

  const cookieHeader = req.headers.get("cookie") ?? "";
  const token = cookieHeader
    .split(";")
    .map((c) => c.trim())
    .find((c) => c.startsWith(`${SESSION_COOKIE}=`))
    ?.slice(SESSION_COOKIE.length + 1);
  const claims = await verifySession(token);
  if (claims) {
    await prisma.auditLog
      .create({ data: { actorId: claims.sub, action: "admin.logout", entity: "AdminUser", entityId: claims.sub } })
      .catch(() => undefined);
  }

  const wantsHtml = (req.headers.get("accept") ?? "").includes("text/html");
  const res = wantsHtml
    ? NextResponse.redirect(new URL("/admin/login", req.headers.get("origin") ?? req.url), 303)
    : NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE, "", sessionCookieOptions(0));
  return res;
}
