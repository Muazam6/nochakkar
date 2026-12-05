import { NextResponse } from "next/server";
import { guardAdminApi } from "@/lib/admin-api";
import { officeInputSchema } from "@/lib/admin-schemas";
import { parseJsonBody } from "@/lib/api";
import { officeSelect, uniqueOfficeSlug } from "@/lib/offices";
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** List offices (newest edits first). */
export async function GET(req: Request) {
  const guard = await guardAdminApi(req);
  if ("error" in guard) return guard.error;
  const offices = await prisma.office.findMany({ select: officeSelect, orderBy: { updatedAt: "desc" }, take: 500 });
  return NextResponse.json({ ok: true, offices });
}

/** Create an office. */
export async function POST(req: Request) {
  const guard = await guardAdminApi(req);
  if ("error" in guard) return guard.error;

  const body = await parseJsonBody(req, officeInputSchema, 8192);
  if ("error" in body) return body.error;
  const o = body.data;

  const city = o.citySlug ? await prisma.city.findUnique({ where: { slug: o.citySlug }, select: { id: true } }) : null;
  if (o.citySlug && !city) return NextResponse.json({ ok: false, error: "unknown_city" }, { status: 422 });

  const office = await prisma.office.create({
    data: {
      slug: await uniqueOfficeSlug(o.nameEn, o.citySlug),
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
    .create({ data: { actorId: guard.admin.id, action: "office.create", entity: "Office", entityId: office.id } })
    .catch(() => undefined);

  return NextResponse.json({ ok: true, office }, { status: 201 });
}
