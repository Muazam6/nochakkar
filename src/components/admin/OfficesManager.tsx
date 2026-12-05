"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import type { OfficeInput } from "@/lib/admin-schemas";
import { CITIES, PROVINCE_ORDER, PROVINCES, cityBySlug } from "@/lib/reference";

export interface OfficeListRow {
  id: string;
  slug: string;
  nameEn: string;
  nameUr: string;
  addressEn: string;
  addressUr: string;
  mapsUrl: string | null;
  timingsEn: string | null;
  timingsUr: string | null;
  phone: string | null;
  website: string | null;
  updatedAt: string;
  city: { slug: string; nameEn: string } | null;
  _count: { guides: number };
}

type Draft = Required<{ [K in keyof OfficeInput]: NonNullable<OfficeInput[K]> | "" }> & { citySlug: string };

const blank = (): Draft => ({
  citySlug: "",
  nameEn: "",
  nameUr: "",
  addressEn: "",
  addressUr: "",
  mapsUrl: "",
  timingsEn: "",
  timingsUr: "",
  phone: "",
  website: "",
});

const fromRow = (o: OfficeListRow): Draft => ({
  citySlug: o.city?.slug ?? "",
  nameEn: o.nameEn,
  nameUr: o.nameUr,
  addressEn: o.addressEn,
  addressUr: o.addressUr,
  mapsUrl: o.mapsUrl ?? "",
  timingsEn: o.timingsEn ?? "",
  timingsUr: o.timingsUr ?? "",
  phone: o.phone ?? "",
  website: o.website ?? "",
});

function Input({
  label,
  value,
  onChange,
  urdu,
  required,
  multiline,
  placeholder,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  urdu?: boolean;
  required?: boolean;
  multiline?: boolean;
  placeholder?: string;
  type?: string;
}) {
  const common = {
    value,
    required,
    placeholder,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => onChange(e.target.value),
    className: "field",
    ...(urdu ? { dir: "rtl" as const, lang: "ur" } : {}),
  };
  return (
    <label className="block">
      <span className="label">
        {label}
        {required ? " *" : ""}
      </span>
      {multiline ? <textarea rows={2} {...common} /> : <input type={type} {...common} />}
    </label>
  );
}

