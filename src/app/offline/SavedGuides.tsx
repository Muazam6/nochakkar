"use client";

import { useEffect, useState } from "react";
import { Icon } from "@/components/Icon";
import { S } from "@/components/T";

interface Saved {
  path: string;
  title: string;
}

/** Lists guide pages the service worker has cached on this phone. */
export function SavedGuides() {
  const [saved, setSaved] = useState<Saved[] | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      if (!("caches" in window)) return setSaved([]);
      const found: Saved[] = [];
      for (const name of await caches.keys()) {
        if (!name.startsWith("nc-pages-")) continue;
        const cache = await caches.open(name);
        for (const req of await cache.keys()) {
          const url = new URL(req.url);
          if (!url.pathname.startsWith("/guide/") || found.some((f) => f.path === url.pathname)) continue;
          let title = url.pathname.split("/").pop()?.replace(/-/g, " ") ?? url.pathname;
          try {
            const html = await (await cache.match(req))?.text();
            const m = html?.match(/<title>([^<]+)<\/title>/i);
            if (m?.[1]) title = m[1].replace(/\s*\|\s*NoChakkar\.com$/, "");
          } catch {
            /* keep slug-based title */
          }
          found.push({ path: url.pathname, title });
        }
      }
      if (!cancelled) setSaved(found);
    })().catch(() => !cancelled && setSaved([]));
    return () => {
      cancelled = true;
    };
  }, []);

  if (saved === null) return null;
  if (saved.length === 0) {
    return (
      <p className="card mt-5 p-4 text-sm text-muted">
        <S k="offlineNone" />
      </p>
    );
  }

  return (
    <ul className="card mt-5 divide-y divide-line overflow-hidden">
      {saved.map((s) => (
        <li key={s.path}>
          {/* Plain <a>: a full navigation lets the service worker serve the cached page. */}
          <a href={s.path} className="flex min-h-14 items-center justify-between gap-3 px-4 py-2.5 hover:bg-canvas">
            <span className="font-semibold capitalize text-ink" lang="en" dir="auto">
              {s.title}
            </span>
            <Icon name="chevron" size={18} className="flip-rtl shrink-0 text-subtle" />
          </a>
        </li>
      ))}
    </ul>
  );
}
