import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CONDITIONS, getConditionBySlug } from "@/lib/conditions-data";
import { buildConditionJsonLd } from "@/lib/condition-schema";
import { siteConfig } from "@/lib/site-config";
import ConditionTemplate from "@/components/conditions/ConditionTemplate";
import BookingCTA from "@/components/BookingCTA";

export function generateStaticParams() {
  return CONDITIONS.map((condition) => ({ slug: condition.slug }));
}

export const dynamicParams = false;

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const condition = getConditionBySlug(slug);
  if (!condition) return {};

  const url = `${siteConfig.siteUrl}/conditions/${condition.slug}`;

  return {
    title: condition.title,
    description: condition.description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: condition.title,
      description: condition.description,
      url,
      siteName: siteConfig.legalNameWithBranch,
      locale: "ko_KR",
      type: "article",
      images: [
        {
          url: "/hero-photo.png",
          width: 1200,
          height: 630,
          alt: condition.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: condition.title,
      description: condition.description,
      images: ["/hero-photo.png"],
    },
  };
}

export default async function ConditionPage({ params }: Props) {
  const { slug } = await params;
  const condition = getConditionBySlug(slug);
  if (!condition) notFound();

  const jsonLd = buildConditionJsonLd(condition);

  return (
    <>
      {jsonLd.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
          }}
        />
      ))}
      <ConditionTemplate condition={condition} />
      <BookingCTA />
    </>
  );
}
