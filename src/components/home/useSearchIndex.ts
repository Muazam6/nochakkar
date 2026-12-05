"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { IndexEntry, SearchIndex } from "@/lib/search-types";

type Status = "idle" | "loading" | "ready" | "error";

// One copy per page load, shared by every component that searches.
let cache: IndexEntry[] | null = null;
let inflight: Promise<IndexEntry[]> | null = null;

async function fetchIndex(): Promise<IndexEntry[]> {
  if (cache) return cache;
  if (!inflight) {
    inflight = fetch("/search-index.json", { headers: { Accept: "application/json" } })
      .then((r) => {
        if (!r.ok) throw new Error(String(r.status));
        return r.json() as Promise<SearchIndex>;
      })
      .then((data) => {
        cache = Array.isArray(data.guides) ? data.guides : [];
        return cache;
      })
      .finally(() => {
        inflight = null;
      });
  }
  return inflight;
}

/**
 * Lazily loads the compact guide index. `initial` (rendered into the page by
 * the server) makes search work instantly; the fetch refreshes it.
 */
export function useSearchIndex(initial: IndexEntry[] = []) {
  const [entries, setEntries] = useState<IndexEntry[]>(cache ?? initial);
  const [status, setStatus] = useState<Status>(cache ? "ready" : initial.length ? "ready" : "idle");
  const started = useRef(false);

  const load = useCallback(() => {
    if (started.current) return;
    started.current = true;
    if (!cache) setStatus((s) => (s === "ready" ? s : "loading"));
    fetchIndex()
      .then((list) => {
        setEntries(list);
        setStatus("ready");
      })
      .catch(() => {
        setStatus((s) => (s === "ready" ? s : "error"));
        started.current = false; // allow retry on next focus
      });
  }, []);

  // Warm the index when the browser is idle, so the first keystroke is instant.
  useEffect(() => {
    const w = window as Window & { requestIdleCallback?: (cb: () => void) => number };
    if (w.requestIdleCallback) w.requestIdleCallback(load);
    else setTimeout(load, 1500);
  }, [load]);

  return { entries, status, load };
}
