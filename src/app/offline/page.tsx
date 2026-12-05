import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { S } from "@/components/T";
import { SavedGuides } from "./SavedGuides";

export const metadata: Metadata = {
  title: "Offline: saved guides",
  robots: { index: false },
};

export const dynamic = "force-static";

/** Precached by the service worker and shown when a page can't load offline. */
export default function OfflinePage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <span className="inline-flex h-12 w-12 items-center justify-center rounded-md bg-amber-tint text-amber">
        <Icon name="offline" size={26} />
      </span>
      <h1 className="mt-4 text-2xl font-bold text-ink">
        <S k="offlineTitle" />
      </h1>
      <p className="mt-2 text-muted">
        <S k="offlineBody" />
      </p>
      <SavedGuides />
      <Link href="/" className="btn btn-secondary mt-6">
        <S k="backHome" />
      </Link>
    </div>
  );
}
