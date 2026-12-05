/* NoChakkar.com service worker
 *
 * Goal: a guide someone opened at home must still open inside a government
 * building with no signal.
 *
 * Strategies
 *  - /_next/static/*, /icons/*, fonts   → cache-first (immutable, hashed)
 *  - /guide/* pages, /search-index.json → stale-while-revalidate (instant from cache,
 *                                         refreshed in the background when online)
 *  - other same-origin pages            → network-first, fall back to cache, then /offline
 *  - /api/*, /admin/*, non-GET          → never touched (always network)
 *
 * Bump VERSION to force old caches out on deploy.
 */

const VERSION = "v1";
const STATIC_CACHE = `nc-static-${VERSION}`;
const PAGE_CACHE = `nc-pages-${VERSION}`;
const MAX_PAGE_ENTRIES = 60;

const PRECACHE_URLS = [
  "/",
  "/offline",
  "/search-index.json",
  "/manifest.json",
  "/icons/icon-192.png",
  "/icons/icon.svg",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(PAGE_CACHE);
      // Add individually so one missing URL doesn't abort the whole install.
      await Promise.all(
        PRECACHE_URLS.map((url) =>
          cache.add(new Request(url, { cache: "reload" })).catch(() => undefined),
        ),
      );
      await self.skipWaiting();
    })(),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter((k) => k.startsWith("nc-") && k !== STATIC_CACHE && k !== PAGE_CACHE)
          .map((k) => caches.delete(k)),
      );
      if (self.registration.navigationPreload) {
        await self.registration.navigationPreload.enable().catch(() => undefined);
      }
      await self.clients.claim();
    })(),
  );
});

/** Keep the page cache bounded so budget phones don't fill up. */
async function trimCache(cacheName, maxEntries) {
  const cache = await caches.open(cacheName);
  const keys = await cache.keys();
  if (keys.length <= maxEntries) return;
  await Promise.all(keys.slice(0, keys.length - maxEntries).map((k) => cache.delete(k)));
}

function isCacheableResponse(res) {
  return res && res.ok && res.type === "basic";
}

async function cacheFirst(request) {
  const cache = await caches.open(STATIC_CACHE);
  const cached = await cache.match(request);
  if (cached) return cached;
  const res = await fetch(request);
  if (isCacheableResponse(res)) cache.put(request, res.clone());
  return res;
}

async function staleWhileRevalidate(event) {
  const { request } = event;
  const cache = await caches.open(PAGE_CACHE);
  const cached = await cache.match(request, { ignoreSearch: true });

  const network = (async () => {
    try {
      const preload = await event.preloadResponse;
      const res = preload || (await fetch(request));
      if (isCacheableResponse(res)) {
        await cache.put(request, res.clone());
        trimCache(PAGE_CACHE, MAX_PAGE_ENTRIES);
      }
      return res;
    } catch {
      return undefined;
    }
  })();

  if (cached) {
    event.waitUntil(network);
    return cached;
  }
  return (await network) || (await cache.match("/offline")) || Response.error();
}

async function networkFirst(event) {
  const { request } = event;
  const cache = await caches.open(PAGE_CACHE);
  try {
    const preload = await event.preloadResponse;
    const res = preload || (await fetch(request));
    if (isCacheableResponse(res)) {
      await cache.put(request, res.clone());
      trimCache(PAGE_CACHE, MAX_PAGE_ENTRIES);
    }
    return res;
  } catch {
    return (
      (await cache.match(request, { ignoreSearch: true })) ||
      (await cache.match("/offline")) ||
      Response.error()
    );
  }
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith("/api/") || url.pathname.startsWith("/admin")) return;

  if (
    url.pathname.startsWith("/_next/static/") ||
    url.pathname.startsWith("/icons/") ||
    url.pathname.startsWith("/fonts/")
  ) {
    event.respondWith(cacheFirst(request));
    return;
  }

  // The guide index powers search; keeping it cached means search works offline.
  if (url.pathname === "/search-index.json") {
    event.respondWith(staleWhileRevalidate(event));
    return;
  }

  // React Server Component payloads for client-side navigation between guides.
  const isRsc = request.headers.get("RSC") === "1" || url.searchParams.has("_rsc");

  if (request.mode === "navigate" || isRsc) {
    if (url.pathname.startsWith("/guide/")) {
      event.respondWith(staleWhileRevalidate(event));
    } else {
      event.respondWith(networkFirst(event));
    }
  }
});

/** Lets the page ask the SW to save a guide explicitly ("Save for offline"). */
self.addEventListener("message", (event) => {
  const data = event.data || {};
  if (data.type === "CACHE_URL" && typeof data.url === "string") {
    const url = new URL(data.url, self.location.origin);
    if (url.origin !== self.location.origin || !url.pathname.startsWith("/guide/")) return;
    event.waitUntil(
      caches
        .open(PAGE_CACHE)
        .then((cache) => cache.add(url.pathname))
        .catch(() => undefined),
    );
  }
  if (data.type === "SKIP_WAITING") self.skipWaiting();
});
