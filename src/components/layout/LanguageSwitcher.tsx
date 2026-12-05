"use client";

import { useLang } from "@/context/LanguageContext";
import { Icon } from "@/components/Icon";

/**
 * Shows the *other* language's name in its own script, the convention
 * people recognise: "اردو" on the English page, "English" on the Urdu page.
 */
export function LanguageSwitcher() {
  const { toggle, t } = useLang();
  return (
    <button
      type="button"
      onClick={toggle}
      className="tap inline-flex items-center gap-2 rounded-md border border-line px-3 font-semibold text-ink hover:bg-canvas"
      aria-label={t("languageLabel")}
    >
      <Icon name="globe" size={18} className="text-muted" />
      {/* System font on purpose: loading the 160 KB Nastaliq font just for this
          label would cost English readers on 3G. Android ships an Urdu-capable font. */}
      <span className="t-en" lang="ur" style={{ fontFamily: "system-ui, sans-serif", lineHeight: 1.6 }}>
        اردو
      </span>
      <span className="t-ur" lang="en">
        English
      </span>
    </button>
  );
}
