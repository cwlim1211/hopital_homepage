import Link from "next/link";
import { Bone, CheckCircle2, ChevronRight, HelpCircle, Stethoscope } from "lucide-react";
import type { ConditionData } from "@/lib/conditions-data";
import { CONDITIONS } from "@/lib/conditions-data";

export default function ConditionTemplate({ condition }: { condition: ConditionData }) {
  const related = condition.relatedConditionSlugs
    .map((slug) => CONDITIONS.find((c) => c.slug === slug))
    .filter((c): c is ConditionData => Boolean(c));

  return (
    <main>
      <section className="border-b border-border bg-bg-soft py-12 lg:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="브레드크럼" className="flex items-center gap-1.5 text-[0.85rem] text-ink-soft">
            <Link href="/" className="hover:text-primary">
              홈
            </Link>
            <ChevronRight size={14} aria-hidden="true" />
            <Link href="/conditions" className="hover:text-primary">
              질환정보
            </Link>
            <ChevronRight size={14} aria-hidden="true" />
            <span className="text-ink">{condition.name}</span>
          </nav>

          <h1 className="mt-4 text-[1.9rem] font-extrabold text-ink sm:text-[2.3rem]">
            {condition.h1}
          </h1>
          <p className="mt-5 text-[1.05rem] leading-[1.85] text-ink-soft">{condition.summary}</p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div>
          <div className="flex items-center gap-2 text-[1.1rem] font-bold text-ink">
            <Bone size={22} className="text-primary" aria-hidden="true" />
            주요 증상
          </div>
          <ul className="mt-4 space-y-3">
            {condition.symptoms.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-[0.98rem] text-ink-soft">
                <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-primary" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10">
          <h2 className="text-[1.1rem] font-bold text-ink">발생 원인</h2>
          <p className="mt-4 text-[0.98rem] leading-[1.85] text-ink-soft">{condition.causes}</p>
        </div>

        <div className="mt-10 rounded-2xl bg-bg-soft p-6 lg:p-8">
          <div className="flex items-center gap-2 text-[1.05rem] font-bold text-primary">
            <Stethoscope size={20} aria-hidden="true" />
            화이팅통증의학과의원의 진료 접근
          </div>
          <p className="mt-3 text-[0.98rem] leading-[1.8] text-ink-soft">{condition.approach}</p>

          <div className="mt-6 flex flex-wrap gap-3">
            {condition.relatedServices.map((service) => (
              <a
                key={service.href}
                href={service.href}
                className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-white px-4 py-2 text-[0.88rem] font-semibold text-primary transition-colors hover:bg-primary-tint"
              >
                {service.label}
                <ChevronRight size={15} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-10">
          <div className="flex items-center gap-2 text-[1.1rem] font-bold text-ink">
            <HelpCircle size={22} className="text-primary" aria-hidden="true" />
            자주 묻는 질문
          </div>
          <div className="mt-4 divide-y divide-border rounded-2xl border border-border">
            {condition.faqs.map((faq) => (
              <details key={faq.question} className="group p-5 open:bg-bg-soft/60">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[0.98rem] font-bold text-ink marker:content-none">
                  {faq.question}
                  <ChevronRight
                    size={18}
                    className="shrink-0 text-ink-soft transition-transform group-open:rotate-90"
                    aria-hidden="true"
                  />
                </summary>
                <p className="mt-3 text-[0.95rem] leading-[1.8] text-ink-soft">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>

        {related.length > 0 && (
          <div className="mt-12">
            <h2 className="text-[1.1rem] font-bold text-ink">관련 질환 · 치료 정보</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/conditions/${item.slug}`}
                  className="rounded-xl border border-border p-4 text-[0.95rem] font-semibold text-ink transition-colors hover:border-primary/40 hover:text-primary"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        )}

        <p className="mt-12 rounded-xl bg-bg-soft px-5 py-4 text-[0.85rem] leading-[1.7] text-ink-soft">
          본 페이지는 일반적인 의학 정보 제공을 목적으로 하며, 특정 치료의 효과를 보장하지 않습니다.
          증상과 진단, 치료 방법은 개인마다 차이가 있으므로 정확한 진단과 상담은 반드시 전문의 진료를
          통해 확인하시기 바랍니다.
        </p>
      </section>
    </main>
  );
}
