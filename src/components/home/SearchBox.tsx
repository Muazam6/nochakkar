"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { Icon } from "@/components/Icon";
import { S, T } from "@/components/T";
import { useCity } from "@/context/CityContext";
import { useLang } from "@/context/LanguageContext";
import { cityBySlug, feeLabel } from "@/lib/reference";
import { searchGuides } from "@/lib/search-match";
import { normalizeQuery } from "@/lib/search-text";
import type { IndexEntry } from "@/lib/search-types";
import { RequestGuideWidget } from "./RequestGuideWidget";
import { useSearchIndex } from "./useSearchIndex";

const LOG_DELAY_MS = 1800;

const POPULAR: Array<{ en: string; ur: string }> = [
  { en: "Passport renewal", ur: "پاسپورٹ تجدید" },
  { en: "Car transfer Islamabad", ur: "گاڑی ٹرانسفر اسلام آباد" },
  { en: "Character certificate", ur: "کریکٹر سرٹیفکیٹ" },
  { en: "Domicile Karachi", ur: "ڈومیسائل کراچی" },
];

/** Logged once per (query, city) per page view, and only when online. */
const loggedThisSession = new Set<string>();

function logMissingSearch(q: string, city: string, locale: string) {
  const key = `${normalizeQuery(q)}|${city}`;
  if (loggedThisSession.has(key) || !navigator.onLine) return;
  loggedThisSession.add(key);
  fetch("/api/missing-search", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ q, city, locale }),
    keepalive: true,
  }).catch(() => loggedThisSession.delete(key));
}

function ScopeBadge({ entry }: { entry: IndexEntry }) {
  if (entry.sc === "N") return <span className="badge"><S k="national" /></span>;
  const city = cityBySlug(entry.c);
  if (city) return <span className="badge"><T en={city.en} ur={city.ur} /></span>;
  return null;
}

function ResultRow({ entry, active, id }: { entry: IndexEntry; active: boolean; id: string }) {
  return (
    <li id={id} role="option" aria-selected={active}>
      <Link
        href={entry.u}
        className={`flex min-h-14 items-center justify-between gap-3 px-4 py-2.5 hover:bg-canvas ${active ? "bg-canvas" : ""}`}
      >
        <span className="min-w-0 flex-1">
          <span className="block font-semibold text-ink">
            <T en={entry.en} ur={entry.ur} />
          </span>
          <span className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-muted">
            <ScopeBadge entry={entry} />
            <span className="num font-semibold text-civic">
              <S k="official" /> <T en={feeLabel(entry.f).en} ur={feeLabel(entry.f).ur} />
            </span>
          </span>
        </span>
        <Icon name="chevron" size={18} className="flip-rtl shrink-0 text-subtle" />
      </Link>
    </li>
  );
}

