import "server-only";
import { NextResponse } from "next/server";
import type { z } from "zod";

export type ApiErrorCode = "bad_origin" | "bad_request" | "too_large" | "rate_limited" | "server_error";

export function apiError(status: number, code: ApiErrorCode, extraHeaders?: Record<string, string>) {
  return NextResponse.json({ ok: false, error: code }, { status, headers: extraHeaders });
}

/** Origins allowed to POST to our API: the site itself (apex + www) and the request's own host. */
function allowedOrigins(req: Request): Set<string> {
  const set = new Set<string>();
  const site = process.env.NEXT_PUBLIC_SITE_URL;
  if (site) {
    try {
      const u = new URL(site);
      set.add(u.host);
      set.add(u.host.startsWith("www.") ? u.host.slice(4) : `www.${u.host}`);
    } catch {
      /* ignore malformed env */
    }
  }
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  if (host) set.add(host);
  return set;
}

/**
 * CSRF protection for JSON endpoints: browsers always send Origin on
 * cross-site POSTs, so it must match our own site. Works behind Nginx even
 * if the proxied Host header is 127.0.0.1:PORT.
 */
export function isSameOrigin(req: Request): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return false;
  try {
    return allowedOrigins(req).has(new URL(origin).host);
  } catch {
    return false;
  }
}

/**
 * Reads a JSON body with a hard size cap and validates it with Zod.
 * Returns either parsed data or a ready-made error response.
 */
export async function parseJsonBody<S extends z.ZodType>(
  req: Request,
  schema: S,
  maxBytes = 4096,
): Promise<{ data: z.infer<S> } | { error: NextResponse }> {
  if (!req.headers.get("content-type")?.toLowerCase().startsWith("application/json")) {
    return { error: apiError(415, "bad_request") };
  }
  const declared = Number(req.headers.get("content-length") ?? "0");
  if (declared > maxBytes) return { error: apiError(413, "too_large") };

  let raw: string;
  try {
    raw = await req.text();
  } catch {
    return { error: apiError(400, "bad_request") };
  }
  if (new TextEncoder().encode(raw).length > maxBytes) return { error: apiError(413, "too_large") };

  let json: unknown;
  try {
    json = JSON.parse(raw);
  } catch {
    return { error: apiError(400, "bad_request") };
  }

  const parsed = schema.safeParse(json);
  if (!parsed.success) return { error: apiError(422, "bad_request") };
  return { data: parsed.data };
}
