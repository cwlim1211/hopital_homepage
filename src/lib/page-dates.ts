// 정적 페이지(동적 라우트가 아닌 페이지)의 "실제 콘텐츠/메타데이터 마지막 변경일".
// sitemap.ts의 lastmod가 매 배포 시각으로 찍히지 않도록, 해당 페이지의 콘텐츠나
// title/description 등 메타데이터를 실제로 바꿀 때만 이 날짜를 그 시점으로 갱신한다.
// (질환 페이지별 날짜는 각 데이터와 함께 두는 게 더 명확해 conditions-data.ts에 둔다.)
//
// 최초 값은 git log(해당 페이지를 구성하는 파일들의 마지막 커밋일)로 역산해 채웠다.
export const STATIC_PAGE_LAST_MODIFIED = {
  home: "2026-12-09",
  services: "2026-12-08",
  conditionsIndex: "2026-12-08",
} as const;
