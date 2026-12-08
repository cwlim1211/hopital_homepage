import { siteConfig } from "./site-config";

// 화이팅통증의학과의원 청량리점 + 관계사 2곳에 대한 의료기관/의료진 구조화 데이터(JSON-LD).
// 모두 실제 홈페이지(지점안내 섹션 등)에 표시된 검증된 정보만 사용하며,
// 전화번호·사업자등록번호가 확인되지 않은 관계사는 해당 필드를 비워둔다.
// 평점, 후기, 치료 효과 보장 등 의료광고법상 문제될 수 있는 정보는 포함하지 않는다.

const PHYSICIAN_ID = `${siteConfig.siteUrl}/#physician-director`;
const CHEONGNYANGNI_ID = `${siteConfig.siteUrl}/#clinic-cheongnyangni`;
const GWANGHWAMUN_ID = `${siteConfig.siteUrl}/#clinic-gwanghwamun`;
const YEOKSAM_ID = `${siteConfig.siteUrl}/#clinic-yeoksam`;

// 대표원장 — About 섹션(학력/경력/수상/학회활동)에 실제 표시되는 내용만 반영.
const physicianJsonLd = {
  "@type": "Physician",
  "@id": PHYSICIAN_ID,
  name: siteConfig.directorName,
  honorificPrefix: "대표원장",
  medicalSpecialty: "Anesthesia",
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "서울대학교",
  },
  memberOf: [
    { "@type": "Organization", name: "대한마취통증의학회" },
    { "@type": "Organization", name: "세계통증학회(WIP)" },
    { "@type": "Organization", name: "대한척추통증학회" },
    { "@type": "Organization", name: "대한통증연구학회" },
  ],
  worksFor: { "@id": CHEONGNYANGNI_ID },
};

// 화이팅통증의학과의원 청량리점 — 이 도메인(www.fightingpain.co.kr)이 실제로 대표하는 지점.
// 전화번호·사업자등록번호·진료시간 등은 사이트에 표시된 값 그대로 사용.
const cheongnyangniJsonLd = {
  "@type": "MedicalClinic",
  "@id": CHEONGNYANGNI_ID,
  name: `${siteConfig.name} 청량리점`,
  alternateName: siteConfig.nameEn,
  url: siteConfig.siteUrl,
  logo: `${siteConfig.siteUrl}/logo.png`,
  image: `${siteConfig.siteUrl}/hero-photo.png`,
  telephone: siteConfig.phone,
  taxID: siteConfig.businessNumber,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${siteConfig.address} ${siteConfig.addressDetail}`,
    addressLocality: "동대문구",
    addressRegion: "서울특별시",
    addressCountry: "KR",
  },
  hasMap: siteConfig.naverMapSearchUrl,
  medicalSpecialty: ["Anesthesia", "Musculoskeletal"],
  isAcceptingNewPatients: true,
  employee: { "@id": PHYSICIAN_ID },
  sameAs: [siteConfig.naverBlogUrl, siteConfig.naverTvUrl, siteConfig.youtubeUrl],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Thursday"],
      opens: "09:00",
      closes: "13:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Thursday"],
      opens: "14:00",
      closes: "20:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Tuesday", "Wednesday", "Friday"],
      opens: "09:00",
      closes: "13:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Tuesday", "Wednesday", "Friday"],
      opens: "14:00",
      closes: "19:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Saturday"],
      opens: "09:00",
      closes: "14:00",
    },
  ],
};

// 화이팅통증의학과 광화문점 — 별도 사업자. 홈페이지에 전화번호·사업자등록번호가
// 공개되어 있지 않아 해당 필드는 포함하지 않는다(미검증 정보 기재 금지).
const gwanghwamunJsonLd = {
  "@type": "MedicalClinic",
  "@id": GWANGHWAMUN_ID,
  name: "화이팅통증의학과 광화문점",
  address: {
    "@type": "PostalAddress",
    streetAddress: "종로 19 르메이에르종로타운 2층",
    addressLocality: "종로구",
    addressRegion: "서울특별시",
    addressCountry: "KR",
  },
  medicalSpecialty: "Anesthesia",
};

// 화이팅정형외과(역삼) — "화이팅"이 상호 접두어로 같을 뿐 청량리점과는
// 별개의 사업자이자 진료과목(정형외과)도 다르므로 명칭을 임의로 바꾸지 않는다.
const yeoksamJsonLd = {
  "@type": "MedicalClinic",
  "@id": YEOKSAM_ID,
  name: "화이팅정형외과",
  address: {
    "@type": "PostalAddress",
    streetAddress: "테헤란로 146 현익빌딩 5, 6층",
    addressLocality: "강남구",
    addressRegion: "서울특별시",
    addressCountry: "KR",
  },
  medicalSpecialty: "Musculoskeletal",
};

// 이 사이트(www.fightingpain.co.kr)는 청량리점을 대표하므로 해당 엔티티가 주 노드이며,
// 광화문점·화이팅정형외과는 "서로 다른 의료기관"임을 명확히 하기 위해 고유 @id로만 함께 선언한다.
export const medicalClinicJsonLd = {
  "@context": "https://schema.org",
  "@graph": [cheongnyangniJsonLd, physicianJsonLd, gwanghwamunJsonLd, yeoksamJsonLd],
};