export function SearchBox({ initialIndex }: { initialIndex: IndexEntry[] }) {
  const { lang, t } = useLang();
  const { city } = useCity();
  const router = useRouter();
  const { entries, status, load } = useSearchIndex(initialIndex);

  const [query, setQuery] = useState("");
  const [active, setActive] = useState(-1);
  const [online, setOnline] = useState(true);
  const inputRef = useRef<HTMLInputElement>(null);
  const listId = useId();

  const trimmed = query.trim();
  const result = useMemo(() => searchGuides(entries, trimmed, city), [entries, trimmed, city]);
  const isZero = trimmed.length >= 3 && status === "ready" && result.inScope.length === 0;

  // Manifest shortcut /?focus=search opens straight into the search box.
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("focus") === "search") inputRef.current?.focus();
    const update = () => setOnline(navigator.onLine);
    update();
    window.addEventListener("online", update);
    window.addEventListener("offline", update);
    return () => {
      window.removeEventListener("online", update);
      window.removeEventListener("offline", update);
    };
  }, []);

  useEffect(() => setActive(-1), [trimmed, city]);

  // Log zero-result searches once the user pauses typing.
  useEffect(() => {
    if (!isZero || !online) return;
    const timer = setTimeout(() => logMissingSearch(trimmed, result.cityUsed, lang), LOG_DELAY_MS);
    return () => clearTimeout(timer);
  }, [isZero, online, trimmed, result.cityUsed, lang]);

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    const n = result.inScope.length;
    if (e.key === "ArrowDown" && n) {
      e.preventDefault();
      setActive((i) => (i + 1) % n);
    } else if (e.key === "ArrowUp" && n) {
      e.preventDefault();
      setActive((i) => (i <= 0 ? n - 1 : i - 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      const pick = result.inScope[active >= 0 ? active : 0];
      if (pick) router.push(pick.u);
      else if (isZero) logMissingSearch(trimmed, result.cityUsed, lang);
    } else if (e.key === "Escape") {
      setQuery("");
    }
  };

  const showPanel = trimmed.length > 0;
  const activeId = active >= 0 ? `${listId}-${active}` : undefined;

  return (
    <div className="w-full">
      <form role="search" onSubmit={(e) => e.preventDefault()} className="relative">
        <label htmlFor={`${listId}-input`} className="label text-base">
          <S k="searchLabel" />
        </label>
        <div className="relative">
          <Icon
            name="search"
            size={20}
            className="pointer-events-none absolute top-1/2 -translate-y-1/2 text-muted [inset-inline-start:0.875rem]"
          />
          <input
            ref={inputRef}
            id={`${listId}-input`}
            type="search"
            inputMode="search"
            enterKeyHint="search"
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
            maxLength={120}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={load}
            onKeyDown={onKeyDown}
            placeholder={t("searchPlaceholder")}
            role="combobox"
            aria-expanded={showPanel && result.inScope.length > 0}
            aria-controls={listId}
            aria-activedescendant={activeId}
            aria-autocomplete="list"
            className="field h-14 text-[17px] [padding-inline-start:2.75rem] [padding-inline-end:3rem]"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                inputRef.current?.focus();
              }}
              className="tap absolute top-1/2 inline-flex -translate-y-1/2 items-center justify-center text-muted [inset-inline-end:0.25rem]"
              aria-label={t("searchClear")}
            >
              <Icon name="x" size={18} />
            </button>
          )}
        </div>
      </form>

      {!showPanel && (
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="text-sm font-medium text-muted">
            <S k="popularLabel" />:
          </span>
          {POPULAR.map((p) => (
            <button
              key={p.en}
              type="button"
              onClick={() => {
                setQuery(lang === "ur" ? p.ur : p.en);
                load();
                inputRef.current?.focus();
              }}
              className="inline-flex min-h-10 items-center rounded-full border border-line bg-surface px-3.5 text-sm font-medium text-ink hover:border-line-strong"
            >
              <T en={p.en} ur={p.ur} />
            </button>
          ))}
        </div>
      )}

      {showPanel && (
        <div className="mt-2" aria-live="polite">
          {!online && (
            <p className="mb-2 flex items-center gap-2 rounded-md border border-amber/30 bg-amber-tint px-3 py-2 text-sm text-ink">
              <Icon name="offline" size={16} className="shrink-0 text-amber" />
              <S k="searchOffline" />
            </p>
          )}

          {status === "loading" && result.inScope.length === 0 && (
            <p className="px-1 py-3 text-sm text-muted">
              <S k="searchLoading" />
            </p>
          )}

          {result.inScope.length > 0 && (
            <ul id={listId} role="listbox" className="card divide-y divide-line overflow-hidden">
              {result.inScope.map((entry, i) => (
                <ResultRow key={entry.u} entry={entry} active={i === active} id={`${listId}-${i}`} />
              ))}
            </ul>
          )}

          {result.elsewhere.length > 0 && (
            <div className="mt-3">
              <p className="mb-1.5 px-1 text-sm font-semibold text-muted">
                <S k="otherCities" />
              </p>
              <ul className="card divide-y divide-line overflow-hidden">
                {result.elsewhere.map((entry, i) => (
                  <ResultRow key={entry.u} entry={entry} active={false} id={`${listId}-x${i}`} />
                ))}
              </ul>
            </div>
          )}

          {isZero && (
            <div className="card mt-3 border-amber/40 p-4">
              <p className="font-semibold text-ink">
                <S k="noResultsTitle" />
              </p>
              <p className="mt-1 text-sm text-muted">
                <S k="noResultsBody" />
              </p>
              <div className="mt-4">
                <RequestGuideWidget
                  key={`${trimmed}|${result.cityUsed}`}
                  defaultProcess={trimmed}
                  defaultCity={result.cityUsed}
                  compact
                />
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
