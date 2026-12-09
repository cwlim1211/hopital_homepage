// 질환/치료 안내 페이지(/conditions/[slug])의 콘텐츠 데이터.
// 의료광고법상 치료 효과를 보장하거나 타 병원과 비교·우위를 단정하는 표현은 사용하지 않는다.

export type ConditionSchemaType = "MedicalCondition" | "MedicalProcedure";

export type ConditionData = {
  slug: string;
  /** 짧은 질환명 (네비게이션, 카드 등에 사용) */
  name: string;
  /** 정식 명칭 (괄호 부연 포함) */
  fullName: string;
  /** <title> 태그 */
  title: string;
  /** meta description */
  description: string;
  /** H1 및 페이지 상단 타이틀 */
  h1: string;
  /** schema.org about 필드의 타입 */
  schemaType: ConditionSchemaType;
  /** 상단 요약 1~2문장 */
  summary: string;
  /** 주요 증상 목록 */
  symptoms: string[];
  /** 발생 원인 설명 (일반적인 의학 정보 수준) */
  causes: string;
  /** 화이팅통증의학과의원의 진단·치료 접근 방법 설명 */
  approach: string;
  /** 본문에서 안내할 관련 진료 항목 (라벨 + /services 앵커 링크) */
  relatedServices: { label: string; href: string }[];
  /** 자주 묻는 질문 */
  faqs: { question: string; answer: string }[];
  /** 서로 연결할 관련 질환/치료 페이지 slug */
  relatedConditionSlugs: string[];
  /** 이 페이지 콘텐츠가 실제로 마지막 수정된 날짜 (sitemap lastmod용, 콘텐츠 변경 시 직접 갱신) */
  lastModified: string;
};

