import Link from "next/link";
import type { ReportStatus } from "@prisma/client";
import { reviewReport } from "@/app/admin/actions";
import { prisma } from "@/lib/prisma";
import { formatPKR } from "@/lib/reference";

export const metadata = { title: "Community reports" };

const TABS: ReportStatus[] = ["PENDING", "APPROVED", "DISMISSED"];
const TYPE_LABEL: Record<string, string> = {
  FEE_CHANGE: "Fee changed",
  STEP_CHANGE: "Step / counter changed",
  DOCUMENT_CHANGE: "Documents changed",
  OFFICE_INFO: "Office info",
  AGENT_OVERCHARGE: "Overcharging",
  OTHER: "Other",
};

export default async function ReportsPage({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const { status: s } = await searchParams;
  const status = TABS.includes(s as ReportStatus) ? (s as ReportStatus) : "PENDING";

  const [reports, counts] = await Promise.all([
    prisma.communityReport.findMany({
      where: { status },
      include: {
        guide: { select: { id: true, titleEn: true, scopeKey: true, slug: true, officialFeeHeadline: true } },
        reviewer: { select: { email: true } },
      },
      orderBy: { createdAt: status === "PENDING" ? "asc" : "desc" },
      take: 100,
    }),
    prisma.communityReport.groupBy({ by: ["status"], _count: true }),
  ]);
  const countOf = (st: ReportStatus) => counts.find((c) => c.status === st)?._count ?? 0;

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-ink">Community reports</h1>
        <p className="text-sm text-muted">
          Corrections from citizens who just visited an office. Approving records your decision. Edit the guide to apply the change,
          then use “Mark verified today”.
        </p>
      </div>

      <nav className="flex gap-1 border-b border-line" aria-label="Report status">
        {TABS.map((t) => (
          <Link
            key={t}
            href={`/admin/reports?status=${t}`}
            aria-current={t === status ? "page" : undefined}
            className={`inline-flex min-h-11 items-center gap-1.5 border-b-2 px-3 text-sm font-semibold ${
              t === status ? "border-ink text-ink" : "border-transparent text-muted hover:text-ink"
            }`}
          >
            {t.toLowerCase()} <span className="num text-xs text-muted">({countOf(t)})</span>
          </Link>
        ))}
      </nav>

      {reports.length === 0 ? (
        <p className="card p-6 text-muted">{status === "PENDING" ? "Queue is clear." : "Nothing here yet."}</p>
      ) : (
        <ul className="space-y-3">
          {reports.map((r) => {
            const feeDiff = r.reportedFee != null ? r.reportedFee - r.guide.officialFeeHeadline : null;
            return (
              <li key={r.id} className="card p-4">
                <div className="flex flex-wrap items-center gap-2 text-sm">
                  <span className={`badge ${r.type === "AGENT_OVERCHARGE" ? "border-danger/30 bg-danger-tint text-danger" : "border-amber/30 bg-amber-tint text-amber"}`}>
                    {TYPE_LABEL[r.type]}
                  </span>
                  <Link href={`/admin/guides/${r.guide.id}`} className="font-semibold text-ink hover:underline">
                    {r.guide.titleEn}
                  </Link>
                  <span className="text-muted">· {r.createdAt.toISOString().slice(0, 16).replace("T", " ")} UTC</span>
                  {r.locale === "ur" && <span className="badge">Urdu</span>}
                </div>

                <p className="mt-2 whitespace-pre-wrap text-ink" dir="auto">
                  {r.message}
                </p>

                <dl className="mt-2 grid gap-x-6 gap-y-1 text-sm text-muted sm:grid-cols-3">
                  {r.reportedFee != null && (
                    <div>
                      <dt className="inline">Reported fee: </dt>
                      <dd className="num inline font-semibold text-ink">
                        {formatPKR(r.reportedFee)}{" "}
                        {feeDiff !== 0 && feeDiff != null && (
                          <span className={feeDiff > 0 ? "text-danger" : "text-civic"}>
                            ({feeDiff > 0 ? "+" : ""}
                            {new Intl.NumberFormat("en-PK").format(feeDiff)} vs listed {formatPKR(r.guide.officialFeeHeadline)})
                          </span>
                        )}
                      </dd>
                    </div>
                  )}
                  {r.visitedOn && (
                    <div>
                      <dt className="inline">Visited: </dt>
                      <dd className="inline text-ink">{r.visitedOn.toISOString().slice(0, 10)}</dd>
                    </div>
                  )}
                  {r.contact && (
                    <div>
                      <dt className="inline">Contact: </dt>
                      <dd className="inline break-all text-ink">{r.contact}</dd>
                    </div>
                  )}
                </dl>

                {r.status === "PENDING" ? (
                  <form action={reviewReport} className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-start">
                    <input type="hidden" name="id" value={r.id} />
                    <input name="adminNote" placeholder="Note (optional)" maxLength={1000} className="field sm:flex-1" />
                    <div className="flex gap-2">
                      <button type="submit" name="decision" value="APPROVED" className="btn btn-primary">
                        Approve
                      </button>
                      <button type="submit" name="decision" value="DISMISSED" className="btn btn-secondary">
                        Dismiss
                      </button>
                    </div>
                  </form>
                ) : (
                  <p className="mt-3 text-sm text-muted">
                    {r.status.toLowerCase()} {r.reviewedAt ? `on ${r.reviewedAt.toISOString().slice(0, 10)}` : ""}{" "}
                    {r.reviewer ? `by ${r.reviewer.email}` : ""}
                    {r.adminNote ? `: “${r.adminNote}”` : ""}
                  </p>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
