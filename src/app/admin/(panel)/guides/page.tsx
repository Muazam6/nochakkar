import Link from "next/link";
import type { GuideStatus } from "@prisma/client";
import { markVerifiedToday, setGuideStatus } from "@/app/admin/actions";
import { prisma } from "@/lib/prisma";
import { formatPKR } from "@/lib/reference";

export const metadata = { title: "Guides" };

const STATUSES: GuideStatus[] = ["PUBLISHED", "DRAFT", "ARCHIVED"];
const STALE_DAYS = 90;

export default async function GuidesPage({ searchParams }: { searchParams: Promise<{ status?: string; q?: string }> }) {
  const { status: statusParam, q } = await searchParams;
  const status = STATUSES.includes(statusParam as GuideStatus) ? (statusParam as GuideStatus) : undefined;
  const query = q?.trim().slice(0, 80);

  const guides = await prisma.guide.findMany({
    where: {
      ...(status ? { status } : {}),
      // MariaDB's utf8mb4_unicode_ci collation already matches case-insensitively.
      ...(query ? { OR: [{ titleEn: { contains: query } }, { slug: { contains: query.toLowerCase() } }] } : {}),
    },
    select: {
      id: true,
      slug: true,
      scopeKey: true,
      titleEn: true,
      status: true,
      officialFeeHeadline: true,
      lastVerifiedAt: true,
      verifiedCount: true,
      _count: { select: { reports: { where: { status: "PENDING" } } } },
    },
    orderBy: [{ status: "asc" }, { updatedAt: "desc" }],
    take: 200,
  });

  const staleBefore = Date.now() - STALE_DAYS * 86_400_000;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold text-ink">Guide Manager</h1>
        <Link href="/admin/guides/new" className="btn btn-primary">
          New guide
        </Link>
      </div>

      <form className="flex flex-wrap gap-2" role="search">
        <input name="q" defaultValue={query} placeholder="Search title or slug" className="field max-w-xs" />
        <select name="status" defaultValue={status ?? ""} className="field w-auto">
          <option value="">All statuses</option>
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {s.toLowerCase()}
            </option>
          ))}
        </select>
        <button type="submit" className="btn btn-secondary">
          Filter
        </button>
      </form>

      {guides.length === 0 ? (
        <p className="card p-6 text-muted">No guides match.</p>
      ) : (
        <ul className="space-y-2">
          {guides.map((g) => {
            const stale = !g.lastVerifiedAt || g.lastVerifiedAt.getTime() < staleBefore;
            const url = `/guide/${g.scopeKey}/${g.slug}`;
            return (
              <li key={g.id} className="card flex flex-col gap-3 p-4 md:flex-row md:items-center md:justify-between">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`badge ${
                        g.status === "PUBLISHED"
                          ? "border-civic/30 bg-civic-tint text-civic-dark"
                          : g.status === "DRAFT"
                            ? "border-amber/30 bg-amber-tint text-amber"
                            : ""
                      }`}
                    >
                      {g.status.toLowerCase()}
                    </span>
                    {g._count.reports > 0 && (
                      <Link href="/admin/reports" className="badge border-amber/40 bg-amber-tint text-amber">
                        {g._count.reports} pending report{g._count.reports > 1 ? "s" : ""}
                      </Link>
                    )}
                  </div>
                  <Link href={`/admin/guides/${g.id}`} className="mt-1 block font-semibold text-ink hover:underline">
                    {g.titleEn}
                  </Link>
                  <p className="text-sm text-muted">
                    <span className="font-mono text-xs">{url}</span> · <span className="num">{formatPKR(g.officialFeeHeadline)}</span> ·{" "}
                    <span className={stale ? "font-semibold text-amber" : ""}>
                      verified {g.lastVerifiedAt ? g.lastVerifiedAt.toISOString().slice(0, 10) : "never"}
                    </span>{" "}
                    · {g.verifiedCount} citizen votes
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <form action={markVerifiedToday}>
                    <input type="hidden" name="id" value={g.id} />
                    <button type="submit" className="btn btn-secondary text-sm">
                      Mark verified today
                    </button>
                  </form>
                  {g.status !== "PUBLISHED" ? (
                    <form action={setGuideStatus}>
                      <input type="hidden" name="id" value={g.id} />
                      <input type="hidden" name="status" value="PUBLISHED" />
                      <button type="submit" className="btn btn-primary text-sm">
                        Publish
                      </button>
                    </form>
                  ) : (
                    <a href={url} target="_blank" rel="noopener" className="btn btn-secondary text-sm">
                      View
                    </a>
                  )}
                  <Link href={`/admin/guides/${g.id}`} className="btn btn-secondary text-sm">
                    Edit
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
