import type { GuideDTO } from "@/lib/guide-data";
import { SITE, SITE_URL } from "@/lib/site";

/**
 * Serialises JSON-LD for an inline <script>. Escaping "<" prevents any value
 * (including admin-entered text) from closing the script tag.
 */
export function toJsonLd(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(new RegExp("\u2028", "g"), "\\u2028")
    .replace(new RegExp("\u2029", "g"), "\\u2029");
}

export function guideJsonLd(g: GuideDTO) {
  const url = `${SITE_URL}/guide/${g.scopeKey}/${g.slug}`;

  const howTo = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "@id": `${url}#howto`,
    name: g.titleEn,
    alternateName: g.titleUr,
    description: g.summaryEn,
    url,
    inLanguage: ["en-PK", "ur-PK"],
    ...(g.lastVerifiedAt ? { dateModified: g.lastVerifiedAt } : {}),
    estimatedCost: {
      "@type": "MonetaryAmount",
      currency: "PKR",
      value: g.officialFeeHeadline,
    },
    supply: g.documents.map((d) => ({ "@type": "HowToSupply", name: d.labelEn })),
    step: g.steps.map((s) => ({
      "@type": "HowToStep",
      position: s.order,
      name: s.titleEn,
      text: s.bodyEn,
      url: `${url}#step-${s.order}`,
    })),
    publisher: { "@type": "Organization", name: SITE.name, url: SITE_URL },
  };

  const faq =
    g.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "@id": `${url}#faq`,
          mainEntity: g.faqs.map((f) => ({
            "@type": "Question",
            name: f.questionEn,
            acceptedAnswer: { "@type": "Answer", text: f.answerEn },
          })),
        }
      : null;

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: g.category.nameEn, item: `${SITE_URL}/#categories-title` },
      { "@type": "ListItem", position: 3, name: g.titleEn, item: url },
    ],
  };

  return [howTo, faq, breadcrumb].filter(Boolean);
}
