import { siteConfig } from "./site-config";

// 화이팅통증의학과의원 청량리점 + 관계사 2곳에 대한 의료기관/의료진 구조화 데이터(JSON-LD).
// 모두 실제 홈페이지(지점안내 섹션 등)에 표시된 검증된 정보만 사용하며,
// 전화번호·사업자등록번호가 확인되지 않은 관계사는 해당 필드를 비워둔다.
// 평점, 후기, 치료 효과 보장 등 의료광고법상 문제될 수 있는 정보는 포함하지 않는다.

// 다른 페이지(질환 안내 등)의 JSON-LD에서도 같은 엔티티를 @id로 재사용할 수 있도록 export한다.
export const PHYSICIAN_ID = `${siteConfig.siteUrl}/#physician-director`;
export const CHEONGNYANGNI_ID = `${siteConfig.siteUrl}/#clinic-cheongnyangni`;
const GWANGHWAMUN_ID = `${siteConfig.siteUrl}/#clinic-gwanghwamun`;
const YEOKSAM_ID = `${siteConfig.siteUrl}/#clinic-yeoksam`;
const WEBSITE_ID = `${siteConfig.siteUrl}/#website`;

// 보건소 등록 정식 명칭(legalName)과 함께, 그동안 홈페이지·네이버 블로그 등에서
// 써온 약칭들을 alternateName으로 등록해 검색엔진/AI가 동일 기관으로 인식하도록 한다.
const CHEONGNYANGNI_ALTERNATE_NAMES = [
  "화이팅마취통증의학과의원 청량리점",
  "화이팅마취통증의학과의원 청량리역",
  "화이팅통증의학과의원 청량리점",
  "화이팅통증의학과 청량리점",
  "화이팅통증의학과",
  "화이팅통증",
  siteConfig.nameEn,
];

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
//
// name/legalName은 보건소 등록 상호명 그대로("화이팅마취통증의학과의원", 지점명 없이) 둔다.
// 아래 websiteJsonLd.name은 "이 웹사이트" 자체의 이름이라 지점명을 붙인
// "화이팅마취통증의학과의원 청량리점"을 쓰는데, 서로 가리키는 대상(법인 상호 vs 웹사이트)이
// 달라 값이 다른 것이지 충돌이 아니다 — 지점명이 붙은 전체 표기는 이 엔티티의
// alternateName에도 포함되어 있어 두 값이 같은 기관을 가리킨다는 점은 그대로 드러난다.
const cheongnyangniJsonLd = {
  "@type": "MedicalClinic",
  "@id": CHEONGNYANGNI_ID,
  name: siteConfig.legalName,
  legalName: siteConfig.legalName,
  alternateName: CHEONGNYANGNI_ALTERNATE_NAMES,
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
  // 실제 확인된 링크만 등록: 네이버 플레이스(지도 엔트리)·네이버 블로그·네이버TV·유튜브.
  // 구글 지도/카카오맵 URL은 현재 사이트에 검증된 값이 없어 임의로 추가하지 않는다.
  sameAs: [
    siteConfig.naverMapSearchUrl,
    siteConfig.naverBlogUrl,
    siteConfig.naverTvUrl,
    siteConfig.youtubeUrl,
  ],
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

// 사이트(웹사이트) 자체에 대한 구조화 데이터 — 검색엔진/AI가 도메인과 병원명을 함께 연결하도록 한다.
// name은 이 사이트가 실제로 대표하는 "청량리점"까지 명시한 공식 명칭(og:site_name과 동일 값)으로 두고,
// alternateName에서는 그 값과 중복되지 않도록 걸러낸다(요구사항: 중복/충돌 메타데이터 방지).
const websiteJsonLd = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: siteConfig.siteUrl,
  name: siteConfig.legalNameWithBranch,
  alternateName: CHEONGNYANGNI_ALTERNATE_NAMES.filter(
    (n) => n !== siteConfig.legalNameWithBranch
  ),
  inLanguage: "ko-KR",
  publisher: { "@id": CHEONGNYANGNI_ID },
};

// 이 사이트(www.fightingpain.co.kr)는 청량리점을 대표하므로 해당 엔티티가 주 노드이며,
// 광화문점·화이팅정형외과는 "서로 다른 의료기관"임을 명확히 하기 위해 고유 @id로만 함께 선언한다.
export const medicalClinicJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    cheongnyangniJsonLd,
    physicianJsonLd,
    gwanghwamunJsonLd,
    yeoksamJsonLd,
    websiteJsonLd,
  ],
};
