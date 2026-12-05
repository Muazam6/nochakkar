import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DocumentChecklist } from "@/components/guide/DocumentChecklist";
import { FeeComparison } from "@/components/guide/FeeComparison";
import { GuideActions, type ShareData } from "@/components/guide/GuideActions";
import { FaqList, GroundTips } from "@/components/guide/GroundTips";
import { StepTimeline } from "@/components/guide/StepTimeline";
import { TrustHeader } from "@/components/guide/TrustHeader";
import { Icon } from "@/components/Icon";
import { S, T } from "@/components/T";
import { getGuide, getGuideParams } from "@/lib/guide-data";
import { guideJsonLd, toJsonLd } from "@/lib/jsonld";
import { formatPKR } from "@/lib/reference";
import { SITE_URL } from "@/lib/site";

// SSG + ISR: every published guide is pre-rendered at build; new guides render
// on first request and are then cached. Admin saves revalidate instantly.
export const revalidate = 3600;
export const dynamicParams = true;

type Params = { scope: string; slug: string };

const SAFE_SEGMENT = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export async function generateStaticParams(): Promise<Params[]> {
  return getGuideParams();
}

async function load(params: Promise<Params>) {
  const { scope, slug } = await params;
  if (!SAFE_SEGMENT.test(scope) || !SAFE_SEGMENT.test(slug) || scope.length > 40 || slug.length > 80) return null;
  try {
    return await getGuide(scope, slug);
  } catch (err) {
    console.error("[guide page]", err instanceof Error ? err.message : err);
    throw err; // let ISR keep serving the last good version
  }
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const g = await load(params);
  if (!g) return { title: "Guide not found", robots: { index: false } };

  const place = g.city ? ` in ${g.city.nameEn}` : "";
  const title = g.officialFeeHeadline === 0 ? `${g.titleEn}: free, step by step` : `${g.titleEn}: official fee ${formatPKR(g.officialFeeHeadline)}`;
  const description = `${g.summaryEn.slice(0, 120).trim()}… Documents, counters and tips${place}. ${g.titleUr}`.slice(0, 300);
  const url = `${SITE_URL}/guide/${g.scopeKey}/${g.slug}`;

  return {
    title,
    description,
    keywords: g.keywords,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title,
      description,
      locale: "en_PK",
      alternateLocale: ["ur_PK"],
      modifiedTime: g.lastVerifiedAt ?? g.updatedAt,
    },
    other: g.lastVerifiedAt ? { "last-verified": g.lastVerifiedAt } : undefined,
  };
}

export default async function GuidePage({ params }: { params: Promise<Params> }) {
  const g = await load(params);
  if (!g) notFound();

  const share: ShareData = {
    url: `${SITE_URL}/guide/${g.scopeKey}/${g.slug}`,
    titleEn: g.titleEn,
    titleUr: g.titleUr,
    officialFee: g.officialFeeHeadline,
    officeEn: g.office?.nameEn ?? null,
    officeUr: g.office?.nameUr ?? null,
    documents: g.documents.map((d) => ({ en: d.labelEn, ur: d.labelUr, qty: d.quantity, original: d.isOriginal })),
  };

  return (
    <article>
      {guideJsonLd(g).map((obj, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(obj) }} />
      ))}

      <TrustHeader g={g} />

      <div className="mx-auto max-w-3xl space-y-8 px-4 py-6">
        <div className="space-y-2">
          <FeeComparison g={g} />
          <a
            href="#report-overcharge"
            className="inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-amber underline underline-offset-4"
          >
            <Icon name="alert" size={16} />
            <S k="overchargedCta" />
          </a>
        </div>

        {g.eligibilityEn && (
          <section aria-labelledby="elig-title" className="card p-4">
            <h2 id="elig-title" className="text-base font-bold text-ink">
              <S k="eligibilityTitle" />
            </h2>
            <p className="mt-1.5 text-muted">
              <T en={g.eligibilityEn} ur={g.eligibilityUr ?? g.eligibilityEn} />
            </p>
          </section>
        )}

        <DocumentChecklist guideId={g.id} documents={g.documents} />
        <StepTimeline steps={g.steps} />
        <GroundTips tips={g.tips} />
        <FaqList faqs={g.faqs} />

        {g.sourceUrls.length > 0 && (
          <section aria-labelledby="sources-title" className="text-sm">
            <h2 id="sources-title" className="mb-1.5 font-semibold text-muted">
              <S k="sourcesTitle" />
            </h2>
            <ul className="space-y-1">
              {g.sourceUrls.map((u) => {
                let host = u;
                try {
                  host = new URL(u).hostname.replace(/^www\./, "");
                } catch {
                  /* show raw */
                }
                return (
                  <li key={u}>
                    <a
                      href={u}
                      target="_blank"
                      rel="noopener noreferrer nofollow"
                      className="inline-flex min-h-9 items-center break-all text-ink underline underline-offset-4"
                      lang="en"
                      dir="ltr"
                    >
                      {host}
                    </a>
                  </li>
                );
              })}
            </ul>
          </section>
        )}
      </div>

      <GuideActions guideId={g.id} share={share} />
    </article>
  );
}
