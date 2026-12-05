"use client";

import { useId } from "react";
import { useCity } from "@/context/CityContext";
import { useLang } from "@/context/LanguageContext";
import { CITIES, PROVINCE_ORDER, PROVINCES } from "@/lib/reference";
import { Icon } from "@/components/Icon";

/**
 * Native <select>: the fastest, most accessible picker on budget Android,
 * and it opens the phone's own full-screen list. Grouped by province.
 */
export function CitySelect({ compact = false }: { compact?: boolean }) {
  const { city, setCity } = useCity();
  const { lang, t } = useLang();
  const id = useId();

  return (
    <div className={compact ? "" : "w-full"}>
      <label htmlFor={id} className={compact ? "sr-only" : "label"}>
        {t("cityLabel")}
      </label>
      <div className="relative">
        <Icon
          name="pin"
          size={18}
          className="pointer-events-none absolute top-1/2 -translate-y-1/2 text-civic [inset-inline-start:0.75rem]"
        />
        <select
          id={id}
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="field appearance-none font-medium [padding-inline-start:2.25rem] [padding-inline-end:2rem]"
        >
          <option value="all">{t("allPakistan")}</option>
          {PROVINCE_ORDER.map((prov) => (
            <optgroup key={prov} label={PROVINCES[prov][lang]}>
              {CITIES.filter((c) => c.province === prov).map((c) => (
                <option key={c.slug} value={c.slug}>
                  {lang === "ur" ? c.ur : c.en}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
        <Icon
          name="chevron"
          size={16}
          className="pointer-events-none absolute top-1/2 -translate-y-1/2 rotate-90 text-muted [inset-inline-end:0.75rem]"
        />
      </div>
    </div>
  );
}
