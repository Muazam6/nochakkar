import { NextResponse } from "next/server";
import { guardAdminApi } from "@/lib/admin-api";
import { officeInputSchema } from "@/lib/admin-schemas";
import { parseJsonBody } from "@/lib/api";
import { officeSelect, revalidateOfficeGuides, uniqueOfficeSlug } from "@/lib/offices";
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const ID = /^[a-z0-9]{10,30}$/i;

/** Update an office. Guides using it are re-rendered with the new details. */
export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const guard = await guardAdminApi(req);
  if ("error" in guard) return guard.error;
  const { id } = await params;
  if (!ID.test(id)) return NextResponse.json({ ok: false, error: "not_found" }, { status: 404 });

  const existing = await prisma.office.findUnique({ where: { id }, select: { id: true, nameEn: true, city: { select: { slug: true } } } });
  if (!existing) return NextResponse.json({ ok: false, error: "not_found" }, { status: 404 });

  const body = await parseJsonBody(req, officeInputSchema, 8192);
  if ("error" in body) return body.error;
  const o = body.data;

  const city = o.citySlug ? await prisma.city.findUnique({ where: { slug: o.citySlug }, select: { id: true } }) : null;
  if (o.citySlug && !city) return NextResponse.json({ ok: false, error: "unknown_city" }, { status: 422 });

  const renamed = existing.nameEn !== o.nameEn || (existing.city?.slug ?? null) !== o.citySlug;

  const office = await prisma.office.update({
    where: { id },
    data: {
      ...(renamed ? { slug: await uniqueOfficeSlug(o.nameEn, o.citySlug, id) } : {}),
      cityId: city?.id ?? null,
      nameEn: o.nameEn,
      nameUr: o.nameUr,
      addressEn: o.addressEn,
      addressUr: o.addressUr,
      mapsUrl: o.mapsUrl ?? null,
      timingsEn: o.timingsEn ?? null,
      timingsUr: o.timingsUr ?? null,
      phone: o.phone ?? null,
      website: o.website ?? null,
    },
    select: officeSelect,
  });

  await prisma.auditLog
    .create({ data: { actorId: guard.admin.id, action: "office.update", entity: "Office", entityId: id } })
    .catch(() => undefined);
  await revalidateOfficeGuides(id);

  return NextResponse.json({ ok: true, office });
}

/** Delete an office, only if no guide uses it. */
export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const guard = await guardAdminApi(req);
  if ("error" in guard) return guard.error;
  const { id } = await params;
  if (!ID.test(id)) return NextResponse.json({ ok: false, error: "not_found" }, { status: 404 });

  const office = await prisma.office.findUnique({ where: { id }, select: { _count: { select: { guides: true } } } });
  if (!office) return NextResponse.json({ ok: false, error: "not_found" }, { status: 404 });
  if (office._count.guides > 0) {
    return NextResponse.json({ ok: false, error: "in_use", guides: office._count.guides }, { status: 409 });
  }

  await prisma.office.delete({ where: { id } });
  await prisma.auditLog
    .create({ data: { actorId: guard.admin.id, action: "office.delete", entity: "Office", entityId: id } })
    .catch(() => undefined);
  return NextResponse.json({ ok: true });
}
