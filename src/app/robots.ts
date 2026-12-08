import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      // 전체 크롤러: 기존 정책(전체 허용) 유지 — GPTBot 등 학습용 크롤러도 이 규칙을 따른다.
      {
        userAgent: "*",
        allow: "/",
      },
      // Google/Bing 일반 검색 크롤러 명시적 허용
      {
        userAgent: ["Googlebot", "Bingbot"],
        allow: "/",
      },
      // ChatGPT 검색(실시간 인용)용 크롤러 명시적 허용
      {
        userAgent: "OAI-SearchBot",
        allow: "/",
      },
    ],
    sitemap: `${siteConfig.siteUrl}/sitemap.xml`,
  };
}
