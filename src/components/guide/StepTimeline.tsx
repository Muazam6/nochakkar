import { Icon } from "@/components/Icon";
import { S, T } from "@/components/T";
import type { GuideDTO } from "@/lib/guide-data";

export function StepTimeline({ steps }: { steps: GuideDTO["steps"] }) {
  return (
    <section aria-labelledby="steps-title">
      <h2 id="steps-title" className="mb-3 text-lg font-bold text-ink">
        <S k="stepsTitle" />
      </h2>
      <ol className="relative space-y-3">
        {steps.map((s, i) => (
          <li key={s.id} id={`step-${s.order}`} className="relative scroll-mt-20 ps-12">
            {/* Connector line */}
            {i < steps.length - 1 && (
              <span aria-hidden="true" className="absolute bottom-[-0.75rem] top-10 w-px bg-line-strong [inset-inline-start:1.0625rem]" />
            )}
            <span
              aria-hidden="true"
              className="num absolute top-0 inline-flex h-9 w-9 items-center justify-center rounded-full bg-ink text-sm font-bold text-white [inset-inline-start:0]"
            >
              {s.order}
            </span>
            <div className="card p-4">
              <h3 className="font-semibold text-ink">
                <span className="sr-only">
                  <S k="step" /> {s.order}:{" "}
                </span>
                <T en={s.titleEn} ur={s.titleUr} />
              </h3>
              {s.counterEn && (
                <p className="mt-1.5">
                  <span className="badge border-ink/20 bg-surface text-ink">
                    <Icon name="pin" size={12} />
                    <S k="counter" />: <T en={s.counterEn} ur={s.counterUr ?? s.counterEn} />
                  </span>
                </p>
              )}
              <p className="mt-2 text-[0.9375rem] text-muted">
                <T en={s.bodyEn} ur={s.bodyUr} />
              </p>
              {s.tipEn && (
                <p className="mt-3 flex gap-2 rounded-md bg-amber-tint px-3 py-2 text-sm text-ink">
                  <Icon name="alert" size={16} className="mt-0.5 shrink-0 text-amber" />
                  <span>
                    <span className="font-semibold">
                      <S k="tip" />:
                    </span>{" "}
                    <T en={s.tipEn} ur={s.tipUr ?? s.tipEn} />
                  </span>
                </p>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
