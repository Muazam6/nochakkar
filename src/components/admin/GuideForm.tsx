"use client";

import { useRouter } from "next/navigation";
import { useId, useState, useTransition, type ReactNode } from "react";
import { saveGuide } from "@/app/admin/actions";
import type { GuideInput } from "@/lib/admin-schemas";
import { CATEGORIES, CITIES, PROVINCE_ORDER, PROVINCES } from "@/lib/reference";
import {
  emptyDoc,
  emptyFaq,
  emptyFee,
  emptyStep,
  emptyTip,
  slugify,
  type DocRow,
  type FaqRow,
  type FeeRow,
  type StepRow,
  type TipRow,
} from "./guide-form-model";

/* ── Small field primitives ─────────────────────────────────────────────── */

function Field({ label, hint, error, children }: { label: string; hint?: string; error?: string; children: ReactNode }) {
  return (
    <div>
      <span className="label">{label}</span>
      {children}
      {hint && !error && <p className="mt-1 text-xs text-muted">{hint}</p>}
      {error && <p className="mt-1 text-xs font-semibold text-danger">{error}</p>}
    </div>
  );
}

function Text({
  value,
  onChange,
  urdu,
  multiline,
  rows = 3,
  placeholder,
  invalid,
}: {
  value: string | null | undefined;
  onChange: (v: string) => void;
  urdu?: boolean;
  multiline?: boolean;
  rows?: number;
  placeholder?: string;
  invalid?: boolean;
}) {
  const common = {
    value: value ?? "",
    placeholder,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => onChange(e.target.value),
    className: `field ${invalid ? "border-danger" : ""}`,
    ...(urdu ? { dir: "rtl" as const, lang: "ur" } : { lang: "en" }),
  };
  return multiline ? <textarea rows={rows} {...common} /> : <input {...common} />;
}

/** English + Urdu side by side (stacked on phones). */
function Bi({
  label,
  en,
  ur,
  onEn,
  onUr,
  multiline,
  rows,
  required,
  errors,
  enKey,
  urKey,
}: {
  label: string;
  en: string | null | undefined;
  ur: string | null | undefined;
  onEn: (v: string) => void;
  onUr: (v: string) => void;
  multiline?: boolean;
  rows?: number;
  required?: boolean;
  errors?: Record<string, string>;
  enKey?: string;
  urKey?: string;
}) {
  const eEn = enKey ? errors?.[enKey] : undefined;
  const eUr = urKey ? errors?.[urKey] : undefined;
  return (
    <div className="grid gap-3 md:grid-cols-2">
      <Field label={`${label} (English)${required ? " *" : ""}`} error={eEn}>
        <Text value={en} onChange={onEn} multiline={multiline} rows={rows} invalid={!!eEn} />
      </Field>
      <Field label={`${label} (اردو)${required ? " *" : ""}`} error={eUr}>
        <Text value={ur} onChange={onUr} urdu multiline={multiline} rows={rows} invalid={!!eUr} />
      </Field>
    </div>
  );
}

function NumberInput({ value, onChange, min = 0 }: { value: number | null | undefined; onChange: (v: number | null) => void; min?: number }) {
  return (
    <input
      type="number"
      inputMode="numeric"
      min={min}
      value={value ?? ""}
      onChange={(e) => onChange(e.target.value === "" ? null : Math.max(min, Math.round(Number(e.target.value))))}
      className="field num"
    />
  );
}

function Check({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <label className="inline-flex min-h-10 cursor-pointer items-center gap-2 text-sm font-medium">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="h-5 w-5 accent-[#059669]" />
      {label}
    </label>
  );
}

function Section({ title, description, children }: { title: string; description?: string; children: ReactNode }) {
  return (
    <section className="card space-y-4 p-4 md:p-5">
      <div>
        <h2 className="text-lg font-bold text-ink">{title}</h2>
        {description && <p className="text-sm text-muted">{description}</p>}
      </div>
      {children}
    </section>
  );
}

