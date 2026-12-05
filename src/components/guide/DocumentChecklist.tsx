"use client";

import { useEffect, useState } from "react";
import { Icon } from "@/components/Icon";
import { S, T } from "@/components/T";
import type { GuideDTO } from "@/lib/guide-data";

type Doc = GuideDTO["documents"][number];

/**
 * Tick-off checklist saved in localStorage per guide. Works fully offline,
 * which is the point: people use it standing in a queue with no signal.
 */
export function DocumentChecklist({ guideId, documents }: { guideId: string; documents: Doc[] }) {
  const storageKey = `nc-check:${guideId}`;
  const [checked, setChecked] = useState<Set<string>>(new Set());

  useEffect(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) {
        const ids = new Set(documents.map((d) => d.id));
        setChecked(new Set((JSON.parse(raw) as string[]).filter((id) => ids.has(id))));
      }
    } catch {
      /* corrupted or unavailable storage: start empty */
    }
  }, [storageKey, documents]);

  const persist = (next: Set<string>) => {
    setChecked(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify([...next]));
    } catch {
      /* ignore */
    }
  };

  const toggle = (id: string) => {
    const next = new Set(checked);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    persist(next);
  };

  const required = documents.filter((d) => !d.isOptional);
  const readyRequired = required.filter((d) => checked.has(d.id)).length;
  const pct = required.length ? Math.round((readyRequired / required.length) * 100) : 0;

  return (
    <section aria-labelledby="docs-title" className="card overflow-hidden">
      <div className="border-b border-line px-4 py-3">
        <div className="flex items-center justify-between gap-3">
          <h2 id="docs-title" className="text-base font-bold text-ink">
            <S k="docsTitle" />
          </h2>
          <span className="num text-sm font-semibold text-civic-dark" aria-live="polite">
            {readyRequired}/{required.length} <S k="docsReady" />
          </span>
        </div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-line" aria-hidden="true">
          <div className="h-full rounded-full bg-civic transition-[width]" style={{ width: `${pct}%` }} />
        </div>
        <p className="mt-2 text-xs text-muted">
          <S k="docsHint" />
        </p>
      </div>

      <ul className="divide-y divide-line">
        {documents.map((d) => {
          const isChecked = checked.has(d.id);
          const inputId = `doc-${d.id}`;
          return (
            <li key={d.id}>
              <label
                htmlFor={inputId}
                className={`flex min-h-14 cursor-pointer items-start gap-3 px-4 py-3 ${isChecked ? "bg-canvas" : ""}`}
              >
                <input
                  id={inputId}
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => toggle(d.id)}
                  className="mt-0.5 h-6 w-6 shrink-0 cursor-pointer accent-[#059669]"
                />
                <span className="min-w-0 flex-1">
                  <span className={`block font-medium ${isChecked ? "text-muted line-through" : "text-ink"}`}>
                    <T en={d.labelEn} ur={d.labelUr} />
                    {d.quantity > 1 && (
                      <span className="num ms-1.5 text-sm font-semibold text-muted">
                        ×{d.quantity}
                      </span>
                    )}
                  </span>
                  {(d.isOriginal || d.isOptional) && (
                    <span className="mt-1 flex flex-wrap gap-1.5">
                      {d.isOriginal && (
                        <span className="badge border-civic/30 bg-civic-tint text-civic-dark">
                          <S k="docOriginal" />
                        </span>
                      )}
                      {d.isOptional && (
                        <span className="badge">
                          <S k="docOptional" />
                        </span>
                      )}
                    </span>
                  )}
                  {d.noteEn && (
                    <span className="mt-1 block text-sm text-muted">
                      <T en={d.noteEn} ur={d.noteUr ?? d.noteEn} />
                    </span>
                  )}
                </span>
              </label>
            </li>
          );
        })}
      </ul>

      {checked.size > 0 && (
        <div className="border-t border-line px-4 py-2">
          <button
            type="button"
            onClick={() => persist(new Set())}
            className="tap inline-flex items-center gap-1.5 text-sm font-semibold text-muted hover:text-ink"
          >
            <Icon name="x" size={16} />
            <S k="docsReset" />
          </button>
        </div>
      )}
    </section>
  );
}