export function OfficesManager({ initial }: { initial: OfficeListRow[] }) {
  const router = useRouter();
  const [offices, setOffices] = useState(initial);
  const [editingId, setEditingId] = useState<string | null>(null); // "new" or an office id
  const [draft, setDraft] = useState<Draft>(blank());
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);
  const [filter, setFilter] = useState("");

  const visible = useMemo(() => {
    const q = filter.trim().toLowerCase();
    if (!q) return offices;
    return offices.filter((o) => `${o.nameEn} ${o.nameUr} ${o.city?.nameEn ?? "national"} ${o.addressEn}`.toLowerCase().includes(q));
  }, [offices, filter]);

  const set = (k: keyof Draft, v: string) => setDraft((d) => ({ ...d, [k]: v }));

  function startNew() {
    setEditingId("new");
    setDraft(blank());
    setMessage(null);
  }
  function startEdit(o: OfficeListRow) {
    setEditingId(o.id);
    setDraft(fromRow(o));
    setMessage(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMessage(null);
    const isNew = editingId === "new";
    const payload = { ...draft, citySlug: draft.citySlug || null };
    try {
      const res = await fetch(isNew ? "/api/admin/offices" : `/api/admin/offices/${editingId}`, {
        method: isNew ? "POST" : "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json().catch(() => ({}))) as { office?: OfficeListRow; error?: string };
      if (res.status === 401) {
        router.replace("/admin/login?next=/admin/offices");
        return;
      }
      if (!res.ok || !data.office) {
        setMessage({
          ok: false,
          text:
            res.status === 422
              ? "Please check the fields: names/addresses are required, and the Maps link must be an https Google Maps URL."
              : "Could not save. Please try again.",
        });
        return;
      }
      const saved = { ...data.office, updatedAt: String(data.office.updatedAt) };
      setOffices((list) => (isNew ? [saved, ...list] : list.map((o) => (o.id === saved.id ? saved : o))));
      setMessage({ ok: true, text: isNew ? "Office added." : "Office updated. Guides using it have been refreshed." });
      setEditingId(null);
      router.refresh();
    } catch {
      setMessage({ ok: false, text: "Network error. Please try again." });
    } finally {
      setBusy(false);
    }
  }

  async function remove(o: OfficeListRow) {
    if (o._count.guides > 0) return;
    if (!window.confirm(`Delete "${o.nameEn}"? This cannot be undone.`)) return;
    const res = await fetch(`/api/admin/offices/${o.id}`, { method: "DELETE" });
    if (res.ok) {
      setOffices((list) => list.filter((x) => x.id !== o.id));
      setMessage({ ok: true, text: "Office deleted." });
    } else {
      setMessage({ ok: false, text: res.status === 409 ? "This office is used by a guide and can't be deleted." : "Could not delete." });
    }
  }

  return (
    <div className="space-y-4">
      {message && (
        <p
          role={message.ok ? "status" : "alert"}
          className={`rounded-md border p-3 text-sm font-medium ${message.ok ? "border-civic/30 bg-civic-tint" : "border-danger/30 bg-danger-tint"}`}
        >
          {message.text}
        </p>
      )}

      {editingId ? (
        <form onSubmit={save} className="card space-y-4 p-4 md:p-5">
          <h2 className="text-lg font-bold text-ink">{editingId === "new" ? "Add office" : "Edit office"}</h2>
          <label className="block md:max-w-sm">
            <span className="label">City</span>
            <select value={draft.citySlug} onChange={(e) => set("citySlug", e.target.value)} className="field">
              <option value="">National / multiple cities</option>
              {PROVINCE_ORDER.map((p) => (
                <optgroup key={p} label={PROVINCES[p].en}>
                  {CITIES.filter((c) => c.province === p).map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {c.en}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </label>
          <div className="grid gap-3 md:grid-cols-2">
            <Input label="Office name (English)" required value={draft.nameEn} onChange={(v) => set("nameEn", v)} />
            <Input label="Office name (اردو)" required urdu value={draft.nameUr} onChange={(v) => set("nameUr", v)} />
            <Input label="Address (English)" required multiline value={draft.addressEn} onChange={(v) => set("addressEn", v)} />
            <Input label="Address (اردو)" required urdu multiline value={draft.addressUr} onChange={(v) => set("addressUr", v)} />
            <Input label="Timings (English)" value={draft.timingsEn} onChange={(v) => set("timingsEn", v)} placeholder="Mon–Fri, 9 AM – 4 PM" />
            <Input label="Timings (اردو)" urdu value={draft.timingsUr} onChange={(v) => set("timingsUr", v)} />
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            <Input
              label="Google Maps URL"
              type="url"
              value={draft.mapsUrl}
              onChange={(v) => set("mapsUrl", v)}
              placeholder="https://maps.app.goo.gl/…"
            />
            <Input label="Phone" type="tel" value={draft.phone} onChange={(v) => set("phone", v)} />
            <Input label="Official website" type="url" value={draft.website} onChange={(v) => set("website", v)} placeholder="https://…" />
          </div>
          <div className="flex gap-2">
            <button type="submit" disabled={busy} className="btn btn-primary">
              {busy ? "Saving…" : "Save office"}
            </button>
            <button type="button" onClick={() => setEditingId(null)} className="btn btn-secondary">
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={startNew} className="btn btn-primary">
            Add office
          </button>
          <input
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            placeholder="Filter by name or city"
            className="field max-w-xs"
            aria-label="Filter offices"
          />
        </div>
      )}

      {visible.length === 0 ? (
        <p className="card p-6 text-muted">No offices yet.</p>
      ) : (
        <ul className="space-y-2">
          {visible.map((o) => (
            <li key={o.id} className="card flex flex-col gap-3 p-4 md:flex-row md:items-start md:justify-between">
              <div className="min-w-0">
                <p className="font-semibold text-ink">{o.nameEn}</p>
                <p className="text-sm text-ink" dir="rtl" lang="ur">
                  {o.nameUr}
                </p>
                <p className="mt-1 text-sm text-muted">
                  {o.city ? (cityBySlug(o.city.slug)?.en ?? o.city.nameEn) : "National"} · {o.addressEn}
                </p>
                <p className="mt-1 text-xs text-muted">
                  Used by {o._count.guides} guide{o._count.guides === 1 ? "" : "s"}
                  {o.mapsUrl && (
                    <>
                      {" · "}
                      <a href={o.mapsUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-civic underline">
                        Maps
                      </a>
                    </>
                  )}
                </p>
              </div>
              <div className="flex gap-2">
                <button type="button" onClick={() => startEdit(o)} className="btn btn-secondary text-sm">
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => remove(o)}
                  disabled={o._count.guides > 0}
                  title={o._count.guides > 0 ? "In use by a guide" : undefined}
                  className="btn btn-secondary text-sm text-danger"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
