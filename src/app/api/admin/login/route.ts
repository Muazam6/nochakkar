import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { z } from "zod";
import { apiError, isSameOrigin, parseJsonBody } from "@/lib/api";
import { clientIpHash } from "@/lib/ip-hash";
import { prisma } from "@/lib/prisma";
import { peekRateLimit, rateLimit } from "@/lib/rate-limit";
import { SESSION_COOKIE, sessionCookieOptions, signSession } from "@/lib/session";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email().max(190),
  password: z.string().min(1).max(200),
});

// Comparing against a real hash when the email doesn't exist keeps the
// response time the same, so attackers can't probe which emails are admins.
let dummyHash: string | null = null;
const getDummyHash = () => (dummyHash ??= bcrypt.hashSync(crypto.randomUUID(), 12));

export async function POST(req: Request) {
  if (!isSameOrigin(req)) return apiError(403, "bad_origin");

  const ipHash = clientIpHash(req.headers);

  // Brute-force guard: max 5 failed attempts per 15 minutes per IP.
  const before = await peekRateLimit("adminLoginFail", ipHash);
  if (!before.ok) {
    return NextResponse.json(
      { ok: false, error: "too_many_attempts", retryAfterSec: before.retryAfterSec },
      { status: 429, headers: { "Retry-After": String(before.retryAfterSec) } },
    );
  }

  const body = await parseJsonBody(req, loginSchema, 1024);
  if ("error" in body) return body.error;
  const { email, password } = body.data;

  const admin = await prisma.adminUser.findUnique({ where: { email } });
  const valid = await bcrypt.compare(password, admin?.passwordHash ?? getDummyHash());

  if (!admin || !valid || !admin.isActive) {
    const after = await rateLimit("adminLoginFail", ipHash);
    await prisma.auditLog
      .create({ data: { action: "admin.login_failed", entity: "AdminUser", entityId: admin?.id ?? "unknown", meta: { ipHash } } })
      .catch(() => undefined);
    return NextResponse.json(
      { ok: false, error: "invalid_credentials", attemptsLeft: after.remaining },
      { status: 401 },
    );
  }

  const token = await signSession({ sub: admin.id, v: admin.sessionVersion });
  await prisma.adminUser.update({ where: { id: admin.id }, data: { lastLoginAt: new Date() } });
  await prisma.auditLog
    .create({ data: { actorId: admin.id, action: "admin.login", entity: "AdminUser", entityId: admin.id, meta: { ipHash } } })
    .catch(() => undefined);

  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE, token, sessionCookieOptions());
  return res;
}
