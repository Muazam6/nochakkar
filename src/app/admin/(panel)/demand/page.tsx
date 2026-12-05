import Link from "next/link";
import { dismissMissingSearch, setRequestStatus } from "@/app/admin/actions";
import { prisma } from "@/lib/prisma";
import { cityBySlug } from "@/lib/reference";

export const metadata = { title: "Demand tracker" };

const cityLabel = (key: string) => (key === "all" ? "All Pakistan" : (cityBySlug(key)?.en ?? key));

export default async function DemandPage() {
  const [missing, requests, requestsByCity] = await Promise.all([
    prisma.missingSearch.findMany({
      where: { isDismissed: false, resolvedGuideId: null },
      orderBy: [{ count: "desc" }, { lastSeenAt: "desc" }],
      take: 100,
    }),
    prisma.guideRequest.findMany({
      where: { status: { in: ["OPEN", "PLANNED"] } },
      include: { city: { select: { slug: true, nameEn: true } } },
      orderBy: { createdAt: "desc" },
      take: 100,
    }),
    prisma.guideRequest.groupBy({
      by: ["cityId"],
      where: { status: { in: ["OPEN", "PLANNED"] } },
      _count: true,
      orderBy: { _count: { cityId: "desc" } },
      take: 10,
    }),
  ]);

  const cityIds = requestsByCity.map((r) => r.cityId).filter((x): x is string => !!x);
  const cityNames = new Map(
    (await prisma.city.findMany({ where: { id: { in: cityIds } }, select: { id: true, nameEn: true } })).map((c) => [c.id, c.nameEn]),
  );

  // Group identical requests (same city + office + process, case-insensitive) so repeats rank higher.
  const grouped = new Map<string, { sample: (typeof requests)[number]; count: number; ids: string[] }>();
  for (const r of requests) {
    const key = [r.city?.slug ?? r.cityName ?? "", r.officeName, r.processName].map((x) => x.toLowerCase().trim()).join("|");
    const g = grouped.get(key);
    if (g) {
      g.count++;
      g.ids.push(r.id);
    } else grouped.set(key, { sample: r, count: 1, ids: [r.id] });
  }
  const rankedRequests = [...grouped.values()].sort((a, b) => b.count - a.count);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-ink">Top requested guides</h1>
        <p className="text-sm text-muted">What citizens searched for and couldn&apos;t find, and what they explicitly asked for. Write the top rows first.</p>
      </div>

      {requestsByCity.length > 0 && (
        <section>
          <h2 className="mb-2 font-bold text-ink">Open requests by city</h2>
          <ul className="flex flex-wrap gap-2">
            {requestsByCity.map((r) => (
              <li key={r.cityId ?? "other"} className="badge text-sm">
                {r.cityId ? (cityNames.get(r.cityId) ?? "Unknown") : "Other city"}{" "}
                <span className="num font-bold text-ink">{r._count}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section>
        <h2 className="mb-2 font-bold text-ink">Zero-result searches</h2>
        {missing.length === 0 ? (
          <p className="card p-6 text-muted">No unmet searches recorded yet.</p>
        ) : (
          <div className="card overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm">
              <thead className="border-b border-line bg-canvas text-start text-xs uppercase tracking-wide text-muted">
                <tr>
                  <th className="px-3 py-2 text-start">Searches</th>
                  <th className="px-3 py-2 text-start">Query</th>
                  <th className="px-3 py-2 text-start">City</th>
                  <th className="px-3 py-2 text-start">Last seen</th>
                  <th className="px-3 py-2 text-end">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {missing.map((m) => (
                  <tr key={m.id}>
                    <td className="num px-3 py-2 text-lg font-bold text-ink">{m.count}</td>
                    <td className="px-3 py-2">
                      <span className="font-medium text-ink" dir="auto">
                        {m.sampleQuery}
                      </span>
                      {m.locale === "ur" && <span className="badge ms-2">Urdu</span>}
                    </td>
                    <td className="px-3 py-2 text-muted">{cityLabel(m.cityKey)}</td>
                    <td className="whitespace-nowrap px-3 py-2 text-muted">{m.lastSeenAt.toISOString().slice(0, 10)}</td>
                    <td className="px-3 py-2">
                      <div className="flex justify-end gap-2">
                        <Link
                          href={`/admin/guides/new?title=${encodeURIComponent(m.sampleQuery)}${m.cityKey !== "all" ? `&city=${m.cityKey}` : ""}`}
                          className="btn btn-primary text-sm"
                        >
                          Write guide
                        </Link>
                        <form action={dismissMissingSearch}>
                          <input type="hidden" name="id" value={m.id} />
                          <button type="submit" className="btn btn-secondary text-sm">
                            Dismiss
                          </button>
                        </form>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section>
        <h2 className="mb-2 font-bold text-ink">“Request a guide” submissions</h2>
        {rankedRequests.length === 0 ? (
          <p className="card p-6 text-muted">No open requests.</p>
        ) : (
          <ul className="space-y-2">
            {rankedRequests.map(({ sample: r, count, ids }) => (
              <li key={r.id} className="card flex flex-col gap-3 p-4 md:flex-row md:items-center md:justify-between">
                <div className="min-w-0">
                  <p className="font-semibold text-ink" dir="auto">
                    {count > 1 && <span className="num me-2 rounded bg-ink px-1.5 text-xs text-white">×{count}</span>}
                    {r.processName}
                  </p>
                  <p className="text-sm text-muted" dir="auto">
                    {r.officeName} · {r.city?.nameEn ?? r.cityName ?? "Unknown city"} · {r.createdAt.toISOString().slice(0, 10)}
                    {r.status === "PLANNED" && <span className="badge ms-2 border-civic/30 bg-civic-tint text-civic-dark">planned</span>}
                  </p>
                  {r.details && (
                    <p className="mt-1 text-sm text-ink" dir="auto">
                      {r.details}
                    </p>
                  )}
                </div>
                <div className="flex flex-wrap gap-2">
                  <Link
                    href={`/admin/guides/new?title=${encodeURIComponent(r.processName)}${r.city ? `&city=${r.city.slug}` : ""}`}
                    className="btn btn-primary text-sm"
                  >
                    Write guide
                  </Link>
                  {(["PLANNED", "PUBLISHED", "DISMISSED"] as const)
                    .filter((st) => st !== r.status)
                    .map((st) => (
                      <form key={st} action={setRequestStatus}>
                        {ids.map((rid) => (
                          <input key={rid} type="hidden" name="id" value={rid} />
                        ))}
                        <input type="hidden" name="status" value={st} />
                        <button type="submit" className="btn btn-secondary text-sm">
                          {st === "PLANNED" ? "Mark planned" : st === "PUBLISHED" ? "Mark done" : "Dismiss"}
                        </button>
                      </form>
                    ))}
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
