import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { Logo } from "@/components/Icon";
import { AdminNav } from "@/components/admin/AdminNav";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: { default: "Admin", template: "%s · Admin" },
  robots: { index: false, follow: false },
};
export const dynamic = "force-dynamic";

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const admin = await requireAdmin();
  const pendingReports = await prisma.communityReport.count({ where: { status: "PENDING" } });

  return (
    // The admin is English-only; force LTR even if the visitor chose Urdu on the public site.
    <div className="min-h-dvh bg-canvas" lang="en" dir="ltr">
      <header className="sticky top-0 z-40 border-b border-line bg-surface">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4">
          <Link href="/admin" className="flex items-center gap-2 font-bold text-ink">
            <Logo size={24} />
            <span className="hidden sm:inline">Admin</span>
          </Link>
          <div className="flex items-center gap-3 text-sm">
            <span className="hidden text-muted md:inline">
              {admin.email} · {admin.role.toLowerCase()}
            </span>
            <Link href="/" className="font-medium text-muted hover:text-ink">
              View site
            </Link>
            <form method="post" action="/api/admin/logout">
              <button type="submit" className="tap font-medium text-muted hover:text-ink">
                Sign out
              </button>
            </form>
          </div>
        </div>
        <AdminNav pendingReports={pendingReports} />
      </header>
      <main id="main" className="mx-auto max-w-6xl px-4 py-6">{children}</main>
    </div>
  );
}
