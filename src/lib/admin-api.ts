import "server-only";
import type { AdminUser } from "@prisma/client";
import { NextResponse } from "next/server";
import { apiError, isSameOrigin } from "@/lib/api";
import { getCurrentAdmin } from "@/lib/auth";
import { clientIpHash } from "@/lib/ip-hash";
import { rateLimit } from "@/lib/rate-limit";

/**
 * Guard for every /api/admin/* route (besides login/logout): verifies the
 * signed session cookie and the account in the database, checks Origin on
 * mutating requests, and applies a generous per-IP rate limit.
 */
export async function guardAdminApi(req: Request): Promise<{ admin: AdminUser } | { error: NextResponse }> {
  if (req.method !== "GET" && !isSameOrigin(req)) return { error: apiError(403, "bad_origin") };
  const admin = await getCurrentAdmin();
  if (!admin) return { error: NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401 }) };
  const limit = await rateLimit("adminApi", clientIpHash(req.headers));
  if (!limit.ok) return { error: apiError(429, "rate_limited", { "Retry-After": String(limit.retryAfterSec) }) };
  return { admin };
}
