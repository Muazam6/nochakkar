import Link from "next/link";
import { Icon } from "@/components/Icon";
import { S, T } from "@/components/T";
import type { GuideDTO } from "@/lib/guide-data";
import { STALE_AFTER_DAYS, daysSince, formatDate } from "@/lib/format";
import { PROVINCES } from "@/lib/reference";
import { VerifyButton } from "./VerifyButton";

function ScopeBadge({ g }: { g: GuideDTO }) {
  if (g.scope === "NATIONAL") return <span className="badge"><S k="national" /></span>;
  if (g.city) {
    const prov = PROVINCES[g.city.province];
    // "Islamabad, Islamabad Capital Territory" reads as a repeat: show the city alone.
    if (g.city.province === "ICT") return <span className="badge"><T en={g.city.nameEn} ur={g.city.nameUr} /></span>;
    return (
      <span className="badge">
        <T en={`${g.city.nameEn}, ${prov.en}`} ur={`${g.city.nameUr}، ${prov.ur}`} />
      </span>
    );
  }
  if (g.province) {
    const prov = PROVINCES[g.province];
    return <span className="badge"><T en={prov.en} ur={prov.ur} /></span>;
  }
  return null;
}

function Meta({ icon, label, children }: { icon: string; label: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="flex gap-2.5">
      <Icon name={icon} size={18} className="mt-0.5 shrink-0 text-muted" />
      <div className="min-w-0 text-sm">
        <div className="text-xs font-semibold uppercase tracking-wide text-subtle">{label}</div>
        <div className="text-ink">{children}</div>
      </div>
    </div>
  );
}

export function TrustHeader({ g }: { g: GuideDTO }) {
  const stale = !g.lastVerifiedAt || daysSince(g.lastVerifiedAt) > STALE_AFTER_DAYS;

  return (
    <header className="border-b border-line bg-surface">
      <div className="mx-auto max-w-3xl px-4 pb-5 pt-4">
        <nav aria-label="Breadcrumb" className="mb-3 text-sm text-muted">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <Link href="/" className="underline-offset-4 hover:underline">
                <S k="breadcrumbHome" />
              </Link>
            </li>
            <li aria-hidden="true">
              <Icon name="chevron" size={14} className="flip-rtl" />
            </li>
            <li>
              <Link href="/#categories-title" className="underline-offset-4 hover:underline">
                <T en={g.category.nameEn} ur={g.category.nameUr} />
              </Link>
            </li>
          </ol>
        </nav>

        <div className="mb-2 flex flex-wrap gap-1.5">
          <ScopeBadge g={g} />
          <span className="badge">
            <T en={g.category.nameEn} ur={g.category.nameUr} />
          </span>
        </div>

        <h1 className="text-[1.5rem] font-bold leading-tight tracking-tight text-ink sm:text-[1.875rem]">
          <T en={g.titleEn} ur={g.titleUr} />
        </h1>
        <p className="mt-2 text-muted">
          <T en={g.summaryEn} ur={g.summaryUr} />
        </p>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {g.office && (
            <Meta icon="pin" label={<S k="office" />}>
              <span className="font-semibold">
                <T en={g.office.nameEn} ur={g.office.nameUr} />
              </span>
              <span className="block text-muted">
                <T en={g.office.addressEn} ur={g.office.addressUr} />
              </span>
              {g.office.timingsEn && (
                <span className="block text-muted">
                  <S k="timings" />: <T en={g.office.timingsEn} ur={g.office.timingsUr ?? g.office.timingsEn} />
                </span>
              )}
              {g.office.mapsUrl && (
                <a
                  href={g.office.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex min-h-10 items-center gap-1 font-semibold text-civic underline underline-offset-4"
                >
                  <S k="openInMaps" />
                </a>
              )}
            </Meta>
          )}
          <div className="space-y-3">
            <Meta icon="search" label={<S k="timeNeeded" />}>
              <T en={g.estimatedTimeEn} ur={g.estimatedTimeUr} />
            </Meta>
            <Meta icon="check" label={<S k="lastVerified" />}>
              {g.lastVerifiedAt ? (
                <time dateTime={g.lastVerifiedAt} className="font-semibold">
                  <T en={formatDate(g.lastVerifiedAt, "en")} ur={formatDate(g.lastVerifiedAt, "ur")} />
                </time>
              ) : (
                <S k="notVerifiedYet" />
              )}
            </Meta>
          </div>
        </div>

        {stale && (
          <p className="mt-4 flex items-start gap-2 rounded-md border border-amber/40 bg-amber-tint p-3 text-sm text-ink" role="note">
            <Icon name="alert" size={18} className="mt-0.5 shrink-0 text-amber" />
            <S k="staleWarning" />
          </p>
        )}

        <div className="mt-4">
          <VerifyButton guideId={g.id} cycle={g.verificationCycle} initialCount={g.verifiedCount} />
        </div>
      </div>
    </header>
  );
}
