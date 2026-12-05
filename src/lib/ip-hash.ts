import "server-only";
import { createHmac } from "node:crypto";

/**
 * Real client IP behind Cloudflare → aaPanel Nginx → Node.
 *
 * 1. cf-connecting-ip: set by Cloudflare to the visitor's IP.
 * 2. x-forwarded-for (first entry): set by Nginx when Cloudflare isn't in front.
 * 3. x-real-ip.
 *
 * These headers are only trustworthy because Node listens on 127.0.0.1 and
 * is reachable solely through Nginx (see deploy/README-deploy.md). Restrict
 * Nginx to Cloudflare's IP ranges so cf-connecting-ip can't be spoofed.
 */
export function getClientIp(headers: Headers): string {
  const cf = headers.get("cf-connecting-ip")?.trim();
  if (cf && cf.length <= 45) return cf;
  const xff = headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  if (xff && xff.length <= 45) return xff;
  return headers.get("x-real-ip")?.trim().slice(0, 45) || "0.0.0.0";
}

let warned = false;

/** HMAC-SHA256 of the IP. Raw IPs are never stored or logged. */
export function hashIp(ip: string): string {
  let secret = process.env.IP_HASH_SECRET;
  if (!secret) {
    if (process.env.NODE_ENV === "production") {
      throw new Error("IP_HASH_SECRET is not set");
    }
    if (!warned) {
      console.warn("[ip-hash] IP_HASH_SECRET not set; using an insecure development secret");
      warned = true;
    }
    secret = "dev-only-insecure-secret";
  }
  return createHmac("sha256", secret).update(ip).digest("hex").slice(0, 32);
}

export function clientIpHash(headers: Headers): string {
  return hashIp(getClientIp(headers));
}
