import { siteConfig } from "./site-config";
import type { ConditionData } from "./conditions-data";

const PUBLISHED_DATE = "2026-11-03";

// /conditions/[slug] 페이지용 MedicalWebPage + FAQPage JSON-LD.
// 평점(AggregateRating)이나 검증되지 않은 임상 수치는 포함하지 않는다.
export function buildConditionJsonLd(condition: ConditionData) {
  const url = `${siteConfig.siteUrl}/conditions/${condition.slug}`;

  const medicalWebPage = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    name: condition.title,
    url,
    description: condition.description,
    inLanguage: "ko-KR",
    lastReviewed: PUBLISHED_DATE,
    reviewedBy: {
      "@type": "Physician",
      name: siteConfig.directorName,
      medicalSpecialty: "Anesthesia",
    },
    about: {
      "@type": condition.schemaType,
      name: condition.fullName,
    },
    specialty: "Anesthesia",
    audience: {
      "@type": "MedicalAudience",
      audienceType: "Patient",
    },
    publisher: {
      "@type": "MedicalClinic",
      name: `${siteConfig.name} 청량리점`,
      url: siteConfig.siteUrl,
    },
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "홈", item: siteConfig.siteUrl },
        {
          "@type": "ListItem",
          position: 2,
          name: "질환정보",
          item: `${siteConfig.siteUrl}/conditions`,
        },
        { "@type": "ListItem", position: 3, name: condition.name, item: url },
      ],
    },
  };

  const faqPage = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: condition.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return [medicalWebPage, faqPage];
}
