import { CategoryBrowser } from "@/components/home/CategoryBrowser";
import { RequestGuideWidget } from "@/components/home/RequestGuideWidget";
import { SearchBox } from "@/components/home/SearchBox";
import { Icon } from "@/components/Icon";
import { CitySelect } from "@/components/layout/CitySelect";
import { S } from "@/components/T";
import { getIndexEntries } from "@/lib/guides-data";
import { SITE, SITE_URL } from "@/lib/site";

// Static page, regenerated every 5 minutes (ISR).
export const revalidate = 300;

const WHY = [
  { icon: "check", title: "why1Title", body: "why1Body" },
  { icon: "id-card", title: "why2Title", body: "why2Body" },
  { icon: "pin", title: "why3Title", body: "why3Body" },
] as const;

export default async function HomePage() {
  const guides = await getIndexEntries();

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE.name,
    url: SITE_URL,
    description: SITE.descriptionEn,
    inLanguage: ["en-PK", "ur-PK"],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd).replace(/</g, "\\u003c") }}
      />

      {/* Action first: search is the first thing on screen, no marketing hero. */}
      <section className="border-b border-line bg-surface">
        <div className="mx-auto max-w-3xl px-4 pb-6 pt-6 sm:pt-10">
          <h1 className="text-[1.65rem] font-bold leading-tight tracking-tight text-ink sm:text-3xl">
            <S k="heroTitle" />
          </h1>
          <p className="mt-2 max-w-xl text-muted">
            <S k="heroBody" />
          </p>

          <div className="mt-5 grid gap-4 sm:grid-cols-[1fr_13rem] sm:items-start">
            <div className="order-2 sm:order-1">
              <SearchBox initialIndex={guides} />
            </div>
            <div className="order-1 sm:order-2">
              <CitySelect />
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-5xl space-y-12 px-4 py-8">
        <CategoryBrowser guides={guides} />

        <section aria-labelledby="why-title">
          <h2 id="why-title" className="mb-3 text-lg font-bold text-ink">
            <S k="whyTitle" />
          </h2>
          <ul className="grid gap-2.5 sm:grid-cols-3">
            {WHY.map((w) => (
              <li key={w.title} className="card flex gap-3 p-4">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-civic-tint text-civic">
                  <Icon name={w.icon} size={20} />
                </span>
                <span>
                  <span className="block font-semibold text-ink">
                    <S k={w.title} />
                  </span>
                  <span className="mt-0.5 block text-sm text-muted">
                    <S k={w.body} />
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section id="request" aria-labelledby="request-title" className="card scroll-mt-20 p-5 sm:p-6">
          <h2 id="request-title" className="text-lg font-bold text-ink">
            <S k="requestTitle" />
          </h2>
          <p className="mb-5 mt-1 text-sm text-muted">
            <S k="requestBody" />
          </p>
          <RequestGuideWidget />
        </section>
      </div>
    </>
  );
}
