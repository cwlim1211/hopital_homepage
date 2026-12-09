import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";
import { CONDITIONS } from "@/lib/conditions-data";
import { STATIC_PAGE_LAST_MODIFIED } from "@/lib/page-dates";

// 각 URL의 lastmod는 "배포 시각"이 아니라 해당 페이지 콘텐츠가 실제로 마지막
// 변경된 날짜(STATIC_PAGE_LAST_MODIFIED / condition.lastModified)를 사용한다.
// 모든 페이지에 같은 시각을 찍으면 검색엔진이 lastmod 신호 자체를 신뢰하지 않게 되므로,
// 페이지 콘텐츠·메타데이터를 실제로 수정할 때만 해당 날짜를 갱신해야 한다.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteConfig.siteUrl,
      lastModified: STATIC_PAGE_LAST_MODIFIED.home,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteConfig.siteUrl}/services`,
      lastModified: STATIC_PAGE_LAST_MODIFIED.services,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteConfig.siteUrl}/conditions`,
      lastModified: STATIC_PAGE_LAST_MODIFIED.conditionsIndex,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...CONDITIONS.map((condition) => ({
      url: `${siteConfig.siteUrl}/conditions/${condition.slug}`,
      lastModified: condition.lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
