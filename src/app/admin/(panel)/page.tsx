import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { cityBySlug } from "@/lib/reference";

export const metadata = { title: "Dashboard" };

const STALE_DAYS = 90;

export default async function AdminDashboard() {
  const staleBefore = new Date(Date.now() - STALE_DAYS * 86_400_000);

  const [published, drafts, pendingReports, openRequests, topMissing, stale] = await Promise.all([
    prisma.guide.count({ where: { status: "PUBLISHED" } }),
    prisma.guide.count({ where: { status: "DRAFT" } }),
    prisma.communityReport.count({ where: { status: "PENDING" } }),
    prisma.guideRequest.count({ where: { status: "OPEN" } }),
    prisma.missingSearch.findMany({ where: { isDismissed: false }, orderBy: { count: "desc" }, take: 5 }),
    prisma.guide.findMany({
      where: { status: "PUBLISHED", OR: [{ lastVerifiedAt: null }, { lastVerifiedAt: { lt: staleBefore } }] },
      select: { id: true, titleEn: true, scopeKey: true, lastVerifiedAt: true },
      orderBy: { lastVerifiedAt: "asc" },
      take: 8,
    }),
  ]);

  const stats = [
    { label: "Published guides", value: published, href: "/admin/guides" },
    { label: "Drafts", value: drafts, href: "/admin/guides?status=DRAFT" },
    { label: "Pending reports", value: pendingReports, href: "/admin/reports", warn: pendingReports > 0 },
    { label: "Open guide requests", value: openRequests, href: "/admin/demand" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold text-ink">Dashboard</h1>
        <Link href="/admin/guides/new" className="btn btn-primary">
          New guide
        </Link>
      </div>

      <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {stats.map((s) => (
          <li key={s.label}>
            <Link href={s.href} className={`card block p-4 hover:border-line-strong ${s.warn ? "border-amber/50" : ""}`}>
              <span className="num block text-3xl font-bold text-ink">{s.value}</span>
              <span className="text-sm text-muted">{s.label}</span>
            </Link>
          </li>
        ))}
      </ul>

      <div className="grid gap-4 md:grid-cols-2">
        <section className="card p-4">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-bold text-ink">Top missing searches</h2>
            <Link href="/admin/demand" className="text-sm font-semibold text-civic">
              All demand →
            </Link>
          </div>
          {topMissing.length === 0 ? (
            <p className="text-sm text-muted">No zero-result searches yet.</p>
          ) : (
            <ol className="divide-y divide-line text-sm">
              {topMissing.map((m) => (
                <li key={m.id} className="flex items-center justify-between gap-3 py-2">
                  <span>
                    <span className="font-medium text-ink">{m.sampleQuery}</span>{" "}
                    <span className="text-muted">· {m.cityKey === "all" ? "All Pakistan" : (cityBySlug(m.cityKey)?.en ?? m.cityKey)}</span>
                  </span>
                  <span className="num font-bold text-ink">{m.count}</span>
                </li>
              ))}
            </ol>
          )}
        </section>

        <section className="card p-4">
          <h2 className="mb-1 font-bold text-ink">Needs re-verification</h2>
          <p className="mb-3 text-sm text-muted">Published guides not verified in the last {STALE_DAYS} days.</p>
          {stale.length === 0 ? (
            <p className="text-sm text-muted">Everything is fresh.</p>
          ) : (
            <ul className="divide-y divide-line text-sm">
              {stale.map((g) => (
                <li key={g.id} className="flex items-center justify-between gap-3 py-2">
                  <Link href={`/admin/guides/${g.id}`} className="font-medium text-ink underline-offset-4 hover:underline">
                    {g.titleEn}
                  </Link>
                  <span className="whitespace-nowrap text-xs text-amber">
                    {g.lastVerifiedAt ? g.lastVerifiedAt.toISOString().slice(0, 10) : "never"}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
