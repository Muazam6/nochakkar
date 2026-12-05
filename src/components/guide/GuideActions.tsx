"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/Icon";
import { S } from "@/components/T";
import { useLang } from "@/context/LanguageContext";
import { strings } from "@/i18n/strings";
import { formatPKR } from "@/lib/reference";
import { ReportModal, type ReportModalHandle } from "./ReportModal";

export interface ShareData {
  url: string;
  titleEn: string;
  titleUr: string;
  officialFee: number;
  officeEn: string | null;
  officeUr: string | null;
  documents: Array<{ en: string; ur: string; qty: number; original: boolean }>;
}

/** Plain-text checklist that reads well inside a WhatsApp bubble. */
export function buildShareText(d: ShareData, lang: "en" | "ur"): string {
  const L = (k: keyof typeof strings) => strings[k][lang];
  const lines = [
    `*${lang === "ur" ? d.titleUr : d.titleEn}*`,
    `${L("officialFee")}: ${formatPKR(d.officialFee)}`,
  ];
  const office = lang === "ur" ? d.officeUr : d.officeEn;
  if (office) lines.push(`${L("office")}: ${office}`);
  lines.push("", `*${L("shareChecklist")}:*`);
  for (const doc of d.documents) {
    const extras = [doc.qty > 1 ? `×${doc.qty}` : "", doc.original ? `(${L("docOriginal")})` : ""].filter(Boolean).join(" ");
    lines.push(`☐ ${lang === "ur" ? doc.ur : doc.en}${extras ? ` ${extras}` : ""}`);
  }
  lines.push("", `${L("shareFooter")}:`, d.url);
  return lines.join("\n");
}

/**
 * Sticky bottom action bar: reachable with the thumb on a phone and always
 * visible while scrolling through steps in a queue.
 */
export function GuideActions({ guideId, share }: { guideId: string; share: ShareData }) {
  const { lang } = useLang();
  const reportRef = useRef<ReportModalHandle>(null);
  const [saved, setSaved] = useState(false);
  const [swReady, setSwReady] = useState(false);

  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;
    navigator.serviceWorker.ready.then(() => setSwReady(true)).catch(() => undefined);
  }, []);

  // Deep link from the fee box: #report-overcharge opens the form pre-set.
  useEffect(() => {
    const onHash = () => {
      if (window.location.hash === "#report-overcharge") {
        reportRef.current?.open("AGENT_OVERCHARGE");
        history.replaceState(null, "", window.location.pathname);
      }
    };
    onHash();
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const waHref = `https://wa.me/?text=${encodeURIComponent(buildShareText(share, lang))}`;

  const saveOffline = async () => {
    const reg = await navigator.serviceWorker?.ready.catch(() => undefined);
    reg?.active?.postMessage({ type: "CACHE_URL", url: window.location.pathname });
    setSaved(true);
  };

  return (
    <>
      <div className="guide-actions fixed inset-x-0 bottom-0 z-30 border-t border-line bg-surface/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-sm">
        <div className="mx-auto flex max-w-3xl gap-2 px-4 py-2.5">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn flex-1 bg-[#128C4B] text-white hover:bg-[#0f7a41]"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2c0 1.3.9 2.5 1 2.7.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.4-.2z" />
            </svg>
            <S k="shareWhatsApp" />
          </a>
          <button type="button" onClick={() => reportRef.current?.open()} className="btn btn-secondary">
            <Icon name="alert" size={18} className="text-amber" />
            <span className="hidden sm:inline">
              <S k="reportChange" />
            </span>
            <span className="sr-only sm:hidden">
              <S k="reportChange" />
            </span>
          </button>
          {swReady && (
            <button type="button" onClick={saveOffline} disabled={saved} className="btn btn-secondary" aria-live="polite">
              <Icon name={saved ? "check" : "download"} size={18} className={saved ? "text-civic" : "text-muted"} />
              <span className="hidden sm:inline">
                <S k={saved ? "savedOffline" : "saveOffline"} />
              </span>
              <span className="sr-only sm:hidden">
                <S k={saved ? "savedOffline" : "saveOffline"} />
              </span>
            </button>
          )}
        </div>
      </div>
      <ReportModal ref={reportRef} guideId={guideId} />
    </>
  );
}
