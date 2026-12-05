"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Icon } from "@/components/Icon";
import { S, T } from "@/components/T";
import { useCity } from "@/context/CityContext";
import { CATEGORIES, cityBySlug, feeLabel } from "@/lib/reference";
import { appliesToCity } from "@/lib/search-match";
import type { IndexEntry } from "@/lib/search-types";

/**
 * Category grid. Tapping a tile lists that category's guides for the selected
 * city right below it, with no extra page load on a slow connection.
 */
export function CategoryBrowser({ guides }: { guides: IndexEntry[] }) {
  const { city } = useCity();
  const [open, setOpen] = useState<string | null>(null);

  const inCity = useMemo(() => guides.filter((g) => appliesToCity(g, city)), [guides, city]);
  const counts = useMemo(() => {
    const m = new Map<string, number>();
    for (const g of inCity) m.set(g.k, (m.get(g.k) ?? 0) + 1);
    return m;
  }, [inCity]);

  const openList = open ? inCity.filter((g) => g.k === open) : [];

  return (
    <section aria-labelledby="categories-title">
      <h2 id="categories-title" className="mb-3 text-lg font-bold text-ink">
        <S k="categoriesTitle" />
      </h2>

      <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
        {CATEGORIES.map((cat) => {
          const count = counts.get(cat.slug) ?? 0;
          const isOpen = open === cat.slug;
          return (
            <li key={cat.slug}>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : cat.slug)}
                aria-expanded={isOpen}
                aria-controls="category-guides"
                className={`card flex h-full min-h-[104px] w-full flex-col items-start gap-2 p-3.5 text-start transition-colors hover:border-line-strong ${
                  isOpen ? "border-ink ring-1 ring-ink" : ""
                }`}
              >
                <span className="flex w-full items-center justify-between">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-civic-tint text-civic">
                    <Icon name={cat.icon} size={20} />
                  </span>
                  <span className="num text-xs font-semibold text-muted">
                    {count} <S k={count === 1 ? "guideWord" : "guidesWord"} />
                  </span>
                </span>
                <span className="font-semibold leading-snug text-ink">
                  <T en={cat.en} ur={cat.ur} />
                </span>
                <span className="line-clamp-2 text-xs text-muted">
                  <T en={cat.descEn} ur={cat.descUr} />
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <div id="category-guides" aria-live="polite">
        {open && (
          <div className="mt-3">
            {openList.length > 0 ? (
              <ul className="card divide-y divide-line overflow-hidden">
                {openList.map((g) => {
                  const c = cityBySlug(g.c);
                  return (
                    <li key={g.u}>
                      <Link href={g.u} className="flex min-h-14 items-center justify-between gap-3 px-4 py-2.5 hover:bg-canvas">
                        <span>
                          <span className="block font-semibold text-ink">
                            <T en={g.en} ur={g.ur} />
                          </span>
                          <span className="mt-0.5 flex items-center gap-2 text-xs text-muted">
                            <span className="badge">{c ? <T en={c.en} ur={c.ur} /> : <S k="national" />}</span>
                            <span className="num font-semibold text-civic"><T en={feeLabel(g.f).en} ur={feeLabel(g.f).ur} /></span>
                          </span>
                        </span>
                        <Icon name="chevron" size={18} className="flip-rtl shrink-0 text-subtle" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="card p-4 text-sm text-muted">
                <S k="noGuidesInCategory" />{" "}
                <a href="#request" className="font-semibold text-civic underline underline-offset-4">
                  <S k="requestTitle" />
                </a>
              </p>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
