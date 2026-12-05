import { NextResponse } from "next/server";
import { apiError, isSameOrigin, parseJsonBody } from "@/lib/api";
import { clientIpHash } from "@/lib/ip-hash";
import { prisma } from "@/lib/prisma";
import { rateLimit } from "@/lib/rate-limit";
import { normalizeQuery } from "@/lib/search-text";
import { missingSearchSchema } from "@/lib/validators";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Logs a search that returned no guides, aggregated per (query, city) with a
 * counter. The admin Demand Tracker ranks these to decide what to write next.
 */
export async function POST(req: Request) {
  if (!isSameOrigin(req)) return apiError(403, "bad_origin");

  const body = await parseJsonBody(req, missingSearchSchema, 1024);
  if ("error" in body) return body.error;
  const { q, city, locale } = body.data;

  const normalized = normalizeQuery(q);
  const tokens = normalized.split(" ").filter((t) => t.length > 1);
  if (normalized.length < 3 || tokens.length === 0) {
    return NextResponse.json({ ok: true, logged: false });
  }

  try {
    const limit = await rateLimit("missingSearch", clientIpHash(req.headers));
    if (!limit.ok) {
      return apiError(429, "rate_limited", { "Retry-After": String(limit.retryAfterSec) });
    }

    // Don't trust the client's "zero results": if a published guide matches
    // every token for this city, it isn't missing (stale index, typo race…).
    const existing = await prisma.guide.findFirst({
      where: {
        status: "PUBLISHED",
        AND: tokens.map((t) => ({ searchText: { contains: t } })),
        ...(city === "all" ? {} : { OR: [{ cityId: null }, { city: { slug: city } }] }),
      },
      select: { id: true },
    });
    if (existing) return NextResponse.json({ ok: true, logged: false });

    await prisma.missingSearch.upsert({
      where: { normalizedQuery_cityKey: { normalizedQuery: normalized, cityKey: city } },
      create: { normalizedQuery: normalized, cityKey: city, sampleQuery: q, locale },
      update: { count: { increment: 1 }, lastSeenAt: new Date(), sampleQuery: q, locale },
    });

    return NextResponse.json({ ok: true, logged: true });
  } catch (err) {
    console.error("[missing-search]", err instanceof Error ? err.message : err);
    return apiError(500, "server_error");
  }
}
