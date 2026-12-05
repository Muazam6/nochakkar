import { NextResponse } from "next/server";
import { apiError, isSameOrigin, parseJsonBody } from "@/lib/api";
import { clientIpHash } from "@/lib/ip-hash";
import { prisma } from "@/lib/prisma";
import { rateLimit } from "@/lib/rate-limit";
import { reportSchema } from "@/lib/validators";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Citizen correction: goes to the admin Community Reports Queue as PENDING. */
export async function POST(req: Request) {
  if (!isSameOrigin(req)) return apiError(403, "bad_origin");

  const body = await parseJsonBody(req, reportSchema, 4096);
  if ("error" in body) return body.error;
  const { guideId, type, message, reportedFee, visitedOn, contact, locale, website } = body.data;

  if (website) return NextResponse.json({ ok: true }); // honeypot

  try {
    const ipHash = clientIpHash(req.headers);
    const limit = await rateLimit("report", ipHash);
    if (!limit.ok) return apiError(429, "rate_limited", { "Retry-After": String(limit.retryAfterSec) });

    const guide = await prisma.guide.findUnique({ where: { id: guideId }, select: { status: true } });
    if (!guide || guide.status !== "PUBLISHED") return apiError(404, "bad_request");

    await prisma.communityReport.create({
      data: {
        guideId,
        type,
        message,
        reportedFee: reportedFee ?? null,
        visitedOn: visitedOn ? new Date(`${visitedOn}T00:00:00+05:00`) : null,
        contact: contact || null,
        locale,
        ipHash,
      },
    });

    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (err) {
    console.error("[report]", err instanceof Error ? err.message : err);
    return apiError(500, "server_error");
  }
}
