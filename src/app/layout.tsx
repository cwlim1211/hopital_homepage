import type { Metadata } from "next";
import localFont from "next/font/local";
import { Noto_Serif_KR } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import { siteConfig } from "@/lib/site-config";
import { medicalClinicJsonLd } from "@/lib/medical-schema";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const pretendard = localFont({
  src: "../../node_modules/pretendard/dist/web/variable/woff2/PretendardVariable.woff2",
  variable: "--font-pretendard",
  display: "swap",
  weight: "45 920",
});

// 핵심가치 섹션의 정(正)/정(正)/정(情) 강조 글자 전용 세리프 폰트
const notoSerifKr = Noto_Serif_KR({
  subsets: ["latin"],
  weight: ["700", "900"],
  variable: "--font-serif-kr",
  display: "swap",
});

const title = "화이팅마취통증의학과의원 청량리점 | 영상유도 신경차단술·척추관절 주사치료";
const description =
  "화이팅마취통증의학과의원(화이팅통증의학과의원 청량리점)은 서울 동대문구 청량리역 인근 통증의학과입니다. 영상유도 신경차단술과 초음파 유도 척추관절 주사치료로 허리디스크, 척추관협착증 등 통증의 원인을 정확히 진단하고 맞춤 치료를 안내합니다.";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title,
  description,
  alternates: {
    canonical: siteConfig.siteUrl,
  },
  verification: {
    other: {
      "naver-site-verification": [
        "1b1d9f2fe36b7f1275f99fefcb6b6110108cfe34",
        "3bbc502b505729c455cdb742d8ad8ede4c45bcff",
      ],
    },
  },
  openGraph: {
    title,
    description,
    url: siteConfig.siteUrl,
    siteName: siteConfig.legalNameWithBranch,
    locale: "ko_KR",
    type: "website",
    images: [
      {
        url: "/hero-photo.png",
        width: 1200,
        height: 630,
        alt: siteConfig.legalNameWithBranch,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/hero-photo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ko"
      className={`${pretendard.variable} ${notoSerifKr.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(medicalClinicJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <Header />
        {children}
        <Footer />
      </body>
      <GoogleAnalytics gaId="G-03957GEW18" />
    </html>
  );
}
