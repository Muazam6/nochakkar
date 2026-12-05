import Link from "next/link";
import { GuideForm } from "@/components/admin/GuideForm";
import { emptyGuide } from "@/components/admin/guide-form-model";
import { prisma } from "@/lib/prisma";
import { cityBySlug } from "@/lib/reference";

export const metadata = { title: "New guide" };

/** Prefill from the Demand Tracker: /admin/guides/new?title=…&city=lahore */
export default async function NewGuidePage({ searchParams }: { searchParams: Promise<{ title?: string; city?: string }> }) {
  const { title, city } = await searchParams;
  const offices = await prisma.office.findMany({ select: { id: true, nameEn: true }, orderBy: { nameEn: "asc" } });

  const initial = emptyGuide();
  if (title) initial.titleEn = title.slice(0, 160);
  if (city && cityBySlug(city)) {
    initial.scope = "CITY";
    initial.citySlug = city;
  }

  return (
    <div className="space-y-4">
      <Link href="/admin/guides" className="text-sm font-medium text-muted hover:text-ink">
        ← All guides
      </Link>
      <h1 className="text-2xl font-bold text-ink">New guide</h1>
      <GuideForm initial={initial} offices={offices} />
    </div>
  );
}
