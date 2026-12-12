import { siteConfig } from "./site-config";
import type { ConditionData } from "./conditions-data";
import { CHEONGNYANGNI_ID, PHYSICIAN_ID } from "./medical-schema";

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
    // reviewedBy/publisher는 layout.tsx의 MedicalClinic JSON-LD에 이미 정의된
    // 동일 엔티티를 @id로 참조한다(명칭이 페이지마다 다르게 적히는 충돌 방지).
    // 이 페이지만 단독으로 크롤링되는 경우에도 식별이 되도록 핵심 속성(name 등)은
    // siteConfig에서 그대로 가져와 함께 적어준다 — 값 자체는 완전히 같은 한 곳에서
    // 나오므로 같은 엔티티를 가리키는 데 문제가 없다.
    reviewedBy: {
      "@id": PHYSICIAN_ID,
      "@type": "Physician",
      name: siteConfig.directorName,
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
      "@id": CHEONGNYANGNI_ID,
      "@type": "MedicalClinic",
      name: siteConfig.legalName,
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
