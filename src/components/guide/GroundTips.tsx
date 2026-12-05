import { Icon } from "@/components/Icon";
import { S, T } from "@/components/T";
import type { GuideDTO } from "@/lib/guide-data";

export function GroundTips({ tips }: { tips: GuideDTO["tips"] }) {
  if (tips.length === 0) return null;
  const sorted = [...tips].sort((a, b) => Number(b.isWarning) - Number(a.isWarning));
  return (
    <section aria-labelledby="tips-title">
      <h2 id="tips-title" className="mb-3 text-lg font-bold text-ink">
        <S k="tipsTitle" />
      </h2>
      <ul className="space-y-2">
        {sorted.map((tip) => (
          <li
            key={tip.id}
            className={`flex gap-3 rounded-md border p-3.5 text-[0.9375rem] ${
              tip.isWarning ? "border-danger/25 bg-danger-tint text-ink" : "border-line bg-surface text-ink"
            }`}
          >
            <Icon
              name={tip.isWarning ? "alert" : "check"}
              size={18}
              className={`mt-0.5 shrink-0 ${tip.isWarning ? "text-danger" : "text-civic"}`}
            />
            <span>
              <T en={tip.textEn} ur={tip.textUr} />
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function FaqList({ faqs }: { faqs: GuideDTO["faqs"] }) {
  if (faqs.length === 0) return null;
  return (
    <section aria-labelledby="faq-title">
      <h2 id="faq-title" className="mb-3 text-lg font-bold text-ink">
        <S k="faqTitle" />
      </h2>
      <div className="card divide-y divide-line overflow-hidden">
        {faqs.map((f) => (
          <details key={f.id} className="group">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 font-semibold text-ink">
              <T en={f.questionEn} ur={f.questionUr} />
              <Icon name="plus" size={18} className="shrink-0 text-muted transition-transform group-open:rotate-45" />
            </summary>
            <p className="px-4 pb-4 text-muted">
              <T en={f.answerEn} ur={f.answerUr} />
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
