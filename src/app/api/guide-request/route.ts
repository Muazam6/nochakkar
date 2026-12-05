import { NextResponse } from "next/server";
import { apiError, isSameOrigin, parseJsonBody } from "@/lib/api";
import { clientIpHash } from "@/lib/ip-hash";
import { prisma } from "@/lib/prisma";
import { rateLimit } from "@/lib/rate-limit";
import { guideRequestSchema } from "@/lib/validators";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** "Request a Guide" widget submissions. */
export async function POST(req: Request) {
  if (!isSameOrigin(req)) return apiError(403, "bad_origin");

  const body = await parseJsonBody(req, guideRequestSchema, 4096);
  if ("error" in body) return body.error;
  const { citySlug, cityName, officeName, processName, details, locale, website } = body.data;

  // Honeypot filled: pretend success so bots learn nothing.
  if (website) return NextResponse.json({ ok: true });

  try {
    const ipHash = clientIpHash(req.headers);
    const limit = await rateLimit("guideRequest", ipHash);
    if (!limit.ok) {
      return apiError(429, "rate_limited", { "Retry-After": String(limit.retryAfterSec) });
    }

    const city = citySlug ? await prisma.city.findUnique({ where: { slug: citySlug }, select: { id: true } }) : null;

    await prisma.guideRequest.create({
      data: {
        cityId: city?.id ?? null,
        cityName: city ? null : (cityName ?? null),
        officeName,
        processName,
        details: details || null,
        locale,
        ipHash,
      },
    });

    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (err) {
    console.error("[guide-request]", err instanceof Error ? err.message : err);
    return apiError(500, "server_error");
  }
}
