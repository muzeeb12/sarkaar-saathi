import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DOCUMENTS, getDocumentBySlug } from "@/data/documents";
import { getDocumentLifecycleBySlug } from "@/data/documentUpdates";
import { DOCUMENT_LIFECYCLES_HI } from "@/data/documentUpdatesHi";
import { DocumentDetailClient } from "@/components/DocumentDetailClient";
import { buildPageMetadata, getSiteUrl, serializeJsonLd } from "@/lib/seo";

export function generateStaticParams() {
  return DOCUMENTS.map((doc) => ({ slug: doc.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const doc = getDocumentBySlug(slug);
  if (!doc) {
    return {
      title: "Document Not Found | Sarkaar Saathi",
      robots: { index: false, follow: false },
    };
  }
  return buildPageMetadata({
    title: `${doc.name} Guide | Sarkaar Saathi`,
    description: `${doc.shortDescription} Independent informational guide (not an official government portal).`,
    path: `/documents/${doc.slug}`,
  });
}

export default async function DocumentDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const doc = getDocumentBySlug(slug);

  if (!doc) {
    notFound();
  }

  const lifecycle = getDocumentLifecycleBySlug(slug);
  const lifecycleHi = DOCUMENT_LIFECYCLES_HI[slug];

  const siteUrl = getSiteUrl();
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${siteUrl}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Documents",
        item: `${siteUrl}/documents`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: doc.name,
        item: `${siteUrl}/documents/${doc.slug}`,
      },
    ],
  };

  const faqJsonLd =
    doc.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: doc.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer,
            },
          })),
        }
      : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd) }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqJsonLd) }}
        />
      )}
      <DocumentDetailClient
        doc={doc}
        lifecycle={lifecycle}
        lifecycleHi={lifecycleHi}
      />
    </>
  );
}
