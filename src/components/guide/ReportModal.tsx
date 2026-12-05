"use client";

import { forwardRef, useId, useImperativeHandle, useRef, useState } from "react";
import { Icon } from "@/components/Icon";
import { S } from "@/components/T";
import { useLang } from "@/context/LanguageContext";
import type { StringKey } from "@/i18n/strings";
import { REPORT_TYPES as reportTypes } from "@/lib/constants";

export interface ReportModalHandle {
  open: (type?: (typeof reportTypes)[number]) => void;
}

type State = "idle" | "sending" | "done" | "error" | "rate_limited" | "offline";

/**
 * Native <dialog>: focus trapping, Esc to close and the backdrop come from
 * the browser, with no modal library in the bundle.
 */
export const ReportModal = forwardRef<ReportModalHandle, { guideId: string }>(function ReportModal({ guideId }, ref) {
  const { lang, t } = useLang();
  const id = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);

  const [type, setType] = useState<(typeof reportTypes)[number]>("FEE_CHANGE");
  const [message, setMessage] = useState("");
  const [fee, setFee] = useState("");
  const [visitedOn, setVisitedOn] = useState("");
  const [contact, setContact] = useState("");
  const [website, setWebsite] = useState("");
  const [state, setState] = useState<State>("idle");

  useImperativeHandle(ref, () => ({
    open: (initialType) => {
      if (initialType) setType(initialType);
      if (state === "done") {
        setMessage("");
        setFee("");
        setVisitedOn("");
        setContact("");
        setState("idle");
      }
      dialogRef.current?.showModal();
    },
  }));

  const close = () => dialogRef.current?.close();

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!navigator.onLine) return setState("offline");
    setState("sending");
    const feeNum = fee.trim() ? Number(fee.replace(/[^\d]/g, "")) : undefined;
    try {
      const res = await fetch("/api/report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          guideId,
          type,
          message,
          reportedFee: Number.isFinite(feeNum) ? feeNum : undefined,
          visitedOn: visitedOn || undefined,
          contact: contact || undefined,
          locale: lang,
          website: website || undefined,
        }),
      });
      if (res.status === 429) setState("rate_limited");
      else setState(res.ok ? "done" : "error");
    } catch {
      setState("error");
    }
  }

  const today = new Date().toISOString().slice(0, 10);
  const errorKey: StringKey | null =
    state === "error" ? "errorGeneric" : state === "rate_limited" ? "errorRateLimited" : state === "offline" ? "errorOffline" : null;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={`${id}-title`}
      className="m-0 mt-auto max-h-[92dvh] w-full max-w-none overflow-y-auto rounded-t-xl border border-line bg-surface p-0 text-ink backdrop:bg-ink/50 sm:m-auto sm:max-w-lg sm:rounded-xl"
      onClick={(e) => {
        if (e.target === dialogRef.current) close(); // tap on backdrop
      }}
    >
      <div className="sticky top-0 flex items-center justify-between border-b border-line bg-surface px-4 py-2">
        <h2 id={`${id}-title`} className="text-base font-bold">
          <S k="reportTitle" />
        </h2>
        <button type="button" onClick={close} className="tap inline-flex items-center justify-center text-muted" aria-label={t("close")}>
          <Icon name="x" size={20} />
        </button>
      </div>

      {state === "done" ? (
        <div className="space-y-4 p-5" role="status">
          <p className="flex items-center gap-2 font-semibold">
            <Icon name="check" size={20} className="text-civic" strokeWidth={2.5} />
            <S k="reportThanks" />
          </p>
          <button type="button" onClick={close} className="btn btn-secondary w-full">
            <S k="close" />
          </button>
        </div>
      ) : (
        <form onSubmit={submit} className="space-y-4 p-4">
          <p className="text-sm text-muted">
            <S k="reportIntro" />
          </p>

          <fieldset>
            <legend className="label">
              <S k="reportType" />
            </legend>
            <div className="grid gap-2">
              {reportTypes.map((rt) => (
                <label
                  key={rt}
                  className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-md border px-3 ${
                    type === rt ? "border-ink bg-canvas" : "border-line"
                  }`}
                >
                  <input
                    type="radio"
                    name={`${id}-type`}
                    value={rt}
                    checked={type === rt}
                    onChange={() => setType(rt)}
                    className="h-5 w-5 accent-[#0F172A]"
                  />
                  <span className="text-sm font-medium">
                    <S k={`reportType_${rt}` as StringKey} />
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <div>
            <label htmlFor={`${id}-msg`} className="label">
              <S k="reportMessage" />
            </label>
            <textarea
              id={`${id}-msg`}
              required
              minLength={5}
              maxLength={1500}
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="field"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {(type === "FEE_CHANGE" || type === "AGENT_OVERCHARGE") && (
              <div>
                <label htmlFor={`${id}-fee`} className="label">
                  <S k="reportFee" />
                </label>
                <input
                  id={`${id}-fee`}
                  inputMode="numeric"
                  pattern="[0-9,]*"
                  maxLength={10}
                  value={fee}
                  onChange={(e) => setFee(e.target.value)}
                  className="field num"
                  dir="ltr"
                />
              </div>
            )}
            <div>
              <label htmlFor={`${id}-date`} className="label">
                <S k="reportVisited" />
              </label>
              <input
                id={`${id}-date`}
                type="date"
                max={today}
                value={visitedOn}
                onChange={(e) => setVisitedOn(e.target.value)}
                className="field"
              />
            </div>
          </div>

          <div>
            <label htmlFor={`${id}-contact`} className="label">
              <S k="reportContact" />
            </label>
            <input
              id={`${id}-contact`}
              maxLength={120}
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              className="field"
              dir="ltr"
              autoComplete="email"
            />
          </div>

          <div aria-hidden="true" className="absolute h-0 w-0 overflow-hidden" style={{ left: "-9999px" }}>
            <label htmlFor={`${id}-website`}>Website</label>
            <input id={`${id}-website`} tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
          </div>

          {errorKey && (
            <p className="flex items-center gap-2 text-sm font-medium text-danger" role="alert">
              <Icon name="alert" size={16} />
              <S k={errorKey} />
            </p>
          )}

          <div className="flex gap-2">
            <button type="submit" disabled={state === "sending"} className="btn btn-primary flex-1">
              <S k={state === "sending" ? "requestSending" : "reportSubmit"} />
            </button>
            <button type="button" onClick={close} className="btn btn-secondary">
              <S k="cancel" />
            </button>
          </div>
        </form>
      )}
    </dialog>
  );
});