/** Generic repeatable-row editor with reorder/remove. */
function ListEditor<T>({
  items,
  onChange,
  make,
  render,
  addLabel,
  min = 0,
  itemLabel,
}: {
  items: T[];
  onChange: (items: T[]) => void;
  make: () => T;
  render: (item: T, update: (patch: Partial<T>) => void, index: number) => ReactNode;
  addLabel: string;
  min?: number;
  itemLabel: (i: number) => string;
}) {
  const update = (i: number, patch: Partial<T>) => onChange(items.map((it, j) => (j === i ? { ...it, ...patch } : it)));
  const move = (i: number, d: -1 | 1) => {
    const j = i + d;
    if (j < 0 || j >= items.length) return;
    const next = [...items];
    [next[i], next[j]] = [next[j]!, next[i]!];
    onChange(next);
  };
  return (
    <div className="space-y-3">
      {items.map((item, i) => (
        <div key={i} className="rounded-md border border-line bg-canvas p-3">
          <div className="mb-2 flex items-center justify-between gap-2">
            <span className="text-sm font-bold text-ink">{itemLabel(i)}</span>
            <div className="flex gap-1">
              <button type="button" onClick={() => move(i, -1)} disabled={i === 0} className="tap rounded border border-line bg-surface text-sm disabled:opacity-40" aria-label="Move up">
                ↑
              </button>
              <button type="button" onClick={() => move(i, 1)} disabled={i === items.length - 1} className="tap rounded border border-line bg-surface text-sm disabled:opacity-40" aria-label="Move down">
                ↓
              </button>
              <button
                type="button"
                onClick={() => onChange(items.filter((_, j) => j !== i))}
                disabled={items.length <= min}
                className="tap rounded border border-line bg-surface px-2 text-sm font-semibold text-danger disabled:opacity-40"
              >
                Remove
              </button>
            </div>
          </div>
          <div className="space-y-3">{render(item, (patch) => update(i, patch), i)}</div>
        </div>
      ))}
      <button type="button" onClick={() => onChange([...items, make()])} className="btn btn-secondary">
        + {addLabel}
      </button>
    </div>
  );
}

const listToText = (arr: string[] | undefined) => (arr ?? []).join(", ");
const textToList = (s: string) =>
  s
    .split(",")
    .map((x) => x.trim())
    .filter(Boolean);

/* ── The form ───────────────────────────────────────────────────────────── */

