import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { CONDITIONS } from "@/lib/conditions-data";
import { siteConfig } from "@/lib/site-config";
import BookingCTA from "@/components/BookingCTA";

const title = "질환정보 | 청량리 마취통증의학과 화이팅통증의학과의원";
const description =
  "허리디스크, 척추관협착증, 목디스크, 어깨통증, 무릎통증 등 화이팅통증의학과의원 청량리점이 안내하는 질환별 증상과 치료 접근 방법을 확인하세요.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: `${siteConfig.siteUrl}/conditions`,
  },
  openGraph: {
    title,
    description,
    url: `${siteConfig.siteUrl}/conditions`,
    siteName: siteConfig.legalNameWithBranch,
    locale: "ko_KR",
    type: "website",
  },
};

export default function ConditionsIndexPage() {
  return (
    <main>
      <section className="border-b border-border bg-bg-soft py-12 lg:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="브레드크럼" className="flex items-center gap-1.5 text-[0.85rem] text-ink-soft">
            <Link href="/" className="hover:text-primary">
              홈
            </Link>
            <ChevronRight size={14} aria-hidden="true" />
            <span className="text-ink">질환정보</span>
          </nav>

          <h1 className="mt-4 text-[1.9rem] font-extrabold text-ink sm:text-[2.3rem]">질환정보</h1>
          <p className="mt-5 text-[1.05rem] leading-[1.85] text-ink-soft">
            허리통증, 목·어깨·무릎 통증 등 자주 문의주시는 질환의 증상과 원인, 화이팅통증의학과의원
            청량리점의 진료 접근 방법을 안내해 드립니다.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-5 sm:grid-cols-2">
          {CONDITIONS.map((condition) => (
            <Link
              key={condition.slug}
              href={`/conditions/${condition.slug}`}
              className="rounded-2xl border border-border bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/15"
            >
              <h2 className="text-[1.08rem] font-bold text-ink">{condition.name}</h2>
              <p className="mt-2 text-[0.92rem] leading-[1.7] text-ink-soft">{condition.summary}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-[0.88rem] font-semibold text-primary">
                자세히 보기
                <ChevronRight size={15} aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <BookingCTA />
    </main>
  );
}
