import "server-only";
import { revalidatePath, revalidateTag } from "next/cache";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";

export const officeSelect = {
  id: true,
  slug: true,
  nameEn: true,
  nameUr: true,
  addressEn: true,
  addressUr: true,
  mapsUrl: true,
  timingsEn: true,
  timingsUr: true,
  phone: true,
  website: true,
  updatedAt: true,
  city: { select: { slug: true, nameEn: true } },
  _count: { select: { guides: true } },
} satisfies Prisma.OfficeSelect;

export type OfficeRow = Prisma.OfficeGetPayload<{ select: typeof officeSelect }>;

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/\(.*?\)/g, " ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 90)
    .replace(/-+$/g, "");
}

/** Unique, readable slug like "passport-office-lahore" (with -2, -3… on clashes). */
export async function uniqueOfficeSlug(nameEn: string, citySlug: string | null, excludeId?: string): Promise<string> {
  const name = slugify(nameEn);
  const base = (citySlug && !name.includes(citySlug) ? `${name}-${citySlug}` : name) || "office";
  for (let i = 1; i < 50; i++) {
    const candidate = i === 1 ? base : `${base}-${i}`;
    const clash = await prisma.office.findUnique({ where: { slug: candidate }, select: { id: true } });
    if (!clash || clash.id === excludeId) return candidate;
  }
  return `${base}-${Date.now().toString(36)}`;
}

/** Office details appear on guide pages, so refresh those after an edit. */
export async function revalidateOfficeGuides(officeId: string) {
  const guides = await prisma.guide.findMany({ where: { officeId }, select: { scopeKey: true, slug: true } });
  revalidateTag("guides");
  for (const g of guides) revalidatePath(`/guide/${g.scopeKey}/${g.slug}`);
}