export function GuideForm({ initial, offices }: { initial: GuideInput; offices: Array<{ id: string; nameEn: string }> }) {
  const router = useRouter();
  const formId = useId();
  const [g, setG] = useState<GuideInput>(initial);
  const [slugTouched, setSlugTouched] = useState(Boolean(initial.id));
  const [pending, startTransition] = useTransition();
  const [result, setResult] = useState<{ ok: boolean; message: string } | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  // Comma/line lists are edited as raw text and parsed on save.
  const [paymentText, setPaymentText] = useState(listToText(initial.paymentMethods));
  const [keywordText, setKeywordText] = useState(listToText(initial.keywords));
  const [sourcesText, setSourcesText] = useState((initial.sourceUrls ?? []).join("\n"));

  const set = <K extends keyof GuideInput>(key: K, value: GuideInput[K]) => setG((prev) => ({ ...prev, [key]: value }));

  const scopeKey = g.scope === "NATIONAL" ? "national" : g.scope === "PROVINCIAL" ? (g.province ?? "province").toLowerCase() : (g.citySlug ?? "city");

  function submit(statusOverride?: GuideInput["status"]) {
    const payload: GuideInput = {
      ...g,
      status: statusOverride ?? g.status,
      paymentMethods: textToList(paymentText),
      keywords: textToList(keywordText),
      sourceUrls: sourcesText
        .split(/\s+/)
        .map((s) => s.trim())
        .filter(Boolean),
    };
    setResult(null);
    startTransition(async () => {
      const res = await saveGuide(payload);
      if (res.ok) {
        setErrors({});
        setG((prev) => ({ ...prev, id: res.id, status: payload.status }));
        setResult({ ok: true, message: payload.status === "PUBLISHED" ? "Saved and published. The public page is updated." : "Saved." });
        if (!initial.id) router.replace(`/admin/guides/${res.id}`);
        else router.refresh();
      } else {
        setErrors(res.fieldErrors ?? {});
        setResult({ ok: false, message: res.error });
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
  }

  const errorList = Object.entries(errors);

  return (
    <form
      id={formId}
      onSubmit={(e) => {
        e.preventDefault();
        submit();
      }}
      className="space-y-4 pb-24"
    >
      {result && (
        <div
          role={result.ok ? "status" : "alert"}
          className={`rounded-md border p-3 text-sm ${result.ok ? "border-civic/30 bg-civic-tint" : "border-danger/30 bg-danger-tint"}`}
        >
          <p className="font-semibold">{result.message}</p>
          {errorList.length > 0 && (
            <ul className="mt-1 list-disc ps-5">
              {errorList.slice(0, 12).map(([k, v]) => (
                <li key={k}>
                  <span className="font-mono text-xs">{k}</span>: {v}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      <Section title="Basics" description={`Public URL: /guide/${scopeKey}/${g.slug || "…"}`}>
        <Bi
          label="Title"
          required
          en={g.titleEn}
          ur={g.titleUr}
          onEn={(v) => {
            set("titleEn", v);
            if (!slugTouched) set("slug", slugify(v));
          }}
          onUr={(v) => set("titleUr", v)}
          errors={errors}
          enKey="titleEn"
          urKey="titleUr"
        />
        <div className="grid gap-3 md:grid-cols-3">
          <Field label="Slug *" hint="lowercase-with-dashes" error={errors.slug}>
            <Text
              value={g.slug}
              onChange={(v) => {
                setSlugTouched(true);
                set("slug", v.toLowerCase().replace(/[^a-z0-9-]/g, "-"));
              }}
              invalid={!!errors.slug}
            />
          </Field>
          <Field label="Category *">
            <select value={g.categorySlug} onChange={(e) => set("categorySlug", e.target.value)} className="field">
              {CATEGORIES.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.en}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Status">
            <select value={g.status} onChange={(e) => set("status", e.target.value as GuideInput["status"])} className="field">
              <option value="DRAFT">Draft</option>
              <option value="PUBLISHED">Published</option>
              <option value="ARCHIVED">Archived</option>
            </select>
          </Field>
        </div>

        <fieldset>
          <legend className="label">Scope *</legend>
          <div className="flex flex-wrap gap-2">
            {(
              [
                ["NATIONAL", "National (all Pakistan)"],
                ["PROVINCIAL", "One province"],
                ["CITY", "One city"],
              ] as const
            ).map(([val, lbl]) => (
              <label key={val} className={`inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-md border px-3 text-sm font-medium ${g.scope === val ? "border-ink bg-canvas" : "border-line"}`}>
                <input type="radio" name="scope" checked={g.scope === val} onChange={() => set("scope", val)} className="accent-[#0F172A]" />
                {lbl}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="grid gap-3 md:grid-cols-2">
          {g.scope === "CITY" && (
            <Field label="City *" error={errors.citySlug}>
              <select value={g.citySlug ?? ""} onChange={(e) => set("citySlug", e.target.value || null)} className="field">
                <option value="">Select…</option>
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
            </Field>
          )}
          {g.scope === "PROVINCIAL" && (
            <Field label="Province *" error={errors.province}>
              <select value={g.province ?? ""} onChange={(e) => set("province", e.target.value || null)} className="field">
                <option value="">Select…</option>
                {PROVINCE_ORDER.map((p) => (
                  <option key={p} value={p}>
                    {PROVINCES[p].en}
                  </option>
                ))}
              </select>
            </Field>
          )}
          <Field label="Office" hint="Manage offices under Admin → Offices.">
            <select value={g.officeId ?? ""} onChange={(e) => set("officeId", e.target.value || null)} className="field">
              <option value="">None</option>
              {offices.map((o) => (
                <option key={o.id} value={o.id}>
                  {o.nameEn}
                </option>
              ))}
            </select>
          </Field>
        </div>
      </Section>

      <Section title="Summary & timing">
        <Bi label="Summary" required multiline en={g.summaryEn} ur={g.summaryUr} onEn={(v) => set("summaryEn", v)} onUr={(v) => set("summaryUr", v)} errors={errors} enKey="summaryEn" urKey="summaryUr" />
        <Bi label="Estimated time" required en={g.estimatedTimeEn} ur={g.estimatedTimeUr} onEn={(v) => set("estimatedTimeEn", v)} onUr={(v) => set("estimatedTimeUr", v)} errors={errors} enKey="estimatedTimeEn" urKey="estimatedTimeUr" />
        <div className="grid grid-cols-2 gap-3 md:max-w-md">
          <Field label="Processing days (min)">
            <NumberInput value={g.processingDaysMin} onChange={(v) => set("processingDaysMin", v)} />
          </Field>
          <Field label="Processing days (max)" error={errors.processingDaysMax}>
            <NumberInput value={g.processingDaysMax} onChange={(v) => set("processingDaysMax", v)} />
          </Field>
        </div>
        <Bi label="Eligibility / who can apply" multiline rows={2} en={g.eligibilityEn} ur={g.eligibilityUr} onEn={(v) => set("eligibilityEn", v)} onUr={(v) => set("eligibilityUr", v)} />
      </Section>

      <Section title="Fees" description="Mark one official fee as the headline. It's the big green number on the guide page.">
        {errors.fees && <p className="text-sm font-semibold text-danger">{errors.fees}</p>}
        <ListEditor<FeeRow>
          items={g.fees}
          onChange={(fees) => set("fees", fees)}
          make={emptyFee}
          min={1}
          addLabel="Add fee"
          itemLabel={(i) => `Fee ${i + 1}`}
          render={(f, up, i) => (
            <>
              <Bi label="Label" required en={f.labelEn} ur={f.labelUr} onEn={(v) => up({ labelEn: v })} onUr={(v) => up({ labelUr: v })} errors={errors} enKey={`fees.${i}.labelEn`} urKey={`fees.${i}.labelUr`} />
              <div className="grid gap-3 md:grid-cols-3">
                <Field label="Amount (Rs.) *">
                  <NumberInput value={f.amount} onChange={(v) => up({ amount: v ?? 0 })} />
                </Field>
                <Field label="Type">
                  <select value={f.kind} onChange={(e) => up({ kind: e.target.value as FeeRow["kind"] })} className="field">
                    <option value="OFFICIAL">Official (government)</option>
                    <option value="INCIDENTAL">Side cost (stamps, copies…)</option>
                  </select>
                </Field>
                <div className="flex items-end">
                  <label className="inline-flex min-h-12 cursor-pointer items-center gap-2 text-sm font-semibold">
                    <input
                      type="radio"
                      name="headline-fee"
                      checked={f.isHeadline}
                      onChange={() => set("fees", g.fees.map((x, j) => ({ ...x, isHeadline: j === i })))}
                      className="h-5 w-5 accent-[#059669]"
                    />
                    Headline fee
                  </label>
                </div>
              </div>
              <Bi label="Where to pay" en={f.payAtEn} ur={f.payAtUr} onEn={(v) => up({ payAtEn: v })} onUr={(v) => up({ payAtUr: v })} />
            </>
          )}
        />
        <div className="grid grid-cols-2 gap-3 md:max-w-md">
          <Field label="Agent demand: min (Rs.)">
            <NumberInput value={g.agentFeeMin} onChange={(v) => set("agentFeeMin", v)} />
          </Field>
          <Field label="Agent demand: max (Rs.)" error={errors.agentFeeMax}>
            <NumberInput value={g.agentFeeMax} onChange={(v) => set("agentFeeMax", v)} />
          </Field>
        </div>
        <Bi label="Fee note" multiline rows={2} en={g.feeNoteEn} ur={g.feeNoteUr} onEn={(v) => set("feeNoteEn", v)} onUr={(v) => set("feeNoteUr", v)} />
        <Field label="Payment methods" hint="Comma separated, e.g. NBP challan, 1Link / PSID, JazzCash">
          <Text value={paymentText} onChange={setPaymentText} />
        </Field>
      </Section>

      <Section title="Documents checklist">
        <ListEditor<DocRow>
          items={g.documents}
          onChange={(documents) => set("documents", documents)}
          make={emptyDoc}
          min={1}
          addLabel="Add document"
          itemLabel={(i) => `Document ${i + 1}`}
          render={(d, up, i) => (
            <>
              <Bi label="Document" required en={d.labelEn} ur={d.labelUr} onEn={(v) => up({ labelEn: v })} onUr={(v) => up({ labelUr: v })} errors={errors} enKey={`documents.${i}.labelEn`} urKey={`documents.${i}.labelUr`} />
              <Bi label="Note" en={d.noteEn} ur={d.noteUr} onEn={(v) => up({ noteEn: v })} onUr={(v) => up({ noteUr: v })} />
              <div className="flex flex-wrap items-end gap-4">
                <div className="w-28">
                  <Field label="Quantity">
                    <NumberInput value={d.quantity} min={1} onChange={(v) => up({ quantity: v ?? 1 })} />
                  </Field>
                </div>
                <Check checked={d.isOriginal} onChange={(v) => up({ isOriginal: v })} label="Bring original" />
                <Check checked={d.isOptional} onChange={(v) => up({ isOptional: v })} label="Only in some cases" />
              </div>
            </>
          )}
        />
      </Section>

      <Section title="Step-by-step counter flow">
        <ListEditor<StepRow>
          items={g.steps}
          onChange={(steps) => set("steps", steps)}
          make={emptyStep}
          min={1}
          addLabel="Add step"
          itemLabel={(i) => `Step ${i + 1}`}
          render={(s, up, i) => (
            <>
              <Bi label="Step title" required en={s.titleEn} ur={s.titleUr} onEn={(v) => up({ titleEn: v })} onUr={(v) => up({ titleUr: v })} errors={errors} enKey={`steps.${i}.titleEn`} urKey={`steps.${i}.titleUr`} />
              <Bi label="What to do" required multiline en={s.bodyEn} ur={s.bodyUr} onEn={(v) => up({ bodyEn: v })} onUr={(v) => up({ bodyUr: v })} errors={errors} enKey={`steps.${i}.bodyEn`} urKey={`steps.${i}.bodyUr`} />
              <Bi label="Counter / window" en={s.counterEn} ur={s.counterUr} onEn={(v) => up({ counterEn: v })} onUr={(v) => up({ counterUr: v })} />
              <Bi label="Tip for this step" en={s.tipEn} ur={s.tipUr} onEn={(v) => up({ tipEn: v })} onUr={(v) => up({ tipUr: v })} />
            </>
          )}
        />
      </Section>

      <Section title="Ground reality tips">
        <ListEditor<TipRow>
          items={g.tips}
          onChange={(tips) => set("tips", tips)}
          make={emptyTip}
          addLabel="Add tip"
          itemLabel={(i) => `Tip ${i + 1}`}
          render={(t, up) => (
            <>
              <Bi label="Tip" required multiline rows={2} en={t.textEn} ur={t.textUr} onEn={(v) => up({ textEn: v })} onUr={(v) => up({ textUr: v })} />
              <Check checked={t.isWarning} onChange={(v) => up({ isWarning: v })} label="Warning (scam / tout alert)" />
            </>
          )}
        />
      </Section>

      <Section title="FAQs" description="Also published as FAQPage structured data for Google.">
        <ListEditor<FaqRow>
          items={g.faqs}
          onChange={(faqs) => set("faqs", faqs)}
          make={emptyFaq}
          addLabel="Add FAQ"
          itemLabel={(i) => `FAQ ${i + 1}`}
          render={(f, up) => (
            <>
              <Bi label="Question" required en={f.questionEn} ur={f.questionUr} onEn={(v) => up({ questionEn: v })} onUr={(v) => up({ questionUr: v })} />
              <Bi label="Answer" required multiline rows={2} en={f.answerEn} ur={f.answerUr} onEn={(v) => up({ answerEn: v })} onUr={(v) => up({ answerUr: v })} />
            </>
          )}
        />
      </Section>

      <Section title="Search & sources">
        <Field label="Search keywords" hint="Comma separated. Include Roman Urdu and Urdu: gari transfer, گاڑی">
          <Text value={keywordText} onChange={setKeywordText} />
        </Field>
        <Field label="Official source URLs" hint="One per line. Shown on the page as 'Checked against official sources'." error={Object.keys(errors).find((k) => k.startsWith("sourceUrls")) ? "Each line must be a full http(s) URL" : undefined}>
          <Text value={sourcesText} onChange={setSourcesText} multiline rows={3} />
        </Field>
        <Field label="Editor note (internal, never shown publicly)">
          <Text value={g.editorNote} onChange={(v) => set("editorNote", v)} multiline rows={2} />
        </Field>
      </Section>

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-surface">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-end gap-2 px-4 py-3">
          <span className="me-auto text-sm text-muted">
            Status: <strong className="text-ink">{g.status.toLowerCase()}</strong>
          </span>
          <button type="submit" disabled={pending} className="btn btn-secondary">
            {pending ? "Saving…" : "Save"}
          </button>
          {g.status !== "PUBLISHED" && (
            <button type="button" disabled={pending} onClick={() => submit("PUBLISHED")} className="btn btn-primary">
              Save & publish
            </button>
          )}
        </div>
      </div>
    </form>
  );
}
