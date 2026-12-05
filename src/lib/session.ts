/**
 * Admin session tokens: HS256 JWTs signed with AUTH_SECRET (via `jose`).
 * Edge-safe (no Node APIs) because middleware.ts verifies them too.
 *
 * The token only proves "this admin signed in". Every server-side admin
 * check (requireAdmin) also re-reads the AdminUser row, so deactivating an
 * account or bumping its sessionVersion revokes existing sessions at once.
 */
import { SignJWT, jwtVerify } from "jose";

export const SESSION_COOKIE = "nc_admin";
export const SESSION_MAX_AGE_SEC = 8 * 60 * 60; // one working day

const ISSUER = "nochakkar";
const AUDIENCE = "nochakkar-admin";

function secretKey(): Uint8Array {
  const secret = process.env.AUTH_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error("AUTH_SECRET is missing or shorter than 32 characters");
  }
  return new TextEncoder().encode(secret);
}

export interface SessionClaims {
  /** AdminUser.id */
  sub: string;
  /** AdminUser.sessionVersion at sign-in */
  v: number;
}

export async function signSession(claims: SessionClaims): Promise<string> {
  return new SignJWT({ v: claims.v })
    .setProtectedHeader({ alg: "HS256", typ: "JWT" })
    .setSubject(claims.sub)
    .setIssuer(ISSUER)
    .setAudience(AUDIENCE)
    .setIssuedAt()
    .setExpirationTime(`${SESSION_MAX_AGE_SEC}s`)
    .sign(secretKey());
}

export async function verifySession(token: string | undefined | null): Promise<SessionClaims | null> {
  if (!token || token.length > 2048) return null;
  try {
    const { payload } = await jwtVerify(token, secretKey(), {
      issuer: ISSUER,
      audience: AUDIENCE,
      algorithms: ["HS256"],
    });
    if (typeof payload.sub !== "string" || typeof payload.v !== "number") return null;
    return { sub: payload.sub, v: payload.v };
  } catch {
    return null;
  }
}

/**
 * HttpOnly + SameSite=Strict always. Secure in production; set
 * COOKIE_SECURE=false only to test over plain http://127.0.0.1.
 */
export function sessionCookieOptions(maxAge = SESSION_MAX_AGE_SEC) {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production" && process.env.COOKIE_SECURE !== "false",
    sameSite: "strict" as const,
    path: "/",
    maxAge,
  };
}