export const CONDITIONS: ConditionData[] = [
  {
    slug: "lumbar-disc",
    lastModified: "2026-12-08",
    name: "허리디스크",
    fullName: "허리디스크(요추 추간판 탈출증)",
    title: "허리디스크(요추 추간판 탈출증) | 청량리 마취통증의학과 화이팅통증의학과의원",
    description:
      "청량리 화이팅통증의학과의원이 안내하는 허리디스크(요추 추간판 탈출증)의 증상과 원인, 영상유도 신경차단술 등 비수술적 치료 접근 방법을 확인하세요.",
    h1: "허리디스크(요추 추간판 탈출증)",
    schemaType: "MedicalCondition",
    summary:
      "척추뼈 사이에서 쿠션 역할을 하는 디스크(추간판)의 일부가 밀려나와 신경을 압박하면서, 허리통증과 함께 다리로 뻗치는 방사통을 유발할 수 있는 질환입니다.",
    symptoms: [
      "허리 또는 엉덩이 부위의 통증",
      "한쪽 다리를 따라 저리거나 당기는 방사통",
      "오래 앉아 있거나 허리를 숙일 때 악화되는 통증",
      "기침, 재채기 시 통증이 심해지는 느낌",
      "심한 경우 다리 근력 저하나 감각 저하",
    ],
    causes:
      "노화에 따른 디스크의 자연스러운 퇴행, 반복적인 허리 부담, 잘못된 자세, 무리한 힘을 쓰는 동작, 외상 등 여러 요인이 복합적으로 작용해 발생할 수 있습니다. 정확한 원인과 정도는 개인마다 차이가 있어 진찰과 검사를 통해 확인이 필요합니다.",
    approach:
      "충분한 문진과 신체 진찰로 증상의 양상을 확인하고, 필요한 경우 영상 검사를 안내해 드립니다. 통증의 정도와 신경 압박 소견에 따라 영상 유도 신경차단술, 도수치료·통증재활운동 등 비수술적 치료를 단계적으로 고려하며, 마비 등 응급 소견이 동반되는 경우에는 상급 의료기관 진료를 안내해 드립니다.",
    relatedServices: [
      { label: "영상 유도 신경차단술 안내", href: "/services#nerve-block" },
      { label: "도수치료 · 통증재활운동 안내", href: "/services#services" },
      { label: "비급여 진료비 안내", href: "/services#pricing" },
    ],
    faqs: [
      {
        question: "허리디스크는 꼭 수술이 필요한가요?",
        answer:
          "신경 압박의 정도와 마비 동반 여부에 따라 다르며, 많은 경우 신경차단술이나 재활치료 등 비수술적 치료를 먼저 고려합니다. 정확한 치료 방향은 진찰과 검사 결과를 바탕으로 담당 의사와 상담 후 결정됩니다.",
      },
      {
        question: "진료는 어떻게 진행되나요?",
        answer:
          "문진과 신체 진찰로 증상을 확인한 뒤, 필요 시 검사를 안내해 드리고 그 결과에 따라 치료 계획을 함께 상의합니다.",
      },
      {
        question: "비용은 얼마나 드나요?",
        answer:
          "검사·치료 항목에 따라 비용이 달라지며, 비급여 항목의 가격은 진료비 안내 페이지에서 확인하실 수 있습니다. 급여 항목은 건강보험 기준에 따릅니다.",
      },
    ],
    relatedConditionSlugs: ["spinal-stenosis", "cervical-disc", "knee-pain"],
  },
  {
    slug: "spinal-stenosis",
    lastModified: "2026-12-08",
    name: "척추관협착증",
    fullName: "척추관협착증",
    title: "척추관협착증 | 청량리 마취통증의학과 화이팅통증의학과의원",
    description:
      "청량리 화이팅통증의학과의원이 안내하는 척추관협착증의 증상(간헐적 파행)과 원인, 영상유도 신경차단술 등 치료 접근 방법을 확인하세요.",
    h1: "척추관협착증",
    schemaType: "MedicalCondition",
    summary:
      "척추뼈 사이 신경이 지나가는 척추관이 퇴행성 변화로 좁아지면서 신경을 압박해, 걸을 때 다리가 저리고 아파 자주 쉬어야 하는 증상(간헐적 파행)을 유발할 수 있는 질환입니다.",
    symptoms: [
      "허리를 펼 때 악화되고 구부리면 완화되는 통증",
      "걸을 때 다리가 저리거나 아파 자주 멈춰 쉬게 되는 간헐적 파행",
      "다리의 저림, 당김, 힘빠짐",
      "오래 서 있을 때 악화되는 하지 불편감",
    ],
    causes:
      "나이가 들면서 척추 관절과 인대가 두꺼워지거나 디스크가 퇴행하면서 척추관 내부 공간이 점차 좁아져 신경을 압박하는 것이 주된 원인으로 알려져 있습니다. 선천적으로 척추관이 좁은 경우도 영향을 줄 수 있습니다.",
    approach:
      "보행 패턴과 증상 양상을 확인하는 문진·진찰을 바탕으로, 필요한 경우 영상 검사를 안내해 드립니다. 신경 압박 정도에 따라 영상 유도 신경차단술, 도수치료·재활운동 등 비수술적 치료를 우선 고려하며, 경과를 지켜보며 치료 계획을 조정해 나갑니다.",
    relatedServices: [
      { label: "영상 유도 신경차단술 안내", href: "/services#nerve-block" },
      { label: "도수치료 · 통증재활운동 안내", href: "/services#services" },
      { label: "비급여 진료비 안내", href: "/services#pricing" },
    ],
    faqs: [
      {
        question: "척추관협착증은 디스크와 다른 질환인가요?",
        answer:
          "둘 다 다리로 뻗치는 통증을 유발할 수 있지만, 발생 기전과 통증 양상에 차이가 있습니다. 걸을 때 증상이 심해지고 쉬면 나아지는 간헐적 파행은 척추관협착증에서 흔히 나타나는 특징 중 하나이며, 정확한 감별은 진찰과 검사를 통해 이루어집니다.",
      },
      {
        question: "진료는 어떻게 진행되나요?",
        answer:
          "증상이 나타나는 상황과 양상을 자세히 여쭙고 신체 진찰을 시행한 뒤, 필요한 경우 영상 검사를 안내하고 결과에 따라 치료 계획을 상의합니다.",
      },
      {
        question: "비용은 얼마나 드나요?",
        answer:
          "검사·치료 항목에 따라 비용이 달라지며, 비급여 항목의 가격은 진료비 안내 페이지에서 확인하실 수 있습니다.",
      },
    ],
    relatedConditionSlugs: ["lumbar-disc", "shoulder-pain", "cervical-disc"],
  },
  {
    slug: "cervical-disc",
    lastModified: "2026-12-08",
    name: "목디스크",
    fullName: "목디스크(경추 추간판 탈출증)",
    title: "목디스크(경추 추간판 탈출증) | 청량리 마취통증의학과 화이팅통증의학과의원",
    description:
      "청량리 화이팅통증의학과의원이 안내하는 목디스크(경추 추간판 탈출증)의 증상과 원인, 영상유도 신경차단술 등 치료 접근 방법을 확인하세요.",
    h1: "목디스크(경추 추간판 탈출증)",
    schemaType: "MedicalCondition",
    summary:
      "목뼈 사이의 디스크가 밀려나오면서 신경근을 압박해, 목 통증과 함께 어깨·팔로 뻗치는 저림이나 통증을 유발할 수 있는 질환입니다.",
    symptoms: [
      "목과 어깨 주변의 통증, 뻣뻣함",
      "한쪽 팔로 뻗치는 저림, 당김",
      "손의 저림이나 감각 저하",
      "증상이 심한 경우 손아귀 힘 저하",
      "목을 특정 방향으로 움직일 때 악화되는 통증",
    ],
    causes:
      "장시간 스마트폰·컴퓨터 사용으로 인한 거북목 자세, 노화에 따른 디스크 퇴행, 반복적인 목 부담, 외상 등이 원인이 될 수 있습니다.",
    approach:
      "증상 부위와 양상을 확인하는 문진·진찰을 바탕으로 필요 시 영상 검사를 안내해 드리며, 영상 유도 신경차단술이나 도수치료·재활운동 등 비수술적 치료를 증상에 맞게 단계적으로 고려합니다.",
    relatedServices: [
      { label: "영상 유도 신경차단술 안내", href: "/services#nerve-block" },
      { label: "도수치료 · 통증재활운동 안내", href: "/services#services" },
      { label: "비급여 진료비 안내", href: "/services#pricing" },
    ],
    faqs: [
      {
        question: "목디스크도 허리디스크처럼 신경차단술이 가능한가요?",
        answer:
          "경추 부위에도 영상 유도 신경차단술을 시행할 수 있으며, 적용 여부는 증상과 영상 검사 소견에 따라 담당 의사가 판단합니다.",
      },
      {
        question: "거북목 자세가 원인의 전부인가요?",
        answer:
          "자세는 여러 원인 중 하나이며, 노화에 따른 퇴행이나 외상 등 다른 요인이 함께 작용하는 경우도 많습니다. 정확한 원인 파악을 위해서는 진찰과 검사가 필요합니다.",
      },
      {
        question: "비용은 얼마나 드나요?",
        answer:
          "검사·치료 항목에 따라 비용이 달라지며, 비급여 항목의 가격은 진료비 안내 페이지에서 확인하실 수 있습니다.",
      },
    ],
    relatedConditionSlugs: ["lumbar-disc", "shoulder-pain", "spinal-stenosis"],
  },
  {
    slug: "shoulder-pain",
    lastModified: "2026-12-08",
    name: "어깨통증",
    fullName: "어깨통증(오십견 · 회전근개 질환 등)",
    title: "어깨통증(오십견 · 회전근개 질환) | 청량리 마취통증의학과 화이팅통증의학과의원",
    description:
      "청량리 화이팅통증의학과의원이 안내하는 오십견(유착성 관절낭염), 회전근개 질환 등 어깨통증의 증상과 초음파 유도 주사치료 등 치료 접근 방법을 확인하세요.",
    h1: "어깨통증(오십견 · 회전근개 질환 등)",
    schemaType: "MedicalCondition",
    summary:
      "어깨통증은 오십견(유착성 관절낭염), 회전근개 질환 등 다양한 원인으로 발생할 수 있으며, 팔을 들어 올리기 어렵거나 특정 동작에서 통증이 심해지는 형태로 나타날 수 있습니다.",
    symptoms: [
      "팔을 어깨 위로 들어 올리기 어려움",
      "야간에 심해지는 통증으로 수면에 지장",
      "옷을 입고 벗을 때, 머리를 감을 때 등 특정 동작에서의 통증",
      "어깨 관절의 운동 범위 제한",
    ],
    causes:
      "오십견은 어깨 관절낭에 염증과 유착이 생기며 특별한 외상 없이도 발생할 수 있고, 회전근개 질환은 반복적인 사용이나 노화, 외상으로 힘줄이 손상되며 나타날 수 있습니다. 두 질환은 증상이 비슷해 보일 수 있어 정확한 감별이 필요합니다.",
    approach:
      "증상의 발생 시기와 양상, 운동 범위 제한 정도를 확인하고 필요 시 초음파 검사를 통해 어깨 주변 구조물의 상태를 함께 살펴봅니다. 초음파 유도 주사치료, 체외충격파치료, 도수치료·재활운동 등을 증상에 맞게 고려합니다.",
    relatedServices: [
      { label: "초음파 유도 주사치료 안내", href: "/services#ultrasound-injection" },
      { label: "진료과목 전체 보기", href: "/services#services" },
      { label: "비급여 진료비 안내", href: "/services#pricing" },
    ],
    faqs: [
      {
        question: "오십견과 회전근개 질환은 어떻게 구분하나요?",
        answer:
          "증상만으로 구분이 어려운 경우가 많아, 신체 진찰과 초음파 등 영상 검사를 통해 감별하는 것이 일반적입니다.",
      },
      {
        question: "초음파 유도 주사치료는 어떻게 진행되나요?",
        answer:
          "초음파로 힘줄, 인대, 점액낭 등의 상태를 실시간으로 확인하며 필요한 위치에 주사치료를 시행합니다. 적용 여부와 횟수는 진찰 후 상의합니다.",
      },
      {
        question: "비용은 얼마나 드나요?",
        answer:
          "검사·치료 항목에 따라 비용이 달라지며, 비급여 항목의 가격은 진료비 안내 페이지에서 확인하실 수 있습니다.",
      },
    ],
    relatedConditionSlugs: ["cervical-disc", "knee-pain", "lumbar-disc"],
  },
  {
    slug: "knee-pain",
    lastModified: "2026-12-08",
    name: "무릎통증",
    fullName: "무릎통증(퇴행성 관절염 등)",
    title: "무릎통증(퇴행성 관절염) | 청량리 마취통증의학과 화이팅통증의학과의원",
    description:
      "청량리 화이팅통증의학과의원이 안내하는 퇴행성 무릎관절염 등 무릎통증의 증상과 원인, 초음파 유도 주사치료 등 치료 접근 방법을 확인하세요.",
    h1: "무릎통증(퇴행성 관절염 등)",
    schemaType: "MedicalCondition",
    summary:
      "무릎통증은 퇴행성 관절염, 인대·반월판 손상 등 다양한 원인으로 발생할 수 있으며, 계단을 오르내리거나 오래 걸을 때 통증이 심해지는 경우가 많습니다.",
    symptoms: [
      "계단을 오르내릴 때 심해지는 무릎 통증",
      "무릎의 부종, 열감",
      "움직일 때 느껴지는 마찰음",
      "오래 걷거나 서 있을 때 악화되는 통증",
      "무릎을 완전히 굽히거나 펴기 어려움",
    ],
    causes:
      "나이가 들면서 관절 연골이 서서히 마모되는 퇴행성 변화가 흔한 원인이며, 반복적인 사용이나 체중 부담, 외상으로 인한 인대·반월판 손상도 무릎통증을 유발할 수 있습니다.",
    approach:
      "통증의 위치와 발생 상황을 확인하는 진찰과 함께 필요 시 초음파 등 검사를 통해 관절 주변 상태를 살펴봅니다. 초음파 유도 주사치료, 체외충격파치료, 도수치료·재활운동 등을 증상과 정도에 맞게 고려하며, 경과를 지켜보며 치료 계획을 조정합니다.",
    relatedServices: [
      { label: "초음파 유도 주사치료 안내", href: "/services#ultrasound-injection" },
      { label: "진료과목 전체 보기", href: "/services#services" },
      { label: "비급여 진료비 안내", href: "/services#pricing" },
    ],
    faqs: [
      {
        question: "퇴행성 관절염은 나이가 들면 누구나 생기나요?",
        answer:
          "연골의 퇴행은 나이가 들며 자연스럽게 진행될 수 있지만, 진행 속도와 증상의 정도는 개인마다 차이가 큽니다. 체중, 활동량, 과거 외상 여부 등도 영향을 줄 수 있습니다.",
      },
      {
        question: "주사치료만으로 충분한가요?",
        answer:
          "증상의 원인과 정도에 따라 치료 방법과 병행 여부가 달라집니다. 진찰 후 적절한 치료 계획을 상의드립니다.",
      },
      {
        question: "비용은 얼마나 드나요?",
        answer:
          "검사·치료 항목에 따라 비용이 달라지며, 비급여 항목의 가격은 진료비 안내 페이지에서 확인하실 수 있습니다.",
      },
    ],
    relatedConditionSlugs: ["shoulder-pain", "lumbar-disc", "spinal-stenosis"],
  },
];

export function getConditionBySlug(slug: string): ConditionData | undefined {
  return CONDITIONS.find((c) => c.slug === slug);
}
