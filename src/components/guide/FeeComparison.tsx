import { Icon } from "@/components/Icon";
import { S, T } from "@/components/T";
import type { GuideDTO } from "@/lib/guide-data";
import { feeLabel, formatPKR } from "@/lib/reference";

/**
 * Official fee vs. typical agent demand, side by side. The core
 * anti-overcharging tool: a citizen can show this screen at the counter.
 */
export function FeeComparison({ g }: { g: GuideDTO }) {
  const hasAgent = g.agentFeeMin != null || g.agentFeeMax != null;
  const agentLow = g.agentFeeMin ?? g.agentFeeMax ?? 0;
  const agentHigh = g.agentFeeMax ?? g.agentFeeMin ?? 0;
  const saving = Math.max(0, agentHigh - g.officialFeeHeadline);
  const headline = g.fees.find((f) => f.isHeadline);

  return (
    <section aria-labelledby="fee-title" className="card overflow-hidden">
      <h2 id="fee-title" className="border-b border-line px-4 py-3 text-base font-bold text-ink">
        <S k="feeTitle" />
      </h2>

      <div className={`grid ${hasAgent ? "grid-cols-2" : "grid-cols-1"} divide-line [&>*+*]:border-s`}>
        <div className="bg-civic-tint p-4">
          <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-civic-dark">
            <Icon name="check" size={14} strokeWidth={2.5} />
            <S k="officialFee" />
          </p>
          <p className="num mt-1 text-[1.75rem] font-bold leading-tight text-civic-dark"><T en={feeLabel(g.officialFeeHeadline).en} ur={feeLabel(g.officialFeeHeadline).ur} /></p>
          {headline && (
            <p className="mt-1 text-xs text-ink">
              <T en={headline.labelEn} ur={headline.labelUr} />
            </p>
          )}
        </div>

        {hasAgent && (
          <div className="bg-amber-tint p-4">
            <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-amber">
              <Icon name="alert" size={14} strokeWidth={2.25} />
              <S k="agentDemand" />
            </p>
            <p className="num mt-1 text-[1.35rem] font-bold leading-tight text-danger sm:text-[1.75rem]">
              {agentLow === agentHigh ? formatPKR(agentHigh) : `${formatPKR(agentLow)}–${new Intl.NumberFormat("en-PK").format(agentHigh)}`}
              {g.agentFeeMin != null && g.agentFeeMax == null ? "+" : ""}
            </p>
          </div>
        )}
      </div>

      <div className="space-y-3 border-t border-line p-4 text-sm">
        {saving > 0 && (
          <p className="font-semibold text-ink">
            <S k="youSave" /> <span className="num text-civic-dark">{formatPKR(saving)}</span>
          </p>
        )}

        {g.paymentMethods.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-muted">
              <S k="payVia" />:
            </span>
            {g.paymentMethods.map((m) => (
              <span key={m} className="badge" lang="en" dir="ltr">
                {m}
              </span>
            ))}
          </div>
        )}

        {g.feeNoteEn && (
          <p className="text-muted">
            <T en={g.feeNoteEn} ur={g.feeNoteUr ?? g.feeNoteEn} />
          </p>
        )}

        {g.fees.length > 1 && (
          <details className="group rounded-md border border-line">
            <summary className="tap flex cursor-pointer list-none items-center justify-between px-3 font-semibold text-ink">
              <S k="allFees" />
              <Icon name="chevron" size={16} className="rotate-90 transition-transform group-open:-rotate-90" />
            </summary>
            <table className="w-full border-t border-line text-sm">
              <tbody className="divide-y divide-line">
                {g.fees.map((f) => (
                  <tr key={f.id} className={f.isHeadline ? "bg-civic-tint/60" : ""}>
                    <td className="px-3 py-2.5 align-top">
                      <span className="block text-ink">
                        <T en={f.labelEn} ur={f.labelUr} />
                      </span>
                      <span className={`text-xs ${f.kind === "OFFICIAL" ? "text-civic-dark" : "text-muted"}`}>
                        <S k={f.kind === "OFFICIAL" ? "feeOfficialTag" : "feeIncidentalTag"} />
                        {f.payAtEn && (
                          <>
                            {" · "}
                            <T en={f.payAtEn} ur={f.payAtUr ?? f.payAtEn} />
                          </>
                        )}
                      </span>
                    </td>
                    <td className="num whitespace-nowrap px-3 py-2.5 text-end align-top font-semibold text-ink">
                      {formatPKR(f.amount)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </details>
        )}
      </div>
    </section>
  );
}
