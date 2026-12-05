import "server-only";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";

export interface RateLimitResult {
  ok: boolean;
  remaining: number;
  retryAfterSec: number;
}

/** Limits per bucket. Tuned for real citizens on shared mobile IPs (CGNAT). */
export const LIMITS = {
  missingSearch: { limit: 30, windowMs: 10 * 60_000 },
  guideRequest: { limit: 6, windowMs: 60 * 60_000 },
  verifyVote: { limit: 20, windowMs: 60 * 60_000 },
  report: { limit: 6, windowMs: 60 * 60_000 },
  /** Failed admin sign-ins: 5 per 15 minutes per IP. */
  adminLoginFail: { limit: 5, windowMs: 15 * 60_000 },
  adminApi: { limit: 120, windowMs: 60_000 },
} as const;

export type LimitBucket = keyof typeof LIMITS;

/**
 * Fixed-window counter stored in Postgres (RateLimitHit), so it works across
 * serverless instances without Redis. One upsert per call.
 */
export async function rateLimit(bucket: LimitBucket, ipHash: string): Promise<RateLimitResult> {
  const { limit, windowMs } = LIMITS[bucket];
  const now = Date.now();
  const windowStart = new Date(Math.floor(now / windowMs) * windowMs);
  const key = `${bucket}:${ipHash}`;

  const bump = () =>
    prisma.rateLimitHit.upsert({
      where: { key_windowStart: { key, windowStart } },
      create: { key, windowStart, count: 1 },
      update: { count: { increment: 1 } },
      select: { count: true },
    });

  let count: number;
  try {
    count = (await bump()).count;
  } catch (err) {
    // Two concurrent first-hits can race on create; the retry takes the update path.
    if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2002") {
      count = (await bump()).count;
    } else {
      throw err;
    }
  }

  // Opportunistic cleanup of old windows (~1% of calls), never blocks the request.
  if (Math.random() < 0.01) {
    prisma.rateLimitHit
      .deleteMany({ where: { windowStart: { lt: new Date(now - 24 * 60 * 60_000) } } })
      .catch(() => undefined);
  }

  return {
    ok: count <= limit,
    remaining: Math.max(0, limit - count),
    retryAfterSec: Math.ceil((windowStart.getTime() + windowMs - now) / 1000),
  };
}

/** Current count in this window without incrementing (used to block before checking a password). */
export async function peekRateLimit(bucket: LimitBucket, ipHash: string): Promise<RateLimitResult> {
  const { limit, windowMs } = LIMITS[bucket];
  const now = Date.now();
  const windowStart = new Date(Math.floor(now / windowMs) * windowMs);
  const row = await prisma.rateLimitHit.findUnique({
    where: { key_windowStart: { key: `${bucket}:${ipHash}`, windowStart } },
    select: { count: true },
  });
  const count = row?.count ?? 0;
  return {
    ok: count < limit,
    remaining: Math.max(0, limit - count),
    retryAfterSec: Math.ceil((windowStart.getTime() + windowMs - now) / 1000),
  };
}
