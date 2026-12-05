import "server-only";
import type { AdminUser } from "@prisma/client";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import { prisma } from "@/lib/prisma";
import { SESSION_COOKIE, verifySession } from "@/lib/session";

/**
 * The signed-in admin for this request, or null. Checks the JWT signature
 * and expiry, then that the account still exists, is active, and that the
 * token's sessionVersion is current (so sign-out-everywhere works).
 */
export const getCurrentAdmin = cache(async (): Promise<AdminUser | null> => {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  const claims = await verifySession(token);
  if (!claims) return null;
  const admin = await prisma.adminUser.findUnique({ where: { id: claims.sub } });
  if (!admin || !admin.isActive || admin.sessionVersion !== claims.v) return null;
  return admin;
});

/** For pages and server actions: redirects to the login page when not signed in. */
export async function requireAdmin(role: "ADMIN" | "EDITOR" = "EDITOR"): Promise<AdminUser> {
  const admin = await getCurrentAdmin();
  if (!admin) redirect("/admin/login");
  if (role === "ADMIN" && admin.role !== "ADMIN") redirect("/admin?error=forbidden");
  return admin;
}
