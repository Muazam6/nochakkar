"use client";

import { useEffect, useState } from "react";
import { Icon } from "@/components/Icon";
import { S } from "@/components/T";
import { useLang } from "@/context/LanguageContext";

const key = (guideId: string, cycle: number) => `nc-verified:${guideId}:${cycle}`;

export function VerifyButton({ guideId, cycle, initialCount }: { guideId: string; cycle: number; initialCount: number }) {
  const { t } = useLang();
  const [count, setCount] = useState(initialCount);
  const [voted, setVoted] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      if (localStorage.getItem(key(guideId, cycle))) setVoted(true);
    } catch {
      /* ignore */
    }
  }, [guideId, cycle]);

  async function vote() {
    if (voted || busy) return;
    if (!navigator.onLine) {
      setError(t("errorOffline"));
      return;
    }
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ guideId }),
      });
      if (res.status === 429) {
        setError(t("errorRateLimited"));
        return;
      }
      if (!res.ok) throw new Error(String(res.status));
      const data = (await res.json()) as { count: number };
      setCount(Math.max(data.count, count));
      setVoted(true);
      try {
        localStorage.setItem(key(guideId, cycle), "1");
      } catch {
        /* ignore */
      }
    } catch {
      setError(t("errorGeneric"));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <button
        type="button"
        onClick={vote}
        disabled={busy}
        aria-pressed={voted}
        className={`tap inline-flex w-full items-center justify-between gap-3 rounded-md border px-3.5 py-2 text-start sm:w-auto ${
          voted ? "border-civic/40 bg-civic-tint" : "border-line-strong bg-surface hover:bg-canvas"
        }`}
      >
        <span className="flex items-center gap-2.5">
          <span
            className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
              voted ? "bg-civic text-white" : "border border-civic text-civic"
            }`}
          >
            <Icon name="check" size={16} strokeWidth={2.5} />
          </span>
          <span className="text-sm leading-snug">
            <span className="block font-semibold text-ink">
              <S k="verifiedBy" /> <span className="num">{count}</span> <S k="citizens" />
            </span>
            <span className="block text-xs text-muted">
              <S k={voted ? "verifyThanks" : "verifyCta"} />
            </span>
          </span>
        </span>
      </button>
      {error && (
        <p className="mt-1.5 text-xs font-medium text-danger" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
