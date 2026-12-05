"use client";

import { useId, useState } from "react";
import { Icon } from "@/components/Icon";
import { S } from "@/components/T";
import { useCity } from "@/context/CityContext";
import { useLang } from "@/context/LanguageContext";
import { CITIES, PROVINCE_ORDER, PROVINCES, cityBySlug } from "@/lib/reference";

type State = "idle" | "sending" | "done" | "error" | "rate_limited" | "offline";

const OTHER = "__other";

export function RequestGuideWidget({
  defaultProcess = "",
  defaultCity,
  compact = false,
}: {
  defaultProcess?: string;
  defaultCity?: string;
  compact?: boolean;
}) {
  const { lang, t } = useLang();
  const { city: selectedCity } = useCity();
  const id = useId();

  const initialCity = [defaultCity, selectedCity].find((c) => c && c !== "all" && cityBySlug(c)) ?? "";
  const [citySlug, setCitySlug] = useState(initialCity);
  const [cityName, setCityName] = useState("");
  const [officeName, setOfficeName] = useState("");
  const [processName, setProcessName] = useState(defaultProcess);
  const [details, setDetails] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [state, setState] = useState<State>("idle");

  const reset = () => {
    setOfficeName("");
    setProcessName("");
    setDetails("");
    setState("idle");
  };

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!navigator.onLine) {
      setState("offline");
      return;
    }
    setState("sending");
    try {
      const res = await fetch("/api/guide-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          citySlug: citySlug && citySlug !== OTHER ? citySlug : undefined,
          cityName: citySlug === OTHER ? cityName : undefined,
          officeName,
          processName,
          details: details || undefined,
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

  if (state === "done") {
    return (
      <div className="flex flex-col items-start gap-3 rounded-md border border-civic/30 bg-civic-tint p-4" role="status">
        <p className="flex items-center gap-2 font-semibold text-ink">
          <Icon name="check" size={20} className="text-civic" strokeWidth={2.5} />
          <S k="requestThanks" />
        </p>
        <button type="button" onClick={reset} className="btn btn-secondary">
          <S k="requestAnother" />
        </button>
      </div>
    );
  }

  const errorKey =
    state === "error" ? "errorGeneric" : state === "rate_limited" ? "errorRateLimited" : state === "offline" ? "errorOffline" : null;

  return (
    <form onSubmit={submit} className="space-y-4" noValidate={false}>
      <div className={compact ? "grid gap-4 sm:grid-cols-2" : "grid gap-4 sm:grid-cols-2"}>
        <div>
          <label htmlFor={`${id}-city`} className="label">
            <S k="requestCity" />
          </label>
          <select
            id={`${id}-city`}
            required
            value={citySlug}
            onChange={(e) => setCitySlug(e.target.value)}
            className="field"
          >
            <option value="" disabled>
              —
            </option>
            {PROVINCE_ORDER.map((prov) => (
              <optgroup key={prov} label={PROVINCES[prov][lang]}>
                {CITIES.filter((c) => c.province === prov).map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {lang === "ur" ? c.ur : c.en}
                  </option>
                ))}
              </optgroup>
            ))}
            <option value={OTHER}>{t("requestCityOther")}</option>
          </select>
        </div>

        {citySlug === OTHER && (
          <div>
            <label htmlFor={`${id}-cityname`} className="label">
              <S k="requestCityName" />
            </label>
            <input
              id={`${id}-cityname`}
              required
              minLength={2}
              maxLength={60}
              value={cityName}
              onChange={(e) => setCityName(e.target.value)}
              className="field"
              autoComplete="address-level2"
            />
          </div>
        )}

        <div>
          <label htmlFor={`${id}-office`} className="label">
            <S k="requestOffice" />
          </label>
          <input
            id={`${id}-office`}
            required
            minLength={2}
            maxLength={120}
            value={officeName}
            onChange={(e) => setOfficeName(e.target.value)}
            placeholder={t("requestOfficeHint")}
            className="field"
          />
        </div>

        <div className={citySlug === OTHER ? "" : "sm:col-span-2"}>
          <label htmlFor={`${id}-process`} className="label">
            <S k="requestProcess" />
          </label>
          <input
            id={`${id}-process`}
            required
            minLength={3}
            maxLength={160}
            value={processName}
            onChange={(e) => setProcessName(e.target.value)}
            placeholder={t("requestProcessHint")}
            className="field"
          />
        </div>
      </div>

      {!compact && (
        <div>
          <label htmlFor={`${id}-details`} className="label">
            <S k="requestDetails" />
          </label>
          <textarea
            id={`${id}-details`}
            maxLength={1000}
            rows={3}
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            className="field"
          />
        </div>
      )}

      {/* Honeypot: hidden from people and screen readers, irresistible to bots. */}
      <div aria-hidden="true" className="absolute h-0 w-0 overflow-hidden" style={{ left: "-9999px" }}>
        <label htmlFor={`${id}-website`}>Website</label>
        <input
          id={`${id}-website`}
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      {errorKey && (
        <p className="flex items-center gap-2 text-sm font-medium text-danger" role="alert">
          <Icon name="alert" size={16} />
          <S k={errorKey} />
        </p>
      )}

      <button type="submit" disabled={state === "sending"} className="btn btn-primary w-full sm:w-auto">
        <S k={state === "sending" ? "requestSending" : "requestSubmit"} />
      </button>
    </form>
  );
}
