import { OfficesManager } from "@/components/admin/OfficesManager";
import { officeSelect } from "@/lib/offices";
import { prisma } from "@/lib/prisma";

export const metadata = { title: "Offices" };

export default async function OfficesPage() {
  const offices = await prisma.office.findMany({ select: officeSelect, orderBy: { updatedAt: "desc" }, take: 500 });
  // Dates → strings for the client component.
  const rows = offices.map((o) => ({ ...o, updatedAt: o.updatedAt.toISOString() }));
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-ink">Offices Manager</h1>
        <p className="text-sm text-muted">
          Government offices shown on guide pages (name, address, Google Maps link). Editing an office updates every guide that uses it.
        </p>
      </div>
      <OfficesManager initial={rows} />
    </div>
  );
}
