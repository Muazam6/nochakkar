import type { MetadataRoute } from "next";
import { prisma } from "@/lib/prisma";
import { SITE_URL } from "@/lib/site";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const home: MetadataRoute.Sitemap[number] = {
    url: SITE_URL,
    changeFrequency: "daily",
    priority: 1,
  };

  try {
    const guides = await prisma.guide.findMany({
      where: { status: "PUBLISHED" },
      select: { scopeKey: true, slug: true, updatedAt: true, lastVerifiedAt: true },
    });
    return [
      home,
      ...guides.map((g) => ({
        url: `${SITE_URL}/guide/${g.scopeKey}/${g.slug}`,
        lastModified: g.lastVerifiedAt && g.lastVerifiedAt > g.updatedAt ? g.lastVerifiedAt : g.updatedAt,
        changeFrequency: "weekly" as const,
        priority: 0.8,
      })),
    ];
  } catch (err) {
    console.error("[sitemap]", err instanceof Error ? err.message : err);
    return [home];
  }
}
