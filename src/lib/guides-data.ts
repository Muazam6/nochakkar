import "server-only";
import { unstable_cache } from "next/cache";
import { prisma } from "@/lib/prisma";
import type { IndexEntry } from "@/lib/search-types";

const SCOPE_CODE = { NATIONAL: "N", PROVINCIAL: "P", CITY: "C" } as const;

async function loadIndexEntries(): Promise<IndexEntry[]> {
  const rows = await prisma.guide.findMany({
    where: { status: "PUBLISHED" },
    select: {
      slug: true,
      scopeKey: true,
      scope: true,
      province: true,
      titleEn: true,
      titleUr: true,
      officialFeeHeadline: true,
      searchText: true,
      city: { select: { slug: true } },
      category: { select: { slug: true } },
    },
    orderBy: [{ viewCount: "desc" }, { updatedAt: "desc" }],
  });

  return rows.map((g) => ({
    u: `/guide/${g.scopeKey}/${g.slug}`,
    en: g.titleEn,
    ur: g.titleUr,
    sc: SCOPE_CODE[g.scope],
    c: g.city?.slug ?? null,
    p: g.province ?? null,
    k: g.category.slug,
    f: g.officialFeeHeadline,
    s: g.searchText,
  }));
}

/**
 * Published guides in compact form. Cached and tagged "guides" so the admin
 * panel can refresh it instantly with revalidateTag("guides") on publish.
 *
 * If the database is unreachable (e.g. a build without DB access) this
 * returns an empty list rather than failing the page; ISR fills it in on
 * the next revalidation.
 */
export const getIndexEntries = unstable_cache(
  async (): Promise<IndexEntry[]> => {
    try {
      return await loadIndexEntries();
    } catch (err) {
      console.error("[guides-data] failed to load guides:", err instanceof Error ? err.message : err);
      return [];
    }
  },
  ["guide-index-v1"],
  { revalidate: 300, tags: ["guides"] },
);
