import { Prisma } from "@prisma/client";
import { NextResponse } from "next/server";
import { apiError, isSameOrigin, parseJsonBody } from "@/lib/api";
import { clientIpHash } from "@/lib/ip-hash";
import { prisma } from "@/lib/prisma";
import { rateLimit } from "@/lib/rate-limit";
import { verifySchema } from "@/lib/validators";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * "Verified accurate by X citizens". One vote per visitor (hashed IP) per
 * guide per verification cycle. The vote row and the counter change in one
 * transaction so the denormalised count can't drift.
 */
export async function POST(req: Request) {
  if (!isSameOrigin(req)) return apiError(403, "bad_origin");

  const body = await parseJsonBody(req, verifySchema, 256);
  if ("error" in body) return body.error;
  const { guideId } = body.data;

  try {
    const ipHash = clientIpHash(req.headers);
    const limit = await rateLimit("verifyVote", ipHash);
    if (!limit.ok) return apiError(429, "rate_limited", { "Retry-After": String(limit.retryAfterSec) });

    const guide = await prisma.guide.findUnique({
      where: { id: guideId },
      select: { status: true, verificationCycle: true, verifiedCount: true },
    });
    if (!guide || guide.status !== "PUBLISHED") return apiError(404, "bad_request");

    try {
      const updated = await prisma.$transaction(async (tx) => {
        await tx.verificationVote.create({ data: { guideId, cycle: guide.verificationCycle, ipHash } });
        return tx.guide.update({
          where: { id: guideId },
          data: { verifiedCount: { increment: 1 } },
          select: { verifiedCount: true },
        });
      });
      return NextResponse.json({ ok: true, count: updated.verifiedCount, already: false });
    } catch (err) {
      if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2002") {
        return NextResponse.json({ ok: true, count: guide.verifiedCount, already: true });
      }
      throw err;
    }
  } catch (err) {
    console.error("[verify]", err instanceof Error ? err.message : err);
    return apiError(500, "server_error");
  }
}
